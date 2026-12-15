# Changed — Bundle Modifications Report (Part 008 / 077)

- **Updated at**: `2026-12-16T01:21 JST`
- **Part**: `8 / 77` (**284** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 007](part-007.md) · [Part 009 →](part-009.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/185.js` (bgtm8b.a4ed267c → f5x29.8b65fa83 · continued)

- **File**: `bundles/bloxd.io/chunks/js/185.js` (127 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072)

#### 60. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1060-L1066` → after: `L736-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L736-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L736-L752) · [Before (L1060-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1060-L1066)

```diff
-       const EO = Math.max(0, (yO - (OO.right - OO.left)) / 2),
-         kO = Math.max(0, (yO - (OO.bottom - OO.top)) / 2);
-       return {
-         left: OO.left - EO,
-         top: OO.top - kO,
-         right: OO.right + EO,
-         bottom: OO.bottom + kO
+       OJ("render_lost", (async () => {
+         const [{
+           reportClientError: kD
+         }, {
+           CAPPED_COUNTS_VISIT_CAP: sD
+         }] = await Promise.all([Promise.resolve().then((() => FD(2522))), FD.e(278).then((() => FD(38157)))]);
+         kD("render_lost", JD, DD, !0, sD)
+       }))
+     }
+ 
+     function lJ(DD) {
+       try {
+         DD()
+       } catch (JD) {
+         try {
+           console.warn(`${vD} could not send a report`, JD)
+ ... (1 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1071` → after: `L757-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L757-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L757-L766) · [Before (L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1071)

```diff
-       return yO.x >= OO.left && yO.x <= OO.right && yO.y >= OO.top && yO.y <= OO.bottom
+       try {
+         const FD = JD().catch((JD => {
+           console.warn(`${vD} could not send the report to ${DD}`, JD)
+         })).finally((() => {
+           aJ.delete(FD)
+         }));
+         aJ.add(FD)
+       } catch (FD) {
+         console.warn(`${vD} could not send the report to ${DD}`, FD)
+       }
```

#### 62. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1073-L1083` → after: `L768-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L768-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L768-L783) · [Before (L1073-L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1073-L1083)

```diff
- 
-     function BO(OO, yO, EO) {
-       let kO = null,
-         zO = 1 / 0;
-       for (const {
-           id: LO,
-           box: nO
-         }
-         of yO) {
-         const yO = (nO.right - nO.left) * (nO.bottom - nO.top);
-         dO(nO, OO) && yO < zO && (zO = yO, kO = LO)
+     async function QJ(DD) {
+       let JD;
+       (0, eD.e)();
+       const FD = new Promise((FD => {
+         JD = setTimeout(FD, DD)
+       }));
+       await Promise.race([XJ(), FD]), clearTimeout(JD)
+     }
+     async function XJ() {
+       if (await Promise.allSettled([...aJ]), mJ) try {
+         const {
+           flushClientAnalyticsEvents: DD
+         } = await Promise.resolve().then((() => FD(1921)));
+         await DD()
+       } catch (DD) {
+         console.warn(`${vD} could not send the counts`, DD)
```

#### 63. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1085-L1086` → after: `L785-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L785-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L785-L800) · [Before (L1085-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1085-L1086)

```diff
-       if (null !== kO) return kO;
-       let BO = 1 / 0;
+     }
+     async function wJ() {
+       for (; aJ.size > 0;) await Promise.allSettled([...aJ])
+     }
+ 
+     function WJ() {
+       EJ.clear(), YJ = 0, mJ = !1, eJ = 0, yJ.clear(), MJ = 0, NJ.clear(), (0, hD.Q)()
+     }
+ 
+     function AJ(DD) {
+       const JD = "object" === typeof DD && null !== DD ? DD.type : DD;
+       return "string" !== typeof JD ? "sky not named" : `sky ${JSON.stringify(Array.from(JD).slice(0,jJ).join(""))}`
+     }
+ 
+     function DF(DD, JD, FD, kD, sD) {
+       MJ += JD;
```

#### 64. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1088-L1089` → after: `L802-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L802-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L802-L803) · [Before (L1088-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1088-L1089)

```diff
-           id: HO,
-           box: QO
+           code: uD,
+           detail: pD
```

#### 65. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1092-L1095` → after: `L806-L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L806-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L806-L847) · [Before (L1092-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1092-L1095)

```diff
-         if (!dO(nO(QO, EO), OO)) continue;
-         const yO = LO(QO),
-           zO = Math.hypot(OO.x - yO.x, OO.y - yO.y);
-         zO < BO && (BO = zO, kO = HO)
+         var UD, xD, dD;
+         const DD = (0, yD.fe)(uD),
+           JD = (0, hD.r)(uD, pD),
+           jD = JD || (0, hD.m)(uD, pD),
+           tD = (0, hD.D)(uD, pD),
+           eD = JD ? "CORE-RenderPreviewLinkPending" : jD ? "CORE-RenderLinkPending" : null !== tD ? (0, hD.z)(tD) : `CORE-${DD}`,
+           GD = (0, hD.f)(uD, pD),
+           BD = null === kD || void 0 === kD ? void 0 : kD(uD, pD),
+           LD = void 0 !== (null === GD || void 0 === GD ? void 0 : GD.gpuDetails),
+           SD = LD ? null === (UD = (0, fD.B)()) || void 0 === UD ? void 0 : UD.renderer : void 0,
+           nD = LD ? ` ${(0,hD.G)()}` : "",
+           qD = Array.from([SD && `gpu ${(0,rD.d)(SD)}`, BD].filter(Boolean).join("; ")).slice(0, zJ).join(""),
+           ID = `core error ${DD}${null!==(xD=null===GD||void 0===GD?void 0:GD.words)&&void 0!==xD?xD:""}${nD}${qD?`: ${qD}`:""}`,
+           cD = {
+             errorCode: String(uD),
+             detail: String(pD),
+ ... (26 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1100-L1106` → after: `L851-L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L851-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L851-L857) · [Before (L1100-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1100-L1106)

```diff
-     function HO(OO, yO, EO) {
-       return {
-         left: EO.left,
-         top: EO.top,
-         right: OO - EO.right,
-         bottom: yO - EO.bottom
-       }
+     function JF(DD) {
+       if (DD !== yD.N.AudioUnknownSound && DD !== yD.N.PresentationClipUnplayable) return !1;
+       const {
+         gameNameWithVariation: JD,
+         lobbyName: FD
+       } = (0, xD.d)();
+       return null !== JD && (!!(0, kD.n)(JD) || DD === yD.N.AudioUnknownSound && (0, sD.i)(JD, FD))
```

#### 67. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1109-L1110` → after: `L860-L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L860-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L860-L863) · [Before (L1109-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1109-L1110)

```diff
-     function QO(OO, yO, EO, kO) {
-       const LO = (OO, yO, EO) => Math.max(Math.min(yO, 0), Math.min(Math.max(EO, 0), OO));
+     function FF(DD, JD) {
+       if (DD !== yD.N.RenderDeviceLost) return;
+       const FD = JD >>> yD.U.LINKS_IN_FLIGHT_SHIFT & yD.U.LINKS_IN_FLIGHT_MAX,
+         kD = JD >>> yD.U.OLDEST_LINK_SHIFT & yD.U.OLDEST_LINK_MAX;
```

#### 68. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1112-L1113` → after: `L865-L866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L865-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L865-L866) · [Before (L1112-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1112-L1113)

```diff
-         x: LO(yO, kO.left - OO.left, kO.right - OO.right),
-         y: LO(EO, kO.top - OO.top, kO.bottom - OO.bottom)
+         linksInFlight: String(FD),
+         oldestLinkMs: String(kD * yD.U.OLDEST_LINK_UNIT_MS)
```

#### 69. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1117-L1124` → after: `L870-L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L870-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L870-L871) · [Before (L1117-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1117-L1124)

```diff
-     function hO(OO, yO, EO, kO, LO) {
-       const zO = OO.dx * kO + yO,
-         nO = OO.dy * LO + EO,
-         dO = OO => Math.max(-1, Math.min(1, OO));
-       return {
-         dx: dO(zO / kO),
-         dy: dO(nO / LO)
-       }
+     function kF(DD, JD, FD) {
+       if (DD === yD.N.RenderDeviceLost) return null !== FD && void 0 !== FD ? FD : 0 !== (JD & yD.U.RESTORE_UNHELD) ? "restoreUnheld" : void 0
```

#### 70. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1127-L1128` → after: `L874-L879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L874-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L874-L879) · [Before (L1127-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1127-L1128)

```diff
-     function VO(OO, yO, EO, kO) {
-       return yO <= 0 || EO <= 0 ? 1 : Math.max(.05, Math.min(1, OO / yO, kO / EO))
+     function sF(DD, JD) {
+       return DD === yD.N.JobsHeapGaveUp ? "meshHeap" : (0, hD.q)(DD, JD) ? "linksReadAfterView" : (0, hD.j)(DD, JD) ? "linkCensus" : "coreError"
+     }
+ 
+     function UF(DD) {
+       return (0, RD.k)(DD instanceof HD.c ? DD.trap : DD, mD.A, mD.X)
```

#### 71. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1132` → after: `L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L883) · [Before (L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1132)

```diff
-       return Math.min(OO.right, yO.right) - Math.max(OO.left, yO.left) > EO && Math.min(OO.bottom, yO.bottom) - Math.max(OO.top, yO.top) > EO
+       return uF(DD, JD, FD, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
```

#### 72. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1135-L1136` → after: `L886-L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L886-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L886-L940) · [Before (L1135-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1135-L1136)

```diff
-     function gO(OO, yO) {
-       const EO = (OO, yO, EO, kO) => yO - OO > kO - EO ? EO - OO > yO - kO ? kO - yO : EO - OO : OO < EO ? EO - OO : yO > kO ? kO - yO : 0;
+     function dF(DD, JD, FD) {
+       return uF(DD, JD, FD, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
+     }
+ 
+     function uF(DD, JD, FD, kD, sD) {
+       let {
+         memoryDetails: UD = {},
+         memoryStep: xD
+       } = kD;
+       const {
+         code: dD,
+         details: uD,
+         message: pD
+       } = (0, cD.Q)(DD, JD), zD = [];
+       Object.assign(uD, (0, oD.c)(DD.error)), null !== FD && (uD.trapKind = FD.kind, null !== FD.panic && (uD.panic = (0, RD.h)(FD.panic)), FD.refusedBytes > 0 && (uD.refusedAllocation = String(FD.refusedBytes)), zD.push((0, RD.o)(FD.kind, FD.refusedBytes))), void 0 !== xD && zD. … [truncated]
+       const jD = DD.error instanceof pF;
+ ... (39 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1138-L1139` → after: `L942-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L942-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L942-L944) · [Before (L1138-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1138-L1139)

```diff
-         x: EO(OO.left, OO.right, yO.left, yO.right),
-         y: EO(OO.top, OO.bottom, yO.top, yO.bottom)
+         text: FD,
+         reload: "general:tryAgain" === FD.confirm,
+         stillBlocked: kD
```

#### 74. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1144-L1149` → after: `L949-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L949-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L949-L960) · [Before (L1144-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1144-L1149)

```diff
-       return tO(OO, {
-         left: 0,
-         top: 0,
-         right: yO,
-         bottom: EO
-       }, 0)
+       return HJ({
+         kind: "recovered",
+         code: "reprobed" === DD ? "no_backend_reprobed" : "no_backend_wasm_reload",
+         site: lD,
+         fatal: !1,
+         message: FD,
+         details: {
+           ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
+           decline: JD,
+           step: DD
+         }
+       })
```

#### 75. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1152-L1162` → after: `L964-L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L964-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L964-L967) · [Before (L1152-L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1152-L1162)

```diff
-     function bO(OO, yO) {
-       let {
-         avoid: EO = null,
-         bounds: kO = null
-       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, LO = 0, zO = 1 / 0;
-       return OO.forEach(((OO, nO) => {
-         const dO = yO.filter((yO => tO(OO, yO, 0))).length,
-           BO = null !== kO && (OO.left < kO.left || OO.top < kO.top || OO.right > kO.right || OO.bottom > kO.bottom),
-           HO = dO + (EO && tO(OO, EO, 0) ? 1e3 : 0) + (BO ? 1e6 : 0);
-         HO < zO && (LO = nO, zO = HO)
-       })), LO
+     function yF(DD) {
+       const JD = "recovered" === DD.outcome ? "recovered" : "gave_up",
+         FD = "load" === DD.step ? `wasm_load_${JD}${DD.oom?"_oom":""}` : `no_context_${JD}`;
+       return "recovered" === DD.outcome ? `${FD}_t${Math.min(DD.tries,eF)}` : "load" === DD.step ? `${FD}_${DD.stage}` : FD
```

#### 76. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1249-L1257` → after: `L970-L996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L970-L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L970-L996) · [Before (L1249-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1249-L1257)

```diff
-     function cO(OO, yO, EO, kO) {
-       const LO = EO(function(OO, yO) {
-           return "attack" !== OO || yO ? RO[OO].label : "hudLayout:attackContext"
-         }(OO, yO)),
-         zO = kO[OO];
-       return zO ? EO("hudLayout:slotWithKey", {
-         slot: LO,
-         key: zO
-       }) : LO
+     function hF(DD) {
+       const {
+         step: JD,
+         outcome: FD,
+         tries: kD,
+         detail: sD,
+         details: UD = {}
+       } = DD, xD = "load" === DD.step ? {
+         stage: DD.stage,
+         ...DD.oom ? {
+           oom: "true"
+         } : {}
+       } : {};
+       return HJ({
+         kind: "recovered",
+         code: yF(DD),
+ ... (11 more added lines; see GitHub link above)
```

#### 77. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1260-L1261` → after: `L999-L1009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L999-L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L999-L1009) · [Before (L1260-L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1260-L1261)

```diff
-     function FO(OO, yO, EO, kO) {
-       return OO.map((OO => cO(OO, yO, EO, kO))).join(", ")
+     function rF(DD) {
+       return HJ({
+         kind: "recovered",
+         code: "WEBGPU-unknownLimits",
+         site: dJ,
+         fatal: !1,
+         message: "WebGPU dropped required limits the browser doesn't name",
+         details: {
+           limits: DD.join(",")
+         }
+       })
```

#### 78. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1292-L1306` → after: `L1013-L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1013-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L1013-L1018) · [Before (L1292-L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1292-L1306)

```diff
-       return OO ? ["X"] : ["P", "X"]
-     }
-     const BO = Object.freeze({
-       faces: null,
-       names: Object.freeze({}),
-       shop: !0,
-       bag: !0,
-       sprint: !0,
-       items: null,
-       legacyRow: kO.b ? null : Object.freeze({
-         rowIcons: LO.E,
-         pinnedIcons: Object.freeze({
-           rightOfCamera: null,
-           leftEnd: null
-         })
+       return HJ({
+         kind: "recovered",
+         code: "gl_open_wasm_reload",
+         site: lD,
+         fatal: !1,
+         message: DD
```

#### 79. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1308` → after: `L1020-L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1020-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L1020-L1021) · [Before (L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1308)

```diff
-     });
+     }
+     const BF = "reload=wasm";
```

#### 80. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1310-L1322` → after: `L1023-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1023-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L1023-L1033) · [Before (L1310-L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1310-L1322)

```diff
-     function HO(OO) {
-       let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       const EO = OO.querySelector(".InGameUi .TouchComponentsButtons");
-       if (!EO) return BO;
-       const kO = {},
-         LO = {};
-       for (const BO of zO) {
-         const OO = EO.querySelector(`.TouchSlot${BO} > .TouchKey`);
-         if (OO) {
-           var nO, dO;
-           kO[BO] = OO.cloneNode(!0);
-           const yO = (null !== (nO = null === (dO = OO.querySelector(".TouchKeyLabel")) || void 0 === dO ? void 0 : dO.textContent) && void 0 !== nO ? nO : "").split(/\s+/).filter((OO => !/[\d\xd7]/.test(OO))).join(" ");
-           yO && (LO[BO] = yO)
+     function LF(DD, JD, FD) {
+       return HJ({
+         kind: "unsupported",
+         code: JD,
+         site: lD,
+         fatal: !1,
+         message: [BF, FD].join("; "),
+         details: {
+           cause: DD,
+           status: JD,
+           fallback: "wasmReload"
```

#### 81. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1324-L1338` → after: `L1035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L1035) · [Before (L1324-L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1324-L1338)

```diff
-       }
-       const HO = yO => {
-           const EO = OO.querySelector(`.InGameUi ${yO}`);
-           return null !== EO && !EO.classList.contains("Hidden")
-         },
-         QO = [...OO.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((OO => OO.cloneNode(!0)));
-       return {
-         faces: Object.keys(kO).length > 0 ? kO : null,
-         names: LO,
-         shop: HO(".TouchInventoryKey.ShopKey"),
-         bag: HO(".TouchInventoryKey.BagKey"),
-         sprint: HO(".TouchSprintHit"),
-         items: QO.length > 0 ? QO : null,
-         legacyRow: yO
-       }
+       })
```

#### 82. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1341` → after: `L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L1038) · [Before (L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1341)

```diff
-     function QO(OO, yO) {
+     function SF() {
```

#### 83. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1343-L1345` → after: `L1040-L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1040-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L1040-L1049) · [Before (L1343-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1343-L1345)

```diff
-         faces: EO
-       } = OO;
-       return null === EO || zO.some((OO => nO[OO] === yO && void 0 !== EO[OO]))
+         code: DD,
+         message: JD
+       } = aD.b;
+       return HJ({
+         kind: "unstreamedLoad",
+         code: DD,
+         site: lD,
+         fatal: !1,
+         message: JD
+       })
```

#### 84. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1347-L1352` → after: `L1051-L1053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1051-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L1051-L1053) · [Before (L1347-L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1347-L1352)

```diff
- 
-     function hO(OO, yO) {
-       const EO = {};
-       for (const kO of [...dO(yO), "G"]) {
-         const yO = OO.names[kO];
-         yO && (EO[nO[kO]] = yO)
+     class fF extends Error {
+       constructor() {
+         super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
```

#### 85. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1357-L1363` → after: `L1057-L1058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1057-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L1057-L1058) · [Before (L1357-L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1357-L1363)

```diff
-     function VO(OO, yO) {
-       const {
-         faces: EO
-       } = OO;
-       if (null === EO) return [];
-       const kO = new Set(Object.keys(EO).map((OO => nO[OO])));
-       return dO(yO).filter((OO => !kO.has(nO[OO])))
+     function nF(DD) {
+       return DD instanceof bD.m ? 0 === DD.code ? "JOIN-matchmake" : `JOIN-${DD.code}` : DD instanceof bD.b ? 0 === DD.code ? `JOIN-${DD.stage}` : `JOIN-${DD.stage}-${DD.code}` : DD instanceof VD.b ? "JOIN-gameCode" : DD instanceof fF ? "JOIN-turnstilePage" : DD instanceof bD.y ? … [truncated]
```

#### 86. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1367` → after: `L1062-L1085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1062-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L1062-L1085) · [Before (L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1367)

```diff
-       OO.replaceChildren(...[...yO.childNodes].map((OO => OO.cloneNode(!0))))
+       const FD = (0, oD.i)(DD),
+         kD = {
+           wasmBuild: JD.wasm,
+           clientVersion: JD.client
+         },
+         sD = DD instanceof fF ? {
+           text: (0, ND.q)(),
+           reload: !1,
+           stillBlocked: null
+         } : void 0,
+         UD = (0, TD.c)(DD),
+         xD = "expected" !== UD;
+       return HJ({
+         kind: "join",
+         code: nF(DD),
+         site: OD,
+ ... (8 more added lines; see GitHub link above)
```

#### 87. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1369-L1388` → after: `L1087-L2301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1087-L2301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L1087-L2301) · [Before (L1369-L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1369-L1388)

```diff
-   },
-   11860: (OO, yO, EO) => {
-     EO.d(yO, {
-       b: () => dO,
-       d: () => QO
-     });
-     var kO = EO(11854),
-       LO = EO(11849),
-       zO = EO(4134),
-       nO = EO(4180);
-     const dO = 2,
-       BO = new Set(["effects"]),
-       HO = (OO, yO, EO) => {
-         const kO = (0, LO.p)(yO).includes(OO) ? OO : (0, LO.p)(OO).includes(yO) ? yO : null;
-         if (null === kO || "joystick" === kO || "chat" === kO) return !1;
-         const dO = kO === OO ? yO : OO;
- ... (4 more removed lines; see GitHub link above)
+ 
+     function IF(DD, JD, FD) {
+       var kD;
+       const sD = (0, TD.c)(DD),
+         UD = {
+           cause: (DD instanceof bD.b || DD instanceof bD.m) && null !== (kD = DD.serverText) && void 0 !== kD ? kD : "",
+           sinceJoinStart: (0, nD.e)(FD.sinceJoinStartMs),
+           game: FD.game,
+           ...(0, nD.j)(),
+           wasmBuild: JD.wasm,
+           clientVersion: JD.client
+         };
+       return HJ({
+         kind: "pageJoin",
+         code: nF(DD),
+         site: OD,
+ ... (1199 more added lines; see GitHub link above)
```

#### 88. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1391-L1395` → after: `L2304-L2579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2304-L2579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L2304-L2579) · [Before (L1391-L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1391-L1395)

```diff
-     function QO(OO, yO, EO) {
-       let QO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const hO = OO => (0, LO.A)(OO).some((OO => (0, zO.u)(EO.hudElements, OO) || (0, nO.u)(OO, EO, QO)));
-       if (hO(OO) || BO.has(OO)) return [];
-       const VO = OO => {
+     function zD(DD, JD) {
+       if (DD instanceof xD.g) return {
+         at: uD[JD],
+         code: 0
+       };
+       const FD = (0, UD.h)(DD),
+         kD = "number" === typeof FD ? FD : 0;
+       return null !== (0, dD.h)(kD).name ? {
+         at: "refused",
+         code: kD
+       } : {
+         at: pD[JD],
+         code: kD
+       }
+     }
+     var jD = FD(41555),
+ ... (260 more added lines; see GitHub link above)
```

#### 89. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1397` → after: `L2581-L2723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2581-L2723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L2581-L2723) · [Before (L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1397)

```diff
-           return "shop" === OO && 1 !== (null !== (yO = null === (kO = EO.hudElements.bag) || void 0 === kO ? void 0 : kO[2]) && void 0 !== yO ? yO : 1) || (0, LO.A)(OO).some((OO => void 0 !== EO.hudElements[OO]))
+           this.pending.get(DD) === JD && (this.keptTotal += kD.byteLength - (null !== (sD = null === (UD = this.ej.get(DD)) || void 0 === UD ? void 0 : UD.glb.byteLength) && void 0 !== sD ? sD : 0), this.ej.set(DD, {
+             url: FD,
+             glb: kD
+           }), this.buildFile(DD, JD, FD, kD))
+         }), (kD => {
+           this.pending.get(DD) === JD && this.fallBack(DD, JD, FD, kD)
+         })) : this.buildFile(DD, JD, FD, kD.glb)
+       }
+       buildFile(DD, JD, FD, kD) {
+         let sD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         const UD = kD.byteLength > 0 && (0, xD.k)(FD) ? (DD | xD.c) >>> 0 : DD;
+         this.queueRecord(DD, JD, FD, kD, this.build(UD, kD), sD)
+       }
+       queueRecord(DD, JD, FD, kD, UD, xD) {
+         UD.then((UD => {
+           if (this.pending.get(DD) !== JD) return;
+ ... (127 more added lines; see GitHub link above)
```

#### 90. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1399-L1414` → after: `L2725-L2848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2725-L2848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L2725-L2848) · [Before (L1399-L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1399-L1414)

```diff
-         tO = LO.o.get(OO),
-         gO = yO.filter((yO => {
-           let {
-             id: EO
-           } = yO;
-           return tO ? tO.has(EO) && !hO(EO) : EO === OO
-         })),
-         wO = new Set;
-       for (const LO of yO) LO.id === OO || null !== tO && void 0 !== tO && tO.has(LO.id) || wO.has(LO.id) || hO(LO.id) || BO.has(LO.id) || gO.some((OO => {
-         let {
-           id: yO,
-           box: zO
-         } = OO;
-         return !HO(yO, LO.id, EO) && (VO(yO) || VO(LO.id)) && (0, kO.t)(zO, LO.box, dO)
-       })) && wO.add(LO.id);
-       return [...wO]
+         shippedUrl: sD
+       }
+     }
+ 
+     function pD() {
+       return FD.e(59).then((() => FD(46539)))
+     }
+     async function zD(DD) {
+       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+       return DD.startsWith("data:") ? (0, sD.b)(DD.slice(DD.indexOf(",") + 1), JD) : (0, kD.y)(DD, {
+         spare: JD
+       })
+     }
+   },
+   41599: (DD, JD, FD) => {
+     FD.d(JD, {
+ ... (108 more added lines; see GitHub link above)
```

#### 91. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1417` → after: `L2851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L2851) · [Before (L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1417)

```diff
-   9256: (OO, yO, EO) => {
+   41492: (DD, JD, FD) => {
```

#### 92. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1420` → after: `L2862-L2869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2862-L2869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L2862-L2869) · [Before (L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1420)

```diff
-       e: () => hO
+       f: () => vD,
+       j: () => RD,
+       m: () => ND,
+       q: () => MD,
+       r: () => aD,
+       s: () => ED,
+       v: () => KD,
+       z: () => nD
```

#### 93. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1422-L1423` → after: `L2871-L2949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2871-L2949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L2871-L2949) · [Before (L1422-L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1422-L1423)

```diff
-     var kO = EO(58);
-     const LO = "data-tab-swipe-ignore",
+     var kD = FD(7546),
+       sD = FD(41496),
+       UD = FD(38170);
+     const xD = 1,
+       dD = 18,
+       uD = 19,
+       pD = 20,
+       zD = 21,
+       jD = 22,
+       tD = 25,
+       eD = 23,
+       yD = 24,
+       hD = {
+         [xD]: "link",
+         2: "draw",
+         3: "draw base vertex",
+ ... (63 more added lines; see GitHub link above)
```

#### 94. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1425` → after: `L2951-L2955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2951-L2955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L2951-L2955) · [Before (L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1425)

```diff
-         [LO]: ""
+         1: "mesh undecodable",
+         2: "part refused",
+         3: "terrain ids full",
+         4: "unknown terrain id",
+         5: "buffer failed"
```

#### 95. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1427-L1431` → after: `L2957-L2980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2957-L2980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L2957-L2980) · [Before (L1427-L1431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1427-L1431)

```diff
-       nO = 60,
-       dO = 2.5,
-       BO = 700,
-       HO = 24,
-       QO = `input, textarea, select, [contenteditable], [${LO}]`;
+       cD = 14,
+       CD = {
+         13: "underwater twins path",
+         15: "underwater twins built"
+       },
+       ZD = {
+         11: "none read after view",
+         12: "some read after view"
+       },
+       VD = {
+         1: "view waited drained",
+         2: "view waited capped",
+         3: "none after view",
+         4: "some after view",
+         5: "no wait no clock",
+         6: "no wait parallel links",
+ ... (8 more added lines; see GitHub link above)
```

#### 96. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1434-L1464` → after: `L2983-L3366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2983-L3366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L2983-L3366) · [Before (L1434-L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1434-L1464)

```diff
-       const LO = (0, kO.useRef)(EO);
-       LO.current = EO, (0, kO.useEffect)((() => {
-         const EO = OO.current;
-         if (!yO || null === EO) return;
-         let kO = null;
-         const zO = OO => {
-             kO = null;
-             const yO = OO.touches[0];
-             1 !== OO.touches.length || !(OO.target instanceof Element) || yO.clientX < HO || yO.clientX > window.innerWidth - HO || null !== OO.target.closest(QO) || (kO = {
-               x: yO.clientX,
-               y: yO.clientY,
-               time: OO.timeStamp,
-               target: OO.target
-             })
-           },
-           hO = OO => {
- ... (15 more removed lines; see GitHub link above)
+       return DD === kD.n.RenderSerialLinks && (JD & (1 << iD) - 1) === FD ? JD >>> iD : null
+     }
+ 
+     function KD(DD, JD) {
+       return DD === kD.n.RenderSerialLinks && JD === cD
+     }
+ 
+     function ED(DD, JD) {
+       return DD === kD.n.RenderSerialLinks && (void 0 !== CD[JD] || null !== mD(DD, JD, bD) || null !== mD(DD, JD, TD))
+     }
+     const YD = {
+       8: "view",
+       9: "minute",
+       10: "loss"
+     };
+ 
+ ... (368 more added lines; see GitHub link above)
```

#### 97. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1466-L1473` → after: `L3368-L3457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3368-L3457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L3368-L3457) · [Before (L1466-L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1466-L1473)

```diff
-         return EO.addEventListener("touchstart", zO, {
-           passive: !0
-         }), EO.addEventListener("touchend", hO, {
-           passive: !0
-         }), EO.addEventListener("touchcancel", VO, {
-           passive: !0
-         }), () => {
-           EO.removeEventListener("touchstart", zO), EO.removeEventListener("touchend", hO), EO.removeEventListener("touchcancel", VO)
+           UD.h.zj(ZD, kD, !0)
+         },
+         failInGame: (DD, JD) => {
+           JD && FD.e(321).then((() => FD(43968))).then((DD => {
+             let {
+               reportShaderPackFailedInGame: JD
+             } = DD;
+             JD()
+           })).catch((DD => {
+             sD("the shader pack's failure could not be reported", DD)
+           })), UD.h.zj(xD.g, DD)
+         },
+         warn: sD
+       })
+     }
+     async function TD() {
+ ... (74 more added lines; see GitHub link above)
```

#### 98. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1475` → after: `L3459-L3568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3459-L3568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L3459-L3568) · [Before (L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1475)

```diff
-       }), [OO, yO])
+       }
+     }
+     async function zD(DD) {
+       const JD = new AbortController,
+         FD = setTimeout((() => {
+           JD.abort(new DOMException(`${DD} took over ${xD} ms`, "TimeoutError"))
+         }), xD);
+       let kD;
+       try {
+         const FD = await fetch(DD, {
+           signal: JD.signal
+         });
+         if (!FD.ok) throw new dD(DD, FD.status);
+         kD = await FD.blob()
+       } finally {
+         clearTimeout(FD)
+ ... (94 more added lines; see GitHub link above)
```

#### 99. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1477-L1549` → after: `L3570-L3582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3570-L3582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L3570-L3582) · [Before (L1477-L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1477-L1549)

```diff
-   },
-   11537: (OO, yO, EO) => {
-     EO.d(yO, {
-       d: () => LO,
-       f: () => kO
-     });
-     const kO = "controllerOpenKeyboard",
-       LO = "controllerKeyboardVisible"
-   },
-   11669: (OO, yO, EO) => {
-     EO.d(yO, {
-       e: () => DO,
-       h: () => cO,
-       l: () => KO,
-       p: () => RO,
-       q: () => FO,
- ... (57 more removed lines; see GitHub link above)
+     const yD = [2e3, 1e4, 3e4, 6e4, 12e4];
+ 
+     function hD() {}
+     class rD {
+       constructor(DD) {
+         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yD,
+           FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
+         this.core = DD, this.retryMs = JD, this.keepBelow = FD, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
+       }
+       async swap(DD) {
+         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pD,
+           FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         const kD = ++this.started,
```

#### 100. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1551-L1558` → after: `L3584-L3585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3584-L3585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L3584-L3585) · [Before (L1551-L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1551-L1558)

```diff
-             ...wO
-           };
-         null === kO || kO === EO ? delete LO[OO] : LO[OO] = kO, LO[OO] !== wO[OO] && UO(LO)
-       },
-       KO = OO => {
-         if (void 0 !== wO[OO]) {
-           const yO = {
-             ...wO
+             decode: FD.decode,
+             wholeAtlas: FD.wholeAtlas
```

#### 101. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1560-L1571` → after: `L3587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L3587) · [Before (L1560-L1571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1560-L1571)

```diff
-           delete yO[OO], UO(yO)
-         }
-       },
-       cO = () => {
-         Object.keys(wO).length > 0 && UO({})
-       },
-       FO = () => (0, zO.k)(hO, wO),
-       fO = () => {
-         const {
-           t: OO
-         } = (0, nO.B)(), yO = FO();
-         return (0, LO.useMemo)((() => HO.c.map((EO => {
+         return this.loadAndHandOver(JD, sD, DD, (() => {
```

#### 102. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1573-L1574` → after: `L3589-L3600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3589-L3600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L3589-L3600) · [Before (L1573-L1574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1573-L1574)

```diff
-           return null !== (kO = yO[EO]) && void 0 !== kO ? kO : OO(EO)
-         }))), [OO, yO])
+           return kD < this.landed || !1 === (null === (DD = FD.wanted) || void 0 === DD ? void 0 : DD.call(FD))
+         }), {
+           onTaken: (DD, FD) => {
+             this.landed = kD, this.current = {
+               mine: kD,
+               sources: JD,
+               load: sD,
+               ej: DD,
+               failed: FD
+             }
+           }
+         })
```

#### 103. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1576-L1589` → after: `L3602-L3631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3602-L3631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L3602-L3631) · [Before (L1576-L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1576-L1589)

```diff
-   },
-   11660: (OO, yO, EO) => {
-     EO.d(yO, {
-       b: () => zO,
-       c: () => kO,
-       f: () => LO
-     });
-     const kO = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
-     const LO = new class {
-         constructor() {
-           this.lastSendMs = -1 / 0
-         }
-         claim(OO) {
-           return !(OO - this.lastSendMs < 2e3) && (this.lastSendMs = OO, !0)
+       restore(DD) {
+         var JD;
+         const FD = this.current;
+         if (null === FD) return Promise.resolve(null);
+         if ((null === (JD = this.restoring) || void 0 === JD ? void 0 : JD.mine) === FD.mine) return this.restoring.done;
+         const kD = {
+           mine: FD.mine,
+           done: this.restoreLanded(FD, DD).finally((() => {
+             this.restoring === kD && (this.restoring = null)
+           }))
+         };
+         return this.restoring = kD, kD.done
+       }
+       async restoreLanded(DD, JD) {
+         const FD = () => this.landed !== DD.mine,
+           {
+ ... (14 more added lines; see GitHub link above)
```

#### 104. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1591-L1592` → after: `L3633-L3651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3633-L3651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L3633-L3651) · [Before (L1591-L1592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1591-L1592)

```diff
-         nextClaimMs() {
-           return this.lastSendMs + 2e3
+       }
+       stopped() {
+         return !0 === this.core.isStopped
+       }
+       async loadAndHandOver(DD, JD, FD, kD) {
+         let sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
+         if (this.stopped()) return null;
+         const UD = this.core.terrainTextureNames();
+         var xD;
+         if (0 === UD.length) return null === (xD = sD.onTaken) || void 0 === xD || xD.call(sD, null, new Set), !0;
+         let dD, pD;
+         try {
+           dD = await DD(), pD = await eD(UD, dD, JD.decode)
+         } catch (rD) {
+           return kD() ? null : (FD({
+             name: null,
+ ... (3 more added lines; see GitHub link above)
```

#### 105. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1594-L1600` → after: `L3653-L3692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3653-L3692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L3653-L3692) · [Before (L1594-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1594-L1600)

```diff
-       },
-       zO = (OO, yO, EO) => {
-         if (!OO.startsWith("/")) return [];
-         const kO = [];
-         for (let LO = yO.length - 1; LO >= 0 && kO.length < EO; LO--) {
-           const EO = yO[LO].trim();
-           EO.startsWith(OO) && EO !== OO && !kO.includes(EO) && kO.push(EO)
+         if (kD() || this.stopped()) return null;
+         for (const uD of pD.failures) FD(uD);
+         const zD = sD.allOrNothingExcept;
+         if (void 0 !== zD && pD.failures.some((DD => {
+             let {
+               name: JD
+             } = DD;
+             return null === JD || !zD.has(JD)
+           })) || !0 === JD.wholeAtlas && pD.failures.some((DD => {
+             let {
+               name: JD
+             } = DD;
+             return null === JD || null !== uD(JD)
+           }))) return !1;
+         const {
+           handOver: jD
+ ... (24 more added lines; see GitHub link above)
```

#### 106. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1605` → after: `L3698-L3701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3698-L3701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L3698-L3701) · [Before (L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1605)

```diff
-   11824: (OO, yO, EO) => {
+   41618: (DD, JD, FD) => {
+     function kD(DD) {
+       return "fetch" === DD || "timeout" === DD || "integrity" === DD ? "download" : "browser"
+     }
```

#### 107. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1607-L1608` → after: `L3703-L3710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3703-L3710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L3703-L3710) · [Before (L1607-L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1607-L1608)

```diff
-       c: () => dO,
-       g: () => BO
+       e: () => sD,
+       g: () => uD,
+       i: () => zD,
+       m: () => dD,
+       n: () => xD,
+       q: () => pD,
+       r: () => kD,
+       t: () => UD
```

#### 108. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1610-L1657` → after: `L3712-L3738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3712-L3738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L3712-L3738) · [Before (L1610-L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1610-L1657)

```diff
-     var kO = EO(21),
-       LO = EO(1611),
-       zO = EO(92);
-     const nO = {
-       blockMined: {
-         pattern: [18],
-         priority: 1,
-         minGapMs: 120
-       },
-       hitLanded: {
-         pattern: [20],
-         priority: 2,
-         minGapMs: 80
-       },
-       damageTaken: {
-         pattern: [45],
- ... (32 more removed lines; see GitHub link above)
+     const sD = "https://discord.gg/playbloxd";
+ 
+     function UD(DD, JD) {
+       return "download" === DD ? {
+         icon: "wifi",
+         title: "wasmScreens:downloadFailedTitle",
+         help: "wasmScreens:downloadFailedHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+       } : "memory" === DD || "noContext" === DD || "graphicsLost" === DD ? {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${DD}Title`,
+         help: `wasmUnsupported:${DD}Help${JD?"App":""}`,
+         helpValues: {},
+ ... (11 more added lines; see GitHub link above)
```

#### 109. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1659` → after: `L3740-L3773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3740-L3773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L3740-L3773) · [Before (L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1659)

```diff
-     };
+     }
+ 
+     function xD(DD, JD) {
+       return {
+         ...UD(DD, JD),
+         help: JD ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${DD}StillHelp`
+       }
+     }
+ 
+     function dD(DD) {
+       return {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${DD}Title`,
+         help: "wasmScreens:noContextHelp",
+         helpValues: {},
+         discordLink: !1,
+ ... (18 more added lines; see GitHub link above)
```

#### 110. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1662` → after: `L3776-L3784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3776-L3784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L3776-L3784) · [Before (L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1662)

```diff
-       return (0, zO.isMobile)() && "function" === typeof navigator.vibrate
+       return {
+         icon: "face-dizzy",
+         title: "wasmScreens:turnstilePageTitle",
+         help: "wasmScreens:turnstilePageHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:ok",
+         cancel: null
+       }
```

#### 111. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1664-L1666` → after: `L3786-L3797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3786-L3797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L3786-L3797) · [Before (L1664-L1666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1664-L1666)

```diff
-     const BO = new class {
-       constructor(OO) {
-         this.deps = OO, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
+ 
+     function zD(DD, JD, FD) {
+       return {
+         icon: "wifi",
+         title: "wasmScreens:disconnectedTitle",
+         help: FD ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
+         helpValues: {
+           reason: DD.reason
+         },
+         discordLink: null === DD.name,
+         confirm: JD ? "general:reconnect" : DD.requiresRefresh ? "general:reload" : "general:ok",
+         cancel: null
```

#### 112. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1668-L1683` → after: `L3799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L3799) · [Before (L1668-L1683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1668-L1683)

```diff
-       play(OO, yO) {
-         var EO;
-         if (!this.deps.enabled()) return;
-         const kO = nO[OO],
-           LO = null !== yO && void 0 !== yO ? yO : kO.pattern;
-         if (null === LO) return void console.warn("No vibration pattern for", OO);
-         const zO = this.deps.now();
-         zO - this.lastAnyAt < 40 && kO.priority < this.playingPriority || zO - (null !== (EO = this.lastAt.get(OO)) && void 0 !== EO ? EO : -1 / 0) < kO.minGapMs || zO < this.playingUntil && kO.priority < this.playingPriority || (this.lastAt.set(OO, zO), this.lastAnyAt = zO, this … [truncated]
-       }
-     }({
-       vibrate: OO => {
-         navigator.vibrate([...OO])
-       },
-       now: () => performance.now(),
-       enabled: () => dO() && kO.e.get("isTouchScreen") && kO.e.get("clientEscMenuOptions").vibration && !(0, LO.f)()
-     })
+     }
```

#### 113. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1685` → after: `L3801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L3801) · [Before (L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1685)

```diff
-   11721: (OO, yO, EO) => {
+   41496: (DD, JD, FD) => {
```

#### 114. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1687-L1688` → after: `L3803-L3804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3803-L3804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L3803-L3804) · [Before (L1687-L1688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1687-L1688)

```diff
-       e: () => zO,
-       h: () => LO
+       b: () => uD,
+       d: () => pD
```

#### 115. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1693` → after: `L3816-L3822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3816-L3822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L3816-L3822) · [Before (L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1693)

```diff
-       kO = performance.now()
+       if (null === dD) try {
+         DD = (0, kD.getBrowserName)(), JD = (0, kD.getBrowserVersion)(), FD = (0, kD.getOperatingSystem)(), sD = (0, kD.getOperatingSystemVersion)(), dD = `${DD.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===JD?"unknown":xD(JD)}-${FD}${void 0===sD?"":`_${xD(sD)}`}`
+       } catch (UD) {
+         console.warn("The user agent couldn't be read for its browser code", UD), dD = "unknown"
+       }
+       var DD, JD, FD, sD;
+       return dD
```

#### 116. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1697` → after: `L3826-L3867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3826-L3867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L3826-L3867) · [Before (L1697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1697)

```diff
-       return kO
+       let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
+       const JD = `WGPU-${uD()}`,
+         kD = (DD, kD) => {
+           const {
+             reason: xD,
+             message: dD
+           } = kD, uD = String(dD);
+           if ((0, sD.z)(xD, uD)) return;
+           const pD = {
+             pipeline: null !== DD && void 0 !== DD ? DD : "",
+             reason: String(xD),
+             browserMessage: uD
+           };
+           Promise.resolve().then((() => FD(41482))).then((DD => {
+             let {
+               reportCrash: FD
+ ... (26 more added lines; see GitHub link above)
```

#### 117. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1700` → after: `L3870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L3870) · [Before (L1700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1700)

```diff
-   11812: (OO, yO, EO) => {
+   9494: (DD, JD, FD) => {
```

#### 118. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1703-L1705` → after: `L3873-L3875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3873-L3875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L3873-L3875) · [Before (L1703-L1705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1703-L1705)

```diff
-       g: () => nO,
-       k: () => dO,
-       l: () => BO
+       d: () => VD,
+       f: () => ID,
+       j: () => qD
```

#### 119. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1707-L1709` → after: `L3877-L3894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3877-L3894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L3877-L3894) · [Before (L1707-L1709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1707-L1709)

```diff
-     var kO = EO(24);
-     const LO = "touchSprintChanged";
-     let zO = !0;
+     var kD = FD(5573);
+     const sD = 8,
+       UD = 3,
+       xD = 1,
+       dD = 2,
+       uD = 4,
+       pD = 8,
+       zD = 16,
+       jD = 32,
+       tD = 64,
+       eD = 128,
+       yD = 256,
+       hD = 512,
+       rD = 1024,
+       GD = 2048,
+       BD = 16384,
+ ... (2 more added lines; see GitHub link above)
```

#### 120. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1711` → after: `L3896-L3899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3896-L3899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L3896-L3899) · [Before (L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1711)

```diff
-     function nO() {
+     function fD(DD) {
+       if (!DD) return 0;
+       const JD = SD.indexOf(DD);
+       if (JD <= 0) throw new Error(`"${DD}" is not a shader pack hook function`);
```

#### 121. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1716` → after: `L3904-L3907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3904-L3907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L3904-L3907) · [Before (L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1716)

```diff
-       OO !== zO && (zO = OO, kO.l.Bh(LO, OO))
+       if (0 === DD) return null;
+       const JD = SD[DD];
+       if (void 0 === JD) throw new Error(`${DD} is not a shader pack hook function id`);
+       return JD
```

#### 122. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1719-L1720` → after: `L3910-L3989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3910-L3989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L3910-L3989) · [Before (L1719-L1720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1719-L1720)

```diff
-     function BO(OO, yO) {
-       return null !== OO && null !== yO && OO > yO
+     function qD(DD) {
+       const JD = kD.d.length;
+       return {
+         strict: DD >= JD,
+         program: kD.d[DD % JD]
+       }
+     }
+ 
+     function ID(DD) {
+       return Number(DD.strict) * kD.d.length + kD.d.indexOf(DD.program)
+     }
+ 
+     function cD(DD) {
+       return "" === DD ? [] : DD.split(" ")
+     }
+ 
+ ... (64 more added lines; see GitHub link above)
```

#### 123. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1723` → after: `L3992-L4087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3992-L4087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L3992-L4087) · [Before (L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1723)

```diff
-   11658: (OO, yO, EO) => {
+   41572: (DD, JD, FD) => {
+     FD.d(JD, {
+       A: () => xD,
+       D: () => LD,
+       E: () => rD,
+       F: () => GD,
+       G: () => BD,
+       d: () => sD,
+       h: () => kD,
+       i: () => hD,
+       l: () => eD,
+       m: () => SD,
+       p: () => zD,
+       s: () => jD,
+       t: () => UD,
+       u: () => pD,
+ ... (80 more added lines; see GitHub link above)
```

#### 124. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1725` → after: `L4089-L4092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4089-L4092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L4089-L4092) · [Before (L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1725)

```diff
-       return !OO.hidden && (yO || !OO.isRewardedAd)
+       const FD = new DataView(DD, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, hD),
+         [kD, sD, UD, xD, dD, uD] = yD;
+       FD.setFloat32(kD.offset, JD.seconds, !0), FD.setUint32(sD.offset, JD.lit ? 1 : 0, !0);
+       for (let pD = 0; pD < 3; pD++) FD.setInt32(UD.offset + 4 * pD, JD.renderOffset[pD], !0), FD.setFloat32(xD.offset + 4 * pD, JD.sunDirection[pD], !0), FD.setFloat32(dD.offset + 4 * pD, JD.eyePosition[pD], !0), FD.setFloat32(uD.offset + 4 * pD, JD.shadowDirection[pD], !0)
```

#### 125. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1729` → after: `L4096-L4108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4096-L4108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L4096-L4108) · [Before (L1729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1729)

```diff
-       return "object" === typeof OO ? OO.option : OO
+       const JD = new Uint32Array(Math.max(1, DD.length));
+       return DD.forEach(((DD, FD) => {
+         let {
+           id: kD,
+           rotation: sD
+         } = DD;
+         JD[FD] = 65535 & kD | (3 & sD) << 16
+       })), JD
+     }
+     const SD = {
+       off: 0,
+       strict: 1,
+       allow: 2
```

#### 126. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1733-L1739` → after: `L4122-L4126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4122-L4126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L4122-L4126) · [Before (L1733-L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1733-L1739)

```diff
-       var EO;
-       if ("dropdown" === (null === (EO = OO.userInput) || void 0 === EO ? void 0 : EO.type) && "object" === typeof OO.userInput.dropdownOptions[0]) {
-         for (const EO of OO.userInput.dropdownOptions)
-           if (LO(EO) === yO) return "object" === typeof EO ? EO.cost : OO.cost;
-         console.error("Didn't find matching option for dropdown item. Item:", OO, "input:", yO)
-       }
-       return OO.cost
+       return UD(DD, JD) ? `trap=alloc_failed ${JD} bytes` : `trap=${DD}`
+     }
+ 
+     function UD(DD, JD) {
+       return "unreachable" === DD && JD > 0
```

#### 127. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1743-L1745` → after: `L4130-L4149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4130-L4149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L4130-L4149) · [Before (L1743-L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1743-L1745)

```diff
-       var kO;
-       const LO = null !== (kO = EO.excludedPlayers) && void 0 !== kO ? kO : [yO];
-       return OO.filter((OO => !LO.includes(OO)))
+       const kD = function(DD) {
+         return DD instanceof WebAssembly.RuntimeError ? /unreachable/i.test(DD.message) ? "unreachable" : /out of bounds/i.test(DD.message) ? "out_of_bounds" : "runtime_error" : (DD instanceof RangeError || DD instanceof Error && "InternalError" === DD.name) && /call stack|recurs … [truncated]
+       }(DD);
+       if ("unreachable" !== kD) return {
+         kind: kD,
+         panic: null,
+         refusedBytes: 0
+       };
+       const sD = JD(),
+         UD = FD();
+       return {
+         kind: kD,
+         panic: UD > 0 ? null : sD,
+         refusedBytes: UD
+       }
+     }
+ ... (4 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/186.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/186.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f)

#### 1. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/186.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/186.js#L2)

```diff
- export const ids = [186, 279];
+ export const ids = [186];
```

#### 2. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L4-L702` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/186.js#L4) · [Before (L4-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/186.js#L4-L702)

```diff
-   40932: (OO, yO, EO) => {
-     EO.d(yO, {
-       e: () => bO,
-       i: () => tO,
-       m: () => wO
-     });
-     var kO = EO(1230),
-       LO = EO.n(kO),
-       zO = EO(4226),
-       nO = EO(40942),
-       dO = EO(40964),
-       BO = EO(1358),
-       HO = EO(40940),
-       QO = EO(40957),
-       hO = EO(1265);
- 
- ... (683 more removed lines; see GitHub link above)
+   9494: (DD, JD, FD) => {
```

#### 3. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L705` → after: `L7-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/186.js#L7-L9) · [Before (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/186.js#L705)

```diff
-       g: () => BO
+       d: () => VD,
+       f: () => ID,
+       j: () => qD
```

#### 4. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L707-L709` → after: `L11-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L11-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/186.js#L11-L238) · [Before (L707-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/186.js#L707-L709)

```diff
-     var kO = EO(21),
-       LO = EO(1611),
-       zO = EO(92);
+     var kD = FD(5573);
+     const sD = 8,
+       UD = 3,
+       xD = 1,
+       dD = 2,
+       uD = 4,
+       pD = 8,
+       zD = 16,
+       jD = 32,
+       tD = 64,
+       eD = 128,
+       yD = 256,
+       hD = 512,
+       rD = 1024,
+       GD = 2048,
+       BD = 16384,
+ ... (212 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L711-L780` → after: `L240-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L240-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/186.js#L240-L243) · [Before (L711-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/186.js#L711-L780)

```diff
-       blockMined: {
-         pattern: [18],
-         priority: 1,
-         minGapMs: 120
-       },
-       hitLanded: {
-         pattern: [20],
-         priority: 2,
-         minGapMs: 80
-       },
-       damageTaken: {
-         pattern: [45],
-         priority: 3,
-         minGapMs: 250
-       },
-       fishBite: {
- ... (54 more removed lines; see GitHub link above)
+       off: 0,
+       strict: 1,
+       allow: 2
+     }
```

#### 6. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L782-L792` → after: `L245-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L245-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/186.js#L245-L278) · [Before (L782-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/186.js#L782-L792)

```diff
-   37738: (OO, yO, EO) => {
-     function kO(OO, yO, EO) {
-       "x" === EO ? OO.scrollLeft = Math.min(yO.offsetLeft, Math.max(OO.scrollLeft, yO.offsetLeft + yO.offsetWidth - OO.clientWidth)) : OO.scrollTop = Math.min(yO.offsetTop, Math.max(OO.scrollTop, yO.offsetTop + yO.offsetHeight - OO.clientHeight))
-     }
-     EO.d(yO, {
-       b: () => kO
-     })
-   },
-   38300: (OO, yO, EO) => {
-     EO.d(yO, {
-       d: () => kO
+   55375: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       SHADER_PACK_BUILT_IN_PRESETS: () => sD.c,
+       SHADER_PACK_INPUTS_BINDING: () => xD.d,
+       SHADER_PACK_INPUTS_GROUP: () => xD.h,
+       SHADER_PACK_INPUTS_SIZE: () => xD.i,
+       SHADER_PACK_INPUTS_VAR: () => xD.l,
+       SHADER_PACK_MODES: () => xD.m,
+       SHADER_PACK_NOISE_BINDINGS: () => xD.p,
+       SHADER_PACK_NOISE_SIZE: () => xD.s,
+       SHADER_PACK_PROGRAMS: () => kD.d,
+       SHADER_PACK_SCENE_DEPTH_BINDING: () => xD.t,
+       SHADER_PACK_SKY_BINDINGS: () => xD.u,
+       SHADER_PACK_SUN_SHADOW_BINDINGS: () => xD.x,
+       SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => xD.y,
+       SHADER_PACK_TEXTURES_BINDING: () => xD.A,
+ ... (18 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L794-L797` → after: `L280-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L280-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/186.js#L280-L284) · [Before (L794-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/186.js#L794-L797)

```diff
-     const kO = 10
-   },
-   54350: () => {},
-   54343: () => {}
+     var kD = FD(5573),
+       sD = FD(5571),
+       UD = FD(9494),
+       xD = FD(41572)
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/187.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/187.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3)

#### 1. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L4` → after: `L4-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/187.js#L4-L64) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/187.js#L4)

```diff
-   9265: (OO, yO, EO) => {
+   38105: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       compilePagePack: () => zD,
+       prefetchCompiler: () => uD,
+       reconcileHint: () => pD
+     });
+     var kD = FD(9478),
+       sD = FD(9517),
+       UD = FD(5606),
+       xD = FD(9502),
+       dD = FD(9509);
+ 
+     function uD() {
+       (0, kD.loadPageShaderPackCompiler)()
+     }
+     async function pD() {
+ ... (45 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L6` → after: `L66-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L66-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/187.js#L66-L68) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/187.js#L6)

```diff
-       encodeBinaryMessageWithMetricsCookies: () => LO
+       d: () => zD,
+       h: () => eD,
+       l: () => jD
```

#### 3. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L8` → after: `L70-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L70-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/187.js#L70-L76) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/187.js#L8)

```diff
-     var kO = EO(3244);
+     var kD = FD(5564),
+       sD = FD(9509),
+       UD = FD(9517),
+       xD = FD(5606),
+       dD = FD(773);
+     const uD = 100,
+       pD = ["Not implemented as constant expression", "invalid `switch` case selector value"];
```

#### 4. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L11` → after: `L79-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L79-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/187.js#L79-L169) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/187.js#L11)

```diff
-       return kO.k.toBuffer(OO)
+       var JD;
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
+ ... (75 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/188.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/188.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071)

#### 1. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4-L8` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/188.js#L4-L7) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/188.js#L4-L8)

```diff
-   9290: (OO, yO, EO) => {
-     EO.r(yO), EO.d(yO, {
-       BloxdDiscordSDK: () => bO,
-       DiscordLoginCancelledError: () => wO,
-       discordPopupTimeoutMs: () => gO
+   43768: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => tD,
+       installListedShaderPack: () => jD
```

#### 2. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L10-L24` → after: `L9-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/188.js#L9-L26) · [Before (L10-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/188.js#L10-L24)

```diff
-     var kO = EO(685),
-       LO = EO(395),
-       zO = EO(1286),
-       nO = EO(1308),
-       dO = EO.n(nO),
-       BO = EO(1363),
-       HO = EO(32),
-       QO = EO(692),
-       hO = EO(2317),
-       VO = EO(1631),
-       tO = EO(1365);
-     const gO = 6e5;
-     class wO extends Error {
-       constructor() {
-         super(...arguments), this.name = zO.discordLoginCancelledErrorName
+     var kD = FD(7637),
+       sD = FD(5586),
+       UD = FD(1455),
+       xD = FD(9478),
+       dD = FD(5579),
+       uD = FD(5576),
+       pD = FD(9517),
+       zD = FD(9502);
+     async function jD(DD) {
+       const JD = await (0, xD.loadPageShaderPackCompiler)();
+       if (null === JD) return {
+         kind: "failed",
+         reason: "compiler"
+       };
+       const FD = await tD(DD, JD);
+       return "failed" === FD.kind ? FD : await (0, pD.saveShaderPack)(FD.stored, JD) ? ((0, uD.c)(), FD) : {
+ ... (2 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L27-L37` → after: `L29-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L29-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/188.js#L29-L82) · [Before (L27-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/188.js#L27-L37)

```diff
-     class bO {
-       constructor() {
-         this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirect … [truncated]
-         const OO = new URL(this.discordRedirectUrl).origin;
-         window.addEventListener("message", (yO => {
-           var EO;
-           if (yO.origin !== OO || "oauth_authentication_discord" !== (null === (EO = yO.data) || void 0 === EO ? void 0 : EO.type)) return;
-           if ("string" !== typeof yO.data.code || !yO.data.code) return void this.failPopup(new wO("Discord authentication was cancelled on Discord"));
-           const kO = this.popupWindowPromiseResolve;
-           this.resetPopupState(), null === kO || void 0 === kO || kO(yO.data.code)
-         }))
+     async function tD(DD, JD) {
+       const FD = await async function(DD) {
+         let {
+           packId: JD,
+           sourceHash: FD
+         } = DD;
+         try {
+           const DD = await fetch(`${UD.clientSideServerUrls.s3Url}/${(0,kD.S)(JD,FD)}`, {
+             headers: {
+               Accept: "application/json"
+             }
+           });
+           if (!DD.ok) return console.error(`Failed to download shader pack ${JD} (${DD.status})`), null;
+           const sD = await DD.json();
+           return "object" !== typeof sD || null === sD ? (console.error(`Shader pack ${JD}'s source isn't an object`), null) : sD
+         } catch (sD) {
+ ... (38 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L39-L139` → after: `L84-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L84-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/188.js#L84-L111) · [Before (L39-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/188.js#L39-L139)

```diff
-       resetPopupState() {
-         null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseRe … [truncated]
-       }
-       failPopup(OO) {
-         var yO;
-         const EO = this.popupWindowPromiseReject;
-         null === (yO = this.popupWindow) || void 0 === yO || yO.close(), this.resetPopupState(), null === EO || void 0 === EO || EO(OO)
-       }
-       openDiscordOAuthWindow() {
-         const OO = tO.e.discordClientID;
-         return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${OO}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${wi … [truncated]
-       }
-       async showDiscordAuthPrompt() {
-         return new Promise(((OO, yO) => {
-           VO.NotificationProvider.showPromptPopup({
-             title: "Discord Login Required",
- ... (85 more removed lines; see GitHub link above)
+     }
+   },
+   9502: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => zD,
+       h: () => eD,
+       l: () => jD
+     });
+     var kD = FD(5564),
+       sD = FD(9509),
+       UD = FD(9517),
+       xD = FD(5606),
+       dD = FD(773);
+     const uD = 100,
+       pD = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+ 
+ ... (12 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L143-L144` → after: `L115-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L115-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/188.js#L115-L191) · [Before (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/188.js#L143-L144)

```diff
-     function DO(OO) {
-       return OO instanceof kO.b && 435 === OO.httpCode && !(0, hO.d)(OO)
+     function jD(DD, JD, FD) {
+       let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, dD.p)();
+       return tD(DD, DD.rY(JD, (0, xD.shaderPackTextures)()), FD, kD)
+     }
+     async function tD(DD, JD, FD, sD) {
+       if (JD.errors.length > 0) return yD(DD, JD.errors, JD);
+       const UD = await
+       function(DD) {
+         return (0, dD.b)(DD, "validate the shader pack")
+       }(sD);
+       if (!UD) return null;
+       if (void 0 !== FD && (0, kD.r)(FD)) return yD(DD, [], JD);
+       const xD = await async function(DD) {
+         try {
+           return await DD.requestDevice()
+         } catch (JD) {
+ ... (61 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/189.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/189.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63)

#### 1. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4-L7` → after: `L4-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/189.js#L4-L23) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/189.js#L4-L7)

```diff
-   9303: (OO, yO, EO) => {
-     EO.d(yO, {
-       e: () => nO,
-       f: () => dO
+   9517: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       forgetOwnShaderPack: () => fD,
+       forgetShaderPackActiveHint: () => ED,
+       isOtherApiVersion: () => TD,
+       isShaderPackActive: () => VD,
+       loadOwnShaderPack: () => SD,
+       pageShaderPackValidationVersion: () => iD,
+       reconcileStoredShaderPackHint: () => KD,
+       removeShaderPack: () => CD,
+       removeShaderPackIf: () => ZD,
+       replaceShaderPack: () => qD,
+       restoreOwnShaderPack: () => LD,
+       saveShaderPack: () => GD,
+       saveShaderPackIfNone: () => nD,
+       shaderPackNeedsCheck: () => mD,
+ ... (4 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L9-L11` → after: `L25-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L25-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/189.js#L25-L34) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/189.js#L9-L11)

```diff
-     var kO = EO(92);
-     const LO = "AW-16469618203",
-       zO = !(0, kO.isMobileApp)();
+     var kD = FD(5586),
+       sD = FD(5579),
+       UD = FD(27),
+       xD = FD(5564),
+       dD = FD(1062),
+       uD = FD(5601),
+       pD = FD(5597),
+       zD = FD(5606);
+     const jD = "shaderPackOwn";
+     let tD = null;
```

#### 3. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L13-L14` → after: `L36-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L36-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/189.js#L36-L83) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/189.js#L13-L14)

```diff
-     function nO() {
-       zO && window.gtag("config", LO)
+     function eD(DD, JD, FD) {
+       return {
+         manifest: DD.manifest,
+         files: (0, kD.B)(DD.files),
+         validation: JD,
+         ...FD && {
+           listing: FD
+         }
+       }
+     }
+ 
+     function yD(DD) {
+       return Object.keys(DD.files).map((JD => ({
+         path: JD,
+         source: DD.files[JD]
+       })))
+ ... (32 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L18-L20` → after: `L87-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L87-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/189.js#L87-L89) · [Before (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/189.js#L18-L20)

```diff
-       zO && (window.gtag ? window.gtag("event", "conversion", {
-         send_to: `${LO}/ipUBCJKWoJUZEJvcqa09`
-       }) : console.error("window.gtag not defined"))
+       return rD((async () => {
+         await UD.d.removeItem(jD)
+       }))
```

#### 5. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L22-L51` → after: `L91-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L91-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/189.js#L91-L151) · [Before (L22-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/189.js#L22-L51)

```diff
-   },
-   9299: (OO, yO, EO) => {
-     EO.r(yO), EO.d(yO, {
-       BloxdFirebaseSdk: () => tO
-     });
-     var kO = EO(1118),
-       LO = EO(5509),
-       zO = EO(9303),
-       nO = EO(104),
-       dO = EO(92),
-       BO = EO(2096),
-       HO = EO(2614);
-     const QO = {
-       apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
-       authDomain: "bloxd-ee1aa.firebaseapp.com",
-       projectId: "bloxd-ee1aa",
- ... (14 more removed lines; see GitHub link above)
+ 
+     function nD(DD, JD) {
+       return rD((async () => null === await (0, pD.i)(!0) && ID(DD, JD)))
+     }
+ 
+     function qD(DD, JD, FD) {
+       return rD((async () => JSON.stringify(await (0, pD.i)()) === JSON.stringify(DD) && (null === JD ? (await cD(), !0) : ID(JD, FD))))
+     }
+     async function ID(DD, JD) {
+       const FD = await UD.d.setItem(pD.e, DD);
+       return FD && YD(DD, JD), FD
+     }
+     async function cD() {
+       await UD.d.removeItem(pD.e), (0, dD.h)(null)
+     }
+ 
+ ... (45 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L53-L180` → after: `L153-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L153-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/189.js#L153-L182) · [Before (L53-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/189.js#L53-L180)

```diff
-       static async setupInternal() {
-         const OO = await Promise.all([EO.e(325), EO.e(324)]).then((() => EO(42743))),
-           yO = await Promise.all([EO.e(325), EO.e(326)]).then((() => EO(42766))),
-           gO = await Promise.all([EO.e(325), EO.e(327)]).then((() => EO(42772))),
-           wO = OO.initializeApp({
-             ...QO,
-             measurementId: LO.bloxdGa4MeasurementId
-           });
-         (0, LO.setUpGtag)(), window.gtag("config", LO.bloxdGa4MeasurementId), (0, LO.markBloxdGa4Configured)(), (0, zO.e)();
-         const bO = yO.getAnalytics(wO),
-           DO = {
-             portal: nO.currentUrl.getSearchParam("portal") || "root",
-             loggedIn: !1
-           };
-         yO.setUserProperties(bO, DO);
-         const UO = gO.initializeAuth(wO, {
- ... (112 more removed lines; see GitHub link above)
+     }
+ 
+     function TD(DD) {
+       return !(0, sD.g)(DD.manifest.apiVersion)
+     }
+ 
+     function iD(DD) {
+       return tD ??= DD.VY((0, zD.shaderPackTextures)()), tD
+     }
+ 
+     function mD(DD, JD) {
+       var FD;
+       return (null === (FD = DD.validation) || void 0 === FD ? void 0 : FD.headerVersion) !== iD(JD)
+     }
+ 
+     function KD(DD) {
+ ... (14 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/190.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/190.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f)

#### 1. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/190.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/190.js#L4)

```diff
-   9305: (OO, yO, EO) => {
+   44731: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/190.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/190.js#L6)

```diff
-       BloxdDiscordActivitySdk: () => fO
+       ShaderPackCategory: () => TD
```

#### 3. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L8-L18` → after: `L8-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L8-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/190.js#L8-L32) · [Before (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/190.js#L8-L18)

```diff
-     var kO = EO(9314),
-       LO = EO(395),
-       zO = EO(692),
-       nO = EO(2158),
-       dO = EO(1611),
-       BO = EO(21),
-       HO = EO(1365),
-       QO = EO(111),
-       hO = EO(1358),
-       VO = EO(1400),
-       tO = EO(2871);
+     var kD = FD(66),
+       sD = FD(1862),
+       UD = FD(1447),
+       xD = FD(105),
+       dD = FD(9478),
+       uD = FD(987),
+       pD = FD(5576),
+       zD = FD(9517),
+       jD = FD(9502),
+       tD = FD(5597),
+       eD = FD(9509),
+       yD = FD(5601),
+       hD = FD(7630),
+       rD = FD(9526),
+       GD = FD(9546),
+       BD = FD(44740),
+ ... (9 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L20-L89` → after: `L34-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L34-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/190.js#L34-L66) · [Before (L20-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/190.js#L20-L89)

```diff
-         Minigames: "Playing",
-         Puzzle: "Solving",
-         Escape: "Escaping",
-         Parkour: "Parkouring",
-         "Cool Parkour": "Parkouring",
-         "Two Player Parkour": "Parkouring",
-         "Clutch Parkour": "Parkouring",
-         "Challenging Parkour": "Parkouring",
-         "Progressive Parkour": "Parkouring",
-         "Themed Parkour": "Parkouring",
-         Obby: "Parkouring",
-         Tower: "Climbing",
-         Roleplay: "Roleplaying",
-         Arena: "Battling",
-         Duels: "Duelling",
-         Shooting: "Shooting",
- ... (54 more removed lines; see GitHub link above)
+       none: "settings.shader_pack_preset.none",
+       low: "settings.shader_pack_preset.low",
+       high: "settings.shader_pack_preset.high",
+       ultra: "settings.shader_pack_preset.ultra",
+       custom: "settings.shader_pack_preset.custom"
+     };
+ 
+     function bD(DD) {
+       return null !== DD && void 0 === DD.preset ? DD : null
+     }
+ 
+     function TD(DD) {
+       var JD;
+       let {
+         setApplySettingsCallback: FD
+       } = DD;
+ ... (17 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L91-L102` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/190.js#L68-L69) · [Before (L91-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/190.js#L91-L102)

```diff
-     }
-     var DO = EO(225);
-     class UO {
-       constructor(OO, yO, EO) {
-         this.fetchCount = OO, this.subscribeToCount = yO, this.onChange = EO, this.count = null
-       }
-       async start() {
-         this.subscribeToCount((OO => {
-           this.set(OO)
-         })).catch((OO => {
-           console.error("Failed to follow the Discord Activity's participants:", OO)
-         }));
+       async function kJ(DD, JD) {
+         PD(!0), wD(DD), DJ(null), (0, yD.noteShaderPackChosen)();
```

#### 6. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L104-L105` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/190.js#L71) · [Before (L104-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/190.js#L104-L105)

```diff
-           const OO = await this.fetchCount();
-           null === this.count && (this.count = OO)
+           await JD()
```

#### 7. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L107` → after: `L73-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/190.js#L73-L75) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/190.js#L107)

```diff
-           console.error("Failed to get the Discord Activity's participants:", OO)
+           console.error("Failed to change the shader pack", FD), DJ(TD("shaderPack:unexpectedError"))
+         } finally {
+           PD(!1), wD(null)
```

#### 8. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L109-L150` → after: `L77-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L77-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/190.js#L77-L112) · [Before (L109-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/190.js#L109-L150)

```diff
-       }
-       getCount() {
-         return this.count
-       }
-       set(OO) {
-         OO !== this.count && (this.count = OO, this.onChange())
-       }
-     }
-     var RO = EO(2323);
-     class KO {
-       constructor(OO) {
-         this.discordSdk = OO
-       }
-       async getSkus() {
-         const {
-           skus: OO
- ... (26 more removed lines; see GitHub link above)
+       }(0, kD.useEffect)((() => {
+         let DD = !1;
+         return async function() {
+           const JD = (0, xD.hasUsableWebGpuAdapter)(),
+             [FD, kD] = await Promise.all([(0, tD.i)(), (0, zD.loadOwnShaderPack)()]);
+           if (DD) return;
+           KD(FD), YD(kD), OD(!0), PD(!1);
+           const sD = null !== FD ? (0, dD.loadPageShaderPackCompiler)() : null,
+             UD = await JD;
+           if (DD) return;
+           RD(UD), UD || (0, CD.i)().then((JD => {
+             DD || gD(JD)
+           }));
+           const uD = await sD;
+           if (DD) return;
+           if (ND(uD), null === FD || null === uD) return;
+ ... (20 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L152-L389` → after: `L114-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L114-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/190.js#L114-L259) · [Before (L152-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/190.js#L152-L389)

```diff
-         return await (0, RO.e)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", yO)), () => {
-           (0, RO.e)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", yO)).catch((OO => {
-             console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", OO)
-           }))
-         }
-       }
-     }
-     var cO = function(OO) {
-         return OO.APPLICATION_COMMANDS = "applications.commands", OO.IDENTIFY = "identify", OO.GUILDS = "guilds", OO.READ_DM_CHANNELS = "dm_channels.read", OO.WRITE_ACTIVITIES = "rpc.activities.write", OO
-       }(cO || {}),
-       FO = function(OO) {
-         return OO[OO.PLAYING = 0] = "PLAYING", OO
-       }(FO || {});
-     class fO {
-       constructor(OO) {
-         this.discordSdk = OO, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new UO((async () => {
- ... (222 more removed lines; see GitHub link above)
+       return (0, ZD.jsxs)("div", {
+         className: "ShaderPackCategory SettingsMenuRightInner",
+         children: [(0, ZD.jsx)("div", {
+           className: "ShaderPackIntro",
+           children: TD("shaderPack:intro")
+         }), (0, ZD.jsx)(BD.e, {
+           value: sJ,
+           onChange: function(DD) {
+             const JD = (0, fD.g)(mD);
+             DD !== JD && ("custom" === DD && null === ED || (0, qD.reportAnalyticsClick)({
+               id: VD[DD],
+               value: JD
+             }), "custom" !== DD ? function(DD) {
+               kJ(DD, (async () => {
+                 let JD = MD,
+                   FD = null;
+ ... (130 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/191.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/191.js` (133 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f)

#### 1. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L4)

```diff
-   9314: (OO, yO, EO) => {
+   12132: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L6-L32` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L6) · [Before (L6-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L6-L32)

```diff
-       b: () => lz,
-       e: () => SE,
-       h: () => bn,
-       l: () => WE
-     });
-     var kO = {};
-     EO.r(kO), EO.d(kO, {
-       c: () => qk,
-       i: () => Ik,
-       e: () => Nk,
-       j: () => vk,
-       n: () => Zk,
-       q: () => QL,
-       u: () => jk,
-       t: () => sk,
-       y: () => tL,
- ... (11 more removed lines; see GitHub link above)
+       b: () => dD
```

#### 3. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L34` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L8-L11) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L34)

```diff
-     var LO = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};
+     var kD = FD(18),
+       sD = FD(1447),
+       UD = FD(9546),
+       xD = FD(1349);
```

#### 4. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L37` → after: `L14-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L14-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L14-L32) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L37)

```diff
-       return OO && OO.__esModule && Object.prototype.hasOwnProperty.call(OO, "default") ? OO.default : OO
+       let {
+         note: JD
+       } = DD;
+       const {
+         t: FD
+       } = (0, sD.I)(), {
+         clientEscMenuOptions: dD
+       } = (0, kD.p)(["clientEscMenuOptions"]);
+       return (0, xD.jsx)(UD.d, {
+         label: FD("touchSettings:actionButtons"),
+         checked: dD.touchActionButtons,
+         onClick: DD => {
+           kD.e.setClientEscMenuOptions({
+             touchActionButtons: DD
+           })
+         },
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L39-L57` → after: `L34-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L34-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L34-L62) · [Before (L39-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L39-L57)

```diff
-     var nO, dO = {
-       exports: {}
-     };
-     var BO, HO, QO = (nO || (nO = 1, function(OO) {
-         var yO = Object.prototype.hasOwnProperty,
-           EO = "~";
- 
-         function kO() {}
- 
-         function LO(OO, yO, EO) {
-           this.bh = OO, this.context = yO, this.once = EO || !1
-         }
- 
-         function zO(OO, yO, kO, zO, nO) {
-           if ("function" !== typeof kO) throw new TypeError("The listener must be a function");
-           var dO = new LO(kO, zO || OO, nO),
- ... (3 more removed lines; see GitHub link above)
+   },
+   12112: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => bD,
+       e: () => VD
+     });
+     FD(12116);
+     var kD = FD(1447),
+       sD = FD(66),
+       UD = FD(2686),
+       xD = FD(2688),
+       dD = FD(1319),
+       uD = FD.n(dD),
+       pD = FD(1530),
+       zD = FD(1862),
+       jD = FD(18),
+ ... (13 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L59-L61` → after: `L64-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L64-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L64-L73) · [Before (L59-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L59-L61)

```diff
-         function nO(OO, yO) {
-           0 === --OO._eventsCount ? OO._events = new kO : delete OO._events[yO]
-         }
+     function cD() {
+       return (0, ID.jsxs)(ID.Fragment, {
+         children: [(0, ID.jsx)(qD.b, {}), (0, ID.jsxs)("div", {
+           className: "SettingBoxGroup",
+           children: [(0, ID.jsx)(fD.c, {}), (0, ID.jsx)(SD.d, {}), (0, ID.jsx)(LD.b, {}), (0, ID.jsx)(nD.b, {})]
+         })]
+       })
+     }
+     var CD = FD(12257),
+       ZD = FD(6573);
```

#### 7. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L63-L123` → after: `L75-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L75-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L75-L101) · [Before (L63-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L63-L123)

```diff
-         function dO() {
-           this._events = new kO, this._eventsCount = 0
-         }
-         Object.create && (kO.prototype = Object.create(null), (new kO).__proto__ || (EO = !1)), dO.prototype.eventNames = function() {
-           var OO, kO, LO = [];
-           if (0 === this._eventsCount) return LO;
-           for (kO in OO = this._events) yO.call(OO, kO) && LO.push(EO ? kO.slice(1) : kO);
-           return Object.getOwnPropertySymbols ? LO.concat(Object.getOwnPropertySymbols(OO)) : LO
-         }, dO.prototype.listeners = function(OO) {
-           var yO = EO ? EO + OO : OO,
-             kO = this._events[yO];
-           if (!kO) return [];
-           if (kO.bh) return [kO.bh];
-           for (var LO = 0, zO = kO.length, nO = new Array(zO); LO < zO; LO++) nO[LO] = kO[LO].bh;
-           return nO
-         }, dO.prototype.listenerCount = function(OO) {
- ... (45 more removed lines; see GitHub link above)
+     function VD() {
+       const {
+         t: DD
+       } = (0, kD.I)(), {
+         isTouchScreen: JD,
+         clientEscMenuOptions: FD,
+         gameState: xD
+       } = (0, jD.p)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), dD = (0, hD.n)("ezBridging"), uD = (0, hD.n)("ezTowering"), pD = "inGame" !== xD || !0 === dD, rD = "inGame" !== xD || !0 === uD, [, GD] = (0, sD.useReducer)((DD => DD + 1), 0), LD = (0, BD.e)(), [SD, fD … [truncated]
+       return (0, ID.jsxs)("div", {
+         className: "SettingsMenuRightInner",
+         children: [LD && (0, ID.jsxs)("div", {
+           className: "SettingBox SettingBoxWithButton",
+           children: [(0, ID.jsx)("div", {
+             children: DD("controller:settingsControlsNote")
+           }), (0, ID.jsx)(zD.X, {
+             onClick: () => {
+ ... (11 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L125-L138` → after: `L103-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L103-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L103-L112) · [Before (L125-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L125-L138)

```diff
-           return !0
-         }, dO.prototype.on = function(OO, yO, EO) {
-           return zO(this, OO, yO, EO, !1)
-         }, dO.prototype.once = function(OO, yO, EO) {
-           return zO(this, OO, yO, EO, !0)
-         }, dO.prototype.removeListener = function(OO, yO, kO, LO) {
-           var zO = EO ? EO + OO : OO;
-           if (!this._events[zO]) return this;
-           if (!yO) return nO(this, zO), this;
-           var dO = this._events[zO];
-           if (dO.bh) dO.bh !== yO || LO && !dO.once || kO && dO.context !== kO || nO(this, zO);
-           else {
-             for (var BO = 0, HO = [], QO = dO.length; BO < QO; BO++)(dO[BO].bh !== yO || LO && !dO[BO].once || kO && dO[BO].context !== kO) && HO.push(dO[BO]);
-             HO.length ? this._events[zO] = 1 === HO.length ? HO[0] : HO : nO(this, zO)
+         }), JD && (0, ID.jsx)(cD, {}), "mouseOnly" !== (0, eD.b)() && (0, ID.jsx)(yD.f, {
+           name: DD("settingsMenu:touchscreenSensitivity"),
+           min: 1,
+           max: 900,
+           step: 1,
+           initValue: FD.touchscreenSensitivity,
+           onChange: DD => {
+             jD.e.setClientEscMenuOptions({
+               touchscreenSensitivity: DD
+             })
```

#### 9. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L140-L176` → after: `L114-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L114-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L114-L193) · [Before (L140-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L140-L176)

```diff
-           return this
-         }, dO.prototype.nV = function(OO) {
-           var yO;
-           return OO ? (yO = EO ? EO + OO : OO, this._events[yO] && nO(this, yO)) : (this._events = new kO, this._eventsCount = 0), this
-         }, dO.prototype.off = dO.prototype.removeListener, dO.prototype.addListener = dO.prototype.on, dO.prefixed = EO, dO.EventEmitter = dO, OO.exports = dO
-       }(dO)), dO.exports),
-       hO = zO(QO);
-     ! function(OO) {
-       OO.assertEqual = OO => OO, OO.assertIs = function(OO) {}, OO.assertNever = function(OO) {
-         throw new Error
-       }, OO.arrayToEnum = OO => {
-         const yO = {};
-         for (const EO of OO) yO[EO] = EO;
-         return yO
-       }, OO.getValidEnumValues = yO => {
-         const EO = OO.objectKeys(yO).filter((OO => "number" !== typeof yO[yO[OO]])),
- ... (21 more removed lines; see GitHub link above)
+         }), !(0, tD.isMobile)() && (0, ID.jsx)(yD.f, {
+           name: DD("settingsMenu:mouseSensitivity"),
+           min: 1,
+           max: 200,
+           step: 1,
+           initValue: FD.mouseSensitivity,
+           onChange: DD => {
+             jD.e.setClientEscMenuOptions({
+               mouseSensitivity: DD
+             })
+           }
+         }), (0, ID.jsxs)("div", {
+           className: "SettingBoxGroup",
+           children: [pD && (0, ID.jsx)(yD.d, {
+             label: DD("settingsMenu:ezBridging"),
+             checked: FD.ezBridging,
+ ... (64 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L178-L223` → after: `L195-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L195-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L195-L212) · [Before (L178-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L178-L223)

```diff
-     }(HO || (HO = {}));
-     const VO = BO.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
-       tO = OO => {
-         switch (typeof OO) {
-           case "undefined":
-             return VO.undefined;
-           case "string":
-             return VO.string;
-           case "number":
-             return isNaN(OO) ? VO.nan : VO.number;
-           case "boolean":
-             return VO.boolean;
-           case "function":
-             return VO.function;
-           case "bigint":
-             return VO.bigint;
- ... (30 more removed lines; see GitHub link above)
+     }
+ 
+     function bD(DD) {
+       let {
+         title: JD,
+         defaultOpen: FD,
+         children: kD
+       } = DD;
+       const [UD, xD] = (0, sD.useState)(FD);
+       return (0, ID.jsxs)("div", {
+         className: uD()("ControlsSection", {
+           Collapsed: !UD
+         }),
+         children: [(0, ID.jsxs)("div", {
+           className: "ControlsSectionHeader",
+           "data-pad-focusable": !0,
+ ... (2 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L225-L270` → after: `L214-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L214-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L214-L225) · [Before (L225-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L225-L270)

```diff
-           kO = OO => {
-             for (const LO of OO.issues)
-               if ("invalid_union" === LO.code) LO.unionErrors.map(kO);
-               else if ("invalid_return_type" === LO.code) kO(LO.returnTypeError);
-             else if ("invalid_arguments" === LO.code) kO(LO.argumentsError);
-             else if (0 === LO.path.length) EO._errors.push(yO(LO));
-             else {
-               let OO = EO,
-                 kO = 0;
-               for (; kO < LO.path.length;) {
-                 const EO = LO.path[kO];
-                 kO === LO.path.length - 1 ? (OO[EO] = OO[EO] || {
-                   _errors: []
-                 }, OO[EO]._errors.push(yO(LO))) : OO[EO] = OO[EO] || {
-                   _errors: []
-                 }, OO = OO[EO], kO++
- ... (30 more removed lines; see GitHub link above)
+           children: [(0, ID.jsx)("div", {
+             className: "ControlsSectionTitle",
+             children: JD
+           }), (0, ID.jsx)("div", {
+             className: "ControlsSectionChevron",
+             children: "\u25be"
+           })]
+         }), UD && (0, ID.jsx)("div", {
+           className: "ControlsSectionRows",
+           children: kD
+         })]
+       })
```

#### 12. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L272-L329` → after: `L227-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L227-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L227-L408) · [Before (L272-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L272-L329)

```diff
-     wO.create = OO => new wO(OO);
-     const bO = (OO, yO) => {
-       let EO;
-       switch (OO.code) {
-         case gO.invalid_type:
-           EO = OO.received === VO.undefined ? "Required" : `Expected ${OO.expected}, received ${OO.received}`;
-           break;
-         case gO.invalid_literal:
-           EO = `Invalid literal value, expected ${JSON.stringify(OO.expected,BO.jsonStringifyReplacer)}`;
-           break;
-         case gO.unrecognized_keys:
-           EO = `Unrecognized key(s) in object: ${BO.joinValues(OO.keys,", ")}`;
-           break;
-         case gO.invalid_union:
-           EO = "Invalid input";
-           break;
- ... (42 more removed lines; see GitHub link above)
+ 
+     function TD(DD) {
+       let {
+         noaAction: JD,
+         forceUpdate: FD,
+         clashesWith: dD,
+         showPadGlyph: jD
+       } = DD;
+       const {
+         t: tD
+       } = (0, kD.I)(), eD = (0, GD.c)(JD), [yD, hD] = (0, sD.useState)(!1), [BD, LD] = (0, sD.useState)("controls:clickToEnterNewBinding"), [SD, fD] = (0, sD.useState)(null), [nD, qD] = (0, sD.useState)(null), cD = (0, sD.useRef)(null);
+       (0, sD.useEffect)((() => {
+         yD && cD.current && cD.current.focus()
+       }), [yD]);
+       const CD = UD.t[JD].filter((DD => xD.i[DD]));
+       let ZD = null;
+ ... (166 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L338-L362` → after: `L413-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L413-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L413-L489) · [Before (L338-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L338-L362)

```diff
-         data: yO,
-         path: EO,
-         errorMaps: kO,
-         issueData: LO
-       } = OO, zO = [...EO, ...LO.path || []], nO = {
-         ...LO,
-         path: zO
-       };
-       if (void 0 !== LO.message) return {
-         ...LO,
-         path: zO,
-         message: LO.message
-       };
-       let dO = "";
-       const BO = kO.filter((OO => !!OO)).slice().reverse();
-       for (const HO of BO) dO = HO(nO, {
- ... (9 more removed lines; see GitHub link above)
+         t: DD
+       } = (0, UD.I)(), {
+         joystickMode: JD,
+         touchSpeedCurve: FD,
+         autorun: pD,
+         jumpLock: zD,
+         touchEdgeGuard: jD
+       } = (0, sD.p)(["clientEscMenuOptions"]).clientEscMenuOptions;
+       return (0, dD.jsxs)(dD.Fragment, {
+         children: [(0, dD.jsx)(xD.e, {
+           label: DD("settingsMenu:joystick"),
+           options: kD.Bb.map((JD => ({
+             value: JD,
+             label: DD(uD[JD])
+           }))),
+           value: JD,
+ ... (61 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L364-L372` → after: `L491-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L491-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L491-L510) · [Before (L364-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L364-L372)

```diff
-     function KO(OO, yO) {
-       const EO = UO(),
-         kO = RO({
-           issueData: yO,
-           data: OO.data,
-           path: OO.path,
-           errorMaps: [OO.common.contextualErrorMap, OO.schemaErrorMap, EO, EO === bO ? void 0 : bO].filter((OO => !!OO))
-         });
-       OO.common.issues.push(kO)
+     function yD() {
+       const {
+         t: DD
+       } = (0, dD.I)(), JD = (0, UD.o)(), FD = xD.g.filter((DD => void 0 !== JD[DD])).length;
+       return (0, eD.jsx)("div", {
+         className: "ControlsContainer QuickChatPhrasesSection",
+         children: (0, eD.jsxs)(tD.c, {
+           title: DD("quickChat:settingsTitle"),
+           defaultOpen: !1,
+           children: [xD.g.map(((DD, FD) => (0, eD.jsx)(hD, {
+             phraseKey: DD,
+             number: FD + 1,
+             custom: JD[DD]
+           }, DD))), FD > 1 && (0, eD.jsx)(zD.S, {
+             className: "QuickChatPhrasesResetAll",
+             onClick: UD.g,
+ ... (4 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L374-L392` → after: `L512-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L512-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L512-L526) · [Before (L374-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L374-L392)

```diff
-     class cO {
-       constructor() {
-         this.value = "valid"
-       }
-       Rm() {
-         "valid" === this.value && (this.value = "Rm")
-       }
-       abort() {
-         "aborted" !== this.value && (this.value = "aborted")
-       }
-       static mergeArray(OO, yO) {
-         const EO = [];
-         for (const kO of yO) {
-           if ("aborted" === kO.status) return FO;
-           "Rm" === kO.status && OO.Rm(), EO.push(kO.value)
-         }
- ... (3 more removed lines; see GitHub link above)
+ 
+     function hD(DD) {
+       let {
+         phraseKey: JD,
+         number: FD,
+         custom: xD
+       } = DD;
+       const {
+         t: tD
+       } = (0, dD.I)(), yD = tD(JD), hD = null !== xD && void 0 !== xD ? xD : yD, rD = (0, sD.useRef)(null);
+       return (0, sD.useEffect)((() => {
+         const DD = rD.current;
+         return () => {
+           var FD;
+           DD && (null !== (FD = (0, UD.c)()[JD]) && void 0 !== FD ? FD : yD) === hD && (0, UD.m)(JD, DD.value, yD)
```

#### 16. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L394-L402` → after: `L528-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L528-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L528-L560) · [Before (L394-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L394-L402)

```diff
-       }
-       static async mergeObjectAsync(OO, yO) {
-         const EO = [];
-         for (const kO of yO) {
-           const OO = await kO.key,
-             yO = await kO.value;
-           EO.push({
-             key: OO,
-             value: yO
+       }), [JD, yD, hD]), (0, eD.jsxs)(pD.e, {
+         level: 3,
+         surface: "panel",
+         className: "ControlRow QuickChatPhraseRow",
+         "data-replay-mask-input": !0,
+         children: [(0, eD.jsx)(jD.b, {
+           domRef: rD,
+           className: "QuickChatPhraseInput",
+           defaultValue: hD,
+           maxLength: kD.fd,
+           ariaLabel: tD("quickChat:phraseNumber", {
+             number: FD
+           }),
+           onEnter: () => {
+             var DD;
+             null === (DD = rD.current) || void 0 === DD || DD.blur()
+ ... (17 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L404-L422` → after: `L562-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L562-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L562-L563) · [Before (L404-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L404-L422)

```diff
-         }
-         return cO.mergeObjectSync(OO, EO)
-       }
-       static mergeObjectSync(OO, yO) {
-         const EO = {};
-         for (const kO of yO) {
-           const {
-             key: yO,
-             value: LO
-           } = kO;
-           if ("aborted" === yO.status) return FO;
-           if ("aborted" === LO.status) return FO;
-           "Rm" === yO.status && OO.Rm(), "Rm" === LO.status && OO.Rm(), "__proto__" === yO.value || "undefined" === typeof LO.value && !kO.alwaysSet || (EO[yO.value] = LO.value)
-         }
-         return {
-           status: OO.value,
- ... (3 more removed lines; see GitHub link above)
+         })]
+       })
```

#### 18. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L424-L438` → after: `L565-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L565-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L565-L572) · [Before (L424-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L424-L438)

```diff
-     const FO = Object.freeze({
-         status: "aborted"
-       }),
-       fO = OO => ({
-         status: "Rm",
-         value: OO
-       }),
-       GO = OO => ({
-         status: "valid",
-         value: OO
-       }),
-       ZO = OO => "aborted" === OO.status,
-       vO = OO => "Rm" === OO.status,
-       JO = OO => "valid" === OO.status,
-       pO = OO => "undefined" !== typeof Promise && OO instanceof Promise;
+   },
+   12248: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => xD
+     });
+     var kD = FD(1319),
+       sD = FD.n(kD),
+       UD = FD(1349);
```

#### 19. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L440-L442` → after: `L574-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L574-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L574-L626) · [Before (L440-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L440-L442)

```diff
-     function mO(OO, yO, EO, kO) {
-       if ("function" === typeof yO ? OO !== yO || !kO : !yO.has(OO)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
-       return yO.get(OO)
+     function xD(DD) {
+       let {
+         label: JD,
+         value: FD,
+         swatches: kD,
+         customLabel: xD,
+         onChange: dD
+       } = DD;
+       const uD = !kD.some((DD => DD.colour === FD));
+       return (0, UD.jsxs)("div", {
+         className: "SettingBox SettingsColourRow",
+         children: [(0, UD.jsx)("div", {
+           className: "SliderText",
+           children: JD
+         }), (0, UD.jsxs)("div", {
+           className: "SettingsSwatches",
+ ... (37 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L445-L447` → after: `L649-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L649-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L649-L693) · [Before (L445-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L445-L447)

```diff
-     function jO(OO, yO, EO, kO, LO) {
-       if ("function" === typeof yO ? OO !== yO || !LO : !yO.has(OO)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
-       return yO.set(OO, EO), EO
+     function hD(DD) {
+       let {
+         label: JD,
+         onClick: FD,
+         checked: kD,
+         circleInfoText: sD,
+         className: dD,
+         disabled: uD,
+         note: zD
+       } = DD;
+       return (0, yD.jsxs)("div", {
+         "aria-disabled": uD || void 0,
+         "data-pad-focusable": !0,
+         className: pD()("SettingBox CheckboxContainer", {
+           [dD]: dD,
+           SettingBoxDisabled: uD
+ ... (29 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L449-L462` → after: `L695-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L695-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L695-L768) · [Before (L449-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L449-L462)

```diff
-     var sO, oO, iO;
-     "function" === typeof SuppressedError && SuppressedError,
-       function(OO) {
-         OO.errToObj = OO => "string" === typeof OO ? {
-           message: OO
-         } : OO || {}, OO.toString = OO => "string" === typeof OO ? OO : null === OO || void 0 === OO ? void 0 : OO.message
-       }(sO || (sO = {}));
-     class lO {
-       constructor(OO, yO, EO, kO) {
-         this._cachedPath = [], this.parent = OO, this.data = yO, this._path = EO, this._key = kO
-       }
-       get path() {
-         return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
-       }
+ 
+     function rD(DD) {
+       let {
+         name: JD,
+         onChange: FD,
+         min: sD,
+         max: UD,
+         step: dD,
+         initValue: uD,
+         circleInfoText: zD,
+         format: jD,
+         formatLabel: tD = jD,
+         className: eD,
+         padStep: hD,
+         disabled: rD = !1,
+         selectableMax: GD,
+ ... (58 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L464-L478` → after: `L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L770) · [Before (L464-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L464-L478)

```diff
-     const TO = (OO, yO) => {
-       if (JO(yO)) return {
-         success: !0,
-         data: yO.value
-       };
-       if (!OO.common.issues.length) throw new Error("Validation failed but no issues detected.");
-       return {
-         success: !1,
-         get error() {
-           if (this._error) return this._error;
-           const yO = new wO(OO.common.issues);
-           return this._error = yO, this._error
-         }
-       }
-     };
+     const GD = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);
```

#### 23. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L481-L486` → after: `L773-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L773-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L773-L794) · [Before (L481-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L481-L486)

```diff
-       if (!OO) return {};
-       const {
-         errorMap: yO,
-         invalid_type_error: EO,
-         required_error: kO,
-         description: LO
+       var JD;
+       return (null !== (JD = String(DD).split(".")[1]) && void 0 !== JD ? JD : "").length
+     }
+ 
+     function LD(DD) {
+       let {
+         value: JD,
+         min: FD,
+         max: UD,
+         step: xD,
+         onChange: dD,
+         orientation: uD,
+         reverse: pD,
+         setIsChanging: zD,
+         tooltip: jD,
+         labels: hD,
+ ... (6 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L488-L507` → after: `L796-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L796-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L796-L811) · [Before (L488-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L488-L507)

```diff
-       if (yO && (EO || kO)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
-       if (yO) return {
-         errorMap: yO,
-         description: LO
-       };
-       return {
-         errorMap: (yO, LO) => {
-           var zO, nO;
-           const {
-             message: dO
-           } = OO;
-           return "invalid_enum_value" === yO.code ? {
-             message: null !== dO && void 0 !== dO ? dO : LO.defaultError
-           } : "undefined" === typeof LO.data ? {
-             message: null !== (zO = null !== dO && void 0 !== dO ? dO : kO) && void 0 !== zO ? zO : LO.defaultError
-           } : "invalid_type" !== yO.code ? {
- ... (4 more removed lines; see GitHub link above)
+       const ID = (0, kD.useRef)(null),
+         cD = (0, kD.useRef)(null);
+       (0, kD.useLayoutEffect)((() => {
+         var DD, JD, FD;
+         const kD = null !== (DD = null === (JD = ID.current) || void 0 === JD ? void 0 : JD.querySelector(".rangeslider")) && void 0 !== DD ? DD : null;
+         null === kD || void 0 === kD || kD.setAttribute("data-pad-slider", ""), null === kD || void 0 === kD || kD.setAttribute("data-pad-focusable", ""), null === kD || void 0 === kD || null === (FD = kD.querySelector(".rangeslider__handle")) || void 0 === FD || FD.setAttribute( … [truncated]
+       }), []), (0, kD.useLayoutEffect)((() => {
+         var DD, JD;
+         qD ? null === (DD = cD.current) || void 0 === DD || DD.setAttribute("aria-disabled", "true") : null === (JD = cD.current) || void 0 === JD || JD.removeAttribute("aria-disabled")
+       }), [qD]);
+       const CD = Math.max(BD(xD), BD(FD)),
+         ZD = DD => {
+           if (DD >= UD) return UD;
+           if (DD <= FD) return FD;
+           const JD = Number((Math.round((DD - FD) / xD) * xD + FD).toFixed(CD));
+           return Math.min(UD, Math.max(FD, JD))
```

#### 25. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L509-L542` → after: `L813-L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L813-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L813-L822) · [Before (L509-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L509-L542)

```diff
-         description: LO
-       }
-     }
-     class qO {
-       constructor(OO) {
-         this.spa = this.safeParseAsync, this._def = OO, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine  … [truncated]
-       }
-       get description() {
-         return this._def.description
-       }
-       _getType(OO) {
-         return tO(OO.data)
-       }
-       _getOrReturnCtx(OO, yO) {
-         return yO || {
-           common: OO.parent.common,
- ... (18 more removed lines; see GitHub link above)
+         VD = (0, kD.useRef)(fD);
+       VD.current = fD, (0, kD.useEffect)((() => {
+         const DD = ID.current;
+         if (!DD) return;
+         const JD = DD => {
+           var JD;
+           GD.has(DD.key) && (null === (JD = VD.current) || void 0 === JD || JD.call(VD))
+         };
+         return DD.addEventListener("keyup", JD), () => {
+           DD.removeEventListener("keyup", JD)
```

#### 26. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L544-L571` → after: `L824-L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L824-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L824-L834) · [Before (L544-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L544-L571)

```diff
-       }
-       _parseSync(OO) {
-         const yO = this._parse(OO);
-         if (pO(yO)) throw new Error("Synchronous parse encountered promise.");
-         return yO
-       }
-       _parseAsync(OO) {
-         const yO = this._parse(OO);
-         return Promise.resolve(yO)
-       }
-       parse(OO, yO) {
-         const EO = this.safeParse(OO, yO);
-         if (EO.success) return EO.data;
-         throw EO.error
-       }
-       safeParse(OO, yO) {
- ... (12 more removed lines; see GitHub link above)
+       }), []);
+       const bD = (0, kD.useRef)(null),
+         TD = (0, kD.useRef)((() => {}));
+       TD.current = () => {
+         null === zD || void 0 === zD || zD(!1), null === fD || void 0 === fD || fD()
+       }, (0, kD.useLayoutEffect)((() => {
+         const DD = bD.current,
+           JD = ID.current;
+         let FD = !1;
+         const kD = () => {
+             DD.state.active && DD.handleEnd()
```

#### 27. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L573-L596` → after: `L836-L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L836-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L836-L837) · [Before (L573-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L573-L596)

```diff
-           LO = this._parseSync({
-             data: OO,
-             path: kO.path,
-             parent: kO
-           });
-         return TO(kO, LO)
-       }
-       async parseAsync(OO, yO) {
-         const EO = await this.safeParseAsync(OO, yO);
-         if (EO.success) return EO.data;
-         throw EO.error
-       }
-       async safeParseAsync(OO, yO) {
-         const EO = {
-             common: {
-               issues: [],
- ... (8 more removed lines; see GitHub link above)
+           sD = DD => {
+             FD = Array.from(DD.touches).some((DD => DD.target instanceof Node && JD.contains(DD.target))), "touchcancel" !== DD.type || FD || kD()
```

#### 28. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L598-L663` → after: `L839-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L839-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L839-L894) · [Before (L598-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L598-L663)

```diff
-           kO = this._parse({
-             data: OO,
-             path: EO.path,
-             parent: EO
-           }),
-           LO = await (pO(kO) ? kO : Promise.resolve(kO));
-         return TO(EO, LO)
-       }
-       refine(OO, yO) {
-         const EO = OO => "string" === typeof yO || "undefined" === typeof yO ? {
-           message: yO
-         } : "function" === typeof yO ? yO(OO) : yO;
-         return this._refinement(((yO, kO) => {
-           const LO = OO(yO),
-             zO = () => kO.addIssue({
-               code: gO.custom,
- ... (50 more removed lines; see GitHub link above)
+           UD = () => {
+             FD || document.hasFocus() || kD()
+           },
+           xD = DD => {
+             FD || DD.buttons !== 1 << [0, 2, 1][DD.button] || kD()
+           };
+         return JD.addEventListener("touchstart", sD, !0), JD.addEventListener("touchend", sD, !0), JD.addEventListener("touchcancel", sD, !0), window.addEventListener("blur", UD), document.addEventListener("mousedown", xD, !0), () => {
+           JD.removeEventListener("touchstart", sD, !0), JD.removeEventListener("touchend", sD, !0), JD.removeEventListener("touchcancel", sD, !0), window.removeEventListener("blur", UD), document.removeEventListener("mousedown", xD, !0), document.removeEventListener("mousemove",  … [truncated]
+         }
+       }), []);
+       const iD = (0, kD.useRef)(!1);
+       return (0, tD.h)(cD, {
+         adjust: DD => {
+           if (qD) return;
+           const kD = null !== nD && void 0 !== nD ? nD : Math.max(xD, Math.round((UD - FD) / 20 / xD) * xD),
+             sD = ZD(JD + DD * kD * (pD ? -1 : 1));
+ ... (40 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L666-L708` → after: `L897-L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L897-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L897-L908) · [Before (L666-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L666-L708)

```diff
-       }
-       default (OO) {
-         const yO = "function" === typeof OO ? OO : () => OO;
-         return new qy({
-           ...uO(this._def),
-           innerType: this,
-           defaultValue: yO,
-           typeName: ry.ZodDefault
-         })
-       }
-       brand() {
-         return new Yy({
-           typeName: ry.ZodBranded,
-           type: this,
-           ...uO(this._def)
-         })
- ... (27 more removed lines; see GitHub link above)
+       })
+     }
+     async function SD() {
+       const DD = zD.NotificationProvider.showPromptPopup({
+         title: "settingsMenu:reloadPagePopupTitle",
+         subtitle: "settingsMenu:reloadPagePopupSubtitle",
+         confirmText: "settingsMenu:reloadPagePopupConfirm",
+         confirmTooltip: "",
+         cancelText: "general:cancel",
+         cancelTooltip: ""
+       });
+       !0 === await DD.getResult() && (0, jD.reloadBloxd)()
```

#### 30. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L725-L726` → after: `L912-L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L912-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L912-L933) · [Before (L725-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L725-L726)

```diff
-       let yO = "([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";
-       return OO.precision ? yO = `${yO}\\.\\d{${OO.precision}}` : null == OO.precision && (yO = `${yO}(\\.\\d+)?`), yO
+       let {
+         label: JD,
+         options: FD,
+         value: kD,
+         onChange: sD,
+         circleInfoText: UD
+       } = DD;
+       return (0, yD.jsxs)("div", {
+         className: "SettingBox SegmentedSettingRow",
+         children: [(0, yD.jsxs)("div", {
+           className: "SliderText",
+           children: [JD, UD && (0, yD.jsx)(xD.c, {
+             className: "SettingsTextInputCircleInfo",
+             hoverInfo: UD
+           })]
+         }), (0, yD.jsx)(dD.c, {
+ ... (6 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L729-L732` → after: `L950-L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L950-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L950-L966) · [Before (L729-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L729-L732)

```diff
-     function Oy(OO) {
-       let yO = `${eO}T${MO(OO)}`;
-       const EO = [];
-       return EO.push(OO.local ? "Z?" : "Z"), OO.offset && EO.push("([+-]\\d{2}:?\\d{2})"), yO = `${yO}(${EO.join("|")})`, new RegExp(`^${yO}$`)
+     function tD() {
+       const {
+         t: DD
+       } = (0, UD.I)(), {
+         gameState: JD
+       } = (0, sD.p)(["gameState"]), FD = (0, xD.k)((0, pD.n)("runningSpeed"), (0, pD.n)("walkingSpeed")), tD = !(0, dD.p)((0, uD.d)().hudElements, "sprint");
+       return "inGame" !== JD || FD ? (0, jD.jsx)(zD.d, {
+         label: DD("touchSettings:sprintKey"),
+         checked: tD,
+         onClick: DD => {
+           (0, dD.O)("sprint", !DD), (0, kD.reportAnalyticsClick)({
+             id: "touch_settings.sprint_key",
+             value: DD ? "show" : "hide"
+           })
+         },
+         circleInfoText: DD("touchSettings:sprintKeyInfo")
+ ... (1 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L735-L736` → after: `L979-L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L979-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L979-L994) · [Before (L735-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L735-L736)

```diff
-     function yy(OO, yO) {
-       return !("v4" !== yO && yO || !rO.test(OO)) || !("v6" !== yO && yO || !WO.test(OO))
+     function uD() {
+       const {
+         t: DD
+       } = (0, UD.I)(), {
+         clientEscMenuOptions: JD
+       } = (0, kD.p)(["clientEscMenuOptions"]);
+       return (0, sD.d)() ? (0, dD.jsx)(xD.d, {
+         label: DD("settingsMenu:vibration"),
+         checked: JD.vibration,
+         onClick: DD => {
+           kD.e.setClientEscMenuOptions({
+             vibration: DD
+           })
+         },
+         circleInfoText: DD("settingsMenu:vibrationInfo")
+       }) : null
```

#### 33. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L738-L1056` → after: `L996-L1056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L996-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L996-L1056) · [Before (L738-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L738-L1056)

```diff
-     class Ey extends qO {
-       _parse(OO) {
-         this._def.coerce && (OO.data = String(OO.data));
-         if (this._getType(OO) !== VO.string) {
-           const yO = this._getOrReturnCtx(OO);
-           return KO(yO, {
-             code: gO.invalid_type,
-             expected: VO.string,
-             received: yO.parsedType
-           }), FO
-         }
-         const yO = new cO;
-         let EO;
-         for (const LO of this._def.checks)
-           if ("min" === LO.kind) OO.data.length < LO.value && (EO = this._getOrReturnCtx(OO, EO), KO(EO, {
-             code: gO.too_small,
- ... (303 more removed lines; see GitHub link above)
+   },
+   12172: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => oF,
+       b: () => vF
+     });
+     var kD = FD(66),
+       sD = FD(1902),
+       UD = FD(18),
+       xD = FD(1447),
+       dD = FD(1748),
+       uD = FD(9546),
+       pD = FD(12179),
+       zD = FD(1862),
+       jD = FD(1319),
+       tD = FD.n(jD),
+ ... (45 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1058-L1067` → after: `L1058-L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1058-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L1058-L1093) · [Before (L1058-L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L1058-L1067)

```diff
-       }
-       nonempty(OO) {
-         return this.min(1, sO.errToObj(OO))
-       }
-       trim() {
-         return new Ey({
-           ...this._def,
-           checks: [...this._def.checks, {
-             kind: "trim"
-           }]
+       })
+     }
+ 
+     function SD(DD) {
+       let {
+         id: JD,
+         elements: FD,
+         actionButtons: kD,
+         keyNames: sD,
+         className: UD,
+         keepPlace: dD,
+         onlyWhenMoved: uD,
+         locked: pD,
+         onReset: jD
+       } = DD;
+       const {
+ ... (20 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1069-L1075` → after: `L1095-L1127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1095-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L1095-L1127) · [Before (L1069-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L1069-L1075)

```diff
-       }
-       toLowerCase() {
-         return new Ey({
-           ...this._def,
-           checks: [...this._def.checks, {
-             kind: "toLowerCase"
-           }]
+       })
+     }
+ 
+     function fD(DD) {
+       let {
+         id: JD,
+         actionButtons: FD,
+         keyNames: kD,
+         className: sD,
+         keepPlace: UD,
+         locked: dD,
+         lockable: uD,
+         onLocked: pD
+       } = DD;
+       const {
+         t: jD
+ ... (17 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1077-L1083` → after: `L1129-L1159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1129-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L1129-L1159) · [Before (L1077-L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L1077-L1083)

```diff
-       }
-       toUpperCase() {
-         return new Ey({
-           ...this._def,
-           checks: [...this._def.checks, {
-             kind: "toUpperCase"
-           }]
+       }) : (0, GD.jsx)(BD, {
+         className: sD,
+         keepPlace: UD
+       })
+     }
+ 
+     function nD(DD) {
+       let {
+         className: JD,
+         open: FD,
+         name: kD,
+         onToggle: sD
+       } = DD;
+       const {
+         t: UD
+       } = (0, xD.I)();
+ ... (15 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1085-L1137` → after: `L1161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L1161) · [Before (L1085-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L1085-L1137)

```diff
-       }
-       get isDatetime() {
-         return !!this._def.checks.find((OO => "datetime" === OO.kind))
-       }
-       get isDate() {
-         return !!this._def.checks.find((OO => "date" === OO.kind))
-       }
-       get isTime() {
-         return !!this._def.checks.find((OO => "time" === OO.kind))
-       }
-       get isDuration() {
-         return !!this._def.checks.find((OO => "duration" === OO.kind))
-       }
-       get isEmail() {
-         return !!this._def.checks.find((OO => "email" === OO.kind))
-       }
- ... (37 more removed lines; see GitHub link above)
+       })
```

#### 38. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1148-L1152` → after: `L1166-L1205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1166-L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L1166-L1205) · [Before (L1148-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L1148-L1152)

```diff
-       return new Ey({
-         checks: [],
-         typeName: ry.ZodString,
-         coerce: null !== (yO = null === OO || void 0 === OO ? void 0 : OO.coerce) && void 0 !== yO && yO,
-         ...uO(OO)
+       DD.contains(document.activeElement) && JD.focus({
+         preventScroll: !0
+       }), null === (FD = (0, eD.g)()) || void 0 === FD || FD.handOverPadFocus(DD, JD)
+     }
+ 
+     function ID(DD) {
+       const JD = DD.closest("[data-hud-row]"),
+         FD = null === JD || void 0 === JD ? void 0 : JD.querySelector(".HudElementRowName");
+       return !(!JD || !FD) && (qD(JD, FD), !0)
+     }
+     const cD = "button:not(:disabled), [role=button]:not([aria-disabled='true'])";
+ 
+     function CD(DD, JD) {
+       return "joystick" === DD && !JD
+     }
+ 
+ ... (24 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1325-L1329` → after: `L1208-L1223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1208-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L1208-L1223) · [Before (L1325-L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L1325-L1329)

```diff
-     Ly.create = OO => new Ly({
-       checks: [],
-       typeName: ry.ZodNumber,
-       coerce: (null === OO || void 0 === OO ? void 0 : OO.coerce) || !1,
-       ...uO(OO)
+     var VD = FD(84),
+       bD = FD(1536),
+       TD = FD(1530),
+       iD = FD(4812),
+       mD = FD(4150),
+       KD = FD(5516),
+       ED = FD(12192),
+       YD = FD(12201),
+       MD = FD(4252),
+       ND = FD(4261),
+       aD = FD(5913),
+       RD = FD(105),
+       HD = FD(424),
+       oD = FD(12208);
+     const gD = DD => ({
+       [hD.f]: DD
```

#### 40. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1331-L1432` → after: `L1225-L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1225-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L1225-L1274) · [Before (L1331-L1432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L1331-L1432)

```diff
-     class zy extends qO {
-       constructor() {
-         super(...arguments), this.min = this.gte, this.max = this.lte
-       }
-       _parse(OO) {
-         this._def.coerce && (OO.data = BigInt(OO.data));
-         if (this._getType(OO) !== VO.bigint) {
-           const yO = this._getOrReturnCtx(OO);
-           return KO(yO, {
-             code: gO.invalid_type,
-             expected: VO.bigint,
-             received: yO.parsedType
-           }), FO
-         }
-         let yO;
-         const EO = new cO;
- ... (86 more removed lines; see GitHub link above)
+ 
+     function vD(DD) {
+       let {
+         id: JD,
+         slot: FD,
+         icon: sD,
+         label: UD,
+         hidden: xD,
+         className: dD,
+         face: uD
+       } = DD;
+       const pD = (0, kD.useRef)(null);
+       return (0, kD.useLayoutEffect)((() => {
+         uD && pD.current && (0, oD.k)(pD.current, uD)
+       }), [uD]), (0, GD.jsxs)("div", {
+         className: tD()("TouchKeyHit", `TouchSlot${FD}`, dD, {
+ ... (34 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1434-L1439` → after: `L1276-L1312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1276-L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L1276-L1312) · [Before (L1434-L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L1434-L1439)

```diff
-       }
-       multipleOf(OO, yO) {
-         return this._addCheck({
-           kind: "multipleOf",
-           value: OO,
-           message: sO.toString(yO)
+       })
+     }
+     const lD = {
+       emotes: "face-smile",
+       perspective: "video",
+       scoreboard: "list",
+       tasks: "bars",
+       cosmetics: "shirt",
+       invite: "user-plus",
+       settings: "gear"
+     };
+ 
+     function OD(DD) {
+       let {
+         id: JD,
+         hidden: FD,
+ ... (21 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1441-L1451` → after: `L1314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L1314) · [Before (L1441-L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L1441-L1451)

```diff
-       }
-       get minValue() {
-         let OO = null;
-         for (const yO of this._def.checks) "min" === yO.kind && (null === OO || yO.value > OO) && (OO = yO.value);
-         return OO
-       }
-       get maxValue() {
-         let OO = null;
-         for (const yO of this._def.checks) "max" === yO.kind && (null === OO || yO.value < OO) && (OO = yO.value);
-         return OO
-       }
+       })
```

#### 43. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1453-L1459` → after: `L1316-L1337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1316-L1337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L1316-L1337) · [Before (L1453-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L1453-L1459)

```diff
-     zy.create = OO => {
-       var yO;
-       return new zy({
-         checks: [],
-         typeName: ry.ZodBigInt,
-         coerce: null !== (yO = null === OO || void 0 === OO ? void 0 : OO.coerce) && void 0 !== yO && yO,
-         ...uO(OO)
+ 
+     function QD(DD) {
+       let {
+         portraitPhone: JD,
+         hidden: FD,
+         moved: kD
+       } = DD;
+       const sD = [...rD.A].reverse(),
+         UD = sD.filter((DD => FD.has(DD) && !kD.has(DD)));
+       return (0, GD.jsx)("div", {
+         className: tD()("TopRightIcons TouchInGame", {
+           Column: JD
+         }),
+         children: sD.map((DD => {
+           const JD = UD.indexOf(DD);
+           return (0, GD.jsx)(OD, {
+ ... (6 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1476-L1529` → after: `L1340-L1409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1340-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L1340-L1409) · [Before (L1476-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L1476-L1529)

```diff
-     ny.create = OO => new ny({
-       typeName: ry.ZodBoolean,
-       coerce: (null === OO || void 0 === OO ? void 0 : OO.coerce) || !1,
-       ...uO(OO)
-     });
-     class dy extends qO {
-       _parse(OO) {
-         this._def.coerce && (OO.data = new Date(OO.data));
-         if (this._getType(OO) !== VO.date) {
-           const yO = this._getOrReturnCtx(OO);
-           return KO(yO, {
-             code: gO.invalid_type,
-             expected: VO.date,
-             received: yO.parsedType
-           }), FO
-         }
- ... (38 more removed lines; see GitHub link above)
+ 
+     function XD(DD) {
+       let {
+         portraitPhone: JD,
+         row: FD,
+         hidden: sD,
+         moved: UD
+       } = DD;
+       const {
+         rowIcons: xD,
+         pinnedIcons: dD,
+         trayState: uD
+       } = FD, pD = JD ? (0, MD.K)(xD) : [], zD = xD.filter((DD => "settings" === DD)), jD = xD.filter((DD => "settings" !== DD && !pD.includes(DD))).reverse(), eD = pD.length > 0 && "gone" === uD, hD = [...zD, ...eD ? ["tray"] : [], ...jD].filter((DD => "tray" === DD || sD.has(DD … [truncated]
+         const JD = hD.indexOf(DD);
+         return JD < 0 ? void 0 : JD
+       }, BD = (DD, JD) => (0, GD.jsx)(OD, {
+ ... (54 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1531-L1536` → after: `L1411-L1458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1411-L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L1411-L1458) · [Before (L1531-L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L1531-L1536)

```diff
-       }
-       max(OO, yO) {
-         return this._addCheck({
-           kind: "max",
-           value: OO.getTime(),
-           message: sO.toString(yO)
+       })
+     }
+ 
+     function WD() {
+       return (0, GD.jsx)("div", {
+         className: "SocialBarContainer",
+         children: (0, GD.jsx)("div", {
+           className: "SocialBarOuter",
+           children: (0, GD.jsx)("div", {
+             className: "SocialBar",
+             children: (0, GD.jsx)("div", {
+               className: "CondensedSocialBarInner",
+               children: (0, GD.jsx)("div", {
+                 className: "CondensedSectionsContainer",
+                 children: (0, GD.jsxs)("div", {
+                   className: "CondensedSections",
+ ... (32 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1538-L1548` → after: `L1460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L1460) · [Before (L1538-L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L1538-L1548)

```diff
-       }
-       get minDate() {
-         let OO = null;
-         for (const yO of this._def.checks) "min" === yO.kind && (null === OO || yO.value > OO) && (OO = yO.value);
-         return null != OO ? new Date(OO) : null
-       }
-       get maxDate() {
-         let OO = null;
-         for (const yO of this._def.checks) "max" === yO.kind && (null === OO || yO.value < OO) && (OO = yO.value);
-         return null != OO ? new Date(OO) : null
-       }
+       })
```

#### 47. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1550-L1567` → after: `L1462-L1525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1462-L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L1462-L1525) · [Before (L1550-L1567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L1550-L1567)

```diff
-     dy.create = OO => new dy({
-       checks: [],
-       coerce: (null === OO || void 0 === OO ? void 0 : OO.coerce) || !1,
-       typeName: ry.ZodDate,
-       ...uO(OO)
-     });
-     class By extends qO {
-       _parse(OO) {
-         if (this._getType(OO) !== VO.symbol) {
-           const yO = this._getOrReturnCtx(OO);
-           return KO(yO, {
-             code: gO.invalid_type,
-             expected: VO.symbol,
-             received: yO.parsedType
-           }), FO
-         }
- ... (2 more removed lines; see GitHub link above)
+     const AD = [{
+       icon: "person-running",
+       labelKey: "hudLayout:previewEffectSpeed",
+       level: 2,
+       leftMs: 45e3
+     }, {
+       icon: "angles-up",
+       labelKey: "hudLayout:previewEffectJump",
+       level: 1,
+       leftMs: 9e4
+     }, {
+       icon: "paw",
+       labelKey: "hudLayout:previewEffectBunnyHop",
+       level: 3,
+       leftMs: null
+     }];
+ ... (48 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1569-L1583` → after: `L1527-L1531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1527-L1531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L1527-L1531) · [Before (L1569-L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L1569-L1583)

```diff
-     By.create = OO => new By({
-       typeName: ry.ZodSymbol,
-       ...uO(OO)
-     });
-     class Hy extends qO {
-       _parse(OO) {
-         if (this._getType(OO) !== VO.undefined) {
-           const yO = this._getOrReturnCtx(OO);
-           return KO(yO, {
-             code: gO.invalid_type,
-             expected: VO.undefined,
-             received: yO.parsedType
-           }), FO
-         }
-         return GO(OO.data)
+ 
+     function JJ(DD, JD) {
+       return DD && {
+         ...DD,
+         trayState: (0, MD.O)(JD, (0, MD.K)(DD.rowIcons)).state
```

#### 49. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1586-L1598` → after: `L1534-L1545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1534-L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L1534-L1545) · [Before (L1586-L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L1586-L1598)

```diff
-     Hy.create = OO => new Hy({
-       typeName: ry.ZodUndefined,
-       ...uO(OO)
-     });
-     class Qy extends qO {
-       _parse(OO) {
-         if (this._getType(OO) !== VO.null) {
-           const yO = this._getOrReturnCtx(OO);
-           return KO(yO, {
-             code: gO.invalid_type,
-             expected: VO.null,
-             received: yO.parsedType
-           }), FO
+     const FJ = {
+         J: "JumpKey",
+         C: "CrouchKey"
+       },
+       kJ = {
+         P: {
+           icon: "crosshairs",
+           labelKey: "touchKeys:scope"
+         },
+         X: {
+           icon: "feather-pointed",
+           labelKey: "touchKeys:fly"
```

#### 50. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1600-L1625` → after: `L1547-L1908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1547-L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L1547-L1908) · [Before (L1600-L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L1600-L1625)

```diff
-         return GO(OO.data)
-       }
-     }
-     Qy.create = OO => new Qy({
-       typeName: ry.ZodNull,
-       ...uO(OO)
-     });
-     class hy extends qO {
-       constructor() {
-         super(...arguments), this._any = !0
-       }
-       _parse(OO) {
-         return GO(OO.data)
-       }
-     }
-     hy.create = OO => new hy({
- ... (10 more removed lines; see GitHub link above)
+       },
+       sJ = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
+       UJ = {
+         0: "swords",
+         1: "hammer",
+         2: "cube",
+         3: "cubes",
+         5: "cookie"
+       };
+ 
+     function xJ(DD) {
+       let {
+         presence: JD,
+         portraitPhone: FD,
+         hidden: kD,
+         actionButtons: sD,
+ ... (346 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1627-L1639` → after: `L1910-L1915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1910-L1915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L1910-L1915) · [Before (L1627-L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L1627-L1639)

```diff
-     Vy.create = OO => new Vy({
-       typeName: ry.ZodUnknown,
-       ...uO(OO)
-     });
-     class ty extends qO {
-       _parse(OO) {
-         const yO = this._getOrReturnCtx(OO);
-         return KO(yO, {
-           code: gO.invalid_type,
-           expected: VO.never,
-           received: yO.parsedType
-         }), FO
-       }
+ 
+     function dJ() {
+       const [DD, JD] = (0, kD.useState)({}), FD = (0, kD.useCallback)((DD => {
+         JD((JD => [...new Set([...Object.keys(JD), ...Object.keys(DD)])].every((FD => JD[FD] === DD[FD])) ? JD : DD))
+       }), []);
+       return [DD, FD]
```

#### 52. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1641-L1656` → after: `L1917-L2006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1917-L2006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L1917-L2006) · [Before (L1641-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L1641-L1656)

```diff
-     ty.create = OO => new ty({
-       typeName: ry.ZodNever,
-       ...uO(OO)
-     });
-     class gy extends qO {
-       _parse(OO) {
-         if (this._getType(OO) !== VO.undefined) {
-           const yO = this._getOrReturnCtx(OO);
-           return KO(yO, {
-             code: gO.invalid_type,
-             expected: VO.void,
-             received: yO.parsedType
-           }), FO
-         }
-         return GO(OO.data)
-       }
+     const uJ = .05,
+       pJ = 2 * uJ;
+ 
+     function zJ(DD) {
+       var JD;
+       let {
+         selected: FD,
+         layout: kD,
+         actionButtons: sD,
+         keyNames: UD,
+         overlaps: dD,
+         scaleCaps: uD,
+         joystickFixed: pD,
+         onScale: jD,
+         onHidden: eD,
+         onReset: BD,
+ ... (74 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1658-L1712` → after: `L2008-L2035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR2008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L2008-L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L2008-L2035) · [Before (L1658-L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L1658-L1712)

```diff
-     gy.create = OO => new gy({
-       typeName: ry.ZodVoid,
-       ...uO(OO)
-     });
-     class wy extends qO {
-       _parse(OO) {
-         const {
-           ctx: yO,
-           status: EO
-         } = this._processInputParams(OO), kO = this._def;
-         if (yO.parsedType !== VO.array) return KO(yO, {
-           code: gO.invalid_type,
-           expected: VO.array,
-           received: yO.parsedType
-         }), FO;
-         if (null !== kO.exactLength) {
- ... (39 more removed lines; see GitHub link above)
+     var jJ = FD(1377),
+       tJ = FD(6658),
+       eJ = FD(6667);
+     const yJ = "HudPreviewDoc",
+       hJ = {
+         hotbar: "TouchHotbar",
+         keysAbove: "TouchHotbarKeysAbove",
+         hasShop: "TouchHotbarHasShop",
+         hasBag: "TouchHotbarHasBag"
+       },
+       rJ = new Set([yJ, ...Object.values(hJ), ...Object.values(eJ.c)]),
+       GJ = new Set(rD.u.map(ND.C)),
+       BJ = new Set(ND.i),
+       LJ = 'style, link[rel="stylesheet"]';
+ 
+     function SJ(DD, JD, FD, kD) {
+ ... (12 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1714-L1721` → after: `L2037-L2049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR2037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L2037-L2049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L2037-L2049) · [Before (L1714-L1721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L1714-L1721)

```diff
-         })
-       }
-       max(OO, yO) {
-         return new wy({
-           ...this._def,
-           maxLength: {
-             value: OO,
-             message: sO.toString(yO)
+         };
+       let uD = null;
+       const pD = () => {
+           uD !== (0 === UD.size) && (uD = 0 === UD.size, null === kD || void 0 === kD || kD(uD))
+         },
+         zD = DD => {
+           const JD = DD.cloneNode(!0);
+           if ("LINK" === JD.tagName) {
+             UD.add(JD);
+             const DD = () => {
+               UD.delete(JD), pD()
+             };
+             JD.addEventListener("load", DD), JD.addEventListener("error", DD), FD && JD.addEventListener("load", FD)
```

#### 55. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1723-L1730` → after: `L2051-L2064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR2051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L2051-L2064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L2051-L2064) · [Before (L1723-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L1723-L1730)

```diff
-         })
-       }
-       length(OO, yO) {
-         return new wy({
-           ...this._def,
-           exactLength: {
-             value: OO,
-             message: sO.toString(yO)
+           return JD
+         },
+         jD = () => {
+           const kD = function(DD) {
+               const JD = [...DD.body.children].filter((DD => DD.matches(LJ)));
+               return [...DD.head.querySelectorAll(LJ), ...JD]
+             }(DD).filter(dD),
+             xD = new Set(kD);
+           for (const [DD, JD] of sD) xD.has(DD) || (JD.remove(), sD.delete(DD), UD.delete(JD));
+           let uD = null;
+           for (let DD = kD.length - 1; DD >= 0; DD--) {
+             const UD = kD[DD];
+             let xD = sD.get(UD);
+             xD ? "STYLE" === UD.tagName && xD.textContent !== UD.textContent && (xD.textContent = UD.textContent, null === FD || void 0 === FD || FD()) : (xD = zD(UD), sD.set(UD, xD), JD.head.insertBefore(xD, uD)), uD = xD
```

#### 56. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1732-L1735` → after: `L2066-L2077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR2066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L2066-L2077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L2066-L2077) · [Before (L1732-L1735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L1732-L1735)

```diff
-         })
-       }
-       nonempty(OO) {
-         return this.min(1, OO)
+           pD()
+         };
+       jD();
+       const tD = new MutationObserver(jD);
+       return tD.observe(DD.head, {
+         childList: !0,
+         subtree: !0,
+         characterData: !0
+       }), tD.observe(DD.body, {
+         childList: !0
+       }), () => {
+         tD.disconnect()
```

#### 57. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1740-L1754` → after: `L2117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR2117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L2117) · [Before (L1740-L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L1740-L1754)

```diff
-       if (OO instanceof Dy) {
-         const yO = {};
-         for (const EO in OO.shape) {
-           const kO = OO.shape[EO];
-           yO[EO] = Ty.create(by(kO))
-         }
-         return new Dy({
-           ...OO._def,
-           shape: () => yO
-         })
-       }
-       return OO instanceof wy ? new wy({
-         ...OO._def,
-         type: by(OO.element)
-       }) : OO instanceof Ty ? Ty.create(by(OO.unwrap())) : OO instanceof uy ? uy.create(by(OO.unwrap())) : OO instanceof fy ? fy.create(OO.items.map((OO => by(OO)))) : OO
+       return (0, ND.v)(cJ(), (0, ND.Z)(DD))
```

#### 58. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1756-L1775` → after: `L2119-L2129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR2119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L2119-L2129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L2119-L2129) · [Before (L1756-L1775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L1756-L1775)

```diff
-     wy.create = (OO, yO) => new wy({
-       type: OO,
-       minLength: null,
-       maxLength: null,
-       exactLength: null,
-       typeName: ry.ZodArray,
-       ...uO(yO)
-     });
-     class Dy extends qO {
-       constructor() {
-         super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
-       }
-       _getCached() {
-         if (null !== this._cached) return this._cached;
-         const OO = this._def.shape(),
-           yO = BO.objectKeys(OO);
- ... (4 more removed lines; see GitHub link above)
+ 
+     function ZJ(DD, JD, FD) {
+       const kD = DD.documentElement.style,
+         sD = (0, ND.Q)(JD),
+         UD = kD.getPropertyValue(sD);
+       try {
+         return FD((DD => {
+           kD.setProperty(sD, String(DD))
+         }))
+       } finally {
+         "" === UD ? kD.removeProperty(sD) : kD.setProperty(sD, UD)
```

#### 59. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1777-L1795` → after: `L2131-L2187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR2131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L2131-L2187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L2131-L2187) · [Before (L1777-L1795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L1777-L1795)

```diff
-       _parse(OO) {
-         if (this._getType(OO) !== VO.object) {
-           const yO = this._getOrReturnCtx(OO);
-           return KO(yO, {
-             code: gO.invalid_type,
-             expected: VO.object,
-             received: yO.parsedType
-           }), FO
-         }
-         const {
-           status: yO,
-           ctx: EO
-         } = this._processInputParams(OO), {
-           shape: kO,
-           keys: LO
-         } = this._getCached(), zO = [];
- ... (3 more removed lines; see GitHub link above)
+     }
+ 
+     function VJ(DD, JD) {
+       const [FD, kD] = ZJ(DD, "hotbar", (JD => {
+         const FD = FD => {
+           var kD, sD;
+           return JD((0, ND.A)(FD, (0, ND.ab)())), null !== (kD = null === (sD = DD.querySelector(".HotBarGameItemsContainer")) || void 0 === sD ? void 0 : sD.getBoundingClientRect().width) && void 0 !== kD ? kD : 0
+         };
+         return [FD(1), FD(rD.h)]
+       }));
+       return FD <= 0 ? rD.h : Math.min(rD.h, Math.max(1, Math.floor(kD / FD / JD + 1e-6) * JD))
+     }
+     const bJ = 3,
+       TJ = .5,
+       iJ = DD => DD.right - DD.left;
+     const mJ = (DD, JD) => Math.abs((0, ED.c)(DD).x - (0, ED.c)(JD).x) + Math.abs((0, ED.c)(DD).y - (0, ED.c)(JD).y) + Math.abs(iJ(DD) - iJ(JD));
+ ... (41 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1798-L1806` → after: `L2190-L2192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR2190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L2190-L2192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L2190-L2192) · [Before (L1798-L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L1798-L1806)

```diff
-             yO = EO.data[dO];
-           nO.push({
-             key: {
-               status: "valid",
-               value: dO
-             },
-             value: OO._parse(new lO(EO, yO, EO.path, dO)),
-             alwaysSet: dO in EO.data
-           })
+             UD = BD[JD],
+             xD = sD && UD ? EJ((0, rD.w)(nD, FD, JD), sD, UD, kD) : null;
+           xD ? DD.set(JD, xD) : fD.delete(JD)
```

#### 61. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1808-L1838` → after: `L2194-L2202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR2194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L2194-L2202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L2194-L2202) · [Before (L1808-L1838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L1808-L1838)

```diff
-         if (this._def.catchall instanceof ty) {
-           const OO = this._def.unknownKeys;
-           if ("passthrough" === OO)
-             for (const yO of zO) nO.push({
-               key: {
-                 status: "valid",
-                 value: yO
-               },
-               value: {
-                 status: "valid",
-                 value: EO.data[yO]
-               }
-             });
-           else if ("strict" === OO) zO.length > 0 && (KO(EO, {
-             code: gO.unrecognized_keys,
-             keys: zO
- ... (15 more removed lines; see GitHub link above)
+         if (0 === DD.size) break;
+         let sD = nD;
+         for (const [JD, kD] of DD) sD = (0, rD.hb)(sD, FD, JD, kD);
+         const UD = null === (qD = tD(sD)) || void 0 === qD ? void 0 : qD.boxes;
+         if (!UD) return JD;
+         let xD = nD;
+         for (const [JD, kD] of DD) {
+           const DD = UD[JD];
+           DD && mJ(GD[JD], DD) < mJ(GD[JD], BD[JD]) - TJ ? xD = (0, rD.hb)(xD, FD, JD, kD) : fD.delete(JD)
```

#### 62. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1840-L1963` → after: `L2204-L2209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR2204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L2204-L2209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L2204-L2209) · [Before (L1840-L1963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L1840-L1963)

```diff
-         return EO.common.async ? Promise.resolve().then((async () => {
-           const OO = [];
-           for (const yO of nO) {
-             const EO = await yO.key,
-               kO = await yO.value;
-             OO.push({
-               key: EO,
-               value: kO,
-               alwaysSet: yO.alwaysSet
-             })
-           }
-           return OO
-         })).then((OO => cO.mergeObjectSync(yO, OO))) : cO.mergeObjectSync(yO, nO)
-       }
-       get shape() {
-         return this._def.shape()
- ... (108 more removed lines; see GitHub link above)
+         if (xD === nD) break;
+         const dD = [...DD.keys()].every((DD => fD.has(DD)));
+         nD = dD ? sD : xD;
+         const uD = dD ? UD : null === (ID = tD(nD)) || void 0 === ID ? void 0 : ID.boxes;
+         if (!uD) return JD;
+         BD = uD
```

#### 63. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1966-L1998` → after: `L2213-L2268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR2213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L2213-L2268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L2213-L2268) · [Before (L1966-L1998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L1966-L1998)

```diff
-     Dy.create = (OO, yO) => new Dy({
-       shape: () => OO,
-       unknownKeys: "strip",
-       catchall: ty.create(),
-       typeName: ry.ZodObject,
-       ...uO(yO)
-     }), Dy.strictCreate = (OO, yO) => new Dy({
-       shape: () => OO,
-       unknownKeys: "strict",
-       catchall: ty.create(),
-       typeName: ry.ZodObject,
-       ...uO(yO)
-     }), Dy.lazycreate = (OO, yO) => new Dy({
-       shape: OO,
-       unknownKeys: "strip",
-       catchall: ty.create(),
- ... (17 more removed lines; see GitHub link above)
+ 
+     function EJ(DD, JD, FD, kD) {
+       let [sD, UD, xD] = DD;
+       const dD = {};
+       iJ(FD) > 0 && Math.abs(iJ(JD) - iJ(FD)) > TJ && (dD.scale = Math.max(rD.i, Math.min(rD.h, xD * iJ(JD) / iJ(FD))));
+       const uD = (0, ED.c)(JD).x - (0, ED.c)(FD).x,
+         pD = (0, ED.c)(JD).y - (0, ED.c)(FD).y;
+       return (Math.abs(uD) > TJ || Math.abs(pD) > TJ) && (dD.dx = sD + uD / kD.width, dD.dy = UD + pD / kD.height), void 0 === dD.scale && void 0 === dD.dx ? null : dD
+     }
+     const YJ = 40,
+       MJ = 5,
+       NJ = 6,
+       aJ = YJ / 2,
+       RJ = 8;
+     let HJ = 0;
+ 
+ ... (40 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2000-L2005` → after: `L2270-L2279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR2270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L2270-L2279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L2270-L2279) · [Before (L2000-L2005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L2000-L2005)

```diff
-             result: await OO._parseAsync({
-               data: yO.data,
-               path: yO.path,
-               parent: EO
-             }),
-             ctx: EO
+             skew: {
+               x: kD.x - FD.x - sD,
+               y: kD.y - FD.y - UD
+             },
+             box: {
+               left: FD.x - xD / 2,
+               top: FD.y - dD / 2,
+               right: FD.x + xD / 2,
+               bottom: FD.y + dD / 2
+             }
```

#### 65. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2007-L2026` → after: `L2281-L2391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR2281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L2281-L2391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L2281-L2391) · [Before (L2007-L2026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L2007-L2026)

```diff
-         }))).then((function(OO) {
-           for (const yO of OO)
-             if ("valid" === yO.result.status) return yO.result;
-           for (const kO of OO)
-             if ("Rm" === kO.result.status) return yO.common.issues.push(...kO.ctx.common.issues), kO.result;
-           const EO = OO.map((OO => new wO(OO.ctx.common.issues)));
-           return KO(yO, {
-             code: gO.invalid_union,
-             unionErrors: EO
-           }), FO
-         }));
-         {
-           let OO;
-           const kO = [];
-           for (const zO of EO) {
-             const EO = {
- ... (4 more removed lines; see GitHub link above)
+         },
+         ID = (DD, FD) => {
+           var kD;
+           const xD = fD.current;
+           if (!xD || xD.pointerId !== DD.pointerId) return;
+           fD.current = null, null === (kD = UD.current) || void 0 === kD || kD.classList.remove("Shown", "Snapped");
+           const dD = sD.current;
+           if (dD && null !== xD.ringStyle && dD.setAttribute("style", xD.ringStyle), FD && xD.moved) {
+             const DD = gJ(xD.to) ? null : uD(xD.id),
+               JD = DD ? (0, ED.D)(DD, (0, ED.B)(zD.width, zD.height, yD)) : {
+                 x: 0,
+                 y: 0
+               },
+               FD = {
+                 dx: xD.to.dx + JD.x / zD.width,
+                 dy: xD.to.dy + JD.y / zD.height
+ ... (95 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2028` → after: `L2393-L2408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR2393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L2393-L2408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L2393-L2408) · [Before (L2028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L2028)

```diff
-                 parent: null
+                 anchor: kD
+               }
+             }
+             const BD = FD.home;
+             let LD = !1;
+             const SD = DD => {
+                 LD = !1;
+                 let sD = (0, ED.m)(DD.box, kD / pD, dD / pD, hD);
+                 const UD = zD.width / 2;
+                 if (xD && Math.abs((0, ED.c)(FD.origin).x + sD.x - UD) <= RJ / pD) {
+                   const JD = UD - (0, ED.c)(FD.origin).x,
+                     kD = (0, ED.m)(DD.box, JD, sD.y, hD);
+                   LD = Math.abs(kD.x - JD) < .01, LD && (sD = kD)
+                 }
+                 const uD = (0, ED.v)(FD.from, sD.x - DD.skew.x, sD.y - DD.skew.y, zD.width, zD.height);
+                 FD.to = PJ(uD), FD.anchor = DD, JD(FD.id, FD.to)
```

#### 67. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2030-L2039` → after: `L2410-L2438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR2410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L2410-L2438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L2410-L2438) · [Before (L2030-L2039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L2030-L2039)

```diff
-               LO = zO._parseSync({
-                 data: yO.data,
-                 path: yO.path,
-                 parent: EO
-               });
-             if ("valid" === LO.status) return LO;
-             "Rm" !== LO.status || OO || (OO = {
-               result: LO,
-               ctx: EO
-             }), EO.common.issues.length && kO.push(EO.common.issues)
+               nD = (0, ED.m)(BD.anchor.box, kD / pD, dD / pD, hD),
+               ID = UD.current,
+               cD = (0, ED.c)(FD.origin),
+               CD = ((0, rD.H)(FD.id) ? aJ : NJ) / pD;
+             if (Math.abs(cD.x + nD.x - BD.centre.x) <= CD && Math.abs(cD.y + nD.y - BD.centre.y) <= CD) FD.to = {
+               dx: 0,
+               dy: 0
+             }, FD.anchor = BD.anchor, LD = xD && Math.abs(BD.centre.x - zD.width / 2) < 1, JD(FD.id, FD.to);
+             else if (FD.away) SD(FD.away);
+             else {
+               var ZD;
+               SD(BD.anchor), FD.away = null !== (ZD = qD(FD, uD(FD.id))) && void 0 !== ZD ? ZD : BD.anchor, SD(FD.away)
+             }
+             null === ID || void 0 === ID || ID.classList.add("Shown"), null === ID || void 0 === ID || ID.classList.toggle("Snapped", LD), (DD => {
+               const JD = sD.current;
+               if (JD) {
+ ... (13 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2053-L2090` → after: `L2443-L2473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR2443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L2443-L2473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L2443-L2473) · [Before (L2053-L2090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L2053-L2090)

```diff
-     Uy.create = (OO, yO) => new Uy({
-       options: OO,
-       typeName: ry.ZodUnion,
-       ...uO(yO)
-     });
-     const Ry = OO => OO instanceof py ? Ry(OO.schema) : OO instanceof ly ? Ry(OO.innerType()) : OO instanceof my ? [OO.value] : OO instanceof sy ? OO.options : OO instanceof oy ? BO.objectValues(OO.enum) : OO instanceof qy ? Ry(OO._def.innerType) : OO instanceof Hy ? [void 0] : O … [truncated]
-     class Ky extends qO {
-       _parse(OO) {
-         const {
-           ctx: yO
-         } = this._processInputParams(OO);
-         if (yO.parsedType !== VO.object) return KO(yO, {
-           code: gO.invalid_type,
-           expected: VO.object,
-           received: yO.parsedType
-         }), FO;
- ... (22 more removed lines; see GitHub link above)
+     var OJ = FD(9577),
+       QJ = FD(12212),
+       XJ = FD(12233),
+       wJ = FD(12241);
+     const WJ = "<!DOCTYPE html><html><head></head><body></body></html>";
+ 
+     function AJ(DD, JD) {
+       return Object.keys(DD).filter((DD => DD !== JD)).map((JD => DD[JD]))
+     }
+ 
+     function DF(DD) {
+       return DD.map((DD => {
+         let {
+           id: JD,
+           box: FD
+         } = DD;
+ ... (15 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2092-L2093` → after: `L2475-L2490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR2475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L2475-L2490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L2475-L2490) · [Before (L2092-L2093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L2092-L2093)

```diff
-       get optionsMap() {
-         return this._def.optionsMap
+       const kD = DD => (0, ED.G)(JD.filter((JD => {
+           let {
+             id: FD
+           } = JD;
+           return DD(FD)
+         })).map((DD => {
+           let {
+             box: JD
+           } = DD;
+           return JD
+         }))),
+         sD = {};
+       for (const dD of new Set(JD.map((DD => DD.id)))) sD[dD] = kD((DD => DD === dD));
+       for (const [dD, uD] of hD.s) {
+         const DD = kD((DD => uD.has(DD)));
+         DD && (sD[dD] = DD)
```

#### 70. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2095-L2111` → after: `L2492-L2497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR2492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L2492-L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L2492-L2497) · [Before (L2095-L2111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L2095-L2111)

```diff
-       static create(OO, yO, EO) {
-         const kO = new Map;
-         for (const LO of yO) {
-           const yO = Ry(LO.shape[OO]);
-           if (!yO.length) throw new Error(`A discriminator value for key \`${OO}\` could not be extracted from all schema options`);
-           for (const EO of yO) {
-             if (kO.has(EO)) throw new Error(`Discriminator property ${String(OO)} has duplicate value ${String(EO)}`);
-             kO.set(EO, LO)
-           }
-         }
-         return new Ky({
-           typeName: ry.ZodDiscriminatedUnion,
-           discriminator: OO,
-           options: yO,
-           optionsMap: kO,
-           ...uO(EO)
- ... (1 more removed lines; see GitHub link above)
+       const UD = DD.querySelector(".TouchInventoryKeys"),
+         xD = UD ? (0, ED.f)(UD.getBoundingClientRect()) : null;
+       return {
+         boxes: sD,
+         pieces: JD,
+         pairHome: xD
```

#### 71. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2116-L2149` → after: `L2544-L2570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR2544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L2544-L2570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L2544-L2570) · [Before (L2116-L2149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L2116-L2149)

```diff
-       const EO = tO(OO),
-         kO = tO(yO);
-       if (OO === yO) return {
-         valid: !0,
-         data: OO
-       };
-       if (EO === VO.object && kO === VO.object) {
-         const EO = BO.objectKeys(yO),
-           kO = BO.objectKeys(OO).filter((OO => -1 !== EO.indexOf(OO))),
-           LO = {
-             ...OO,
-             ...yO
-           };
-         for (const zO of kO) {
-           const EO = cy(OO[zO], yO[zO]);
-           if (!EO.valid) return {
- ... (18 more removed lines; see GitHub link above)
+       let {
+         layout: FD,
+         orientation: sD,
+         viewport: UD,
+         replicaKey: xD,
+         joystickFixed: dD,
+         busy: uD
+       } = JD;
+       const [pD, zD] = (0, kD.useState)(null), [jD, tD] = (0, kD.useState)({
+         boxes: {},
+         pieces: []
+       }), [eD, yD] = (0, kD.useState)({
+         top: 0,
+         right: 0,
+         bottom: 0,
+         left: 0
+ ... (11 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2151` → after: `L2572-L2574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR2572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L2572-L2574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L2572-L2574) · [Before (L2151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L2151)

```diff
-           EO.push(LO.data)
+           return DD.addEventListener("load", FD), DD.srcdoc = WJ, () => {
+             DD.removeEventListener("load", FD)
+           }
```

#### 73. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2153-L2155` → after: `L2576-L2612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR2576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L2576-L2612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L2576-L2612) · [Before (L2153-L2155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L2153-L2155)

```diff
-         return {
-           valid: !0,
-           data: EO
+         return JD(FD), () => {}
+       }(DD.current, zD)), [DD]);
+       const ID = (0, kD.useCallback)((() => {
+           pD && ((0, MD.G)(pD), tD(JF(pD)), yD(function(DD, JD) {
+             const FD = CJ(DD),
+               [kD, sD, UD, xD] = JD ? (0, ND.w)(JD, window.innerWidth, window.innerHeight, FD) : FD;
+             return {
+               top: kD,
+               right: sD,
+               bottom: UD,
+               left: xD
+             }
+           }(pD, qD)))
+         }), [pD, qD]),
+         cD = (0, kD.useCallback)((() => {
+           pD && GD(kF(pD))
+ ... (21 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2157-L2162` → after: `L2614-L2621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR2614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L2614-L2621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L2614-L2621) · [Before (L2157-L2162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L2157-L2162)

```diff
-       }
-       return EO === VO.date && kO === VO.date && +OO === +yO ? {
-         valid: !0,
-         data: OO
-       } : {
-         valid: !1
+       }), [pD, ID, uD, xD]), {
+         doc: pD,
+         boxes: jD.boxes,
+         pieces: jD.pieces,
+         insets: eD,
+         keysAbove: rD,
+         ready: BD,
+         settled: SD
```

#### 75. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2165-L2178` → after: `L2624-L2667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR2624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L2624-L2667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L2624-L2667) · [Before (L2165-L2178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L2165-L2178)

```diff
-     class Fy extends qO {
-       _parse(OO) {
-         const {
-           status: yO,
-           ctx: EO
-         } = this._processInputParams(OO), kO = (OO, kO) => {
-           if (ZO(OO) || ZO(kO)) return FO;
-           const LO = cy(OO.value, kO.value);
-           return LO.valid ? ((vO(OO) || vO(kO)) && yO.Rm(), {
-             status: yO.value,
-             value: LO.data
-           }) : (KO(EO, {
-             code: gO.invalid_intersection_types
-           }), FO)
+     const xF = 250,
+       dF = 18,
+       uF = 7.5,
+       pF = 14,
+       zF = ["Above", "Below", "Left", "Right"];
+ 
+     function jF(DD, JD, FD, kD, sD) {
+       const UD = FD[DD],
+         xD = (UD.left + UD.right) / 2,
+         dD = (UD.top + UD.bottom) / 2,
+         uD = (JD.length * uF + pF) / kD,
+         pD = dF / kD,
+         zD = {
+           Above: {
+             left: xD - uD / 2,
+             top: UD.top - pD,
+ ... (28 more added lines; see GitHub link above)
```

#### 76. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2180-L2247` → after: `L2669-L2671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR2669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L2669-L2671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L2669-L2671) · [Before (L2180-L2247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L2180-L2247)

```diff
-         return EO.common.async ? Promise.all([this._def.left._parseAsync({
-           data: EO.data,
-           path: EO.path,
-           parent: EO
-         }), this._def.right._parseAsync({
-           data: EO.data,
-           path: EO.path,
-           parent: EO
-         })]).then((OO => {
-           let [yO, EO] = OO;
-           return kO(yO, EO)
-         })) : kO(this._def.left._parseSync({
-           data: EO.data,
-           path: EO.path,
-           parent: EO
-         }), this._def.right._parseSync({
- ... (52 more removed lines; see GitHub link above)
+       return zF[(0, ED.s)(zF.map((DD => zD[DD])), jD, {
+         bounds: tD
+       })]
```

#### 77. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2249-L2300` → after: `L2673-L2679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR2673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L2673-L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L2673-L2679) · [Before (L2249-L2300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L2249-L2300)

```diff
-     fy.create = (OO, yO) => {
-       if (!Array.isArray(OO)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
-       return new fy({
-         items: OO,
-         typeName: ry.ZodTuple,
-         rest: null,
-         ...uO(yO)
-       })
-     };
-     class Gy extends qO {
-       get keySchema() {
-         return this._def.keyType
-       }
-       get valueSchema() {
-         return this._def.valueType
-       }
- ... (36 more removed lines; see GitHub link above)
+ 
+     function tF() {
+       const [DD, JD] = (0, iD.b)();
+       return (0, kD.useMemo)((() => ({
+         width: DD,
+         height: JD
+       })), [DD, JD])
```

#### 78. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2302-L2336` → after: `L2681-L2734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR2681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L2681-L2734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L2681-L2734) · [Before (L2302-L2336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L2302-L2336)

```diff
-     class Zy extends qO {
-       get keySchema() {
-         return this._def.keyType
-       }
-       get valueSchema() {
-         return this._def.valueType
-       }
-       _parse(OO) {
-         const {
-           status: yO,
-           ctx: EO
-         } = this._processInputParams(OO);
-         if (EO.parsedType !== VO.map) return KO(EO, {
-           code: gO.invalid_type,
-           expected: VO.map,
-           received: EO.parsedType
- ... (19 more removed lines; see GitHub link above)
+ 
+     function eF(DD) {
+       var JD;
+       const {
+         layout: FD,
+         orientation: sD,
+         selected: UD,
+         onSelect: dD,
+         onMove: uD,
+         canMove: pD,
+         actionButtons: zD,
+         joystickFixed: jD,
+         presence: eD,
+         keyNames: BD,
+         maxHeight: LD,
+         fill: SD = !1,
+ ... (38 more added lines; see GitHub link above)
```

#### 79. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2338-L2339` → after: `L2736-L2742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR2736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L2736-L2742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L2736-L2742) · [Before (L2338-L2339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L2338-L2339)

```diff
-               status: yO.value,
-               value: OO
+               ...FD,
+               inventory: {
+                 left: xD.x - uD,
+                 top: xD.y - pD,
+                 right: xD.x + uD,
+                 bottom: xD.y + pD
+               }
```

#### 80. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2342-L2352` → after: `L2777-L2801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR2777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L2777-L2801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L2777-L2801) · [Before (L2342-L2352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L2342-L2352)

```diff
-         } {
-           const OO = new Map;
-           for (const EO of zO) {
-             const kO = EO.key,
-               LO = EO.value;
-             if ("aborted" === kO.status || "aborted" === LO.status) return FO;
-             "Rm" !== kO.status && "Rm" !== LO.status || yO.Rm(), OO.set(kO.value, LO.value)
-           }
-           return {
-             status: yO.value,
-             value: OO
+         }), [AD, WD, FD, sD, qD, DJ, pJ, UJ]),
+         tJ = lJ({
+           preview: (DD, JD) => {
+             JD ? zJ((0, rD.hb)(FD, sD, DD, JD), DD) : (UJ(), AD(FD, DD))
+           },
+           stageRef: ZD,
+           ringRef: TD,
+           centreLineRef: iD,
+           snapCentre: FD.hudSnapCentre,
+           ready: WD,
+           measure: DD => {
+             const JD = PD && wD ? JF(PD).boxes[DD] : void 0;
+             return JD && (0, ED.i)(JD, qD.width, qD.height) ? JD : null
+           },
+           k: HD,
+           viewport: qD,
+ ... (9 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2355-L2400` → after: `L2814-L2825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR2814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L2814-L2825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L2814-L2825) · [Before (L2355-L2400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L2355-L2400)

```diff
-       }
-     }
-     Zy.create = (OO, yO, EO) => new Zy({
-       valueType: yO,
-       keyType: OO,
-       typeName: ry.ZodMap,
-       ...uO(EO)
-     });
-     class vy extends qO {
-       _parse(OO) {
-         const {
-           status: yO,
-           ctx: EO
-         } = this._processInputParams(OO);
-         if (EO.parsedType !== VO.set) return KO(EO, {
-           code: gO.invalid_type,
- ... (30 more removed lines; see GitHub link above)
+         yJ.current = cD.hudElements
+       }), [cD.hudElements, pD, XD]), (0, kD.useEffect)((() => {
+         if (!wD) return;
+         const DD = (0, ED.B)(qD.width, qD.height, QD);
+         for (const FD of (0, hD.E)(eJ.current.splice(0), lD, DD, pD)) {
+           const kD = lD[FD];
+           if (!kD || tJ.busy() || !(0, ED.i)(kD, qD.width, qD.height)) continue;
+           const sD = (0, ED.D)(kD, DD);
+           if (0 !== sD.x || 0 !== sD.y) {
+             var JD;
+             const [DD, kD] = null !== (JD = cD.hudElements[FD]) && void 0 !== JD ? JD : [0, 0];
+             uD(FD, DD + sD.x / qD.width, kD + sD.y / qD.height)
```

#### 82. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2403-L2460` → after: `L2828-L2837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR2828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L2828-L2837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L2828-L2837) · [Before (L2403-L2460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L2403-L2460)

```diff
-         const nO = [...EO.data.values()].map(((OO, yO) => LO._parse(new lO(EO, OO, EO.path, yO))));
-         return EO.common.async ? Promise.all(nO).then((OO => zO(OO))) : zO(nO)
-       }
-       min(OO, yO) {
-         return new vy({
-           ...this._def,
-           minSize: {
-             value: OO,
-             message: sO.toString(yO)
-           }
-         })
-       }
-       max(OO, yO) {
-         return new vy({
-           ...this._def,
-           maxSize: {
- ... (42 more removed lines; see GitHub link above)
+       }), [lD, wD]), (0, kD.useImperativeHandle)(fD, (() => ({
+         setScale: (DD, JD) => {
+           zJ((0, rD.hb)(FD, sD, DD, {
+             scale: JD
+           }))
+         },
+         setKeyStyle: DD => {
+           AD({
+             ...FD,
+             ...DD
```

#### 83. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2463-L2471` → after: `L2847-L2888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR2847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L2847-L2888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L2847-L2888) · [Before (L2463-L2471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L2463-L2471)

```diff
- 
-         function kO(OO, EO) {
-           return RO({
-             data: OO,
-             path: yO.path,
-             errorMaps: [yO.common.contextualErrorMap, yO.schemaErrorMap, UO(), bO].filter((OO => !!OO)),
-             issueData: {
-               code: gO.invalid_return_type,
-               returnTypeError: EO
+       })), [AD, zJ, DJ, UJ, pJ, PD, FD, sD, qD, HD]);
+       const hJ = (0, rD.o)(cD.hudElements),
+         rJ = UD ? lD[UD] : void 0,
+         GJ = UD ? (0, hD.y)(UD, zD, nD, BD) : "",
+         BJ = (0, jJ.i)(qD.width, qD.height),
+         LJ = UD ? (0, YD.d)(UD, OD, cD, null !== eD.legacyRow && BJ) : [],
+         SJ = new Set((0, MD.y)(cD.hudElements)),
+         fJ = LJ.join(),
+         nJ = (0, kD.useRef)(DD.onReady);
+       nJ.current = DD.onReady, (0, kD.useEffect)((() => {
+         var DD;
+         null === (DD = nJ.current) || void 0 === DD || DD.call(nJ, WD)
+       }), [WD]);
+       const qJ = (0, kD.useRef)(DD.onMeasured);
+       (0, kD.useLayoutEffect)((() => {
+         qJ.current = DD.onMeasured
+ ... (26 more added lines; see GitHub link above)
```

#### 84. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2473` → after: `L2890-L2893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR2890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L2890-L2893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L2890-L2893) · [Before (L2473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L2473)

```diff
-           })
+           }, !0)
+         };
+         return kD(), JD(), () => {
+           clearTimeout(FD)
```

#### 85. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2475-L2476` → after: `L2895-L2915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR2895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L2895-L2915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L2895-L2915) · [Before (L2475-L2476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L2475-L2476)

```diff
-         const LO = {
-             errorMap: yO.common.contextualErrorMap
+       }), [lD, fJ, PD, qD, QD, ZJ, gD]);
+       const bJ = DD => ({
+         left: DD.left * HD,
+         top: DD.top * HD,
+         width: (DD.right - DD.left) * HD,
+         height: (DD.bottom - DD.top) * HD
+       });
+       return (0, GD.jsx)("div", {
+         ref: CD,
+         className: tD()("HudPreviewBox", {
+           Fill: SD
+         }),
+         style: {
+           height: qD.height * HD
+         },
+         children: (0, GD.jsxs)("div", {
+ ... (5 more added lines; see GitHub link above)
```

#### 86. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2478-L2550` → after: `L2917-L2990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR2917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L2917-L2990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L2917-L2990) · [Before (L2478-L2550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L2478-L2550)

```diff
-           zO = yO.data;
-         if (this._def.returns instanceof iy) {
-           const OO = this;
-           return GO((async function() {
-             for (var yO = arguments.length, nO = new Array(yO), dO = 0; dO < yO; dO++) nO[dO] = arguments[dO];
-             const BO = new wO([]),
-               HO = await OO._def.args.parseAsync(nO, LO).catch((OO => {
-                 throw BO.addIssue(EO(nO, OO)), BO
-               })),
-               QO = await Reflect.apply(zO, this, HO);
-             return await OO._def.returns._def.type.parseAsync(QO, LO).catch((OO => {
-               throw BO.addIssue(kO(QO, OO)), BO
-             }))
-           }))
-         } {
-           const OO = this;
- ... (57 more removed lines; see GitHub link above)
+           children: [(0, GD.jsx)("iframe", {
+             ref: bD,
+             className: "HudPreviewFrame",
+             title: nD("hudLayout:preview"),
+             "aria-hidden": !0,
+             tabIndex: -1,
+             style: {
+               width: qD.width,
+               height: qD.height,
+               transform: `scale(${HD})`
+             }
+           }), PD && (0, VD.createPortal)((0, GD.jsx)(xJ, {
+             presence: eD,
+             portraitPhone: BJ,
+             hidden: hJ,
+             actionButtons: zD,
+ ... (58 more added lines; see GitHub link above)
```

#### 87. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2552` → after: `L2992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR2992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L2992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L2992) · [Before (L2552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L2552)

```diff
-       }
+       })
```

#### 88. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2554-L2567` → after: `L2994-L3031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR2994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L2994-L3031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L2994-L3031) · [Before (L2554-L2567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L2554-L2567)

```diff
-     py.create = (OO, yO) => new py({
-       getter: OO,
-       typeName: ry.ZodLazy,
-       ...uO(yO)
-     });
-     class my extends qO {
-       _parse(OO) {
-         if (OO.data !== this._def.value) {
-           const yO = this._getOrReturnCtx(OO);
-           return KO(yO, {
-             received: yO.data,
-             code: gO.invalid_literal,
-             expected: this._def.value
-           }), FO
+     var yF = FD(5522);
+     const hF = 6;
+     const rF = "hudFullScreen";
+ 
+     function GF(DD) {
+       let {
+         onScale: JD,
+         onHidden: FD,
+         onReset: sD,
+         locked: UD,
+         lockable: dD,
+         onLocked: uD,
+         onClose: pD,
+         ...jD
+       } = DD;
+       const {
+ ... (22 more added lines; see GitHub link above)
```

#### 89. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2569-L2571` → after: `L3033-L3034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR3033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L3033-L3034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L3033-L3034) · [Before (L2569-L2571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L2569-L2571)

```diff
-         return {
-           status: "valid",
-           value: OO.data
+         return window.addEventListener("keydown", DD, !0), () => {
+           window.removeEventListener("keydown", DD, !0)
```

#### 90. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2573-L2576` → after: `L3036-L3117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR3036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L3036-L3117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L3036-L3117) · [Before (L2573-L2576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L2573-L2576)

```diff
-       }
-       get value() {
-         return this._def.value
-       }
+       }), [pD]);
+       const {
+         selected: yD
+       } = jD, hD = (0, kD.useRef)(null), rD = (0, kD.useRef)(null), [BD, LD] = (0, kD.useState)(!1);
+       (0, yF.c)(rD, !BD);
+       const [SD, fD] = (0, kD.useState)(null), [nD, qD] = (0, kD.useState)([]), [ID, cD] = dJ(), CD = (0, kD.useRef)(jD.selected);
+       CD.current = jD.selected;
+       const ZD = (0, kD.useRef)({}),
+         iD = (0, kD.useCallback)((() => {
+           const DD = hD.current;
+           DD && fD(function(DD, JD, FD) {
+             var kD;
+             const {
+               innerWidth: sD,
+               innerHeight: UD
+             } = window, xD = DD.offsetWidth, dD = DD.offsetHeight, uD = Math.max(cJ()[0], hF), pD = [];
+ ... (66 more added lines; see GitHub link above)
```

#### 91. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2579-L2612` → after: `L3147-L3174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR3147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L3147-L3174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L3147-L3174) · [Before (L2579-L2612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L2579-L2612)

```diff
-     function jy(OO, yO) {
-       return new sy({
-         values: OO,
-         typeName: ry.ZodEnum,
-         ...uO(yO)
-       })
-     }
-     my.create = (OO, yO) => new my({
-       value: OO,
-       typeName: ry.ZodLiteral,
-       ...uO(yO)
-     });
-     class sy extends qO {
-       constructor() {
-         super(...arguments), oO.set(this, void 0)
-       }
- ... (18 more removed lines; see GitHub link above)
+     function fF(DD) {
+       let {
+         colour: JD,
+         previewApi: FD
+       } = DD;
+       const {
+         t: UD
+       } = (0, xD.I)(), [dD, uD] = (0, kD.useState)(null), pD = (0, kD.useRef)(null), zD = (0, kD.useRef)(), jD = (0, kD.useRef)(!1), tD = (0, kD.useCallback)((() => {
+         clearTimeout(zD.current), null !== pD.current && ((0, rD.Q)(pD.current), pD.current = null)
+       }), []);
+       return (0, kD.useEffect)((() => tD), [tD]), (0, GD.jsx)(BF.d, {
+         label: UD("hudLayout:keyColour"),
+         value: null !== dD && void 0 !== dD ? dD : JD,
+         swatches: LF.map((DD => ({
+           colour: DD.colour,
+           label: UD(`hudLayout:keyColour_${DD.name}`)
+ ... (12 more added lines; see GitHub link above)
```

#### 92. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2614-L2647` → after: `L3176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR3176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L3176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L3176) · [Before (L2614-L2647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L2614-L2647)

```diff
-         return GO(OO.data)
-       }
-       get options() {
-         return this._def.values
-       }
-       get enum() {
-         const OO = {};
-         for (const yO of this._def.values) OO[yO] = yO;
-         return OO
-       }
-       get Values() {
-         const OO = {};
-         for (const yO of this._def.values) OO[yO] = yO;
-         return OO
-       }
-       get Enum() {
- ... (18 more removed lines; see GitHub link above)
+       })
```

#### 93. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2649-L2671` → after: `L3178-L3206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR3178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L3178-L3206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L3178-L3206) · [Before (L2649-L2671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L2649-L2671)

```diff
-     oO = new WeakMap, sy.create = jy;
-     class oy extends qO {
-       constructor() {
-         super(...arguments), iO.set(this, void 0)
-       }
-       _parse(OO) {
-         const yO = BO.getValidEnumValues(this._def.values),
-           EO = this._getOrReturnCtx(OO);
-         if (EO.parsedType !== VO.string && EO.parsedType !== VO.number) {
-           const OO = BO.objectValues(yO);
-           return KO(EO, {
-             expected: BO.joinValues(OO),
-             received: EO.parsedType,
-             code: gO.invalid_type
-           }), FO
-         }
- ... (7 more removed lines; see GitHub link above)
+     const nF = FD(1331).b ? ".SettingsMenu" : ".SettingsMenuRight",
+       qF = 150,
+       IF = 1500;
+     const cF = DD => `${Math.round(100*DD)}%`;
+ 
+     function CF(DD) {
+       let {
+         info: JD,
+         tuple: FD,
+         props: kD
+       } = DD;
+       const {
+         t: sD
+       } = (0, xD.I)();
+       return (0, GD.jsx)(uD.f, {
+         name: sD("hudLayout:size"),
+ ... (13 more added lines; see GitHub link above)
```

#### 94. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2673-L2702` → after: `L3208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR3208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L3208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L3208) · [Before (L2673-L2702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L2673-L2702)

```diff
-         return GO(OO.data)
-       }
-       get enum() {
-         return this._def.values
-       }
-     }
-     iO = new WeakMap, oy.create = (OO, yO) => new oy({
-       values: OO,
-       typeName: ry.ZodNativeEnum,
-       ...uO(yO)
-     });
-     class iy extends qO {
-       unwrap() {
-         return this._def.type
-       }
-       _parse(OO) {
- ... (14 more removed lines; see GitHub link above)
+       })
```

#### 95. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2704-L2722` → after: `L3210-L3240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR3210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L3210-L3240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L3210-L3240) · [Before (L2704-L2722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L2704-L2722)

```diff
-     iy.create = (OO, yO) => new iy({
-       type: OO,
-       typeName: ry.ZodPromise,
-       ...uO(yO)
-     });
-     class ly extends qO {
-       innerType() {
-         return this._def.schema
-       }
-       sourceType() {
-         return this._def.schema._def.typeName === ry.ZodEffects ? this._def.schema.sourceType() : this._def.schema
-       }
-       _parse(OO) {
-         const {
-           status: yO,
-           ctx: EO
- ... (3 more removed lines; see GitHub link above)
+ 
+     function ZF(DD) {
+       const {
+         t: JD
+       } = (0, xD.I)(), {
+         present: FD,
+         elements: sD,
+         selected: UD,
+         onSelect: dD,
+         onHidden: uD,
+         onReset: pD,
+         note: zD,
+         actionButtons: jD,
+         keyNames: eD,
+         sizeBesidePreview: yD,
+         locked: BD,
+ ... (15 more added lines; see GitHub link above)
```

#### 96. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2724-L2857` → after: `L3242-L3350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR3242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L3242-L3350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L3242-L3350) · [Before (L2724-L2857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L2724-L2857)

```diff
-           get path() {
-             return EO.path
-           }
-         };
-         if (LO.addIssue = LO.addIssue.bind(LO), "preprocess" === kO.type) {
-           const OO = kO.transform(EO.data, LO);
-           if (EO.common.async) return Promise.resolve(OO).then((async OO => {
-             if ("aborted" === yO.value) return FO;
-             const kO = await this._def.schema._parseAsync({
-               data: OO,
-               path: EO.path,
-               parent: EO
-             });
-             return "aborted" === kO.status ? FO : "Rm" === kO.status || "Rm" === yO.value ? fO(kO.value) : kO
-           }));
-           {
- ... (118 more removed lines; see GitHub link above)
+           dD = () => {
+             oJ() || xD()
+           },
+           uD = setInterval((() => {
+             const DD = performance.now();
+             DD - kD > IF ? xD() : oJ() ? sD = null : null === sD ? sD = DD : DD - sD >= qF && (xD(), function(DD) {
+               var JD;
+               const FD = DD.closest(nF),
+                 kD = null === (JD = DD.closest(".HudLayoutSettings")) || void 0 === JD ? void 0 : JD.querySelector(".HudLayoutPreviewBox");
+               if (!FD || !kD) return;
+               const sD = kD.getBoundingClientRect().bottom + 8,
+                 UD = FD.getBoundingClientRect().bottom - 8,
+                 xD = DD.getBoundingClientRect();
+               xD.top < sD ? FD.scrollBy({
+                 top: xD.top - sD,
+                 behavior: "smooth"
+ ... (93 more added lines; see GitHub link above)
```

#### 97. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2859-L2879` → after: `L3352-L3376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR3352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L3352-L3376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L3352-L3376) · [Before (L2859-L2879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L2859-L2879)

```diff
-     qy.create = (OO, yO) => new qy({
-       innerType: OO,
-       typeName: ry.ZodDefault,
-       defaultValue: "function" === typeof yO.default ? yO.default : () => yO.default,
-       ...uO(yO)
-     });
-     class xy extends qO {
-       _parse(OO) {
-         const {
-           ctx: yO
-         } = this._processInputParams(OO), EO = {
-           ...yO,
-           common: {
-             ...yO.common,
-             issues: []
-           }
- ... (5 more removed lines; see GitHub link above)
+     const VF = 130,
+       bF = 190,
+       TF = 12;
+ 
+     function iF(DD) {
+       let {
+         preview: JD,
+         quick: FD,
+         onFullScreen: sD,
+         resting: UD,
+         onSidePanel: dD
+       } = DD;
+       const {
+         t: uD
+       } = (0, xD.I)(), pD = tF(), jD = (0, kD.useRef)(null), {
+         width: tD
+ ... (9 more added lines; see GitHub link above)
```

#### 98. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2882-L2894` → after: `L3394-L3401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR3394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L3394-L3401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L3394-L3401) · [Before (L2882-L2894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L2882-L2894)

```diff
-         return pO(kO) ? kO.then((OO => ({
-           status: "valid",
-           value: "valid" === OO.status ? OO.value : this._def.catchValue({
-             get error() {
-               return new wO(EO.common.issues)
-             },
-             input: EO.data
-           })
-         }))) : {
-           status: "valid",
-           value: "valid" === kO.status ? kO.value : this._def.catchValue({
-             get error() {
-               return new wO(EO.common.issues)
+       return (0, GD.jsxs)("div", {
+         ref: jD,
+         className: "SettingBox HudLayoutPreviewBox",
+         children: [tD > 0 && rD && (0, GD.jsxs)("div", {
+           className: "HudLayoutPreviewRow",
+           children: [(0, GD.jsx)("div", {
+             style: {
+               width: eD
```

#### 99. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2896-L2962` → after: `L3403-L3410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR3403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L3403-L3410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L3403-L3410) · [Before (L2896-L2962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L2896-L2962)

```diff
-             input: EO.data
-           })
-         }
-       }
-       removeCatch() {
-         return this._def.innerType
-       }
-     }
-     xy.create = (OO, yO) => new xy({
-       innerType: OO,
-       typeName: ry.ZodCatch,
-       catchValue: "function" === typeof yO.catch ? yO.catch : () => yO.catch,
-       ...uO(yO)
-     });
-     class Ny extends qO {
-       _parse(OO) {
- ... (51 more removed lines; see GitHub link above)
+             children: SD
+           }), (0, GD.jsx)("div", {
+             className: "HudLayoutSidePanel",
+             children: (0, GD.jsx)(zJ, {
+               selected: JD.selected,
+               ...FD,
+               joystickFixed: JD.joystickFixed,
+               extra: fD(!JD.selected || hD >= bF + 88)
```

#### 100. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2964-L2987` → after: `L3412-L3419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR3412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L3412-L3419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L3412-L3419) · [Before (L2964-L2987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L2964-L2987)

```diff
-           })()
-         } {
-           const OO = this._def.in._parseSync({
-             data: EO.data,
-             path: EO.path,
-             parent: EO
-           });
-           return "aborted" === OO.status ? FO : "Rm" === OO.status ? (yO.Rm(), {
-             status: "Rm",
-             value: OO.value
-           }) : this._def.out._parseSync({
-             data: OO.value,
-             path: EO.path,
-             parent: EO
-           })
-         }
- ... (8 more removed lines; see GitHub link above)
+           })]
+         }), tD > 0 && !rD && (0, GD.jsxs)(GD.Fragment, {
+           children: [SD, (0, GD.jsx)("div", {
+             className: "HudLayoutCornerButton",
+             children: fD(!1)
+           })]
+         })]
+       })
```

#### 101. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2989-L2997` → after: `L3421-L3431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR3421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L3421-L3431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L3421-L3431) · [Before (L2989-L2997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L2989-L2997)

```diff
-     class ay extends qO {
-       _parse(OO) {
-         const yO = this._def.innerType._parse(OO),
-           EO = OO => (JO(OO) && (OO.value = Object.freeze(OO.value)), OO);
-         return pO(yO) ? yO.then((OO => EO(OO))) : EO(yO)
-       }
-       unwrap() {
-         return this._def.innerType
-       }
+     var mF = FD(4255),
+       KF = FD(6656);
+     const EF = 2,
+       YF = DD => {
+         const JD = ND.s * ("sides" === DD ? window.innerWidth : window.innerHeight);
+         return Math.min(64, Math.floor(JD / EF) * EF)
+       };
+ 
+     function MF(DD, JD, FD) {
+       const [kD, sD, UD, xD] = DD;
+       return "sides" === JD ? [kD, FD, UD, FD] : [FD, sD, FD, xD]
```

#### 102. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L3001-L3019` → after: `L3437-L3483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR3437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L3437-L3483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L3437-L3483) · [Before (L3001-L3019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L3001-L3019)

```diff
-       let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         EO = arguments.length > 2 ? arguments[2] : void 0;
-       return OO ? hy.create().superRefine(((kO, LO) => {
-         var zO, nO;
-         if (!OO(kO)) {
-           const OO = "function" === typeof yO ? yO(kO) : "string" === typeof yO ? {
-               message: yO
-             } : yO,
-             dO = null === (nO = null !== (zO = OO.fatal) && void 0 !== zO ? zO : EO) || void 0 === nO || nO,
-             BO = "string" === typeof OO ? {
-               message: OO
-             } : OO;
-           LO.addIssue({
-             code: "custom",
-             ...BO,
-             fatal: dO
- ... (3 more removed lines; see GitHub link above)
+       let {
+         safe: JD,
+         onPreview: FD,
+         onCommit: UD
+       } = DD;
+       const {
+         t: dD
+       } = (0, xD.I)(), pD = (0, ND.w)(null !== JD && void 0 !== JD ? JD : NF, window.innerWidth, window.innerHeight, CJ(document).map(Math.round)), jD = (0, kD.useRef)(null !== JD && void 0 !== JD ? JD : NF);
+       jD.current = null !== JD && void 0 !== JD ? JD : NF;
+       const tD = DD => {
+         const JD = Math.min(YF(DD), "sides" === DD ? Math.max(pD[1], pD[3]) : Math.max(pD[0], pD[2]));
+         return (0, GD.jsx)(uD.f, {
+           name: dD("sides" === DD ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
+           min: 0,
+           max: YF(DD),
+           step: EF,
+ ... (31 more added lines; see GitHub link above)
```

#### 103. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L3027` → after: `L3486-L3492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR3486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L3486-L3492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L3486-L3492) · [Before (L3027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L3027)

```diff
-       object: Dy.lazycreate
+       cluster: "hudLayout:clusterNote",
+       inventory: "hudLayout:inventoryNote",
+       menu: "hudLayout:menuNote",
+       sprint: "hudLayout:sprintNote",
+       effects: "hudLayout:effectsNote",
+       zoom: "hudLayout:zoomNote",
+       drop: "hudLayout:dropNote"
```

#### 104. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L3029-L3086` → after: `L3494-L3541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR3494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L3494-L3541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L3494-L3541) · [Before (L3029-L3086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L3029-L3086)

```diff
-     var ry;
-     ! function(OO) {
-       OO.ZodString = "ZodString", OO.ZodNumber = "ZodNumber", OO.ZodNaN = "ZodNaN", OO.ZodBigInt = "ZodBigInt", OO.ZodBoolean = "ZodBoolean", OO.ZodDate = "ZodDate", OO.ZodSymbol = "ZodSymbol", OO.ZodUndefined = "ZodUndefined", OO.ZodNull = "ZodNull", OO.ZodAny = "ZodAny", OO.Zod … [truncated]
-     }(ry || (ry = {}));
-     const Wy = Ey.create,
-       Ay = Ly.create,
-       ey = Ny.create,
-       Sy = zy.create,
-       My = ny.create,
-       OE = dy.create,
-       yE = By.create,
-       EE = Hy.create,
-       kE = Qy.create,
-       LE = hy.create,
-       zE = Vy.create,
-       nE = ty.create,
- ... (42 more removed lines; see GitHub link above)
+ 
+     function oF() {
+       let {
+         legacyRow: DD = null
+       } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+       const {
+         t: JD
+       } = (0, xD.I)(), FD = (0, rD.fb)(), {
+         clientEscMenuOptions: pD
+       } = (0, UD.p)(["clientEscMenuOptions"]), jD = (0, mF.h)(), tD = FD.hudLayouts[jD], [eD, yD] = (0, kD.useState)(null), {
+         rowIconsOpen: BD,
+         onRowIconsOpen: LD,
+         select: SD
+       } = function(DD, JD) {
+         const [FD, sD] = (0, kD.useState)((() => rD.A.some((JD => void 0 !== DD.hudElements[JD] || DD.hudLocked.includes(JD))))), UD = (0, kD.useCallback)((DD => {
+           JD(DD), (0, rD.H)(DD) && sD(!0)
+ ... (32 more added lines; see GitHub link above)
```

#### 105. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L3088-L3112` → after: `L3543-L3581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR3543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L3543-L3581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L3543-L3581) · [Before (L3088-L3112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L3088-L3112)

```diff
-       },
-       jE = FO;
-     var sE, oE = Object.freeze({
-         __proto__: null,
-         defaultErrorMap: bO,
-         setErrorMap: function(OO) {
-           DO = OO
-         },
-         getErrorMap: UO,
-         makeIssue: RO,
-         EMPTY_PATH: [],
-         addIssueToContext: KO,
-         ParseStatus: cO,
-         INVALID: FO,
-         DIRTY: fO,
-         OK: GO,
- ... (9 more removed lines; see GitHub link above)
+       }), []);
+       const [HD, gD] = (0, kD.useState)(!1), [vD, PD] = (0, kD.useState)(!1), lD = (0, kD.useRef)(null);
+       (0, yF.c)(lD, !vD);
+       const [OD, QD] = (0, kD.useState)(!1), XD = (0, kD.useCallback)((() => {
+         QD(!1)
+       }), []), wD = (0, kD.useMemo)((() => new Set(tD.hudLocked)), [tD.hudLocked]), WD = DD => {
+         var JD, FD;
+         const kD = (0, rD.m)(),
+           sD = DD(kD);
+         (0, rD.$)(null !== (JD = null === (FD = mD.current) || void 0 === FD ? void 0 : FD.keepLocks(kD, sD)) && void 0 !== JD ? JD : sD)
+       }, AD = (DD, JD) => {
+         WD((FD => (0, rD.hb)(FD, jD, DD, JD)))
+       }, DJ = (DD, JD, FD) => {
+         AD(DD, {
+           dx: JD,
+           dy: FD
+ ... (23 more added lines; see GitHub link above)
```

#### 106. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L3114-L3161` → after: `L3583-L3589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR3583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L3583-L3589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L3583-L3589) · [Before (L3114-L3161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L3114-L3161)

```diff
-         ZodParsedType: VO,
-         getParsedType: tO,
-         ZodType: qO,
-         datetimeRegex: Oy,
-         ZodString: Ey,
-         ZodNumber: Ly,
-         ZodBigInt: zy,
-         ZodBoolean: ny,
-         ZodDate: dy,
-         ZodSymbol: By,
-         ZodUndefined: Hy,
-         ZodNull: Qy,
-         ZodAny: hy,
-         ZodUnknown: Vy,
-         ZodNever: ty,
-         ZodVoid: gy,
- ... (32 more removed lines; see GitHub link above)
+         onScale: (DD, JD) => {
+           AD(DD, {
+             scale: JD
+           }), (0, sD.reportAnalyticsClick)({
+             id: "hud_layout.edit",
+             value: `size:${DD}`
+           })
```

#### 107. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L3163-L3175` → after: `L3591-L3596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR3591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L3591-L3596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L3591-L3596) · [Before (L3163-L3175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L3163-L3175)

```diff
-         coerce: mE,
-         any: LE,
-         array: BE,
-         bigint: Sy,
-         boolean: My,
-         date: OE,
-         discriminatedUnion: VE,
-         effect: GE,
-         enum: cE,
-         function: UE,
-         instanceof: function(OO) {
-           return Cy((yO => yO instanceof OO), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
-             message: `Input not instance of ${OO.name}`
+         onHidden: (DD, JD) => {
+           AD(DD, {
+             hidden: JD
+           }), (0, sD.reportAnalyticsClick)({
+             id: "hud_layout.edit",
+             value: `${JD?"hide":"show"}:${DD}`
```

#### 108. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L3178-L3213` → after: `L3599-L3631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR3599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L3599-L3631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L3599-L3631) · [Before (L3178-L3213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L3178-L3213)

```diff
-         intersection: tE,
-         lazy: RE,
-         literal: KE,
-         map: bE,
-         nan: ey,
-         nativeEnum: FE,
-         never: nE,
-         null: kE,
-         nullable: vE,
-         number: Ay,
-         object: HE,
-         oboolean: () => My().optional(),
-         onumber: () => Ay().optional(),
-         optional: ZE,
-         ostring: () => Wy().optional(),
-         pipeline: pE,
- ... (20 more removed lines; see GitHub link above)
+         onReset: DD => {
+           AD(DD, rD.d)
+         },
+         locked: wD,
+         lockable: FJ,
+         onLocked: JJ,
+         note: (DD, FD) => {
+           const kD = FD && fD.length > 0 ? JD("hudLayout:overlapsNote", {
+             names: (0, hD.x)(fD, ND, JD, aD)
+           }) : null;
+           if (FD && CD(DD, YD)) return (0, GD.jsxs)(GD.Fragment, {
+             children: [kD && (0, GD.jsx)("span", {
+               children: kD
+             }), (0, GD.jsx)("span", {
+               children: JD("hudLayout:floatingJoystickNote")
+             }), !HD && (0, GD.jsx)(ZD, {})]
+ ... (17 more added lines; see GitHub link above)
```

#### 109. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L3215-L3233` → after: `L3633-L3776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR3633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L3633-L3776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L3633-L3776) · [Before (L3215-L3233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L3215-L3233)

```diff
-     var lE = (sE || (sE = 1, function(OO) {
-         var yO = function(OO) {
-           var EO = 1e7,
-             kO = 9007199254740992,
-             LO = VO(kO),
-             zO = "0123456789abcdefghijklmnopqrstuvwxyz",
-             nO = "function" === typeof BigInt;
- 
-           function dO(OO, yO, EO, kO) {
-             return "undefined" === typeof OO ? dO[0] : "undefined" === typeof yO || 10 === +yO && !EO ? eO(OO) : CO(OO, yO, EO, kO)
-           }
- 
-           function BO(OO, yO) {
-             this.value = OO, this.sign = yO, this.isSmall = !1
-           }
- 
- ... (3 more removed lines; see GitHub link above)
+       return (0, GD.jsxs)("div", {
+         ref: KD,
+         className: "HudLayoutSettings",
+         children: [(0, GD.jsxs)("div", {
+           ref: lD,
+           className: "HudLayoutBody",
+           children: [(0, GD.jsx)("div", {
+             className: "HudLayoutOrientation",
+             children: JD("landscape" === jD ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
+           }), (0, GD.jsx)(iF, {
+             preview: {
+               layout: FD,
+               orientation: jD,
+               selected: eD,
+               onSelect: SD,
+               onMove: DJ,
+ ... (128 more added lines; see GitHub link above)
```

#### 110. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L3235-L3236` → after: `L3778-L3800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR3778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L3778-L3800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L3778-L3800) · [Before (L3235-L3236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L3235-L3236)

```diff
-           function QO(OO) {
-             this.value = OO
+     function vF(DD) {
+       let {
+         Editor: JD = oF
+       } = DD;
+       const {
+         t: FD
+       } = (0, xD.I)(), [sD, UD] = (0, kD.useState)(!1), dD = (0, kD.useRef)(null);
+       return (0, kD.useEffect)((() => {
+         var DD;
+         sD && (null === (DD = dD.current) || void 0 === DD || DD.scrollIntoView({
+           block: "start",
+           behavior: "smooth"
+         }))
+       }), [sD]), (0, GD.jsxs)("div", {
+         className: "HudLayoutSection",
+         children: [(0, GD.jsx)(pD.b, {
+ ... (7 more added lines; see GitHub link above)
```

#### 111. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L3238-L3998` → after: `L3802-L3803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR3802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L3802-L3803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L3802-L3803) · [Before (L3238-L3998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L3238-L3998)

```diff
- 
-           function hO(OO) {
-             return -kO < OO && OO < kO
-           }
- 
-           function VO(OO) {
-             return OO < 1e7 ? [OO] : OO < 1e14 ? [OO % 1e7, Math.floor(OO / 1e7)] : [OO % 1e7, Math.floor(OO / 1e7) % 1e7, Math.floor(OO / 1e14)]
-           }
- 
-           function tO(OO) {
-             gO(OO);
-             var yO = OO.length;
-             if (yO < 4 && jO(OO, LO) < 0) switch (yO) {
-               case 0:
-                 return 0;
-               case 1:
- ... (745 more removed lines; see GitHub link above)
+         }), sD && (0, GD.jsx)(JD, {})]
+       })
```

#### 112. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L4000-L4032` → after: `L3805-L3835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR3805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L3805-L3835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L3805-L3835) · [Before (L4000-L4032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L4000-L4032)

```diff
-     class xE {
-       static fromString(OO) {
-         return new xE(function(OO) {
-           const yO = qE(OO),
-             EO = Array(4);
-           for (let kO = 0; kO < 4; kO++) EO[3 - kO] = uE(yO, 4 * kO, 4);
-           return EO
-         }(OO), OO)
-       }
-       static fromBit(OO) {
-         const yO = Array(4),
-           EO = Math.floor(OO / 16);
-         for (let kO = 0; kO < 4; kO++) yO[3 - kO] = kO === EO ? 1 << OO - 16 * EO : 0;
-         return new xE(yO)
-       }
-       constructor(OO, yO) {
- ... (17 more removed lines; see GitHub link above)
+   },
+   11863: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => GD,
+       f: () => rD,
+       h: () => zD,
+       j: () => BD,
+       m: () => LD,
+       n: () => tD
+     });
+     var kD = FD(2192),
+       sD = FD(2484);
+     const UD = DD => DD >= 56320 && DD <= 57343,
+       xD = DD => DD >= 55296 && DD <= 56319,
+       dD = (DD, JD) => JD >= 2 && UD(DD.charCodeAt(JD - 1)) && xD(DD.charCodeAt(JD - 2)) ? JD - 2 : Math.max(0, JD - 1),
+       uD = (DD, JD) => {
+ ... (15 more added lines; see GitHub link above)
```

#### 113. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L4034-L4037` → after: `L3837-L3885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR3837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L3837-L3885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L3837-L3885) · [Before (L4034-L4037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L4034-L4037)

```diff
-         return new xE(this.parts.map(((OO, EO) => OO ^ yO[EO])))
-       }
-       not() {
-         return new xE(this.parts.map((OO => ~OO)))
+         return {
+           value: kD,
+           start: null !== (JD = DD.selectionStart) && void 0 !== JD ? JD : kD.length,
+           end: null !== (FD = DD.selectionEnd) && void 0 !== FD ? FD : kD.length
+         }
+       },
+       eD = (DD, JD, FD) => {
+         if (DD.readOnly) return;
+         const sD = DD instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
+         Object.getOwnPropertyDescriptor(sD, "value").set.call(DD, JD.value), jD(DD) && DD.setSelectionRange(JD.start, JD.end), (0, kD.g)(DD, new InputEvent("input", {
+           bubbles: !0,
+           inputType: FD
+         }))
+       };
+     let yD = !1;
+     const hD = (DD, JD) => !!document.execCommand(DD, !1, JD) || (yD || (yD = !0, console.warn(`execCommand("${DD}") failed; the on-screen keyboard is setting the value directly`)), !1),
+ ... (33 more added lines; see GitHub link above)
```

#### 114. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L4039-L4041` → after: `L3887-L3925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR3887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L3887-L3925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L3887-L3925) · [Before (L4039-L4041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L4039-L4041)

```diff
-       equals(OO) {
-         let {
-           parts: yO
+   },
+   12101: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => uD,
+       e: () => UD,
+       i: () => xD,
+       k: () => sD,
+       n: () => dD
+     });
+     var kD = FD(2751);
+     const sD = "controllerPadShopOpen",
+       UD = DD => kD.r.includes(DD),
+       xD = DD => Object.values(DD).some((DD => !1 !== DD.canBuy && !DD.isRewardedAd)),
+       dD = (DD, JD, FD) => {
+         var kD, sD, xD, dD;
+         const uD = DD.filter((DD => !UD(DD))),
+ ... (23 more added lines; see GitHub link above)
```

#### 115. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L4043-L4061` → after: `L3927-L3935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR3927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L3927-L3935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L3927-L3935) · [Before (L4043-L4061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L4043-L4061)

```diff
-         return this.parts.every(((OO, EO) => OO === yO[EO]))
-       }
-       toString() {
-         if (null != this.str) return this.str;
-         const OO = new Array(16);
-         return this.parts.forEach(((yO, EO) => {
-           const kO = qE(yO.toString());
-           for (let LO = 0; LO < 4; LO++) OO[LO + 4 * EO] = kO[3 - LO] || 0
-         })), this.str = TE.Qh(OO, 16).toString()
-       }
-       toJSON() {
-         return this.toString()
-       }
-     }
-     const NE = function() {
-       try {
- ... (3 more removed lines; see GitHub link above)
+         return (0, uD.jsx)(dD.e, {
+           children: (0, uD.jsx)(JD, {})
+         })
+       },
+       zD = () => {
+         var DD;
+         const JD = (0, xD.w)(),
+           [, FD] = (0, kD.useReducer)((DD => DD + 1), 0);
+         return (0, sD.f)(UD.d, FD), null !== (DD = null === JD || void 0 === JD ? void 0 : JD.hasActivePad()) && void 0 !== DD && DD
```

#### 116. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L4063-L4065` → after: `L3937-L3955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR3937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L3937-L3955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L3937-L3955) · [Before (L4063-L4065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L4063-L4065)

```diff
-     }();
-     NE && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
-       return this.toString()
+   },
+   11850: (DD, JD, FD) => {
+     FD.d(JD, {
+       B: () => pD,
+       E: () => CD,
+       I: () => nD,
+       J: () => qD,
+       M: () => rD,
+       P: () => uD,
+       T: () => zD,
+       c: () => GD,
+       e: () => cD,
+       h: () => fD,
+       l: () => SD,
+       p: () => yD,
+       q: () => hD,
+ ... (3 more added lines; see GitHub link above)
```

#### 117. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L4067-L4071` → after: `L3957-L3968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR3957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L3957-L3968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L3957-L3968) · [Before (L4067-L4071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L4067-L4071)

```diff
-     const IE = {},
-       YE = NE ? function(OO) {
-         return BigInt(OO)
-       } : function(OO) {
-         return OO instanceof xE ? OO : ("number" === typeof OO && (OO = OO.toString()), null != IE[OO] || (IE[OO] = xE.fromString(OO)), IE[OO])
+     var kD = FD(22),
+       sD = FD(2192),
+       UD = FD(11854),
+       xD = FD(11863),
+       dD = FD(3185);
+     const uD = DD => (0, xD.h)(DD),
+       pD = DD => {
+         const JD = DD.getBoundingClientRect();
+         return {
+           x: JD.left + JD.width / 2,
+           y: JD.top + JD.height / 2
+         }
```

#### 118. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L4073-L4078` → after: `L3970-L3986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR3970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L3970-L3986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L3970-L3986) · [Before (L4073-L4078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L4073-L4078)

```diff
-       XE = YE(0),
-       aE = NE ? function() {
-         return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XE) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XE)
-       } : function() {
-         let OO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XE;
-         return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XE).and(OO)
+       zD = (DD, JD, FD) => ({
+         bubbles: !0,
+         cancelable: !0,
+         composed: !0,
+         view: window,
+         clientX: DD.x,
+         clientY: DD.y,
+         screenX: DD.x,
+         screenY: DD.y,
+         button: JD,
+         buttons: FD,
+         pointerId: 1,
+         pointerType: "mouse",
+         isPrimary: !0
+       }),
+       jD = (DD, JD) => {
+ ... (1 more added lines; see GitHub link above)
```

#### 119. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L4080-L4084` → after: `L3988-L3991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR3988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L3988-L3991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L3988-L3991) · [Before (L4080-L4084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L4080-L4084)

```diff
-       CE = NE ? function() {
-         return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XE) | (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XE)
-       } : function() {
-         let OO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XE;
-         return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XE).or(OO)
+       tD = function(DD, JD) {
+         let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         const kD = 0 === FD ? 1 : 2;
+         jD(DD, new PointerEvent("pointerdown", zD(JD, FD, kD))), jD(DD, new MouseEvent("mousedown", zD(JD, FD, kD)))
```

#### 120. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L4086-L4090` → after: `L3993-L3995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR3993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L3993-L3995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L3993-L3995) · [Before (L4086-L4090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L4086-L4090)

```diff
-       PE = NE ? function() {
-         return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XE) ^ (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XE)
-       } : function() {
-         let OO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XE;
-         return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XE).xor(OO)
+       eD = function(DD, JD) {
+         let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         jD(DD, new PointerEvent("pointerup", zD(JD, FD, 0))), jD(DD, new MouseEvent("mouseup", zD(JD, FD, 0)))
```

#### 121. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L4092-L4101` → after: `L3997-L4040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR3997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L3997-L4040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L3997-L4040) · [Before (L4092-L4101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L4092-L4101)

```diff
-       rE = NE ? function(OO, yO) {
-         return OO === yO
-       } : function(OO, yO) {
-         return null == OO || null == yO ? OO == yO : OO.equals(yO)
-       };
-     var WE, AE, eE, SE, ME = {
-       combine: function() {
-         let OO = arguments.length <= 0 ? void 0 : arguments[0];
-         for (let yO = 1; yO < arguments.length; yO++) OO = CE(OO, yO < 0 || arguments.length <= yO ? void 0 : arguments[yO]);
-         return OO
+       yD = function(DD, JD) {
+         let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         tD(DD, JD, FD), eD(DD, JD, FD), jD(DD, 0 === FD ? new MouseEvent("click", zD(JD, 0, 0)) : new MouseEvent("contextmenu", zD(JD, 2, 0)))
+       },
+       hD = function(DD, JD, FD) {
+         let {
+           leaveBelow: kD = null,
+           enterBelow: sD = null
+         } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+         if (DD !== JD) {
+           if (null !== DD && void 0 !== DD && DD.isConnected) {
+             const sD = {
+               ...zD(FD, 0, 0),
+               relatedTarget: JD
+             };
+             jD(DD, new PointerEvent("pointerout", sD)), jD(DD, new MouseEvent("mouseout", sD));
+ ... (28 more added lines; see GitHub link above)
```

#### 122. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L4103-L4104` → after: `L4042-L4059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR4042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L4042-L4059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L4042-L4059) · [Before (L4103-L4104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L4103-L4104)

```diff
-       add: function(OO, yO) {
-         return yO === XE ? OO : CE(OO, yO)
+       rD = DD => {
+         kD.h.zj(UD.g, DD)
+       },
+       GD = DD => {
+         if (uD(DD)) return void rD(DD);
+         const JD = DD.hasAttribute("data-pad-focusable") ? DD.querySelector("a[href]") : null,
+           FD = null !== JD && void 0 !== JD ? JD : DD;
+         yD(FD, pD(FD))
+       },
+       BD = ".Dropdown-root.is-open",
+       LD = DD => {
+         const JD = DD.querySelector(".Dropdown-control");
+         return GD(JD), JD
+       },
+       SD = DD => {
+         var JD;
+ ... (2 more added lines; see GitHub link above)
```

#### 123. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L4106-L4107` → after: `L4061-L4062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR4061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L4061-L4062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L4061-L4062) · [Before (L4106-L4107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L4106-L4107)

```diff
-       remove: function(OO, yO) {
-         return yO === XE ? OO : PE(OO, aE(OO, yO))
+       fD = DD => {
+         for (const JD of document.querySelectorAll(BD)) JD.contains(DD) || LD(JD)
```

#### 124. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L4109-L4113` → after: `L4064-L4067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR4064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L4064-L4067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L4064-L4067) · [Before (L4109-L4113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L4109-L4113)

```diff
-       filter: aE,
-       invert: NE ? function() {
-         return ~(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XE)
-       } : function() {
-         return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XE).not()
+       nD = DD => null !== DD.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
+       qD = DD => {
+         const JD = DD ? document.elementFromPoint(DD.x, DD.y) : null;
+         return !(null === JD || void 0 === JD || !JD.closest("[data-pad-repeat]"))
```

#### 125. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L4115-L4116` → after: `L4069-L4071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR4069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L4069-L4071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L4069-L4071) · [Before (L4115-L4116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L4115-L4116)

```diff
-       has: function(OO, yO) {
-         return rE(aE(OO, yO), yO)
+       ID = DD => {
+         var JD;
+         return null !== (JD = [...DD.querySelectorAll("[data-pad-back]")].find(dD.q)) && void 0 !== JD ? JD : null
```

#### 126. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L4118-L4119` → after: `L4073-L4075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR4073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L4073-L4075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L4073-L4075) · [Before (L4118-L4119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L4118-L4119)

```diff
-       hasAny: function(OO, yO) {
-         return !rE(aE(OO, yO), XE)
+       cD = DD => {
+         const JD = ID(DD);
+         return !!JD && (GD(JD), !0)
```

#### 127. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L4121-L4126` → after: `L4077-L4079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR4077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L4077-L4079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L4077-L4079) · [Before (L4121-L4126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L4121-L4126)

```diff
-       equals: rE,
-       deserialize: YE,
-       getFlag: NE ? function(OO) {
-         return BigInt(1) << BigInt(OO)
-       } : function(OO) {
-         return xE.fromBit(OO)
+       CD = DD => {
+         var JD, FD, kD, sD;
+         return null !== (JD = null !== (FD = null !== (kD = DD.getAttribute("data-pad-key")) && void 0 !== kD ? kD : DD.getAttribute("href")) && void 0 !== FD ? FD : null === (sD = DD.querySelector("a[href]")) || void 0 === sD ? void 0 : sD.getAttribute("href")) && void 0 !== JD  … [truncated]
```

#### 128. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L4128-L4190` → after: `L4081-L4085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR4081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L4081-L4085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L4081-L4085) · [Before (L4128-L4190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L4128-L4190)

```diff
-     };
-     ! function(OO) {
-       OO[OO.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", OO[OO.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", OO[OO.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", OO[OO.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", OO[OO.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", OO[OO.RATELIMITED = 4002] … [truncated]
-     }(WE || (WE = {})),
-     function(OO) {
-       OO[OO.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", OO[OO.INVALID_COMMAND = 4002] = "INVALID_COMMAND", OO[OO.INVALID_GUILD = 4003] = "INVALID_GUILD", OO[OO.INVALID_EVENT = 4004] = "INVALID_EVENT", OO[OO.INVALID_CHANNEL = 4005] = "INVALID_CHANNEL", OO[OO.INVALID_PERMISSIONS =  … [truncated]
-     }(AE || (AE = {})),
-     function(OO) {
-       OO.LANDSCAPE = "landscape", OO.PORTRAIT = "portrait"
-     }(eE || (eE = {})),
-     function(OO) {
-       OO.MOBILE = "mobile", OO.DESKTOP = "desktop"
-     }(SE || (SE = {}));
-     Object.freeze({
-       CREATE_INSTANT_INVITE: ME.getFlag(0),
-       KICK_MEMBERS: ME.getFlag(1),
- ... (47 more removed lines; see GitHub link above)
+   },
+   9542: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => UD,
+       h: () => xD
```

#### 129. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L4192-L4194` → after: `L4087-L4089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR4087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L4087-L4089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L4087-L4089) · [Before (L4192-L4194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L4192-L4194)

```diff
- 
-     function Ok(OO) {
-       return JE((yO => {
+     var kD = FD(66);
+     const sD = new WeakMap,
+       UD = DD => {
```

#### 130. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L4196-L4606` → after: `L4091-L4092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR4091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L4091-L4092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L4091-L4092) · [Before (L4196-L4606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L4196-L4606)

```diff
-         const [kO] = null !== (EO = Object.entries(OO).find((OO => {
-           let [, EO] = OO;
-           return EO === yO
-         }))) && void 0 !== EO ? EO : [];
-         return null != yO && void 0 === kO ? OO.UNHANDLED : yO
-       }), Wy().or(Ay()))
-     }
- 
-     function yk(OO) {
-       const yO = Cy().transform((yO => {
-         const EO = OO.safeParse(yO);
-         return EO.success ? EO.data : OO._def.defaultValue()
-       }));
-       return yO.overlayType = OO, yO
-     }
-     const Ek = oE.object({
- ... (395 more removed lines; see GitHub link above)
+         const FD = DD.closest("[data-pad-slider]");
+         return FD && null !== (JD = sD.get(FD)) && void 0 !== JD ? JD : null
```

#### 131. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L4608-L5503` → after: `L4094-L4107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR4094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L4094-L4107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L4094-L4107) · [Before (L4608-L5503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L4608-L5503)

```diff
-       Ik = HE({
-         id: Wy(),
-         type: Ok(Nk),
-         guild_id: Wy().optional().nullable(),
-         position: Ay().optional().nullable(),
-         permission_overwrites: BE(xk).optional().nullable(),
-         name: Wy().optional().nullable(),
-         topic: Wy().optional().nullable(),
-         nsfw: My().optional().nullable(),
-         last_message_id: Wy().optional().nullable(),
-         bitrate: Ay().optional().nullable(),
-         user_limit: Ay().optional().nullable(),
-         rate_limit_per_user: Ay().optional().nullable(),
-         recipients: BE(mk).optional().nullable(),
-         icon: Wy().optional().nullable(),
-         owner_id: Wy().optional().nullable(),
- ... (880 more removed lines; see GitHub link above)
+       xD = (DD, JD) => {
+         const FD = (0, kD.useRef)(JD);
+         FD.current = JD, (0, kD.useEffect)((() => {
+           if (DD.current) return ((DD, JD) => (sD.set(DD, JD), () => {
+             sD.get(DD) === JD && sD.delete(DD)
+           }))(DD.current, {
+             adjust: DD => {
+               FD.current.adjust(DD)
+             },
+             setFraction: DD => {
+               FD.current.setFraction(DD)
+             },
+             endDrag: () => {
+               FD.current.endDrag()
```

#### 132. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L5587-L6861` → after: `L4110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR4110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L4110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L4110) · [Before (L5587-L6861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L5587-L6861)

```diff
-         };
-         vz.forEach((yO => {
-           ! function(OO, yO, EO) {
-             const kO = OO[yO],
-               LO = OO;
-             kO && (OO[yO] = function() {
-               const OO = [].slice.call(arguments),
-                 zO = "" + OO.join(" ");
-               EO(yO, zO), kO.apply(LO, OO)
-             })
-           }(console, yO, OO)
-         }))
-       }
-       handleClose(OO) {
-         aL.parse(OO)
-       }
- ... (1259 more removed lines; see GitHub link above)
+         }), [DD])
```

#### 133. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L6863-L6868` → after: `L4112-L4113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR4112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L4112-L4113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/191.js#L4112-L4113) · [Before (L6863-L6868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/191.js#L6863-L6868)

```diff
-     }(Dn, Dn.exports));
-     "function" === typeof SuppressedError && SuppressedError;
-     const {
-       j: Un
-     } = kO
-   }
+   },
+   12116: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/192.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/192.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4)

#### 1. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L4-L15` → after: `L4-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L4-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/192.js#L4-L26) · [Before (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/192.js#L4-L15)

```diff
-   9316: (OO, yO, EO) => {
-     EO.r(yO), EO.d(yO, {
-       BloxdMsnAccountSdk: () => hO,
-       MsnSdkAdaptor: () => wO
-     });
-     var kO = EO(1608),
-       LO = EO(1339),
-       zO = EO(6029),
-       nO = EO(692),
-       dO = EO(2138);
-     const BO = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
-     let HO = null;
+   12231: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => pD,
+       g: () => uD,
+       h: () => eD,
+       l: () => zD
+     });
+     var kD = FD(12192),
+       sD = FD(4261);
+     const UD = [{
+         id: "shop",
+         key: ".TouchInventoryKey.ShopKey",
+         x: "--touch-shop-onscreen-x",
+         y: "--touch-shop-onscreen-y",
+         on: "--touch-shop-onscreen-on"
+       }, {
+ ... (7 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L17-L47` → after: `L28-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L28-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/192.js#L28-L75) · [Before (L17-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/192.js#L17-L47)

```diff
-     function QO() {
-       return HO ??= async function() {
-         await (0, LO.e)(BO, {}, !1);
-         for (let OO = 0; OO < 50 && !window.$msstart; OO++) await (0, nO.I)(100)
-       }(), HO
-     }
-     class hO {
-       constructor() {}
-       static async setup() {
-         if (null !== (0, dO.c)()) return new hO;
-         try {
-           await Promise.race([QO(), (0, nO.I)(1e4).then((() => {
-             throw new Error("Not loaded after 10000ms")
-           }))])
-         } catch (OO) {
-           return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", OO), null
- ... (15 more removed lines; see GitHub link above)
+     function dD(DD) {
+       return UD.find((JD => DD.matches(JD.key)))
+     }
+ 
+     function uD(DD) {
+       var JD, FD;
+       return null !== (JD = null === (FD = dD(DD)) || void 0 === FD ? void 0 : FD.id) && void 0 !== JD ? JD : null
+     }
+ 
+     function pD(DD) {
+       const JD = DD.getBoundingClientRect(),
+         FD = function(DD) {
+           var JD;
+           const FD = dD(DD),
+             kD = null === (JD = DD.parentElement) || void 0 === JD ? void 0 : JD.style;
+           return FD && kD ? {
+ ... (32 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L49` → after: `L77-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L77-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/192.js#L77-L131) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/192.js#L49)

```diff
-         return null !== (OO = (0, dO.c)()) && void 0 !== OO ? OO : await window.$msstart.signInAsync()
+         const FD = DD.defaultView;
+         if (!FD || !DD.body) return null;
+         let kD = yD.get(DD);
+         null !== (JD = kD) && void 0 !== JD && JD.isConnected || (kD = DD.createElement("div"), kD.setAttribute("aria-hidden", "true"), kD.style.cssText = "position: fixed; inset: var(--hud-inset-top) var(--hud-inset-right) var(--hud-inset-bottom) var(--hud-inset-left); visibilit … [truncated]
+         const sD = kD.getBoundingClientRect();
+         if (sD.width <= 0 || sD.height <= 0) return null;
+         return {
+           top: sD.top,
+           right: FD.innerWidth - sD.right,
+           bottom: FD.innerHeight - sD.bottom,
+           left: sD.left
+         }
+       }(DD);
+       const FD = DD.querySelector(xD),
+         sD = DD.defaultView;
+       if (!FD || !sD || null === JD || FD.classList.contains("InventoryOpen") || FD.closest(".TouchInventoryOpen") || FD.querySelector("[data-pressing]")) return;
+ ... (39 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L52-L94` → after: `L134-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L134-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/192.js#L134-L470) · [Before (L52-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/192.js#L52-L94)

```diff
-     const VO = 20,
-       tO = {
-         top: [{
-           width: 970,
-           height: 250
-         }, {
-           width: 728,
-           height: 90
-         }, {
-           width: 320,
-           height: 50
-         }],
-         right: [{
-           width: 300,
-           height: 600
-         }, {
- ... (27 more removed lines; see GitHub link above)
+     const yD = new WeakMap
+   },
+   12217: (DD, JD, FD) => {
+     FD.d(JD, {
+       B: () => pD,
+       D: () => SD,
+       G: () => rD,
+       H: () => yD,
+       K: () => zD,
+       M: () => hD,
+       N: () => ID,
+       Q: () => cD,
+       T: () => jD,
+       e: () => sD,
+       f: () => UD,
+       g: () => GD,
+ ... (321 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L96-L97` → after: `L472-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L472-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/192.js#L472-L492) · [Before (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/192.js#L96-L97)

```diff
-         square: {
-           1: []
+         tD = function(DD, JD, FD, kD) {
+           const sD = zD.e;
+           return fD(DD, JD, FD, kD, DD.touchKeys, sD, (DD => ({
+             left: JD.left - sD,
+             top: DD - JD.height - sD,
+             right: JD.right + sD,
+             bottom: DD + sD
+           })))
+         }(DD, jD, UD(jD), UD);
+       if (!pD) return {
+         overSlots: !1,
+         shift: 0,
+         rise: LD(DD, SD(DD, jD, tD, UD))
+       };
+       const eD = DD.endBottom - xD,
+         yD = null === tD ? eD : Math.min(eD, DD.rowTop - tD),
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L99-L100` → after: `L494-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L494-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/192.js#L494-L669) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/192.js#L99-L100)

```diff
-         skyscraper: {
-           2: []
+         rD = yD === eD ? UD(hD) : null !== (sD = UD(hD)) && void 0 !== sD ? sD : Math.ceil(DD.rowTop - yD);
+       return {
+         overSlots: !1,
+         shift: 0,
+         rise: LD(DD, SD(DD, hD, rD, UD))
+       }
+     }
+ 
+     function LD(DD, JD) {
+       return null === JD ? null : Math.min(JD, Math.max(0, Math.floor(DD.rowTop - DD.height)))
+     }
+ 
+     function SD(DD, JD, FD, kD) {
+       var sD;
+       const UD = JD.right - Math.max(DD.width, nD);
+       return fD(DD, JD, FD, kD, null !== (sD = DD.keyFaces) && void 0 !== sD ? sD : [], zD.f, (FD => ({
+ ... (160 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L103-L105` → after: `L699-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L699-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/192.js#L699-L729) · [Before (L103-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/192.js#L103-L105)

```diff
-     class wO extends kO.c {
-       constructor() {
-         super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
+       if (!(0, kD.l)(DD, pD, 0)) return {
+         x: 0,
+         y: 0
+       };
+       const zD = [{
+           x: 0,
+           y: pD.top - DD.bottom
+         }, {
+           x: 0,
+           y: pD.bottom - DD.top
+         }, {
+           x: pD.left - DD.right,
+           y: 0
+         }, {
+           x: pD.right - DD.left,
+           y: 0
+ ... (15 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L107-L108` → after: `L731-L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L731-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/192.js#L731-L755) · [Before (L107-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/192.js#L107-L108)

```diff
-       static async setup() {
-         return await QO(), new wO
+     }
+ 
+     function zD(DD, JD, FD, UD) {
+       let xD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : sD.e;
+       if (!JD || !(0, kD.l)(DD, {
+           left: JD.left - xD,
+           top: JD.top - xD,
+           right: JD.right + xD,
+           bottom: JD.bottom + xD
+         }, 0)) return {
+         x: 0,
+         y: 0
+       };
+       const dD = (0, sD.M)(Math.floor(JD.top - xD - DD.bottom), UD, (JD => ({
+         left: DD.left,
+         top: DD.top + JD,
+ ... (9 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L110-L111` → after: `L757-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L757-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/192.js#L757-L770) · [Before (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/192.js#L110-L111)

```diff
-       playVideoAd(OO, yO) {
-         this.playVideoOrRewarded("video", OO, OO)
+     }
+     const jD = new WeakMap,
+       tD = ["--shop-ring-clear-x", "--shop-ring-clear-y", "--shop-ring-clear-on"];
+ 
+     function eD(DD, JD) {
+       var FD;
+       const kD = `${JD.x},${JD.y}`;
+       if ((null !== (FD = jD.get(DD)) && void 0 !== FD ? FD : "0,0") !== kD) {
+         jD.set(DD, kD);
+         for (const [FD, sD] of [
+             [tD[0], 0 === JD.x ? "" : `${JD.x}px`],
+             [tD[1], 0 === JD.y ? "" : `${JD.y}px`],
+             [tD[2], "0,0" === kD ? "" : "1"]
+           ]) "" === sD ? DD.style.removeProperty(FD) : DD.style.setProperty(FD, sD)
```

#### 10. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L113-L114` → after: `L772-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L772-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/192.js#L772-L930) · [Before (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/192.js#L113-L114)

```diff
-       playRewarded(OO, yO) {
-         this.playVideoOrRewarded("rewarded", OO, yO)
+     }
+     const yD = [".HotBarContainer.Touch .HotBarGameItemsContainer", ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)", ".TouchSprintHit:not(.HudPreviewGhost)"].join(", ");
+ 
+     function hD(DD) {
+       const {
+         classList: JD,
+         style: FD
+       } = DD, kD = JD.contains("Resting") || JD.contains("AutorunHome");
+       return [JD.contains("Resting"), kD, FD.display, FD.width, kD ? FD.transform : "" !== FD.transform].join("|")
+     }
+ 
+     function rD(DD) {
+       var JD;
+       const FD = DD.documentElement.classList,
+         kD = DD.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
+         jD = null === kD || void 0 === kD ? void 0 : kD.closest(".BottomMiddleElements"),
+ ... (143 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L116-L119` → after: `L932-L990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L932-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/192.js#L932-L990) · [Before (L116-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/192.js#L116-L119)

```diff
-       canShowBloxdAd(OO) {
-         for (const yO in gO)
-           if (OO.adId in gO[yO]) return !1;
-         return !0
+     }
+     const eD = `.TouchInventoryKey, .TouchSprintKey, ${xD.b}`;
+ 
+     function yD(DD, JD) {
+       const FD = JD.map((JD => {
+         const FD = DD.ownerDocument.createElement("div");
+         return FD.className = `TouchSlotProbe TouchSlot${JD}`, {
+           slot: JD,
+           probe: FD
+         }
+       }));
+       DD.append(...FD.map((DD => {
+         let {
+           probe: JD
+         } = DD;
+         return JD
+ ... (43 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L121-L146` → after: `L992-L1005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L992-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/192.js#L992-L1005) · [Before (L121-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/192.js#L121-L146)

```diff
-       async renderBanner(OO) {
-         if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,zO.e)(OO)}: msn placement is already showing so not requesting`);
-         const yO = gO[OO.adType][OO.adId];
-         if ((0, nO.C)(yO)) return void console.warn(`AD ${(0,zO.e)(OO)}: no msn placement is configured for this bloxd placement so not showing any ad`);
-         const EO = [];
-         for (const kO of yO)
-           for (const OO of tO[kO])
-             if (OO.width <= window.innerWidth - 40 && OO.height <= window.innerHeight - 40) {
-               const yO = {
-                 placement: kO,
-                 width: OO.width,
-                 height: OO.height
-               };
-               if (!EO.some((OO => DO(yO, OO)))) {
-                 EO.push(yO);
-                 break
- ... (10 more removed lines; see GitHub link above)
+     }
+ 
+     function hD(DD, JD) {
+       const [FD, UD] = (0, kD.useState)((() => (0, dD.j)(DD)));
+       return (0, kD.useLayoutEffect)((() => {
+         var FD;
+         const kD = JD.current;
+         if (!kD) return;
+         const uD = (0, dD.j)(DD),
+           zD = () => {
+             const DD = yD(kD, uD);
+             UD((JD => {
+               const FD = null !== DD && void 0 !== DD ? DD : JD.length === uD.length ? JD : uD;
+               return FD.join() === JD.join() ? JD : FD
```

#### 13. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L148-L149` → after: `L1007-L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1007-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/192.js#L1007-L1046) · [Before (L148-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/192.js#L148-L149)

```diff
-           }
-         } else console.warn(`AD ${(0,zO.e)(OO)}: couldn't find an msn unit that fit screen size`)
+           };
+         zD(), window.addEventListener("resize", zD);
+         const jD = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(zD);
+         null === jD || void 0 === jD || jD.observe(null !== (FD = kD.closest(".BottomRightElements")) && void 0 !== FD ? FD : kD);
+         const tD = [(0, sD.j)(xD.e, zD), (0, sD.j)(pD.d, zD), (0, sD.j)(xD.u, zD)];
+         return () => {
+           window.removeEventListener("resize", zD), null === jD || void 0 === jD || jD.disconnect();
+           for (const DD of tD) DD()
+         }
+       }), [DD, JD]), FD.length === (0, dD.j)(DD).length ? FD : (0, dD.j)(DD)
+     }
+   },
+   12192: (DD, JD, FD) => {
+     FD.d(JD, {
+       B: () => pD,
+       D: () => yD,
+ ... (24 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L151-L152` → after: `L1048-L1066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1048-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/192.js#L1048-L1066) · [Before (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/192.js#L151-L152)

```diff
-       async clearBanner(OO) {
-         null !== this.currentlyShowingBannerPlacement && (0, zO.e)(OO) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,zO.e)(OO)}: Attempting to clear msn banner ads for banner`, OO), await this.clearAllBannerAds())
+     }
+ 
+     function UD(DD) {
+       return 0 === DD.length ? null : DD.reduce(((DD, JD) => ({
+         left: Math.min(DD.left, JD.left),
+         top: Math.min(DD.top, JD.top),
+         right: Math.max(DD.right, JD.right),
+         bottom: Math.max(DD.bottom, JD.bottom)
+       })))
+     }
+ 
+     function xD(DD, JD) {
+       const FD = Math.max(0, (JD - (DD.right - DD.left)) / 2),
+         kD = Math.max(0, (JD - (DD.bottom - DD.top)) / 2);
+       return {
+         left: DD.left - FD,
+ ... (3 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L154-L161` → after: `L1068-L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1068-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/192.js#L1068-L1079) · [Before (L154-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/192.js#L154-L161)

```diff
-       async clearAllBannerAds() {
-         try {
-           if (this.isCurrentlyClearingAllBanners) return;
-           this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
-         } catch (OO) {
-           console.log("AD: Error while clearing all msn banner ads", OO)
-         } finally {
-           this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
+     }
+ 
+     function dD(DD, JD) {
+       return JD.x >= DD.left && JD.x <= DD.right && JD.y >= DD.top && JD.y <= DD.bottom
+     }
+ 
+     function uD(DD, JD, FD) {
+       let kD = null,
+         UD = 1 / 0;
+       for (const {
+           id: sD,
+           box: xD
```

#### 16. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L164` → after: `L1125-L1209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1125-L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/192.js#L1125-L1209) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/192.js#L164)

```diff
-       playVideoOrRewarded(OO, yO, EO) {
+     }
+ 
+     function tD(DD, JD, FD, kD) {
+       return JD <= 0 || FD <= 0 ? 1 : Math.max(.05, Math.min(1, DD / JD, kD / FD))
+     }
+ 
+     function eD(DD, JD, FD) {
+       return Math.min(DD.right, JD.right) - Math.max(DD.left, JD.left) > FD && Math.min(DD.bottom, JD.bottom) - Math.max(DD.top, JD.top) > FD
+     }
+ 
+     function yD(DD, JD) {
+       const FD = (DD, JD, FD, kD) => JD - DD > kD - FD ? FD - DD > JD - kD ? kD - JD : FD - DD : DD < FD ? FD - DD : JD > kD ? kD - JD : 0;
+       return {
+         x: FD(DD.left, DD.right, JD.left, JD.right),
+         y: FD(DD.top, DD.bottom, JD.top, JD.bottom)
+       }
+ ... (69 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L166` → after: `L1211-L1224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1211-L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/192.js#L1211-L1224) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/192.js#L166)

```diff
-           console.error(`AD: Error while playing MSN ${OO} ad: `, yO), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), EO()
+           const UD = JD[DD],
+             {
+               x: xD,
+               y: dD
+             } = UD && sD(DD) ? (0, kD.D)(UD, FD) : {
+               x: 0,
+               y: 0
+             };
+           return UD && {
+             left: UD.left + xD,
+             top: UD.top + dD,
+             right: UD.right + xD,
+             bottom: UD.bottom + dD
+           }
```

#### 18. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L168-L183` → after: `L1226-L1257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1226-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/192.js#L1226-L1257) · [Before (L168-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/192.js#L168-L183)

```diff
-         if (window.$msstart) {
-           console.log(`AD: Attempting to play MSN ${OO} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
-           const EO = async () => {
-             try {
-               const EO = await window.$msstart.loadAdsAsync("rewarded" === OO),
-                 kO = await window.$msstart.showAdsAsync(EO.instanceId);
-               this.clearAllBannerAds(), await kO.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${OO} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), yO()
-             } catch (EO) {
-               kO(EO)
-             }
-           };
-           window.adStartSoPause(null, {
-             preventMovement: !0
-           }), EO()
-         } else kO(`AD: Can't play MSN ${OO} ad because sdk is not loaded`)
-       }
+         return DD.flatMap((DD => {
+           const xD = JD[DD];
+           if ("inventory" !== DD || !xD || xD.right - xD.left <= FD.right - FD.left && xD.bottom - xD.top <= FD.bottom - FD.top) return [DD];
+           const [dD, uD] = [UD("shop"), UD("bag")];
+           return dD && uD && !(0, kD.l)(dD, uD, 0) ? ["shop", "bag"].filter(sD) : [DD]
+         }))
+       },
+       yD = new Map([
+         ["cluster", dD],
+         ["inventory", uD]
+       ]),
+       hD = ["cluster"],
+       rD = [...hD, ...sD.u.filter((DD => !hD.includes(DD) && !UD[DD]))],
+       GD = DD => [DD, ...xD(DD).flatMap(GD)],
+       BD = rD.flatMap(GD).map((DD => ({
+         id: DD,
+ ... (16 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L187-L196` → after: `L1292-L1323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1292-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/192.js#L1292-L1323) · [Before (L187-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/192.js#L187-L196)

```diff
-       let yO, EO;
-       switch (OO.placement) {
-         case "top":
-           yO = (window.innerWidth - OO.width) / 2, EO = VO;
-           break;
-         case "right":
-           yO = window.innerWidth - OO.width - VO, EO = window.innerHeight / 2 - OO.height / 2 - 10;
-           break;
-         case "left":
-           yO = VO, EO = window.innerHeight / 2 - OO.height / 2 - 10
+       return DD ? ["X"] : ["P", "X"]
+     }
+     const uD = Object.freeze({
+       faces: null,
+       names: Object.freeze({}),
+       shop: !0,
+       bag: !0,
+       sprint: !0,
+       items: null,
+       legacyRow: kD.b ? null : Object.freeze({
+         rowIcons: sD.A,
+         pinnedIcons: Object.freeze({
+           rightOfCamera: null,
+           leftEnd: null
+         })
+       })
+ ... (16 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L199-L202` → after: `L1331-L1337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1331-L1337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/192.js#L1331-L1337) · [Before (L199-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/192.js#L199-L202)

```diff
-         x1: yO,
-         y1: EO,
-         x2: yO + OO.width,
-         y2: EO + OO.height
+         faces: Object.keys(kD).length > 0 ? kD : null,
+         names: sD,
+         shop: pD(".TouchInventoryKey.ShopKey"),
+         bag: pD(".TouchInventoryKey.BagKey"),
+         sprint: pD(".TouchSprintHit"),
+         items: zD.length > 0 ? zD : null,
+         legacyRow: JD
```

#### 21. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L207-L209` → after: `L1342-L1745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1342-L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/192.js#L1342-L1745) · [Before (L207-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/192.js#L207-L209)

```diff
-       const EO = bO(OO),
-         kO = bO(yO);
-       return !(EO.x2 <= kO.x1 || kO.x2 <= EO.x1 || EO.y2 <= kO.y1 || kO.y2 <= EO.y1)
+       const {
+         faces: FD
+       } = DD;
+       return null === FD || UD.some((DD => xD[DD] === JD && void 0 !== FD[DD]))
+     }
+ 
+     function jD(DD, JD) {
+       const FD = {};
+       for (const kD of [...dD(JD), "G"]) {
+         const JD = DD.names[kD];
+         JD && (FD[xD[kD]] = JD)
+       }
+       return FD
+     }
+ 
+     function tD(DD, JD) {
+ ... (388 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/193.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/193.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2)

#### 1. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/193.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/193.js#L2)

```diff
- export const ids = [193];
+ export const ids = [193, 293];
```

#### 2. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L4` → after: `L4-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L4-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/193.js#L4-L131) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/193.js#L4)

```diff
-   9321: (OO, yO, EO) => {
+   41665: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => rD,
+       i: () => eD,
+       l: () => hD
+     });
+     var kD = FD(1319),
+       sD = FD.n(kD),
+       UD = FD(4316),
+       xD = FD(12639),
+       dD = FD(41676),
+       uD = FD(1447),
+       pD = FD(12636),
+       zD = FD(41669),
+       jD = FD(1349);
+ 
+ ... (112 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L6-L10` → after: `L133-L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L133-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/193.js#L133-L749) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/193.js#L6-L10)

```diff
-       GameDistributionSdkAdaptor: () => zO
-     });
-     var kO = EO(1608),
-       LO = EO(1339);
-     class zO extends kO.c {
+       PlayerProfileAchievements: () => qD,
+       default: () => nD
+     });
+     FD(55361), FD(41656);
+     var kD = FD(66),
+       sD = FD(41696),
+       UD = FD(1447),
+       xD = FD(44692),
+       dD = FD(44710),
+       uD = FD(44701),
+       pD = (FD(55364), FD(1748)),
+       zD = FD(44600),
+       jD = FD(44607),
+       tD = FD(1558),
+       eD = FD(41681),
+       yD = FD(1349);
+ ... (601 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L12` → after: `L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/193.js#L751) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/193.js#L12)

```diff
-         super(), this.setOnEndCb = OO, this.name = "gamedistribution"
+         this.deps = DD, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
```

#### 5. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L14-L53` → after: `L753-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L753-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/193.js#L753-L760) · [Before (L14-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/193.js#L14-L53)

```diff
-       static async setup() {
-         let OO;
-         let yO;
-         return window.GD_OPTIONS = {
-           gameId: "b35b336d21654aa5a378480d13ed7225",
-           onEvent: EO => {
-             const kO = () => {
-               yO && (window.adCompleteSoResume(), yO = !1), OO && (OO(), OO = null)
-             };
-             switch (EO.name) {
-               case "SDK_GAME_START":
-                 console.log("Gamedis SDK_GAME_START"), yO = !1, OO ? (OO(), OO = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
-                 break;
-               case "SDK_GAME_PAUSE":
-                 console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
-                   preventMovement: !0
- ... (24 more removed lines; see GitHub link above)
+       play(DD, JD) {
+         var FD;
+         if (!this.deps.enabled()) return;
+         const kD = xD[DD],
+           sD = null !== JD && void 0 !== JD ? JD : kD.pattern;
+         if (null === sD) return void console.warn("No vibration pattern for", DD);
+         const UD = this.deps.now();
+         UD - this.lastAnyAt < 40 && kD.priority < this.playingPriority || UD - (null !== (FD = this.lastAt.get(DD)) && void 0 !== FD ? FD : -1 / 0) < kD.minGapMs || UD < this.playingUntil && kD.priority < this.playingPriority || (this.lastAt.set(DD, UD), this.lastAnyAt = UD, this … [truncated]
```

#### 6. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L55-L67` → after: `L762-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L762-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/193.js#L762-L785) · [Before (L55-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/193.js#L55-L67)

```diff
-       playVideoAd(OO, yO) {
-         this.setOnEndCb(OO), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
-       }
-       willRequestBanner() {
-         return void 0 !== window.gdsdk.AdType.Display
-       }
-       renderBanner(OO) {
-         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(OO.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, OO.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
-           containerId: OO.divId
-         }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((OO => console.info(OO)))) : console.error("window.gdsdk.AdType.Display is undefined")
-       }
-     }
-   }
+     }({
+       vibrate: DD => {
+         navigator.vibrate([...DD])
+       },
+       now: () => performance.now(),
+       enabled: () => dD() && kD.e.get("isTouchScreen") && kD.e.get("clientEscMenuOptions").vibration && !(0, sD.h)()
+     })
+   },
+   38299: (DD, JD, FD) => {
+     function kD(DD, JD, FD) {
+       "x" === FD ? DD.scrollLeft = Math.min(JD.offsetLeft, Math.max(DD.scrollLeft, JD.offsetLeft + JD.offsetWidth - DD.clientWidth)) : DD.scrollTop = Math.min(JD.offsetTop, Math.max(DD.scrollTop, JD.offsetTop + JD.offsetHeight - DD.clientHeight))
+     }
+     FD.d(JD, {
+       d: () => kD
+     })
+   },
+ ... (8 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/194.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/194.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27)

#### 1. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/194.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/194.js#L4-L6)

```diff
-   9329: (OO, yO, EO) => {
-     EO.r(yO), EO.d(yO, {
-       CoolMathGamesSdkAdaptor: () => zO
+   9586: (DD, JD, FD) => {
+     FD.d(JD, {
+       encodeBinaryMessageWithMetricsCookies: () => sD
```

#### 2. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L8-L53` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/194.js#L8-L11) · [Before (L8-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/194.js#L8-L53)

```diff
-     var kO = EO(1608),
-       LO = EO(1339);
-     class zO extends kO.c {
-       constructor() {
-         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
-           console.error("adBreakStartCallback not set")
-         }, this.adBreakCompleteCallback = () => {
-           console.error("adBreakCompleteCallback not set")
-         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
-       }
-       doAdBreakStart() {
-         this.adBreakStartCallback();
-         const OO = document.getElementsByClassName("ads-popup");
-         for (const yO of OO) yO instanceof HTMLElement && (yO.style.position = "fixed")
-       }
-       doAdBreakComplete() {
- ... (30 more removed lines; see GitHub link above)
+     var kD = FD(3368);
+ 
+     function sD(DD) {
+       return kD.h.toBuffer(DD)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/195.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/195.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985)

#### 1. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/195.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/195.js#L4)

```diff
-   9337: (OO, yO, EO) => {
+   9614: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/195.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/195.js#L6)

```diff
-       AdMobSdkAdaptor: () => jO
+       BloxdDiscordSDK: () => rD,
+       DiscordLoginCancelledError: () => hD,
+       discordPopupTimeoutMs: () => yD
```

#### 3. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L8-L31` → after: `L10-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L10-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/195.js#L10-L24) · [Before (L8-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/195.js#L8-L31)

```diff
-     var kO = EO(1608),
-       LO = EO(21),
-       zO = EO(6704),
-       nO = EO(2096),
-       dO = EO(2126),
-       BO = EO(803),
-       HO = EO(9346),
-       QO = EO(1796),
-       hO = EO(1807),
-       VO = EO(1801);
- 
-     function tO(OO, yO, EO) {
-       try {
-         (0, hO.reportClientAnalyticsEvent)({
-           type: "milestone",
-           milestone: OO,
- ... (8 more removed lines; see GitHub link above)
+     var kD = FD(708),
+       sD = FD(412),
+       UD = FD(1393),
+       xD = FD(1411),
+       dD = FD.n(xD),
+       uD = FD(1455),
+       pD = FD(27),
+       zD = FD(723),
+       jD = FD(2612),
+       tD = FD(1748),
+       eD = FD(1459);
+     const yD = 6e5;
+     class hD extends Error {
+       constructor() {
+         super(...arguments), this.name = UD.discordLoginCancelledErrorName
```

#### 4. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L87-L89` → after: `L28-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L28-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/195.js#L28-L37) · [Before (L87-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/195.js#L87-L89)

```diff
-       constructor(OO) {
-         this.slotByPlacement = new Map, this.lastEventAtMs = new Map;
-         for (const [yO, EO] of Object.entries(OO)) void 0 !== EO && this.slotByPlacement.set(EO, yO)
+       constructor() {
+         this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirect … [truncated]
+         const DD = new URL(this.discordRedirectUrl).origin;
+         window.addEventListener("message", (JD => {
+           var FD;
+           if (JD.origin !== DD || "oauth_authentication_discord" !== (null === (FD = JD.data) || void 0 === FD ? void 0 : FD.type)) return;
+           if ("string" !== typeof JD.data.code || !JD.data.code) return void this.failPopup(new hD("Discord authentication was cancelled on Discord"));
+           const kD = this.popupWindowPromiseResolve;
+           this.resetPopupState(), null === kD || void 0 === kD || kD(JD.data.code)
+         }))
```

#### 5. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L91-L92` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/195.js#L39-L40) · [Before (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/195.js#L91-L92)

```diff
-       requested(OO, yO) {
-         yO ? this.Dh(OO, "load", "superseded", null) : this.lastEventAtMs.set(OO, performance.now())
+       resetPopupState() {
+         null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseRe … [truncated]
```

#### 6. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L94-L95` → after: `L42-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L42-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/195.js#L42-L45) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/195.js#L94-L95)

```diff
-       closed(OO, yO) {
-         yO && this.Dh(OO, "load", "closed", null)
+       failPopup(DD) {
+         var JD;
+         const FD = this.popupWindowPromiseReject;
+         null === (JD = this.popupWindow) || void 0 === JD || JD.close(), this.resetPopupState(), null === FD || void 0 === FD || FD(DD)
```

#### 7. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L97-L114` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/195.js#L47-L49) · [Before (L97-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/195.js#L97-L114)

```diff
-       answered(OO, yO, EO, kO) {
-         let {
-           answersLoad: LO,
-           up: zO,
-           hh: nO
-         } = yO;
-         if (!zO && !LO) return;
-         let dO = "refresh";
-         zO ? LO ? dO = "load" : nO && (dO = "hidden") : dO = "late";
-         const BO = function(OO, yO) {
-           var EO, kO;
-           if (OO) return "filled";
-           if (null === yO) return "other";
-           if (ZO.has(yO)) return "kept_dropped";
-           const LO = null === (EO = vO.exec(yO)) || void 0 === EO || null === (kO = EO[1]) || void 0 === kO ? void 0 : kO.replaceAll("-", "_");
-           return void 0 !== LO && JO.has(LO) ? LO : "other"
- ... (2 more removed lines; see GitHub link above)
+       openDiscordOAuthWindow() {
+         const DD = eD.e.discordClientID;
+         return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${DD}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${wi … [truncated]
```

#### 8. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L116-L135` → after: `L51-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L51-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/195.js#L51-L128) · [Before (L116-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/195.js#L116-L135)

```diff
-       Dh(OO, yO, kO, LO) {
-         const zO = this.slotByPlacement.get(OO);
-         var nO, dO;
-         if (GO && void 0 !== zO) try {
-           var HO;
-           const tO = performance.now();
-           (0, hO.reportClientAnalyticsEvent)({
-             type: "milestone",
-             milestone: "app_banner_answer",
-             durationMs: (0, VO.c)(tO - (null !== (HO = this.lastEventAtMs.get(OO)) && void 0 !== HO ? HO : tO), BO.ib),
-             elementValue: `${zO}:${yO}:${kO}`,
-             ...(0, QO.d)()
-           }), null !== LO && "kept_dropped" !== kO && (nO = `${zO}_${kO}`, dO = LO, Promise.resolve().then((() => EO(2195))).then((OO => {
-             let {
-               reportClientError: yO
-             } = OO;
- ... (4 more removed lines; see GitHub link above)
+       async showDiscordAuthPrompt() {
+         return new Promise(((DD, JD) => {
+           tD.NotificationProvider.showPromptPopup({
+             title: "Discord Login Required",
+             confirmText: "Continue",
+             confirmTooltip: "Open Discord login window",
+             cancelText: "Cancel",
+             cancelTooltip: "Cancel Discord login"
+           }).getResult().then((FD => {
+             !0 === FD ? DD() : JD(new hD("Discord login was cancelled"))
+           })).catch(JD)
+         }))
+       }
+       signInWithPopup() {
+         if (null !== this.popupWindowPromise) return this.popupWindowPromise;
+         const DD = new Promise(((DD, JD) => {
+ ... (62 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L137` → after: `L130-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L130-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/195.js#L130-L135) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/195.js#L137)

```diff
-           console.warn("App banner answers failed:", tO)
+           if (GD(kD)) return pD.b.removeItem(this.bloxdDiscordRefreshTokenKey), null;
+           if ((0, jD.c)(kD)) throw kD;
+           return console.error("Failed to refresh Discord access token:", kD), null
+         }
+         return {
+           accessToken: FD
```

#### 10. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L140-L164` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/195.js#L138-L139) · [Before (L140-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/195.js#L140-L164)

```diff
-     }
-     const mO = {
-       mobileAndroid: {
-         banners: {
-           leaderboard_1: "ca-app-pub-5991928098122027/7081016880",
-           leaderboard_4: "ca-app-pub-5991928098122027/6301601920",
-           leaderboard_5: "ca-app-pub-5991928098122027/7592152779",
-           skyscraper_1: "ca-app-pub-5991928098122027/1026744422",
-           skyscraper_2: "ca-app-pub-5991928098122027/3483866894",
-           square_1: "ca-app-pub-5991928098122027/6381115670"
-         },
-         rewarded: "ca-app-pub-5991928098122027/5726886857",
-         interstitial: "ca-app-pub-5991928098122027/1979213537"
-       },
-       mobileIos: {
-         banners: {
- ... (9 more removed lines; see GitHub link above)
+       signOut() {
+         this.failPopup(new hD("Signed out of Discord during login")), pD.b.removeItem(this.bloxdDiscordRefreshTokenKey)
```

#### 11. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L315` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/195.js#L144) · [Before (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/195.js#L315)

```diff
-       return null !== kO && kO(OO)
+       return DD instanceof kD.c && 435 === DD.httpCode && !(0, jD.c)(DD)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/196.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/196.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38)

#### 1. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L4` → after: `L4-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L4-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/196.js#L4-L23) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/196.js#L4)

```diff
-   9361: (OO, yO, EO) => {
+   9622: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => xD,
+       g: () => dD
+     });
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
+ ... (4 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L6` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/196.js#L25) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/196.js#L6)

```diff
-       AdsenseForGamesSdkAdaptor: () => zO
+       BloxdFirebaseSdk: () => eD
```

#### 3. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L8-L12` → after: `L27-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L27-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/196.js#L27-L51) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/196.js#L8-L12)

```diff
-     var kO = EO(1608),
-       LO = EO(1339);
-     class zO extends kO.c {
-       constructor() {
-         super(), this.name = "adsense"
+     var kD = FD(1158),
+       sD = FD(5698),
+       UD = FD(9622),
+       xD = FD(121),
+       dD = FD(105),
+       uD = FD(2235),
+       pD = FD(2865);
+     const zD = {
+       apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+       authDomain: "bloxd-ee1aa.firebaseapp.com",
+       projectId: "bloxd-ee1aa",
+       storageBucket: "bloxd-ee1aa.appspot.com",
+       messagingSenderId: "758847442742",
+       appId: "1:758847442742:web:7bb74eb261641e30f02d97"
+     };
+     var jD = FD(2522),
+ ... (9 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L14-L21` → after: `L53-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L53-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/196.js#L53-L107) · [Before (L14-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/196.js#L14-L21)

```diff
-       static async setup() {
-         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(OO) {
-           window.adsbygoogle.push(OO)
-         }, window.adConfig({
-           preloadAdBreaks: "on",
-           sound: "on",
-           onReady: () => {
-             console.log("adsense for games ready")
+       static async setupInternal() {
+         const DD = await Promise.all([FD.e(339), FD.e(338)]).then((() => FD(43775))),
+           JD = await Promise.all([FD.e(339), FD.e(340)]).then((() => FD(43800))),
+           yD = await Promise.all([FD.e(339), FD.e(341)]).then((() => FD(43802))),
+           hD = DD.initializeApp({
+             ...zD,
+             measurementId: sD.bloxdGa4MeasurementId
+           });
+         (0, sD.setUpGtag)(), window.gtag("config", sD.bloxdGa4MeasurementId), (0, sD.markBloxdGa4Configured)(), (0, UD.e)();
+         const rD = JD.getAnalytics(hD),
+           GD = {
+             portal: xD.currentUrl.getSearchParam("portal") || "root",
+             loggedIn: !1
+           };
+         JD.setUserProperties(rD, GD);
+         const BD = yD.initializeAuth(hD, {
+ ... (39 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L23-L47` → after: `L109-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/196.js#L109-L110) · [Before (L23-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/196.js#L23-L47)

```diff
-         }), await (0, LO.e)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
-           "data-ad-client": "ca-pub-5991928098122027",
-           "data-ad-frequency-hint": "120s",
-           type: "text/javascript"
-         }), console.log("Loaded adsense for games"), new zO
-       }
-       playVideoAd(OO, yO) {
-         console.log("playPreroll requested");
-         let EO = !1;
-         const kO = setTimeout((() => {
-           console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), EO = !0, OO()
-         }), 3e3);
-         window.adBreak({
-           type: "video_start" === yO ? "start" : "next",
-           name: yO,
-           beforeAd: () => {
- ... (9 more removed lines; see GitHub link above)
+           onIdTokenChanged(DD) {
+             yD.onIdTokenChanged(BD, DD)
```

#### 6. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L49` → after: `L112-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L112-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/196.js#L112-L179) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/196.js#L49)

```diff
-         })
+           canSignIn() {
+             return !0
+           }
+           async signInWithPopup(DD) {
+             var JD;
+             const FD = await yD.signInWithPopup(BD, nD[DD]);
+             return null !== (JD = null === FD || void 0 === FD ? void 0 : FD.user) && void 0 !== JD ? JD : null
+           }
+           async getCurrentUser(DD) {
+             return await qD(DD)
+           }
+           async getCurrentUserEmail(DD) {
+             return await ID(DD)
+           }
+           async signOut(DD) {
+             null !== await this.getCurrentUser(DD) && await yD.signOut(BD)
+ ... (52 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/197.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/197.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b)

#### 1. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/197.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/197.js#L4)

```diff
-   9369: (OO, yO, EO) => {
+   9631: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/197.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/197.js#L6)

```diff
-       AditudeSdkAdaptor: () => nO
+       BloxdDiscordActivitySdk: () => qD
```

#### 3. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L8-L9` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/197.js#L8-L18) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/197.js#L8-L9)

```diff
-     var kO = EO(1608),
-       LO = EO(1339);
+     var kD = FD(9634),
+       sD = FD(412),
+       UD = FD(723),
+       xD = FD(2481),
+       dD = FD(1725),
+       uD = FD(18),
+       pD = FD(1459),
+       zD = FD(128),
+       jD = FD(1447),
+       tD = FD(1495),
+       eD = FD(3109);
```

#### 4. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L11-L48` → after: `L20-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L20-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/197.js#L20-L67) · [Before (L11-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/197.js#L11-L48)

```diff
-       video: "pb-slot-interstitial-video",
-       rewarded: "pb-slot-rewarded-video"
-     };
-     class nO extends kO.c {
-       constructor() {
-         super(), this.name = "aditude"
-       }
-       static async setup() {
-         return window.tude = window.tude || {
-           cmd: []
-         }, await (0, LO.e)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new nO
-       }
-       playVideoAd(OO, yO) {
-         this.playVideoOrRewarded("video", OO, OO)
-       }
-       playRewarded(OO, yO) {
- ... (22 more removed lines; see GitHub link above)
+         Minigames: "Playing",
+         Puzzle: "Solving",
+         Escape: "Escaping",
+         Parkour: "Parkouring",
+         "Cool Parkour": "Parkouring",
+         "Two Player Parkour": "Parkouring",
+         "Clutch Parkour": "Parkouring",
+         "Challenging Parkour": "Parkouring",
+         "Progressive Parkour": "Parkouring",
+         "Themed Parkour": "Parkouring",
+         Obby: "Parkouring",
+         Tower: "Climbing",
+         Roleplay: "Roleplaying",
+         Arena: "Battling",
+         Duels: "Duelling",
+         Shooting: "Shooting",
+ ... (32 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L50-L76` → after: `L69-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L69-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/197.js#L69-L133) · [Before (L50-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/197.js#L50-L76)

```diff
-         if (console.log(`AD: Requesting Aditude ${OO} ad`), void 0 === (null === (kO = window.tude) || void 0 === kO ? void 0 : kO.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${OO} ad playing`), void dO("Aditude ad lib not loaded", null);
-         document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
-           console.log("AD: Inside Aditude window.tude.cmd.push");
-           try {
-             window.tude.requestInstreamPlayer({
-               code: zO[OO],
-               divId: "GenericVideoInner",
-               mode: "adOnly"
-             }).then((EO => {
-               console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), EO.on("playerClose", ((EO, kO) => {
-                 console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${OO} ad`), nO(), yO()
-               })).on("adPrefetchError", ((OO, yO) => {
-                 console.log("AD: Inside Aditude player.on adPrefetchError"), dO("Prefetch error", yO)
-               })).on("adError", ((OO, yO) => {
-                 console.log("AD: Inside Aditude player.on adError"), dO("Generic error", yO)
-               }));
- ... (11 more removed lines; see GitHub link above)
+           const kD = (0, zD.m)(DD);
+           var sD;
+           if (null !== kD) return {
+             verb: null !== (sD = hD[DD]) && void 0 !== sD ? sD : yD[kD.type],
+             title: await (0, jD.E)(tD.e.ENGLISH, kD.title)
+           };
+           const xD = await (0, eD.e)(DD);
+           return {
+             verb: null !== (JD = xD && yD[xD.gameCategory]) && void 0 !== JD ? JD : FD,
+             title: (null === xD || void 0 === xD ? void 0 : xD.name) || "a Custom World"
+           }
+         }(DD.requestedGameNameWithVariation);
+       if ((0, dD.k)(DD)) return {
+         primary: `${JD} in a Discord World`
+       };
+       const kD = `${JD} in ${FD}`;
+ ... (49 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/198.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/198.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31)

#### 1. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L5-L989` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/198.js#L4-L9) · [Before (L5-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/198.js#L5-L989)

```diff
-   9398: (OO, yO, EO) => {
-     var kO = EO(9403);
-     yO.d = {
-       prefix: kO.prefix,
-       iconName: kO.iconName,
-       icon: [kO.width, kO.height, kO.aliases, kO.unicode, kO.svgPathData]
-     }, yO.f = yO.d, kO.prefix, kO.iconName, kO.width, kO.height, kO.aliases, kO.unicode, kO.svgPathData, kO.aliases
-   },
-   9406: (OO, yO) => {
-     var EO = "alarm-clock",
-       kO = [9200],
-       LO = "f34e",
-       zO = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
-     yO.b = {
-       prefix: "fas",
-       iconName: EO,
- ... (969 more removed lines; see GitHub link above)
+   9634: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => MU,
+       h: () => WF,
+       i: () => Bx,
+       j: () => QF
```
