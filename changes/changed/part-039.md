# Changed — Bundle Modifications Report (Part 039 / 125)

- **Updated at**: `2026-12-27T19:57 JST`
- **Part**: `39 / 125` (**313** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 038](part-038.md) · [Part 040 →](part-040.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/292.js` (4rici8.5a649d89 → vulf6.a745cd61 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/292.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93)

#### 8. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L404-L551` → after: `L69-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L69-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/292.js#L69-L120) · [Before (L404-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/292.js#L404-L551)

```diff
-     Ui(39448);
-     var ei = Ui(80),
-       Ri = Ui(1320),
-       Wi = Ui.n(Ri),
-       mi = Ui(1470),
-       li = Ui(1557),
-       Gi = Ui(1939),
-       Ii = Ui(4933),
-       vi = Ui(1845),
-       Si = Ui(4469),
-       Pi = Ui(5280),
-       Di = Ui(3240),
-       Zi = Ui(1366);
- 
-     function Xi(ii) {
-       let {
- ... (132 more removed lines; see GitHub link above)
+     var aZ = QZ(42695),
+       sZ = QZ(42688);
+ 
+     function GZ(ZZ, fZ) {
+       let [QZ, aZ, sZ] = ZZ;
+       return [0, .5, 1].map((ZZ => ({
+         timeFraction: ZZ,
+         rotation: {
+           hG: "catmull-rom-spline",
+           point: [QZ, aZ, sZ + (.5 === ZZ ? fZ : 0)]
+         }
+       })))
+     }
+ 
+     function pZ(ZZ, fZ, QZ) {
+       return {
+ ... (36 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L553` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/292.js#L122) · [Before (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/292.js#L553)

```diff
-   39450: (ii, ui, Ui) => {
+   39902: (ZZ, fZ, QZ) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L557-L599` → after: `L295-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L295-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/292.js#L295-L320) · [Before (L557-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/292.js#L557-L599)

```diff
-       i: () => ri
-     });
-     Ui(39448);
-     var ei = Ui(4990),
-       Ri = Ui(1970),
-       Wi = Ui(4981),
-       mi = Ui(5048),
-       li = Ui(5117),
-       Gi = Ui(5106),
-       Ii = Ui(5020),
-       vi = Ui(1470),
-       Si = Ui(1803),
-       Pi = Ui(1397),
-       Di = Ui(1939),
-       Zi = Ui(1845),
-       Xi = Ui(4469),
- ... (27 more removed lines; see GitHub link above)
+       j: () => aZ.h
+     });
+     var aZ = QZ(39902);
+     class sZ {
+       constructor() {
+         this.client = "wasm"
+       }
+       open(ZZ) {
+         return QZ.e(232).then((() => QZ(13584))).then((ZZ => ZZ.loadWasmPreviews())).then((() => {
+           const fZ = aZ.h.hostNow();
+           if (fZ === this) throw new Error("the wasm client's previews set no host");
+           return ZZ(fZ)
+         }))
+       }
+       openMob(ZZ) {
+         return this.open((fZ => fZ.openMob(ZZ)))
+ ... (10 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L603-L700` → after: `L324-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L324-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/292.js#L324-L327) · [Before (L603-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/292.js#L603-L700)

```diff
-       Si.NotificationProvider.showCustomPopup({
-         body: ui => (0, Oi.jsx)(ji, {
-           gems: ii,
-           close: ui
-         }),
-         middleScreenPopupClassName: "NewPlayerDealAddedPopup",
-         disableExitButton: !0
-       })
-     }
- 
-     function ji(ii) {
-       let {
-         gems: ui,
-         close: Ui
-       } = ii;
-       const {
- ... (82 more removed lines; see GitHub link above)
+       return aZ.h.openMobLineup(ZZ)
+     }
+     aZ.h.setDefaultHost((() => new sZ))
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/293.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/293.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22)

#### 1. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L4` → after: `L4-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L4-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/293.js#L4-L399) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/293.js#L4)

```diff
-   39455: (ii, ui, Ui) => {
+   42644: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       default: () => pf
+     });
+     var aZ = QZ(74),
+       sZ = QZ(1979);
+     const GZ = "newPlayerDeal",
+       pZ = 36e5,
+       yZ = [4, 12, 20, 20, 30];
+     const rZ = 12 * pZ;
+ 
+     function NZ(ZZ) {
+       return ZZ - rZ
+     }
+ 
+     function gZ(ZZ, fZ, QZ) {
+ ... (380 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L6` → after: `L401-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L401-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/293.js#L401-L402) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/293.js#L6)

```diff
-       d: () => ei
+       c: () => uZ,
+       f: () => zZ
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L8-L9` → after: `L404-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L404-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/293.js#L404-L700) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/293.js#L8-L9)

```diff
-     const ei = 10
-   }
+     QZ(39957);
+     var aZ = QZ(74),
+       sZ = QZ(1360),
+       GZ = QZ.n(sZ),
+       pZ = QZ(1509),
+       yZ = QZ(1581),
+       rZ = QZ(1909),
+       NZ = QZ(4977),
+       gZ = QZ(1829),
+       IZ = QZ(4513),
+       CZ = QZ(5414),
+       KZ = QZ(3289),
+       vZ = QZ(1395);
+ 
+     function uZ(ZZ) {
+       let {
+ ... (281 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/294.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/294.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79)

#### 1. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/294.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/294.js#L2)

```diff
- export const ids = [293, 294, 316];
+ export const ids = [294];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/294.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/294.js#L4)

```diff
-   42026: (ii, ui, Ui) => {
+   39965: (ZZ, fZ, QZ) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L6-L500` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/294.js#L6) · [Before (L6-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/294.js#L6-L500)

```diff
-       b: () => Qi,
-       f: () => Di,
-       i: () => Xi
-     });
-     var ei = Ui(1320),
-       Ri = Ui.n(ei),
-       Wi = Ui(4724),
-       mi = Ui(42039),
-       li = Ui(42062),
-       Gi = Ui(1470),
-       Ii = Ui(42034),
-       vi = Ui(42056),
-       Si = Ui(1366);
- 
-     function Pi(ii) {
-       let {
- ... (479 more removed lines; see GitHub link above)
+       b: () => aZ
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/295.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/295.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad)

#### 1. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/295.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/295.js#L2)

```diff
- export const ids = [293, 295];
+ export const ids = [294, 295, 317];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L4-L11` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/295.js#L4-L10) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/295.js#L4-L11)

```diff
-   44344: (ii, ui, Ui) => {
-     Ui.r(ui), Ui.d(ui, {
-       GameAchievementsPanel: () => Vi,
-       default: () => ni
-     });
-     Ui(42023);
-     var ei = Ui(80),
-       Ri = Ui(1320),
+   42557: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => qZ,
+       d: () => KZ,
+       g: () => uZ
+     });
+     var aZ = QZ(1360),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L13-L29` → after: `L12-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L12-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/295.js#L12-L18) · [Before (L13-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/295.js#L13-L29)

```diff
-       mi = Ui(1294),
-       li = Ui(42039),
-       Gi = Ui(44367),
-       Ii = Ui(1470),
-       vi = Ui(44350),
-       Si = Ui(1557),
-       Pi = Ui(1939),
-       Di = Ui(1845),
-       Zi = Ui(44376),
-       Xi = Ui(44399),
-       Qi = (Ui(44408), Ui(4729)),
-       zi = Ui(42034),
-       Yi = Ui(44410),
-       di = Ui(44418),
-       si = Ui(44433),
-       Oi = Ui(42056),
- ... (1 more removed lines; see GitHub link above)
+       GZ = QZ(4768),
+       pZ = QZ(42574),
+       yZ = QZ(42606),
+       rZ = QZ(1509),
+       NZ = QZ(42560),
+       gZ = QZ(42598),
+       IZ = QZ(1395);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L33-L50` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/295.js#L22-L23) · [Before (L33-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/295.js#L33-L50)

```diff
-         view: ui,
-         className: Ui
-       } = ii;
-       const {
-         t: ei
-       } = (0, Ii.H)(), Ri = (0, Oi.v)(ei, ui);
-       return null !== Ri && (0, ti.jsx)("span", {
-         className: Wi()("AchievementProgressNote", Ui),
-         title: ei("achievements:progressLimitDetail"),
-         children: Ri
-       })
-     }
-     var qi = Ui(44425);
- 
-     function gi(ii) {
-       let {
- ... (2 more removed lines; see GitHub link above)
+         achievementKey: fZ,
+         unlockedAt: QZ
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L55-L62` → after: `L28-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L28-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/295.js#L28-L97) · [Before (L55-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/295.js#L55-L62)

```diff
-       } = (0, Ii.H)(), mi = null === ui.unlockedAt, li = (0, Oi.n)(ei, ui), Gi = mi || ui.toClaim ? (0, Oi.S)(ei, Ri.code, ui.xp) : null, vi = Ui.rarities.get(ui.key), Pi = (0, di.g)(ei, Ri.code, ui, Date.now()), Zi = null === Ui.claims && ui.scope !== Qi.mb ? ei("achievements:cl … [truncated]
-         game: (0, Oi.B)(ei, ui.scope)
-       }) : ei("achievements:toClaimTag");
-       return (0, ti.jsxs)(Si.e, {
-         level: 2,
-         surface: mi ? "panel" : "card",
-         className: Wi()("AchievementRow", (0, Yi.g)(ui.difficulty), {
-           Locked: mi
+       } = (0, rZ.J)(), yZ = (0, GZ.i)(fZ), CZ = pZ.e.getDefinition(fZ);
+       if (!yZ || !CZ) return null;
+       const KZ = null === QZ ? CZ.title : `${CZ.title}\n${aZ("achievements:unlockedOn",{date:(0,gZ.c)(sZ.code,QZ)})}`;
+       return (0, IZ.jsx)("span", {
+         className: "UnlockedAchievementIcon",
+         title: KZ,
+         children: (0, IZ.jsx)(NZ.d, {
+           scope: yZ.scope,
+           id: yZ.name,
+           locked: !1
+         })
+       })
+     }
+ 
+     function KZ(ZZ) {
+       var fZ;
+ ... (54 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L64-L79` → after: `L99-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L99-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/295.js#L99-L110) · [Before (L64-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/295.js#L64-L79)

```diff
-         children: [(0, ti.jsx)(zi.c, {
-           className: "AchievementRowIcon",
-           scope: ui.scope,
-           id: ui.id,
-           locked: mi,
-           hidden: ui.hidden
-         }), (0, ti.jsxs)("div", {
-           className: "AchievementRowBody",
-           children: [(0, ti.jsxs)("div", {
-             className: "AchievementRowHeading",
-             children: [(0, ti.jsxs)("span", {
-               className: "AchievementRowTitle",
-               children: [(0, Oi.I)(ei, ui), ui.tier && (0, ti.jsx)("span", {
-                 className: "AchievementRowTier",
-                 title: (0, Oi.F)(ei, ui.tier),
-                 children: `${(0,qi.E)(ui.tier.index)}/${(0,qi.E)(ui.tier.count)}`
+         children: Array.from({
+           length: aZ ? yZ.c : rZ.length
+         }, ((ZZ, fZ) => {
+           const aZ = fZ < rZ.length ? rZ[fZ] : null,
+             yZ = null === aZ ? null : pZ.e.getDefinition(aZ),
+             NZ = (0, IZ.jsxs)(IZ.Fragment, {
+               children: [null !== aZ && (0, IZ.jsx)(CZ, {
+                 achievementKey: aZ,
+                 unlockedAt: null
+               }), !QZ && yZ && (0, IZ.jsx)("span", {
+                 className: "AchievementShowcaseSlotTitle",
+                 children: yZ.title
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L81-L88` → after: `L112-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L112-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/295.js#L112-L119) · [Before (L81-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/295.js#L81-L88)

```diff
-             }), null !== Gi && (0, ti.jsx)("span", {
-               className: "AchievementRowXp",
-               children: Gi
-             }), (0, ti.jsx)(Yi.e, {
-               difficulty: ui.difficulty
-             })]
-           }), li && (0, ti.jsx)("span", {
-             className: "AchievementRowDescription",
+             });
+           return GZ && null !== aZ && yZ ? (0, IZ.jsx)("button", {
+             type: "button",
+             className: "AchievementShowcaseSlot Pickable",
+             "aria-label": yZ.title,
+             onClick: () => {
+               GZ(aZ)
+             },
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L90-L117` → after: `L121-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L121-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/295.js#L121-L127) · [Before (L90-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/295.js#L90-L117)

```diff
-           }), (0, ti.jsx)(Ti, {
-             view: ui
-           }), (0, ti.jsxs)("div", {
-             className: "AchievementRowMeta",
-             children: [ui.progress && (0, ti.jsx)(Xi.d, {
-               value: ui.progress.value,
-               target: ui.progress.target
-             }), !mi && (0, ti.jsx)("span", {
-               children: ei("achievements:unlockedOn", {
-                 date: (0, Oi.e)(Ri.code, ui.unlockedAt)
-               })
-             }), ui.toClaim && (0, ti.jsx)("span", {
-               className: "AchievementRowToClaim",
-               children: Zi
-             }), null !== Pi && (0, ti.jsx)("span", {
-               children: Pi
- ... (12 more removed lines; see GitHub link above)
+           }, aZ) : (0, IZ.jsx)("div", {
+             className: sZ()("AchievementShowcaseSlot", {
+               Empty: null === yZ
+             }),
+             children: NZ
+           }, null !== aZ && void 0 !== aZ ? aZ : `empty${fZ}`)
+         }))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L123` → after: `L148-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L148-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/295.js#L148-L159) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/295.js#L123)

```diff
-         secrets: ui
+         player: fZ
+       } = ZZ;
+       const QZ = (0, rZ.usePlayerAchievements)((0, rZ.getPlayerAchievementsRequest)(fZ));
+       return "loaded" === QZ.status && null !== QZ.response.achView && (0, NZ.t)(QZ.response.achView, !1) ? (0, gZ.jsx)(CZ, {
+         view: QZ.response.achView
+       }) : null
+     }
+ 
+     function CZ(ZZ) {
+       var fZ;
+       let {
+         view: QZ
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L128-L157` → after: `L164-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L164-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/295.js#L164-L182) · [Before (L128-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/295.js#L128-L157)

```diff
-       } = (0, Ii.H)();
-       return (0, ti.jsxs)(Si.e, {
-         level: 2,
-         surface: "panel",
-         className: "AchievementRow Locked AchievementSecretsRow",
-         children: [(0, ti.jsx)(zi.c, {
-           className: "AchievementRowIcon",
-           scope: ui[0].scope,
-           id: ui[0].id,
-           locked: !0,
-           hidden: !0
-         }), (0, ti.jsxs)("div", {
-           className: "AchievementRowBody",
-           children: [(0, ti.jsx)("span", {
-             className: "AchievementRowTitle",
-             children: 1 === ui.length ? Ui("achievements:secretCountOne") : Ui("achievements:secretCountMany", {
- ... (14 more removed lines; see GitHub link above)
+       } = (0, sZ.J)();
+       if (!aZ.c && 0 === QZ.achShowcase.length) return null;
+       const IZ = (0, aZ.m)(null !== (fZ = QZ.achXp) && void 0 !== fZ ? fZ : 0);
+       return (0, gZ.jsxs)("div", {
+         className: "ProfileCardAchievements",
+         children: [aZ.c && (0, gZ.jsxs)("span", {
+           className: "ProfileCardAchievementsLevel SmallTextBold",
+           title: (0, yZ.R)(rZ, NZ.code, IZ),
+           style: {
+             color: (0, aZ.i)(IZ.level)
+           },
+           children: [(0, gZ.jsx)(GZ.d, {
+             name: "trophy"
+           }), rZ("achievements:accountLevel", {
+             level: IZ.level.toLocaleString(NZ.code)
+           })]
+ ... (3 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L161-L164` → after: `L186-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L186-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/295.js#L186-L344) · [Before (L161-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/295.js#L161-L164)

```diff
-     var ki = Ui(42068);
-     const ji = 6;
- 
-     function ni(ii) {
+   },
+   42612: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       getPlayerAchievementsRequest: () => JZ,
+       invalidatePlayerAchievements: () => uZ,
+       prefetchPlayerAchievements: () => cZ,
+       usePlayerAchievements: () => bZ
+     });
+     var aZ = QZ(74),
+       sZ = QZ(2174),
+       GZ = QZ.n(sZ),
+       pZ = QZ(459),
+       yZ = QZ(472),
+       rZ = QZ(2379),
+       NZ = QZ(1957),
+       gZ = QZ(2195),
+ ... (143 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L166-L170` → after: `L346-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L346-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/295.js#L346-L490) · [Before (L166-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/295.js#L166-L170)

```diff
-       let {
-         gameNameWithVariation: Ui,
-         inEventPanel: ei
-       } = ii;
-       const Ri = function(ii) {
+       return fZ || (null !== (QZ = ZZ.achXp) && void 0 !== QZ ? QZ : 0) > 0 || pZ(ZZ)
+     }
+ 
+     function rZ(ZZ, fZ) {
+       let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aZ.e;
+       const pZ = [],
+         yZ = [];
+       let rZ = 0;
+       for (const aZ of ZZ) {
+         const ZZ = QZ.getDefinition(aZ);
+         ZZ && QZ.givesClaimAt(aZ, fZ) && (QZ.isClaimableIn(aZ, []) ? (pZ.push(aZ), rZ += (0, sZ.ib)(ZZ)) : yZ.push((0, GZ.i)(aZ).scope))
+       }
+       if (0 === pZ.length && 0 === yZ.length) return null;
+       const NZ = new Set(yZ);
+       return {
+         keys: pZ,
+ ... (129 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L172-L259` → after: `L492-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L492-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/295.js#L492-L495) · [Before (L172-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/295.js#L172-L259)

```diff
-           return null !== (ui = li.g.getAchievementSetsForGame((0, mi.e)(ii, !0))[0]) && void 0 !== ui ? ui : null
-         }(Ui),
-         Wi = (0, ki.usePlayerAchievements)(Ri && {
-           achScope: Ri.scope
-         }),
-         Ii = "loaded" === Wi.status ? Wi.response : null;
-       return Ri && null !== (null === Ii || void 0 === Ii ? void 0 : Ii.achView) && (0, Gi.i)(null !== (ui = null === Ii || void 0 === Ii ? void 0 : Ii.achReleasedScopes) && void 0 !== ui ? ui : Gi.d.releasedSets, Ri.scope) ? (0, ti.jsx)(Vi, {
-         set: Ri,
-         response: Ii,
-         inEventPanel: ei
-       }) : null
-     }
- 
-     function Vi(ii) {
-       let {
-         set: ui,
- ... (72 more removed lines; see GitHub link above)
+           return "string" === typeof ZZ && (null === (fZ = (0, sZ.i)(ZZ)) || void 0 === fZ ? void 0 : fZ.scope) === GZ.pb
+         }))),
+         QZ = pZ.g.filter((ZZ => fZ.has(ZZ)));
+       return [...new Set([...QZ, ...fZ])].slice(0, gZ)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L262` → after: `L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/295.js#L498) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/295.js#L262)

```diff
-   39455: (ii, ui, Ui) => {
+   39965: (ZZ, fZ, QZ) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L264` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/295.js#L500) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/295.js#L264)

```diff
-       d: () => ei
+       b: () => aZ
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/296.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/296.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/296.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/296.js#L2)

```diff
- export const ids = [293, 296];
+ export const ids = [294, 296];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L4-L7` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/296.js#L4-L7) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/296.js#L4-L7)

```diff
-   44513: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       c: () => Xi,
-       e: () => Di
+   44922: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       GameAchievementsPanel: () => XZ,
+       default: () => MZ
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L9-L11` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/296.js#L9-L11) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/296.js#L9-L11)

```diff
-     Ui(44408);
-     var ei = Ui(80),
-       Ri = Ui(1320),
+     QZ(42554);
+     var aZ = QZ(74),
+       sZ = QZ(1360),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L13-L21` → after: `L13-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L13-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/296.js#L13-L35) · [Before (L13-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/296.js#L13-L21)

```diff
-       mi = Ui(1470),
-       li = Ui(1557),
-       Gi = Ui(42034),
-       Ii = Ui(44399),
-       vi = Ui(42056),
-       Si = Ui(44517),
-       Pi = Ui(1366);
- 
-     function Di() {
+       pZ = QZ(1331),
+       yZ = QZ(42574),
+       rZ = QZ(44944),
+       NZ = QZ(1509),
+       gZ = QZ(44931),
+       IZ = QZ(1581),
+       CZ = QZ(1909),
+       KZ = QZ(1829),
+       vZ = QZ(44955),
+       uZ = QZ(44979),
+       qZ = (QZ(44987), QZ(4775)),
+       zZ = QZ(42560),
+       hZ = QZ(44994),
+       oZ = QZ(44999),
+       nZ = QZ(45023),
+       JZ = QZ(42598),
+ ... (7 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L24-L34` → after: `L38-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L38-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/296.js#L38-L50) · [Before (L24-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/296.js#L24-L34)

```diff
-       } = (0, mi.H)();
-       return (0, Pi.jsx)("span", {
-         className: "AchievementUnverifiedBadge",
-         title: ii("achievements:unverifiedHint"),
-         children: ii("achievements:unverified")
-       })
-     }
- 
-     function Zi(ii) {
-       let {
-         snapshot: ui
+       } = (0, NZ.J)(), sZ = (0, JZ.s)(aZ, fZ);
+       return null !== sZ && (0, cZ.jsx)("span", {
+         className: GZ()("AchievementProgressNote", QZ),
+         title: aZ("achievements:progressLimitDetail"),
+         children: sZ
+       })
+     }
+     var AZ = QZ(45015);
+ 
+     function WZ(ZZ) {
+       let {
+         view: fZ,
+         context: QZ
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L39-L95` → after: `L55-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/296.js#L55-L58) · [Before (L39-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/296.js#L39-L95)

```diff
-       } = (0, mi.H)(), Ri = ei.code, li = (0, Si.h)(ui);
-       return (0, Pi.jsxs)("div", {
-         className: "AchievementCreatorGames",
-         children: [(0, Pi.jsx)("p", {
-           className: "AchievementCreatorGamesNotice",
-           children: 0 === li.length ? Ui("achievements:creatorGamesEmpty") : Ui((0, vi._)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
-         }), li.map((ii => (0, Pi.jsxs)("section", {
-           className: Wi()("AchievementCreatorGame", {
-             Current: ii.current
-           }),
-           children: [(0, Pi.jsxs)("div", {
-             className: "AchievementCreatorGameHeading",
-             children: [(0, Pi.jsx)("span", {
-               className: "AchievementCreatorGameName",
-               children: ii.name
-             }), (0, Pi.jsx)(Di, {}), (0, Pi.jsx)("span", {
- ... (41 more removed lines; see GitHub link above)
+       } = (0, NZ.J)(), pZ = null === fZ.unlockedAt, yZ = (0, JZ.m)(aZ, fZ), rZ = pZ || fZ.toClaim ? (0, JZ.P)(aZ, sZ.code, fZ.xp) : null, gZ = QZ.rarities.get(fZ.key), CZ = (0, oZ.i)(aZ, sZ.code, fZ, Date.now()), vZ = null === QZ.claims && fZ.scope !== qZ.pb ? aZ("achievements:cl … [truncated]
+         game: (0, JZ.z)(aZ, fZ.scope)
+       }) : aZ("achievements:toClaimTag");
+       return (0, cZ.jsxs)(IZ.d, {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L98` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/296.js#L61) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/296.js#L98)

```diff
-         className: Wi()("AchievementRow", {
+         className: GZ()("AchievementRow", (0, hZ.f)(fZ.difficulty), {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L101` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/296.js#L64) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/296.js#L101)

```diff
-         children: [(0, Pi.jsx)(Gi.c, {
+         children: [(0, cZ.jsx)(zZ.d, {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L105` → after: `L68-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L68-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/296.js#L68-L138) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/296.js#L105)

```diff
-           locked: Ri
+           locked: pZ,
+           hidden: fZ.hidden
+         }), (0, cZ.jsxs)("div", {
+           className: "AchievementRowBody",
+           children: [(0, cZ.jsxs)("div", {
+             className: "AchievementRowHeading",
+             children: [(0, cZ.jsxs)("span", {
+               className: "AchievementRowTitle",
+               children: [(0, JZ.D)(aZ, fZ), fZ.tier && (0, cZ.jsx)("span", {
+                 className: "AchievementRowTier",
+                 title: (0, JZ.B)(aZ, fZ.tier),
+                 children: `${(0,AZ.A)(fZ.tier.index)}/${(0,AZ.A)(fZ.tier.count)}`
+               })]
+             }), null !== rZ && (0, cZ.jsx)("span", {
+               className: "AchievementRowXp",
+               children: rZ
+ ... (55 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L110-L121` → after: `L143-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L143-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/296.js#L143-L154) · [Before (L110-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/296.js#L110-L121)

```diff
-             children: ui.title
-           }), (0, Pi.jsx)("span", {
-             className: "AchievementRowDescription",
-             children: ui.description
-           }), (0, Pi.jsxs)("div", {
-             className: "AchievementRowMeta",
-             children: [ui.progress && (0, Pi.jsx)(Ii.d, {
-               value: ui.progress.value,
-               target: ui.progress.target
-             }), null !== ui.unlockedAt && (0, Pi.jsx)("span", {
-               children: Ui("achievements:unlockedOn", {
-                 date: (0, vi.e)(ei.code, ui.unlockedAt)
+             children: 1 === fZ.length ? QZ("achievements:secretCountOne") : QZ("achievements:secretCountMany", {
+               count: fZ.length.toLocaleString(aZ.code)
+             })
+           }), (0, AZ.o)(fZ).map((ZZ => {
+             let [fZ, sZ] = ZZ;
+             return (0, cZ.jsx)("span", {
+               className: "AchievementRowDescription",
+               children: 1 === sZ ? QZ("achievements:secretHint", {
+                 hint: fZ
+               }) : QZ("achievements:secretHintShared", {
+                 hint: fZ,
+                 count: sZ.toLocaleString(aZ.code)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L123-L124` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/296.js#L156-L157) · [Before (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/296.js#L123-L124)

```diff
-             })]
-           })]
+             }, fZ)
+           }))]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L128-L179` → after: `L161-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L161-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/296.js#L161-L189) · [Before (L128-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/296.js#L128-L179)

```diff
-   },
-   44410: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       e: () => Gi,
-       g: () => li
-     });
-     var ei = Ui(4729),
-       Ri = Ui(1470),
-       Wi = Ui(42056),
-       mi = Ui(1366);
- 
-     function li(ii) {
-       return `AchievementDifficulty-${ii}`
-     }
- 
-     function Gi(ii) {
- ... (36 more removed lines; see GitHub link above)
+     var LZ = QZ(42612);
+     const eZ = 6;
+ 
+     function MZ(ZZ) {
+       var fZ;
+       let {
+         gameNameWithVariation: QZ,
+         inEventPanel: aZ
+       } = ZZ;
+       const sZ = function(ZZ) {
+           var fZ;
+           return null !== (fZ = yZ.e.getAchievementSetsForGame((0, pZ.g)(ZZ, !0))[0]) && void 0 !== fZ ? fZ : null
+         }(QZ),
+         GZ = (0, LZ.usePlayerAchievements)(sZ && {
+           achScope: sZ.scope
+         }),
+ ... (13 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L184-L190` → after: `L194-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L194-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/296.js#L194-L217) · [Before (L184-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/296.js#L184-L190)

```diff
-       } = (0, Wi.H)(), Ii = li("achievements:progress", {
-         value: ui.toLocaleString(Gi.code),
-         target: Ui.toLocaleString(Gi.code)
-       });
-       return (0, mi.jsxs)("div", {
-         className: Ri()("AchievementProgress", {
-           Compact: ei
+       } = (0, NZ.J)(), [qZ, zZ] = (0, aZ.useState)(!1), hZ = (0, aZ.useMemo)((() => function(ZZ) {
+         var fZ, QZ, aZ, sZ, GZ, pZ, yZ, NZ;
+         return (0, gZ.d)({
+           hasRecord: null !== ZZ,
+           releasedScopes: null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.achReleasedScopes) && void 0 !== fZ ? fZ : rZ.e.releasedSets,
+           scopes: [],
+           rewardScopes: [],
+           unlocks: null !== (QZ = null === ZZ || void 0 === ZZ || null === (aZ = ZZ.achOwnSet) || void 0 === aZ ? void 0 : aZ.achUnlocks) && void 0 !== QZ ? QZ : {},
+           claims: null !== (sZ = null === ZZ || void 0 === ZZ || null === (GZ = ZZ.achOwnSet) || void 0 === GZ ? void 0 : GZ.achClaims) && void 0 !== sZ ? sZ : {},
+           counters: null !== (pZ = null === ZZ || void 0 === ZZ || null === (yZ = ZZ.achOwnSet) || void 0 === yZ ? void 0 : yZ.achCounters) && void 0 !== pZ ? pZ : {},
+           showcase: null !== (NZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.achView.achShowcase) && void 0 !== NZ ? NZ : [],
+           creatorGames: [],
+           creatorSet: null,
+           companions: {}
+         })
+       }(QZ)), [QZ]), oZ = (0, AZ.p)(hZ, fZ), nZ = oZ.filter((ZZ => !ZZ.hidden)), JZ = oZ.filter((ZZ => ZZ.hidden)), bZ = (0, AZ.z)(hZ, fZ), LZ = {
+ ... (8 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L192-L441` → after: `L219-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L219-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/296.js#L219-L255) · [Before (L192-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/296.js#L192-L441)

```diff
-         children: [(0, mi.jsx)("div", {
-           className: "AchievementProgressBar",
-           role: "progressbar",
-           "aria-valuemin": 0,
-           "aria-valuemax": Ui,
-           "aria-valuenow": ui,
-           "aria-valuetext": Ii,
-           children: (0, mi.jsx)("div", {
-             className: "AchievementProgressBarFill",
-             style: {
-               width: `${Math.min(100,100*ui/Ui)}%`
-             }
-           })
-         }), (0, mi.jsx)("span", {
-           className: "AchievementProgressLabel",
-           children: Ii
- ... (234 more removed lines; see GitHub link above)
+         children: (0, cZ.jsxs)(IZ.d, {
+           level: 3,
+           size: "medium",
+           surface: "panel",
+           className: "GameAchievementsPanelCard",
+           children: [(0, cZ.jsxs)("div", {
+             className: "GameAchievementsPanelHeader",
+             children: [(0, cZ.jsxs)("h2", {
+               className: "GameAchievementsPanelTitle",
+               children: [(0, cZ.jsx)(KZ.d, {
+                 name: "trophy"
+               }), pZ("achievements:tab")]
+             }), null !== QZ && bZ.total > 0 && (0, cZ.jsx)(uZ.c, {
+               value: bZ.unlocked,
+               target: bZ.total,
+               compact: !0
+ ... (21 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L485-L643` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/296.js#L259) · [Before (L485-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/296.js#L485-L643)

```diff
-       },
-       isClaimable: ii => Ki(ii, Gi.achievementClientState.getSnapshot()),
-       show: ci
-     });
-     const ai = 5e3,
-       Ai = new class {
-         constructor(ii) {
-           this.options = ii, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.KD = [], this.isFeedScheduled = !1
-         }
-         attach(ii) {
-           var ui = this;
-           const Ui = [ii.onUnlock((ii => {
-               this.push(ii)
-             })), ii.onBackfill((ii => {
-               this.pushBackfill(ii)
-             })), ii.onClaimed((ii => {
- ... (143 more removed lines; see GitHub link above)
+       })
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L646` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/296.js#L262) · [Before (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/296.js#L646)

```diff
-   44376: (ii, ui, Ui) => {
+   39965: (ZZ, fZ, QZ) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L648-L828` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/296.js#L264) · [Before (L648-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/296.js#L648-L828)

```diff
-       e: () => Si,
-       f: () => Ii,
-       g: () => Di
-     });
-     var ei = Ui(80),
-       Ri = Ui(44385);
- 
-     function Wi(ii) {
-       let {
-         achRarities: ui
-       } = ii;
-       return new Map(Object.entries(ui).map((ii => {
-         let [ui, {
-           achPercent: Ui,
-           achTier: ei
-         }] = ii;
- ... (165 more removed lines; see GitHub link above)
+       b: () => aZ
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L831-L832` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/296.js#L267) · [Before (L831-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/296.js#L831-L832)

```diff
-   },
-   44408: () => {}
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/297.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/297.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/297.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/297.js#L2)

```diff
- export const ids = [297];
+ export const ids = [294, 297];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L4` → after: `L4-L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L4-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/297.js#L4-L755) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/297.js#L4)

```diff
-   39546: (ii, ui, Ui) => {
+   45096: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       e: () => uZ,
+       g: () => KZ
+     });
+     QZ(44987);
+     var aZ = QZ(74),
+       sZ = QZ(1360),
+       GZ = QZ.n(sZ),
+       pZ = QZ(1509),
+       yZ = QZ(1581),
+       rZ = QZ(42560),
+       NZ = QZ(44979),
+       gZ = QZ(42598),
+       IZ = QZ(45099),
+       CZ = QZ(1395);
+ ... (736 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L9-L20` → after: `L760-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L760-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/297.js#L760-L766) · [Before (L9-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/297.js#L9-L20)

```diff
-     var ei = Ui(6574);
- 
-     function Ri() {
-       if ("undefined" === typeof BroadcastChannel) return null;
-       const ii = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
-       try {
-         const ui = new BroadcastChannel(ei.h);
-         ui.postMessage({
-           stored: ii
-         }), ui.close()
-       } catch {
-         return null
+     var aZ = QZ(4768);
+ 
+     function sZ(ZZ, fZ) {
+       let QZ = 0;
+       for (const GZ in ZZ.unlocks) {
+         var sZ;
+         (null === (sZ = (0, aZ.i)(GZ)) || void 0 === sZ ? void 0 : sZ.scope) === fZ && QZ++
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L26-L27` → after: `L772-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L772-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/297.js#L772-L823) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/297.js#L26-L27)

```diff
-       const ui = "object" === typeof ii && null !== ii ? ii.stored : null;
-       return "string" === typeof ui ? ui : null
+       const {
+         creatorSet: fZ
+       } = ZZ, QZ = [];
+       if (fZ) {
+         const {
+           scope: GZ,
+           name: pZ
+         } = fZ.game, yZ = fZ.achievements.map((fZ => {
+           const QZ = (0, aZ.e)(GZ, fZ.id),
+             sZ = Object.hasOwn(ZZ.unlocks, QZ) ? ZZ.unlocks[QZ] : null,
+             pZ = Object.hasOwn(ZZ.counters, QZ) ? ZZ.counters[QZ] : 0;
+           return {
+             key: QZ,
+             scope: GZ,
+             id: fZ.id,
+             title: fZ.title,
+ ... (36 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L30` → after: `L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/297.js#L826) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/297.js#L30)

```diff
-   39539: (ii, ui, Ui) => {
+   39965: (ZZ, fZ, QZ) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L32-L34` → after: `L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/297.js#L828) · [Before (L32-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/297.js#L32-L34)

```diff
-       e: () => mi,
-       f: () => Ri,
-       g: () => Wi
+       b: () => aZ
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L36-L60` → after: `L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/297.js#L830) · [Before (L36-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/297.js#L36-L60)

```diff
-     var ei = Ui(6574);
-     async function Ri(ii, ui, Ui) {
-       let Ri = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
-       const Wi = mi(await ii.getItem(ei.c, ui));
-       if (null === Wi || Ri()) return null;
-       const li = await ii.getItem(ei.f, ui);
-       return Ri() ? null : (await async function(ii) {
-         await Promise.all([ii.removeItem(ei.c), ii.removeItem(ei.f)])
-       }(ii).catch(Ui), {
-         pack: Wi,
-         source: "string" === typeof li ? li : null
-       })
-     }
- 
-     function Wi(ii) {
-       return (0, ei.l)() ? Promise.resolve(null) : Ri(ii, !1, (ii => {
- ... (9 more removed lines; see GitHub link above)
+     const aZ = 10
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L62-L459` → after: `L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/297.js#L832) · [Before (L62-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/297.js#L62-L459)

```diff
-   55555: (ii, ui, Ui) => {
-     function ei(ii) {
-       return null === ii.gameSource ? "player" : "customGame"
-     }
-     Ui.d(ui, {
-       b: () => Wi,
-       d: () => Xi,
-       f: () => Zi,
-       h: () => ei
-     });
-     const Ri = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;
- 
-     function Wi(ii) {
-       return "" === ii || "string" === typeof ii && Ri.test(ii)
-     }
- 
- ... (382 more removed lines; see GitHub link above)
+   44987: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/298.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/298.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L4-L9` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/298.js#L4-L7) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/298.js#L4-L9)

```diff
-   39548: (ii, ui, Ui) => {
-     Ui.r(ui), Ui.d(ui, {
-       packDisplayName: () => Xi,
-       packModelMessage: () => Qi,
-       packModelSummary: () => Yi,
-       refusedPackModels: () => zi
+   40074: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => sZ,
+       g: () => GZ
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L11-L39` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/298.js#L9-L13) · [Before (L11-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/298.js#L11-L39)

```diff
-     var ei = Ui(6510),
-       Ri = Ui(6513);
-     const Wi = "DRACO",
-       mi = 0,
-       li = 1,
-       Gi = 0,
-       Ii = 1,
-       vi = 32768;
- 
-     function Si(ii) {
-       const ui = new DataView(ii.buffer, ii.byteOffset, ii.byteLength);
-       let Ui = 0;
-       const ei = () => {
-           if (Ui >= ii.byteLength) throw new RangeError("past the stream");
-           return ii[Ui++]
-         },
- ... (13 more removed lines; see GitHub link above)
+     var aZ = QZ(6689);
+ 
+     function sZ() {
+       if ("undefined" === typeof BroadcastChannel) return null;
+       const ZZ = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L41-L91` → after: `L15-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L15-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/298.js#L15-L18) · [Before (L41-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/298.js#L41-L91)

```diff
-         for (let ii = 0; ii < Wi.length; ii++)
-           if (ei() !== Wi.charCodeAt(ii)) return null;
-         const ui = ei(),
-           Pi = ei(),
-           Di = ei(),
-           Zi = ei(),
-           Xi = ei() | ei() << 8;
-         if (2 !== ui) return null;
-         0 !== (Xi & vi) && function(ii, ui, Ui) {
-           const ei = () => {
-               ui(Ui())
-             },
-             Ri = () => {
-               let Ui = 1,
-                 Ri = !0;
-               for (; Ui > 0;) {
- ... (35 more removed lines; see GitHub link above)
+         const fZ = new BroadcastChannel(aZ.i);
+         fZ.postMessage({
+           stored: ZZ
+         }), fZ.close()
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L98-L100` → after: `L145-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L145-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/298.js#L145-L292) · [Before (L98-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/298.js#L98-L100)

```diff
-       var ei, Ri;
-       if (null === (ei = null === (Ri = ii.extensionsUsed) || void 0 === Ri ? void 0 : Ri.includes("KHR_draco_mesh_compression")) || void 0 === ei || !ei) return null;
-       for (const Xi of null !== (Wi = ii.meshes) && void 0 !== Wi ? Wi : []) {
+       const aZ = Object.entries(qZ(ZZ) ? ZZ : {}),
+         sZ = aZ.filter((ZZ => {
+           let [, QZ] = ZZ;
+           return !fZ(QZ)
+         }));
+       if (sZ.length > 0) {
+         const ZZ = sZ.map((ZZ => {
+           let [fZ] = ZZ;
+           return fZ
+         }));
+         console.warn(`Ignoring a custom game texture pack's ${QZ} files that name another site: ${ZZ.join(", ")}`)
+       }
+       return Object.fromEntries(aZ.filter((ZZ => {
+         let [, QZ] = ZZ;
+         return fZ(QZ)
+       })))
+ ... (132 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L102-L137` → after: `L294-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L294-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/298.js#L294-L306) · [Before (L102-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/298.js#L102-L137)

```diff
-         for (const ei of Xi.primitives) {
-           var mi, li, Gi, Ii, vi, Pi;
-           const Ri = null === (mi = ei.extensions) || void 0 === mi ? void 0 : mi.KHR_draco_mesh_compression;
-           if ("object" !== typeof Ri || null === Ri) continue;
-           const Wi = null === (li = ii.bufferViews) || void 0 === li ? void 0 : li[Ri.bufferView];
-           if (null === ui || void 0 === Wi) return Di;
-           const Xi = null !== (Gi = Wi.byteOffset) && void 0 !== Gi ? Gi : 0,
-             Qi = Si(ui.subarray(Xi, Xi + Wi.byteLength));
-           if (null === Qi && !Ui) continue;
-           const zi = null !== (Ii = ii.accessors) && void 0 !== Ii ? Ii : [],
-             Yi = null === (vi = zi[ei.attributes.POSITION]) || void 0 === vi ? void 0 : vi.count,
-             di = void 0 === ei.indices ? 0 : null === (Pi = zi[ei.indices]) || void 0 === Pi ? void 0 : Pi.count;
-           if (null === Qi || void 0 === Yi || void 0 === di || 3 * Qi.faces !== di || Qi.vertices > Yi) return Di;
-           if (Ui && Qi.minor < 2) return Zi
-         }
-       }
- ... (20 more removed lines; see GitHub link above)
+         const aZ = null === (QZ = this.confirmGamePack) || void 0 === QZ ? void 0 : QZ.failed;
+         if (void 0 === aZ) return !1;
+         try {
+           return await aZ(ZZ, fZ)
+         } catch (fZ) {
+           return this.host.warn(`the texture pack failure prompt of ${ZZ} failed: the pack is skipped`, fZ), !1
+         }
+       }
+       async readPlayerPack() {
+         let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         if (null !== ZZ && this.ownAnnouncements.delete(ZZ)) return;
+         await this.ready;
+         const fZ = this.ownChanges;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L139-L146` → after: `L308-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L308-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/298.js#L308-L413) · [Before (L139-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/298.js#L139-L146)

```diff
-         if (Gi.startsWith("data:")) try {
-           const ii = new Uint8Array((0, Ri.n)(Gi));
-           if (ui = (0, ei.b)(ii), null === ui) {
-             const {
-               json: Ui,
-               bin: ei
-             } = (0, Ri.u)(ii);
-             ui = Pi(Ui, ei, Wi)
+         try {
+           QZ = await this.host.store.getItem(pZ.b, !0)
+         } catch (sZ) {
+           return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", sZ)
+         }
+         if (this.Jv || this.ownChanges !== fZ) return;
+         const aZ = zZ(QZ);
+         (0, CZ.e)(aZ, this.playerPack) || (this.ownChanges++, this.setOwn(aZ), this.onGamePack || this.change({
+           pack: aZ,
+           gameSource: null
+         }, !1))
+       }
+       joinedWithout() {
+         this.picks++
+       }
+       dispose() {
+ ... (90 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L148-L161` → after: `L415-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L415-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/298.js#L415-L457) · [Before (L148-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/298.js#L148-L161)

```diff
-         } catch {
-           ui = "is not a binary glTF 2.0 file"
-         } else ui = "loads data from outside the file";
-         ui && (mi[li] = ui, Ui && console.warn(Qi(ii, li, ui)))
-       }
-       return mi
-     }
- 
-     function Yi(ii, ui) {
-       const Ui = Object.keys(ui);
-       if (0 === Ui.length) return null;
-       if (1 === Ui.length) return Qi(ii, Ui[0], ui[Ui[0]]);
-       const ei = Ui.map((ii => `"${ii}" ${ui[ii]}`)).join("; ");
-       return `Texture pack "${ii}": ${Ui.length} models were not loaded (${ei}). The default models are used instead.`
+         }
+       }
+     }
+     async function uZ(ZZ, fZ, QZ) {
+       const aZ = (0, rZ.c)(await QZ.fetchPack(fZ));
+       if (null !== aZ) return {
+         pack: aZ,
+         key: fZ
+       };
+       const sZ = await QZ.packKey(ZZ);
+       if (null === sZ) return null;
+       const GZ = (0, rZ.c)(await QZ.fetchPack(sZ));
+       if (null === GZ) throw new Error(`no texture pack at ${sZ}`);
+       return {
+         pack: GZ,
+         key: sZ
+ ... (27 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/299.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/299.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5-L12` → after: `L4-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/299.js#L4-L18) · [Before (L5-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/299.js#L5-L12)

```diff
-   42734: (ii, ui, Ui) => {
-     function ei() {
-       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
-     }
- 
-     function Ri(ii) {
-       return ii instanceof Uint8Array && (!ei() || !Buffer.isBuffer(ii))
-     }
+   40076: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       packDisplayName: () => uZ,
+       packModelMessage: () => qZ,
+       packModelSummary: () => hZ,
+       refusedPackModels: () => zZ
+     });
+     var aZ = QZ(6615),
+       sZ = QZ(6619);
+     const GZ = "DRACO",
+       pZ = 0,
+       yZ = 1,
+       rZ = 0,
+       NZ = 1,
+       gZ = 32768;
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L15-L35` → after: `L21-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L21-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/299.js#L21-L93) · [Before (L15-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/299.js#L15-L35)

```diff
-       return ii instanceof ArrayBuffer
-     }
- 
-     function mi(ii) {
-       return !!ei() && Buffer.isBuffer(ii)
-     }
-     var li = Ui(42741).c,
-       Gi = Ui(42747).c,
-       Ii = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
-     ui.c = function(ii) {
-       if (!Ri(ii) && !Wi(ii) && !mi(ii)) throw new TypeError(Ii);
-       var ui = !1,
-         Ui = !1;
-       Ri(ii) ? ui = !0 : Wi(ii) && (Ui = !0, ii = new Uint8Array(ii));
-       var ei, li, vi, Si = new Gi(ii),
-         Pi = Si.maxCompressedLength();
- ... (5 more removed lines; see GitHub link above)
+       const fZ = new DataView(ZZ.buffer, ZZ.byteOffset, ZZ.byteLength);
+       let QZ = 0;
+       const aZ = () => {
+           if (QZ >= ZZ.byteLength) throw new RangeError("past the stream");
+           return ZZ[QZ++]
+         },
+         sZ = () => {
+           if (QZ + 4 > ZZ.byteLength) throw new RangeError("past the stream");
+           const aZ = fZ.getUint32(QZ, !0);
+           return QZ += 4, aZ
+         },
+         IZ = () => {
+           let ZZ = 0;
+           for (let fZ = 0; fZ < 35; fZ += 7) {
+             const QZ = aZ();
+             if (ZZ += (127 & QZ) * 2 ** fZ, 0 === (128 & QZ)) return ZZ
+ ... (57 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L52-L106` → after: `L98-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L98-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/299.js#L98-L121) · [Before (L52-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/299.js#L52-L106)

```diff
-       return ii[ui] === ii[Ui] && ii[ui + 1] === ii[Ui + 1] && ii[ui + 2] === ii[Ui + 2] && ii[ui + 3] === ii[Ui + 3]
-     }
- 
-     function mi(ii, ui, Ui, ei, Ri) {
-       return Ui <= 60 ? (ei[Ri] = Ui - 1 << 2, Ri += 1) : Ui < 256 ? (ei[Ri] = 240, ei[Ri + 1] = Ui - 1, Ri += 2) : (ei[Ri] = 244, ei[Ri + 1] = Ui - 1 & 255, ei[Ri + 2] = Ui - 1 >>> 8, Ri += 3),
-         function(ii, ui, Ui, ei, Ri) {
-           var Wi;
-           for (Wi = 0; Wi < Ri; Wi++) Ui[ei + Wi] = ii[ui + Wi]
-         }(ii, ui, ei, Ri, Ui), Ri + Ui
-     }
- 
-     function li(ii, ui, Ui, ei) {
-       return ei < 12 && Ui < 2048 ? (ii[ui] = 1 + (ei - 4 << 2) + (Ui >>> 8 << 5), ii[ui + 1] = 255 & Ui, ui + 2) : (ii[ui] = 2 + (ei - 1 << 2), ii[ui + 1] = 255 & Ui, ii[ui + 2] = Ui >>> 8, ui + 3)
-     }
- 
-     function Gi(ii, ui, Ui, ei) {
- ... (39 more removed lines; see GitHub link above)
+       var aZ, sZ;
+       if (null === (aZ = null === (sZ = ZZ.extensionsUsed) || void 0 === sZ ? void 0 : sZ.includes("KHR_draco_mesh_compression")) || void 0 === aZ || !aZ) return null;
+       for (const uZ of null !== (GZ = ZZ.meshes) && void 0 !== GZ ? GZ : []) {
+         var GZ;
+         for (const aZ of uZ.primitives) {
+           var pZ, yZ, rZ, NZ, gZ, CZ;
+           const sZ = null === (pZ = aZ.extensions) || void 0 === pZ ? void 0 : pZ.KHR_draco_mesh_compression;
+           if ("object" !== typeof sZ || null === sZ) continue;
+           const GZ = null === (yZ = ZZ.bufferViews) || void 0 === yZ ? void 0 : yZ[sZ.bufferView];
+           if (null === fZ || void 0 === GZ) return KZ;
+           const uZ = null !== (rZ = GZ.byteOffset) && void 0 !== rZ ? rZ : 0,
+             qZ = IZ(fZ.subarray(uZ, uZ + GZ.byteLength));
+           if (null === qZ && !QZ) continue;
+           const zZ = null !== (NZ = ZZ.accessors) && void 0 !== NZ ? NZ : [],
+             hZ = null === (gZ = zZ[aZ.attributes.POSITION]) || void 0 === gZ ? void 0 : gZ.count,
+             oZ = void 0 === aZ.indices ? 0 : null === (CZ = zZ[aZ.indices]) || void 0 === CZ ? void 0 : CZ.count;
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L133` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/299.js#L125) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/299.js#L133)

```diff
-       for (Wi = 0; Wi < Ri; Wi++) Ui[ei + Wi] = ii[ui + Wi]
+       return null !== (fZ = ZZ.name) && void 0 !== fZ ? fZ : ZZ.fromFolderName || ZZ.id
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L136-L138` → after: `L128-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/299.js#L128-L129) · [Before (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/299.js#L136-L138)

```diff
-     function Ri(ii, ui, Ui, ei) {
-       var Ri;
-       for (Ri = 0; Ri < ei; Ri++) ii[ui + Ri] = ii[ui - Ui + Ri]
+     function qZ(ZZ, fZ, QZ) {
+       return `Texture pack "${ZZ}": model "${fZ}" was not loaded because it ${QZ}. The default model is used instead.`
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L141-L1624` → after: `L132-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L132-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/299.js#L132-L137) · [Before (L141-L1624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/299.js#L141-L1624)

```diff
-     function Wi(ii) {
-       this.array = ii, this.pos = 0
-     }
-     Wi.prototype.readUncompressedLength = function() {
-       for (var ii, ui, Ui = 0, ei = 0; ei < 32 && this.pos < this.array.length;) {
-         if (ii = this.array[this.pos], this.pos += 1, (ui = 127 & ii) << ei >>> ei !== ui) return -1;
-         if (Ui |= ui << ei, ii < 128) return Ui;
-         ei += 7
-       }
-       return -1
-     }, Wi.prototype.uncompressToBuffer = function(ii) {
-       for (var ui, Wi, mi, li, Gi = this.array, Ii = Gi.length, vi = this.pos, Si = 0; vi < Gi.length;)
-         if (ui = Gi[vi], vi += 1, 0 === (3 & ui)) {
-           if ((Wi = 1 + (ui >>> 2)) > 60) {
-             if (vi + 3 >= Ii) return !1;
-             mi = Wi - 60, Wi = 1 + ((Wi = Gi[vi] + (Gi[vi + 1] << 8) + (Gi[vi + 2] << 16) + (Gi[vi + 3] << 24)) & Ui[mi]), vi += mi
- ... (1468 more removed lines; see GitHub link above)
+     function zZ(ZZ, fZ, QZ) {
+       let {
+         strictDraco: GZ = !1
+       } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+       const pZ = {};
+       for (const [yZ, rZ] of Object.entries(fZ)) {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1626-L2336` → after: `L139-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L139-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/299.js#L139-L146) · [Before (L1626-L2336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/299.js#L1626-L2336)

```diff
-         Zi = Ri < 3 ? mi[Ri] / 1e3 : li[Gi] / 1e3;
-         return {
-           dataRate: Math.round((ei + 1) * Zi / (16 * Di)),
-           substreams: [{
-             fscod: Ri,
-             fscod2: Gi,
-             bsid: Pi,
-             bsmod: 0,
-             acmod: Ii,
-             lfeon: Si,
-             numDepSub: 0,
-             chanLoc: 0
-           }]
-         }
-       },
-       Wu = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
- ... (695 more removed lines; see GitHub link above)
+         if (rZ.startsWith("data:")) try {
+           const ZZ = new Uint8Array((0, sZ.p)(rZ));
+           if (fZ = (0, aZ.c)(ZZ), null === fZ) {
+             const {
+               json: QZ,
+               bin: aZ
+             } = (0, sZ.u)(ZZ);
+             fZ = CZ(QZ, aZ, GZ)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2338-L2681` → after: `L148-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L148-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/299.js#L148-L151) · [Before (L2338-L2681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/299.js#L2338-L2681)

```diff
-           const ui = Ii.profile,
-             Ui = Ii.level.toString().padStart(2, "0"),
-             mi = Ii.tier ? "H" : "M",
-             li = Ii.bitDepth.toString().padStart(2, "0"),
-             Gi = Ii.monochrome ? "1" : "0",
-             vi = 100 * Ii.chromaSubsamplingX + 10 * Ii.chromaSubsamplingY + 1 * (Ii.chromaSubsamplingX && Ii.chromaSubsamplingY ? Ii.chromaSamplePosition : 0);
-           let Si, Di, Zi, Qi;
-           (0, ei.l)(Ii) ? (Si = Ii.colourPrimaries, Di = Ii.transferCharacteristics, Zi = Ii.matrixCoefficients, Qi = Ii.videoFullRangeFlag) : (Si = Wi?.primaries ? Ri.c[Wi.primaries] : 1, Di = Wi?.transfer ? Ri.t[Wi.transfer] : 1, Zi = Wi?.matrix ? Ri.p[Wi.matrix] : 1, Qi = Wi?. … [truncated]
-           let zi = `av01.${ui}.${Ui}${mi}.${li}`;
-           return zi += `.${Gi}.${vi.toString().padStart(3,"0")}`, zi += `.${Si.toString().padStart(2,"0")}`, zi += `.${Di.toString().padStart(2,"0")}`, zi += `.${Zi.toString().padStart(2,"0")}`, zi += `.${Qi}`, zi.endsWith(Xi) && (zi = zi.slice(0, -17)), zi
-         }
-         if ("prores" === ui) return vi ?? "apch";
-         throw null !== ui && (0, Ri.F)(ui), new TypeError(`Unhandled codec '${ui}'.`)
-       },
-       Ti = (ii, ui, Ui) => {
-         if ("aac" === ii) return ui >= 2 && Ui <= 24e3 ? "mp4a.40.29" : Ui <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
- ... (328 more removed lines; see GitHub link above)
+         } catch {
+           fZ = "is not a binary glTF 2.0 file"
+         } else fZ = "loads data from outside the file";
+         fZ && (pZ[yZ] = fZ, QZ && console.warn(qZ(ZZ, yZ, fZ)))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2684-L8303` → after: `L155-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L155-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/299.js#L155-L161) · [Before (L2684-L8303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/299.js#L2684-L8303)

```diff
-     const Di = {
-         "very-low": 0,
-         low: .25,
-         medium: .5,
-         high: .75,
-         "very-high": 1
-       },
-       Zi = {
-         avc: {
-           min: 0,
-           max: 51,
-           worst: 41,
-           best: 16
-         },
-         hevc: {
-           min: 0,
- ... (5604 more removed lines; see GitHub link above)
+ 
+     function hZ(ZZ, fZ) {
+       const QZ = Object.keys(fZ);
+       if (0 === QZ.length) return null;
+       if (1 === QZ.length) return qZ(ZZ, QZ[0], fZ[QZ[0]]);
+       const aZ = QZ.map((ZZ => `"${ZZ}" ${fZ[ZZ]}`)).join("; ");
+       return `Texture pack "${ZZ}": ${QZ.length} models were not loaded (${aZ}). The default models are used instead.`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/300.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/300.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03)

#### 1. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L4-L10` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/300.js#L5) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/300.js#L4-L10)

```diff
-   43845: (ii, ui, Ui) => {
-     Ui.r(ui), Ui.d(ui, {
-       default: () => Wi
-     });
-     var ei = Ui(41539),
-       Ri = Ui.n(ei);
- 
+   43296: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L12` → after: `L7-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L7-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/300.js#L7-L133) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/300.js#L12)

```diff
-       return Ri()('/*! For license information please see replayMoments.worker.d74a9bb6.worker.js.LICENSE.txt */\n(()=>{var ii={4:(ii,ui,Ui)=>{var ei=Ui(13),Ri=Ui(29);ii.exports={Protocol:ei.Service,assemble:ei.assembleProtocol},Ri.copyOwnProperties(ei,ii.exports)},13:(ii,ui,Ui)= … [truncated]
+       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
+     }
+ 
+     function sZ(ZZ) {
+       return ZZ instanceof Uint8Array && (!aZ() || !Buffer.isBuffer(ZZ))
+     }
+ 
+     function GZ(ZZ) {
+       return ZZ instanceof ArrayBuffer
+     }
+ 
+     function pZ(ZZ) {
+       return !!aZ() && Buffer.isBuffer(ZZ)
+     }
+     var yZ = QZ(43301).d,
+       rZ = QZ(43303).c,
+ ... (111 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L15` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/300.js#L178) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/300.js#L15)

```diff
-   41539: ii => {
+   42033: ZZ => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/301.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/301.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/301.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/301.js#L4)

```diff
-   41544: (ii, ui, Ui) => {
+   44389: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/301.js#L6) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/301.js#L6-L10)

```diff
-       CAPPED_COUNTS_VISIT_CAP: () => Wi,
-       reportCappedWasmFailure: () => Gi,
-       reportUncappedWasmFailure: () => li,
-       reportWasmCrash: () => Ri,
-       reportWasmFailure: () => mi
+       default: () => GZ
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L12` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/301.js#L8-L9) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/301.js#L12)

```diff
-     var ei = Ui(2396);
+     var aZ = QZ(42033),
+       sZ = QZ.n(aZ);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L14-L15` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/301.js#L11-L12) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/301.js#L14-L15)

```diff
-     function Ri(ii) {
-       (0, ei.reportClientError)("wasm_load", ii.message, ii.code)
+     function GZ() {
+       return sZ()('/*! For license information please see replayMoments.worker.f8f1c62d.worker.js.LICENSE.txt */\n(()=>{var ZZ={4:(ZZ,fZ,QZ)=>{var aZ=QZ(7),sZ=QZ(23);ZZ.exports={Protocol:aZ.Service,assemble:aZ.assembleProtocol},sZ.copyOwnProperties(aZ,ZZ.exports)},7:(ZZ,fZ,QZ)=>{ … [truncated]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L17-L34` → after: `L14-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L14-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/301.js#L14-L36) · [Before (L17-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/301.js#L17-L34)

```diff
-     const Wi = ei.MAX_ERRORS_PER_VISIT - 4;
- 
-     function mi(ii, ui, Ui, Ri) {
-       (0, ei.reportClientError)(ii, ui, Ui, !1, ei.MAX_ERRORS_PER_VISIT, {
-         context: Ri
-       })
-     }
- 
-     function li(ii, ui, Ui, Ri) {
-       (0, ei.reportClientError)(ii, ui, Ui, !1, 1 / 0, {
-         context: Ri
-       })
-     }
- 
-     function Gi(ii, ui, Ui, Ri) {
-       (0, ei.reportClientError)(ii, ui, Ui, !1, Wi, {
- ... (2 more removed lines; see GitHub link above)
+   },
+   42033: ZZ => {
+     ZZ.exports = function(ZZ, fZ, QZ, aZ) {
+       var sZ = self || window;
+       try {
+         try {
+           var GZ;
+           try {
+             GZ = new sZ.Blob([ZZ])
+           } catch (NZ) {
+             (GZ = new(sZ.BlobBuilder || sZ.WebKitBlobBuilder || sZ.MozBlobBuilder || sZ.MSBlobBuilder)).append(ZZ), GZ = GZ.getBlob()
+           }
+           var pZ = sZ.URL || sZ.webkitURL,
+             yZ = pZ.createObjectURL(GZ),
+             rZ = new sZ[fZ](yZ, QZ);
+           return pZ.revokeObjectURL(yZ), rZ
+ ... (7 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/302.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/302.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L4-L7` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/302.js#L4-L10) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/302.js#L4-L7)

```diff
-   44318: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       d: () => Wi,
-       g: () => mi
+   42041: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       CAPPED_COUNTS_VISIT_CAP: () => GZ,
+       reportCappedWasmFailure: () => rZ,
+       reportUncappedWasmFailure: () => yZ,
+       reportWasmCrash: () => sZ,
+       reportWasmFailure: () => pZ
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L9-L10` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/302.js#L12) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/302.js#L9-L10)

```diff
-     var ei = Ui(2622);
-     let Ri = !1;
+     var aZ = QZ(2379);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L12-L13` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/302.js#L14-L22) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/302.js#L12-L13)

```diff
-     function Wi() {
-       Ri = !0
+     function sZ(ZZ) {
+       (0, aZ.reportClientError)("wasm_load", ZZ.message, ZZ.code)
+     }
+     const GZ = aZ.MAX_ERRORS_PER_VISIT - 4;
+ 
+     function pZ(ZZ, fZ, QZ, sZ) {
+       (0, aZ.reportClientError)(ZZ, fZ, QZ, !1, aZ.MAX_ERRORS_PER_VISIT, {
+         context: sZ
+       })
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L16-L30` → after: `L25-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/302.js#L25-L28) · [Before (L16-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/302.js#L16-L30)

```diff
-     function mi() {
-       Ri && (Ri = !1, (0, ei.d)())
-     }
-   },
-   42232: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       e: () => Wi,
-       h: () => mi,
-       k: () => li
-     });
-     let ei = !1;
-     const Ri = [];
- 
-     function Wi() {
-       return ei
+     function yZ(ZZ, fZ, QZ, sZ) {
+       (0, aZ.reportClientError)(ZZ, fZ, QZ, !1, 1 / 0, {
+         context: sZ
+       })
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L33-L358` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/302.js#L31-L33) · [Before (L33-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/302.js#L33-L358)

```diff
-     function mi(ii) {
-       if (ei === ii) return !1;
-       ei = ii;
-       for (const ui of Ri) ui();
-       return !0
-     }
- 
-     function li(ii) {
-       Ri.push(ii)
-     }
-   },
-   44311: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       c: () => mi,
-       d: () => Wi,
-       g: () => li
- ... (310 more removed lines; see GitHub link above)
+     function rZ(ZZ, fZ, QZ, sZ) {
+       (0, aZ.reportClientError)(ZZ, fZ, QZ, !1, GZ, {
+         context: sZ
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/303.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/303.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405)

#### 1. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L4-L8` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L4-L13) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L4-L8)

```diff
-   41638: (ii, ui, Ui) => {
-     function ei(ii, ui, Ui) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(ii, ui).getContext("2d", Ui);
-       const ei = document.createElement("canvas");
-       return ei.width = ii, ei.height = ui, ei.getContext("2d", Ui)
+   44896: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       b: () => GZ,
+       e: () => pZ
+     });
+     var aZ = QZ(2648);
+     let sZ = !1;
+ 
+     function GZ() {
+       sZ = !0
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L11-L12` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L16-L17) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L11-L12)

```diff
-     function Ri(ii, ui) {
-       return ii.getContext("2d", ui)
+     function pZ() {
+       sZ && (sZ = !1, (0, aZ.d)())
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L19` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L20) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L19)

```diff
-   41896: (ii, ui, Ui) => {
+   42760: (ZZ, fZ, QZ) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L21` → after: `L22-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L22-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L22-L24) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L21)

```diff
-       e: () => li
+       d: () => GZ,
+       h: () => pZ,
+       k: () => yZ
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L23-L26` → after: `L26-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L26-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L26-L31) · [Before (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L23-L26)

```diff
-     const ei = 1 << 20,
-       Ri = 1 << 21,
-       Wi = 1024,
-       mi = 2048;
+     let aZ = !1;
+     const sZ = [];
+ 
+     function GZ() {
+       return aZ
+     }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L28-L32` → after: `L33-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L33-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L33-L41) · [Before (L28-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L28-L32)

```diff
-     function li(ii, ui, Ui) {
-       const li = ii + ei,
-         Gi = ui + Wi,
-         Ii = Ui + ei;
-       return li < 0 || li >= Ri || Ii < 0 || Ii >= Ri || Gi < 0 || Gi >= mi ? -1 : (li * Ri + Ii) * mi + Gi
+     function pZ(ZZ) {
+       if (aZ === ZZ) return !1;
+       aZ = ZZ;
+       for (const fZ of sZ) fZ();
+       return !0
+     }
+ 
+     function yZ(ZZ) {
+       sZ.push(ZZ)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L35` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L44) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L35)

```diff
-   41891: (ii, ui, Ui) => {
+   44893: (ZZ, fZ, QZ) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L39-L44` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L48) · [Before (L39-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L39-L44)

```diff
-       k: () => Ri,
-       o: () => Wi,
-       r: () => vi,
-       v: () => Ii,
-       y: () => Gi,
-       B: () => li
+       k: () => yZ
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L46-L51` → after: `L50-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L50-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L50-L65) · [Before (L46-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L46-L51)

```diff
-     Ui(6149);
-     Ui(41896);
- 
-     function ei(ii) {}
- 
-     function Ri(ii) {}
+     var aZ = QZ(44456),
+       sZ = QZ(42445);
+     new Set(Object.keys({
+       glCalls: !0,
+       glDraws: !0,
+       glBufferBinds: !0,
+       glRangeBinds: !0,
+       glAttributes: !0,
+       glUniforms: !0,
+       glBufferWrites: !0,
+       glBufferBytes: !0,
+       glTextureUploads: !0,
+       glTextureBytes: !0,
+       glPrograms: !0,
+       glTextureBinds: !0
+     }));
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L53-L59` → after: `L67-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L67-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L67-L98) · [Before (L53-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L53-L59)

```diff
-     function Wi(ii) {}
- 
-     function mi(ii) {}
- 
-     function li(ii) {}
- 
-     function Gi(ii, ui, Ui) {}
+     function GZ(ZZ) {
+       if (ZZ.queries.drawCensus() < aZ.Bb.BYTES) return null;
+       const fZ = ZZ.memoryData(ZZ.scratch(), aZ.Bb.BYTES, 4, "the draw census");
+       return null === fZ ? null : {
+         terrainOpaque: aZ.Bb.terrainOpaque(fZ, 0),
+         terrainTransparent: aZ.Bb.terrainTransparent(fZ, 0),
+         terrainPack: aZ.Bb.terrainPack(fZ, 0),
+         earthSky: aZ.Bb.earthSky(fZ, 0),
+         skyMeshes: aZ.Bb.skyMeshes(fZ, 0),
+         regular: aZ.Bb.regular(fZ, 0),
+         thin: aZ.Bb.thin(fZ, 0),
+         line: aZ.Bb.line(fZ, 0),
+         text: aZ.Bb.text(fZ, 0),
+         particles: aZ.Bb.particles(fZ, 0),
+         terrainParts: aZ.Bb.terrainParts(fZ, 0),
+         terrainCompiling: aZ.Bb.terrainCompiling(fZ, 0),
+ ... (16 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L61` → after: `L100-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L100-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L100-L113) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L61)

```diff
-     function Ii(ii) {}
+     function pZ(ZZ) {
+       const {
+         terrainOpaque: fZ,
+         terrainTransparent: QZ,
+         earthSky: aZ,
+         skyMeshes: sZ,
+         regular: GZ,
+         thin: pZ,
+         line: yZ,
+         text: rZ,
+         particles: NZ
+       } = ZZ;
+       return fZ + QZ + aZ + sZ + GZ + pZ + yZ + rZ + NZ
+     }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L63` → after: `L115-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L115-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L115-L149) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L63)

```diff
-     function vi(ii) {}
+     function yZ() {
+       const ZZ = (0, sZ.h)();
+       return !0 === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.isCoreRunning) ? function(ZZ) {
+         const fZ = GZ(ZZ);
+         if (null === fZ) return [];
+         const {
+           terrainOpaque: QZ,
+           terrainTransparent: aZ,
+           terrainPack: sZ,
+           earthSky: yZ,
+           skyMeshes: rZ,
+           regular: NZ,
+           thin: gZ,
+           line: IZ,
+           text: CZ,
+           particles: KZ
+ ... (19 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L65` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L151) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L65)

```diff
-   41882: (ii, ui, Ui) => {
+   44864: (ZZ, fZ, QZ) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L68-L82` → after: `L154-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L154-L155) · [Before (L68-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L68-L82)

```diff
-       g: () => Ci,
-       i: () => ni,
-       l: () => wi,
-       p: () => Ei,
-       q: () => fi,
-       t: () => si,
-       x: () => Yi,
-       y: () => di,
-       B: () => ji,
-       E: () => Ai,
-       G: () => qi,
-       H: () => oi,
-       J: () => Li,
-       M: () => Ni,
-       O: () => Ki
+       f: () => CZ,
+       g: () => KZ
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L84-L182` → after: `L157-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L157-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L157-L165) · [Before (L84-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L84-L182)

```diff
-     var ei = Ui(8120),
-       Ri = Ui(41884),
-       Wi = (Ui(41891), Ui(11));
-     class mi {
-       constructor(ii, ui) {
-         this.memory = ii, this.access = ui, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new Wi.j(0), this.f32 = new Wi.f(0), this.u8 = new Wi.e(0), this.dataView = new Wi.g(new ArrayBuffer(0)), this.refresh()
-       }
-       refresh() {
-         this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, Wi.D)(this.memory()), this.u32 = new Wi.j(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new Wi.f(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new Wi.e(this.buffer,  … [truncated]
-       }
-       ensureViews() {
-         (0, Wi.D)(this.memory()) !== this.buffer && this.refresh()
-       }
-       get view() {
-         return this.ensureViews(), this.dataView
-       }
- ... (83 more removed lines; see GitHub link above)
+     var aZ = QZ(2656),
+       sZ = QZ(13345),
+       GZ = QZ(1610),
+       pZ = QZ(44476),
+       yZ = QZ(44873),
+       rZ = QZ(44481),
+       NZ = QZ(44501);
+     const gZ = new GZ.b;
+     let IZ = !1;
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L184-L207` → after: `L167-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L167-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L167-L177) · [Before (L184-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L184-L207)

```diff
-     function Gi(ii) {
-       if (0 === ii) return li;
-       const ui = new Wi.e(ei.sc);
-       for (let Ui = 0; Ui < ei.sc; Ui++) ui[Ui] = ii >>> 8 * Ui & 255;
-       return ui
-     }
-     class Ii {
-       constructor(ii, ui) {
-         this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new mi(ui, {
-           ptr: () => ii.sD(),
-           capacity: () => ii.H6(),
-           reserve: ui => ii.o_(ui)
-         }), this.net = new mi(ui, {
-           ptr: () => ii.l_(),
-           capacity: () => ii.m_(),
-           reserve: ui => ii.F_(ui)
- ... (8 more removed lines; see GitHub link above)
+     function CZ() {
+       IZ || (IZ = !0, (0, NZ.n)(pZ.i, (ZZ => {
+         var fZ, QZ;
+         const aZ = (0, rZ.g)(pZ.i, ZZ);
+         if (!(0, rZ.d)(aZ)) return;
+         const GZ = aZ;
+         (0, sZ.i)(GZ.vZ, yZ.c) && KZ(GZ.uZ, {
+           icon: GZ.zZ,
+           level: GZ.oZ,
+           displayName: null !== (fZ = GZ.qZ) && void 0 !== fZ ? fZ : null,
+           durationMs: null !== (QZ = GZ.hZ) && void 0 !== QZ ? QZ : null
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L209-L212` → after: `L179-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L179-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L179-L188) · [Before (L209-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L209-L212)

```diff
-       }
-       reset(ii, ui, Ui) {
-         this.input.consume(ii), this.worker.consume(ui), this.cmd.consume(Ui)
-       }
+       })), (0, NZ.n)(pZ.P, (ZZ => {
+         const fZ = (0, rZ.g)(pZ.P, ZZ);
+         if (!(0, rZ.d)(fZ)) return;
+         const QZ = fZ;
+         (0, sZ.i)(QZ.vZ, yZ.c) && aZ.d.remove(QZ.uZ)
+       })), (0, NZ.g)((() => {
+         aZ.d.clear()
+       })), (0, sZ.x)((() => {
+         aZ.d.clear()
+       })))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L240-L251` → after: `L192-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L192-L193) · [Before (L240-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L240-L251)

```diff
-       ii.forEachWorkerOut(((Ui, Ri, Wi) => {
-         if ((0, ei.Je)(Ui)) try {
-           var mi;
-           null === (mi = ui.worldgen) || void 0 === mi || mi.take(Ui, Wi)
-         } catch (Gi) {
-           ii.crash(qi, Gi)
-         } else try {
-           var li;
-           null === (li = ui.mesh) || void 0 === li || li.take(Ui, Ri, Wi)
-         } catch (Gi) {
-           ii.crash(fi, Gi)
-         }
+       aZ.d.update(ZZ, fZ), gZ.forEach((fZ => {
+         fZ(ZZ)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L254-L262` → after: `L196-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L196-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L196-L198) · [Before (L254-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L254-L262)

```diff
-     const yi = 1048576;
- 
-     function Ki(ii, ui) {
-       let Ui = !1;
-       const ei = () => {
-         Ui = !1, ui()
-       };
-       return () => {
-         !Ui && ii.cursor >= yi && (Ui = !0, queueMicrotask(ei))
+     const vZ = {
+       localEffectUpdated: {
+         watch: ZZ => gZ.add(ZZ)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L265-L282` → after: `L201-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L201-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L201-L212) · [Before (L265-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L265-L282)

```diff
-     const ci = new Set([zi, Yi, qi, fi]);
- 
-     function oi(ii) {
-       return Hi.has(ii.site) ? ii.error instanceof WebAssembly.RuntimeError || (0, Ri.i)(ii.error) : !ci.has(ii.site) && ii.error instanceof Error
-     }
-     const Fi = "events",
-       xi = [],
-       ai = "debugLog",
-       Ai = "terrainTextures",
-       Mi = "setShaderPack",
-       bi = "sunShadowTextures",
-       Ji = "joinWarm",
-       wi = {
-         Home: 0,
-         Play: 1,
-         Joined: 2
- ... (2 more removed lines; see GitHub link above)
+   },
+   44878: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       e: () => gZ
+     });
+     var aZ = QZ(8385),
+       sZ = QZ(8383),
+       GZ = QZ(44488),
+       pZ = QZ(44501);
+     const yZ = new Set(aZ.lb),
+       rZ = aZ.lb.map((ZZ => (new TextEncoder).encode(ZZ))),
+       NZ = new Map;
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L285-L437` → after: `L215-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L215-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L215-L223) · [Before (L285-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L285-L437)

```diff
-       const {
-         site: Ui,
-         error: Ri,
-         header: Wi
-       } = ii, mi = Wi ? (0, ei.Fe)(Wi.lastError) : "noFrame", li = `CORE-${Ui===zi?mi:Ui}`, Gi = null === Ri || void 0 === Ri ? "" : ` ${(0,Si.h)(Ri)}`, Ii = {
-         site: Ui,
-         wasmBuild: ui.wasm,
-         clientVersion: ui.client
-       };
-       return Wi && (Ii.status = String(Wi.status), Ii.lastError = mi, Ii.lastErrorCode = String(Wi.lastError), Ii.lastErrorDetail = String(Wi.lastErrorDetail), Ii.errorCount = String(Wi.errorCount), Ii.frameIndex = String(Wi.frameIndex), Ii.tickIndex = String(Wi.tickIndex)), {
-         code: li,
-         message: `core ${Ui}, last error ${mi};${Gi}`,
-         details: Ii
-       }
-     }
-     class Ci {
- ... (137 more removed lines; see GitHub link above)
+       var QZ;
+       return null === (QZ = NZ.get(ZZ)) || void 0 === QZ ? void 0 : QZ[fZ]
+     }(0, pZ.n)(aZ.Nc.NewOtherEntitySettings, (ZZ => {
+       ZZ.payloadKind === sZ.Rc.Msgpack && rZ.some((fZ => function(ZZ, fZ) {
+         const QZ = fZ[0];
+         for (let aZ = ZZ.indexOf(QZ); - 1 !== aZ && aZ + fZ.length <= ZZ.length; aZ = ZZ.indexOf(QZ, aZ + 1)) {
+           let QZ = 1;
+           for (; QZ < fZ.length && ZZ[aZ + QZ] === fZ[QZ];) QZ++;
+           if (QZ === fZ.length) return !0
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L439-L446` → after: `L225-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L225-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L225-L234) · [Before (L439-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L439-L446)

```diff
-         for (const Wi of this.envEvents) {
-           if (this.stopped) return !1;
-           try {
-             var Ui, ei;
-             null === (Ui = (ei = this.handlers).onEnvEvent) || void 0 === Ui || Ui.call(ei, Wi)
-           } catch (Ri) {
-             return this.crashOn(ki, Ri), !1
-           }
+         return !1
+       }(ZZ.payload, fZ))) && function(ZZ) {
+         if (null === ZZ || "object" !== typeof ZZ || null === ZZ.settings || "object" !== typeof ZZ.settings) return;
+         const fZ = String(ZZ.eId),
+           QZ = ZZ.settings;
+         let aZ = NZ.get(fZ);
+         for (const sZ in QZ) {
+           if (!yZ.has(sZ)) continue;
+           const ZZ = QZ[sZ];
+           null === ZZ || void 0 === ZZ ? aZ && delete aZ[sZ] : (aZ ??= {}, aZ[sZ] = ZZ)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L448-L479` → after: `L236-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L236-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L236-L286) · [Before (L448-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L448-L479)

```diff
-         return !this.stopped
-       }
-       setEventWalker(ii) {
-         this.eventWalker = ii
-       }
-       get afterWalkMs() {
-         var ii;
-         return null !== (ii = this.frameEvents.afterWalkMs) && void 0 !== ii ? ii : 0
-       }
-       writePendingInput() {
-         if (this.stopped) return !1;
-         const {
-           input: ii
-         } = this.rings;
-         try {
-           const ui = this.unsentUiPrefs;
- ... (16 more removed lines; see GitHub link above)
+         aZ && NZ.set(fZ, aZ)
+       }((0, GZ.d)(ZZ.payload))
+     })), (0, pZ.g)((() => {
+       NZ.clear()
+     }))
+   },
+   44873: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => sZ
+     });
+     var aZ = QZ(42445);
+ 
+     function sZ(ZZ) {
+       const fZ = (0, aZ.h)();
+       return null !== fZ && String(ZZ) === String(fZ.api.localId)
+     }
+ ... (35 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L485-L621` → after: `L289-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L289-L290) · [Before (L485-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L485-L621)

```diff
-         return !0
-       }
-       setHoldDraws(ii) {
-         this.drawsHeld = ii
-       }
-       setUiPrefs(ii) {
-         this.unsentUiPrefs = {
-           ...ii
-         }
-       }
-       setEnvPrefs(ii) {
-         this.unsentEnvPrefs = {
-           ...ii
-         }
-       }
-       setLookPrefs(ii) {
- ... (121 more removed lines; see GitHub link above)
+         for (const aZ of ZZ.Ps) {
+           const ZZ = this.members.get(aZ);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L623-L755` → after: `L292-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L292-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L292-L295) · [Before (L623-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L623-L755)

```diff
-           null === (mi = Wi.iii) || void 0 === mi || mi.call(Wi, ii, ui, Ui, ei, Ri)
-         }))
-       }
-       takeSunShadowWarnings() {
-         return this.callCore(bi, [], (ii => {
-           var ui, Ui;
-           return null !== (ui = null === (Ui = ii.Gii) || void 0 === Ui ? void 0 : Ui.call(ii)) && void 0 !== ui ? ui : []
-         }))
-       }
-       sunShadowsHeld() {
-         return this.callCore(bi, null, (ii => {
-           var ui, Ui;
-           return null !== (ui = null === (Ui = ii.mii) || void 0 === Ui ? void 0 : Ui.call(ii)) && void 0 !== ui ? ui : null
-         }))
-       }
-       shaderPackSpotFrames() {
- ... (117 more removed lines; see GitHub link above)
+           if (ZZ) this.members.delete(aZ), fZ.removed.push({
+             playerId: aZ,
+             name: null !== (QZ = ZZ.name) && void 0 !== QZ ? QZ : void 0
+           })
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L759-L774` → after: `L299-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L299-L300) · [Before (L759-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L759-L774)

```diff
-       takeSends(ii) {
-         this.atSendsStop = !0;
-         try {
-           ii()
-         } catch (ui) {
-           this.crashOn(Vi, ui)
-         } finally {
-           this.atSendsStop = !1
-         }
-         return !this.stopped
-       }
-       forEachNetOut(ii) {
-         this.forEachOut(ti, "net-out", ei.Eb.NetOutPtr, ei.Eb.NetOutLen, ei.wc, 0, ((ui, Ui, Ri, Wi) => {
-           const mi = (0, ei.Oe)(Ui);
-           mi === ei.yc.Frame ? ii((0, ei.Me)(Ui), Ri) : this.crash(ti, `net-out record at ${Wi} is kind ${mi}, not a frame`)
-         }))
+       has(ZZ) {
+         return this.members.has(ZZ)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L776-L781` → after: `L302-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L302-L303) · [Before (L776-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L776-L781)

```diff
-       forEachWorkerOut(ii) {
-         this.forEachOut(Ti, "worker-out", ei.Eb.WorkerOutPtr, ei.Eb.WorkerOutLen, ei.he, 4, ((ui, Ui, Ri, Wi) => {
-           const mi = 255 & ui,
-             li = mi === ei.te.Init ? this.initOf(Ri, Wi) : Ri;
-           null !== li && ii(mi, ui >>> 8 & 16777215, li)
-         }))
+       ids() {
+         return [...this.members.keys()]
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L783-L854` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L305) · [Before (L783-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L783-L854)

```diff
-       initOf(ii, ui) {
-         const Ui = this.memory().buffer;
-         if (ii.byteLength !== ei.Fb) return this.crash(Ti, `worker-out Init record at ${ui} is ${ii.byteLength} bytes, not a view`), null;
-         const Ri = new DataView(ii.buffer, ii.byteOffset, ei.Fb),
-           Wi = Ri.getUint32(0, !0),
-           mi = Ri.getUint32(4, !0);
-         return Wi + mi > Ui.byteLength ? (this.crash(Ti, `worker-out Init record at ${ui} names ${mi} bytes at ${Wi} outside ${Ui.byteLength} bytes of memory`), null) : new Uint8Array(Ui, Wi, mi)
-       }
-       forEachOut(ii, ui, Ui, Ri, Wi, mi, li) {
-         if (!this.headerReadable()) return;
-         const Gi = this.headerView(),
-           Ii = Gi[Ui],
-           vi = Gi[Ri];
-         if (0 === vi) return;
-         const Si = this.memory().buffer;
-         if (Ii % 4 !== 0 || Ii + vi > Si.byteLength) return void this.crash(ii, `${ui} of ${vi} bytes at ${Ii} outside ${Si.byteLength} bytes of memory`);
- ... (56 more removed lines; see GitHub link above)
+       getName(ZZ) {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L856-L857` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L307) · [Before (L856-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L856-L857)

```diff
-         const Ui = null !== (ii = null === (ui = this.loadCountWords()) || void 0 === ui ? void 0 : ui[ei.cc.ViewQueuedPrograms]) && void 0 !== ii ? ii : 0;
-         return 0 === Ui ? null : Ui - 1
+         return null !== (fZ = null === (QZ = this.members.get(ZZ)) || void 0 === QZ ? void 0 : QZ.name) && void 0 !== fZ ? fZ : void 0
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L859-L861` → after: `L309-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L309-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L309-L311) · [Before (L859-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L859-L861)

```diff
-       readFirstViewWait(ii, ui) {
-         const Ui = this.loadCountWords();
-         return null === Ui ? null : [Ui[ei.cc.FirstViewLinkMs], Ui[ei.cc.FirstViewTerrainMs], Ui[ei.cc.FirstViewHeldMs], Ui[ei.cc.FirstViewOtherMs], Ui[ei.cc.FirstViewGaps], Ui[ei.cc.FirstViewGapMs], ii, ui]
+       getSettings(ZZ) {
+         var fZ;
+         return null === (fZ = this.members.get(ZZ)) || void 0 === fZ ? void 0 : fZ.settings
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L863-L868` → after: `L313-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L313-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L313-L315) · [Before (L863-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L863-L868)

```diff
-       loadCountWords() {
-         if (this.stopped || null === this.lastHeader) return null;
-         const ii = this.core.rD();
-         if (0 === ii) return null;
-         const ui = this.memory().buffer;
-         return ui !== this.loadCountsBuffer && (this.loadCountsBuffer = ui, this.loadCounts = new Uint32Array(ui, ii, ei.Ub)), this.loadCounts
+       getSetting(ZZ, fZ) {
+         var QZ;
+         return null === (QZ = this.members.get(ZZ)) || void 0 === QZ ? void 0 : QZ.settings[fZ]
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L870-L872` → after: `L317-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L317-L318) · [Before (L870-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L870-L872)

```diff
-       headerView() {
-         const ii = this.memory().buffer;
-         return ii !== this.headerBuffer && (this.headerBuffer = ii, this.header = new Uint32Array(ii, this.core.I6(), ei.Ab)), this.header
+       clear() {
+         this.members.clear()
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L876` → after: `L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L395) · [Before (L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L876)

```diff
-   41898: (ii, ui, Ui) => {
+   44886: (ZZ, fZ, QZ) => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L879` → after: `L398-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L398-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L398-L400) · [Before (L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L879)

```diff
-       f: () => Wi
+       f: () => zZ,
+       g: () => EZ,
+       i: () => tZ
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L881-L882` → after: `L402-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L402-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L402-L413) · [Before (L881-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L881-L882)

```diff
-     var ei = Ui(7858);
-     let Ri = null;
+     var aZ = QZ(1573),
+       sZ = QZ(461),
+       GZ = QZ(116),
+       pZ = QZ(8385),
+       yZ = QZ(44456),
+       rZ = QZ(44472),
+       NZ = QZ(42445),
+       gZ = QZ(44878),
+       IZ = QZ(44873),
+       CZ = QZ(44857),
+       KZ = QZ(44481),
+       vZ = QZ(44501);
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L885-L891` → after: `L416-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L416-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L416-L432) · [Before (L885-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L885-L891)

```diff
-       Ri = {
-         scanned: !1
-       };
-       try {
-         return ii()
-       } finally {
-         Ri = null
+       let {
+         deadEId: fZ,
+         killerEId: QZ,
+         killerLifeformType: aZ,
+         withItem: sZ,
+         killstreak: GZ
+       } = ZZ;
+       return {
+         killer: JZ({
+           eId: QZ,
+           lifeformType: aZ
+         }),
+         victim: JZ({
+           eId: fZ
+         }),
+         withItem: sZ,
+ ... (1 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L895-L909` → after: `L436-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L436-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L436-L447) · [Before (L895-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L895-L909)

```diff
-     function mi() {
-       const ii = Ri;
-       if (null === ii) return (0, ei.c)();
-       const ui = (0, ei.c)(!ii.scanned);
-       return ii.scanned = !0, ui
-     }
-   },
-   42009: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       b: () => ei
-     });
-     const ei = {
-       webgpu: "rust_webgpu",
-       webgl: "rust_webgl2",
-       webgl1: "rust_webgl1"
+     function qZ(ZZ) {
+       let {
+         killer: fZ,
+         victim: QZ,
+         withItem: aZ
+       } = ZZ;
+       return {
+         killer: JZ(fZ),
+         victim: JZ(QZ),
+         withItem: aZ,
+         killstreak: 0
+       }
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L923` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L451) · [Before (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L923)

```diff
-       return null !== ii && void 0 !== ii && ii.sunShadow ? "all" : null !== ii && void 0 !== ii && ii.airShadow ? "air" : "none"
+       WZ && LZ((() => "killed" === ZZ.kind ? uZ(ZZ.body) : qZ(ZZ.body)))
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L927-L929` → after: `L457-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L457-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L457-L470) · [Before (L927-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L927-L929)

```diff
-       if (void 0 === ii.builtIn) return function(ii, ui) {
-         const Ui = ii.filter((ii => (0, ei.u)([ii], ui))),
-           Ri = ii => Ui.some((ui => ui[ii]));
+       var QZ;
+       return CZ.f.has(ZZ) ? null === (QZ = CZ.f.getSettings(ZZ)) || void 0 === QZ ? void 0 : QZ[fZ] : (0, gZ.e)(ZZ, fZ)
+     }
+ 
+     function JZ(ZZ) {
+       var fZ, QZ, pZ, yZ, gZ;
+       let {
+         eId: KZ,
+         name: vZ,
+         colour: uZ,
+         lifeformType: qZ
+       } = ZZ;
+       if (void 0 === KZ || null === KZ || "" === KZ) {
+         const ZZ = vZ || null;
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L931-L933` → after: `L472-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L472-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L472-L477) · [Before (L931-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L931-L933)

```diff
-           sceneDepth: Ri("sceneDepth"),
-           sunShadow: Ri("sunShadow"),
-           airShadow: Ri("airShadow")
+           id: null,
+           shownName: ZZ,
+           lifeformType: null === ZZ && null !== qZ && void 0 !== qZ ? qZ : null,
+           colour: uZ || null,
+           local: !1,
+           realName: null
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L935` → after: `L479-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L479-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L479-L490) · [Before (L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L935)

```diff
-       }(ii.variants, ui);
+       }
+       const zZ = String(KZ),
+         JZ = null === (fZ = (0, NZ.h)()) || void 0 === fZ ? void 0 : fZ.api,
+         cZ = (0, IZ.c)(zZ),
+         bZ = null !== (QZ = CZ.f.getName(zZ)) && void 0 !== QZ ? QZ : null,
+         AZ = null !== (pZ = nZ(zZ, "hideNameSeed")) && void 0 !== pZ ? pZ : null;
+       let WZ = null === bZ ? null : (0, aZ.e)(bZ, !GZ.featureFlags.canSeeRealPlayerNames, AZ) || null,
+         SZ = null;
+       if (null === WZ && void 0 !== JZ) {
+         const ZZ = JZ.getEntityType(zZ);
+         "Player" !== ZZ && (WZ = (0, rZ.l)(JZ, +zZ) || null), SZ = sZ.h.includes(ZZ) ? ZZ : null
+       }
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L937-L939` → after: `L492-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L492-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L492-L497) · [Before (L937-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L937-L939)

```diff
-         sceneDepth: (0, Ri.j)(ui) && Ri.b[ii.builtIn].sceneDepth,
-         sunShadow: !1,
-         airShadow: !1
+         id: zZ,
+         shownName: WZ,
+         lifeformType: null === WZ && null !== (yZ = null !== (gZ = SZ) && void 0 !== gZ ? gZ : qZ) && void 0 !== yZ ? yZ : null,
+         colour: uZ || nZ(zZ, "killfeedColour") || (cZ ? hZ : oZ),
+         local: cZ,
+         realName: bZ
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L943-L946` → after: `L506-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L506-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L506-L507) · [Before (L943-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L943-L946)

```diff
-     function li(ii, ui) {
-       return ui && function(ii) {
-         return Gi.test(ii)
-       }(ii) ? `${ii}_spot` : ii
+     function LZ(ZZ) {
+       null === AZ ? (bZ.length === cZ && bZ.shift(), bZ.push(ZZ)) : AZ(ZZ())
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L950-L954` → after: `L510-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L510-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L510-L519) · [Before (L950-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L950-L954)

```diff
-     function Ii(ii) {
-       if (void 0 === ii.builtIn) return "compiled";
-       const ui = ii.plantless ? "builtin_plantless" : "builtin",
-         Ui = (0, Ri.g)(ii.builtIn);
-       return 0 === Ui ? ui : `${ui}_levers${Ui}`
+     function eZ() {
+       SZ || (SZ = !0, (0, vZ.n)(pZ.Nc.PlayerKilled, (ZZ => {
+         const fZ = (0, KZ.i)(ZZ);
+         (0, KZ.d)(fZ) && LZ((() => uZ(fZ)))
+       })), (0, vZ.n)(pZ.Nc.CustomKillfeed, (ZZ => {
+         const fZ = (0, KZ.i)(ZZ);
+         (0, KZ.d)(fZ) && (0, KZ.d)(fZ.killer) && (0, KZ.d)(fZ.victim) && LZ((() => qZ(fZ)))
+       })), (0, vZ.g)((() => {
+         bZ = []
+       })))
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L957` → after: `L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L561) · [Before (L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L957)

```diff
-   41559: (ii, ui, Ui) => {
+   42048: (ZZ, fZ, QZ) => {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L959-L960` → after: `L563-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L563-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L563-L564) · [Before (L959-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L959-L960)

```diff
-       c: () => li,
-       d: () => Wi,
+       e: () => aZ,
+       f: () => sZ,
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L963-L964` → after: `L567-L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L567-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L567-L568) · [Before (L963-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L963-L964)

```diff
-     var ei = Ui(11);
-     const Ri = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
+     const aZ = 1024,
+       sZ = 1024 * aZ;
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L967-L969` → after: `L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L571) · [Before (L967-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L967-L969)

```diff
-       if (ii instanceof WebAssembly.RuntimeError) return !0;
-       const ui = ii instanceof Error ? ii.stack : void 0;
-       return "string" === typeof ui && Ri.test(ui)
+       return (ZZ / sZ).toFixed(1)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L971` → after: `L573-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L573-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L573-L586) · [Before (L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L971)

```diff
-     const mi = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;
+   },
+   44882: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       b: () => yZ,
+       e: () => sZ,
+       i: () => pZ
+     });
+     var aZ = QZ(44646);
+     const sZ = {
+       reason: "none",
+       blurToHideMs: NaN,
+       lockLossToHideMs: NaN
+     };
+     let GZ = 0;
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L973-L982` → after: `L588-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L588-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L588-L589) · [Before (L973-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L973-L982)

```diff
-     function li(ii) {
-       var ui;
-       let Ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
-       if (!(ii instanceof Error) || !mi.test(ii.message)) return {};
-       if (!("detached" in Ui)) return {
-         arrayBufferDetached: "absent"
-       };
-       return {
-         arrayBufferDetached: (0, ei.U)(null === (ui = (0, ei.N)(Ui, "detached")) || void 0 === ui ? void 0 : ui.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
-       }
+     function pZ() {
+       GZ++
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L984-L996` → after: `L591-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L591-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/303.js#L591-L636) · [Before (L984-L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/303.js#L984-L996)

```diff
-     const Gi = 500;
- 
-     function Ii(ii) {
-       let ui = "[object Object]";
-       try {
-         ui = String(ii)
-       } catch {}
-       if ("[object Object]" !== ui) return ui;
-       try {
-         var Ui, ei;
-         return null !== (Ui = null === (ei = JSON.stringify(ii)) || void 0 === ei ? void 0 : ei.slice(0, Gi)) && void 0 !== Ui ? Ui : ui
-       } catch {
-         return ui
+     class yZ {
+       constructor() {
+         let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => GZ;
+         this.menus = ZZ, this.lastShowMs = -1, this.blurAtMs = -1, this.focusAtMs = -1, this.lockLostAtMs = -1, this.menusSeen = void 0, this.unlisten = null, this.menusSeen = ZZ()
+       }
+       blurred(ZZ) {
+         this.blurAtMs = ZZ
+       }
+       focused(ZZ) {
+         this.focusAtMs = ZZ
+       }
+       lockChanged(ZZ, fZ, QZ) {
+         this.lockLostAtMs = !ZZ && fZ ? QZ : -1, ZZ && (this.menusSeen = this.menus())
+       }
+       shown(ZZ) {
+         this.lastShowMs = ZZ, this.menusSeen = this.menus()
+ ... (30 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/304.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/304.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L4-L16` → after: `L4-L1040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L4-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/304.js#L4-L1040) · [Before (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/304.js#L4-L16)

```diff
-   41578: (ii, ui, Ui) => {
-     Ui.r(ui), Ui.d(ui, {
-       ITEM_FILES_WITHOUT_SPRITE: () => li,
-       ITEM_SPRITES: () => Wi,
-       ITEM_SPRITES_WITHOUT_FILE: () => mi,
-       ITEM_SPRITE_RUNS: () => Ri,
-       MAX_SPRITE_ITEM_ID: () => ei
-     });
-     const ei = 14758,
-       Ri = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
-       Wi = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
-       mi = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
-       li = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
+   42420: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       b: () => rZ,
+       f: () => gZ,
+       j: () => NZ
+     });
+     var aZ = QZ(1866),
+       sZ = QZ(826);
+ 
+     function GZ() {
+       return "mobileAndroid" === sZ.siteUsed
+     }
+     let pZ;
+ 
+     function yZ() {
+       return pZ ??= new URLSearchParams(window.location.search).has("warmBeforeJoin"), pZ
+ ... (1021 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/305.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/305.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/305.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/305.js#L4)

```diff
-   41618: (ii, ui, Ui) => {
+   42071: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L6` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/305.js#L6-L10) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/305.js#L6)

```diff
-       rasterNametag: () => mi
+       ITEM_FILES_WITHOUT_SPRITE: () => yZ,
+       ITEM_SPRITES: () => GZ,
+       ITEM_SPRITES_WITHOUT_FILE: () => pZ,
+       ITEM_SPRITE_RUNS: () => sZ,
+       MAX_SPRITE_ITEM_ID: () => aZ
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L8-L211` → after: `L12-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/305.js#L12-L16) · [Before (L8-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/305.js#L8-L211)

```diff
-     var ei = Ui(41621),
-       Ri = Ui(41629),
-       Wi = Ui(41715);
-     async function mi(ii) {
-       var ui;
-       await Wi.g.load();
-       const Ui = {
-           name: ii.name,
-           info: null,
-           colour: null !== (ui = ii.nameColour) && void 0 !== ui ? ui : "default",
-           ranks: ii.ranks,
-           effects: [],
-           health: null,
-           jv: null,
-           hideNameSeed: null,
-           player: !ii.isYou && void 0 === ii.relation
- ... (188 more removed lines; see GitHub link above)
+     const aZ = 14758,
+       sZ = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
+       GZ = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
+       pZ = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
+       yZ = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/306.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/306.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/306.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/306.js#L4-L7)

```diff
-   44244: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       b: () => mi,
-       d: () => Wi
+   42114: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       rasterNametag: () => pZ
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L9-L10` → after: `L8-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L8-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/306.js#L8-L55) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/306.js#L9-L10)

```diff
-     var ei = Ui(3057),
-       Ri = Ui(162);
+     var aZ = QZ(42120),
+       sZ = QZ(42129),
+       GZ = QZ(42205);
+     async function pZ(ZZ) {
+       var fZ;
+       await GZ.l.load();
+       const QZ = {
+           name: ZZ.name,
+           info: null,
+           colour: null !== (fZ = ZZ.nameColour) && void 0 !== fZ ? fZ : "default",
+           ranks: ZZ.ranks,
+           effects: [],
+           health: null,
+           lg: null,
+           hideNameSeed: null,
+           player: !ZZ.isYou && void 0 === ZZ.relation
+ ... (32 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L13-L14` → after: `L58-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L58-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/306.js#L58-L94) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/306.js#L13-L14)

```diff
-       return null !== ii.gameSource && (0, ei.k)(ui, ii.gameSource)
-     }
+       let {
+         canvas: QZ,
+         x: aZ,
+         width: sZ
+       } = ZZ;
+       if (0 === sZ || 0 === QZ.height) return null;
+       if (KZ ??= document.createElement("canvas").getContext("2d", {
+           willReadFrequently: !0
+         }), null === KZ) return null;
+       const GZ = KZ.canvas;
+       GZ.height = Math.min(QZ.height, fZ), GZ.width = Math.max(1, Math.round(sZ * GZ.height / QZ.height));
+       const pZ = KZ;
+       return pZ.imageSmoothingQuality = "high", pZ.drawImage(QZ, aZ, 0, sZ, QZ.height, 0, 0, GZ.width, GZ.height), {
+         cols: GZ.width,
+         rows: GZ.height,
+         pixels: pZ.getImageData(0, 0, GZ.width, GZ.height).data
+ ... (21 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L16-L77` → after: `L96-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L96-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/306.js#L96-L207) · [Before (L16-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/306.js#L16-L77)

```diff
-     function mi(ii, ui) {
-       if (null === ii.gameSource || "" === ii.gameSource || null === ui) return !0;
-       const Ui = (0, Ri.j)(ui) ? (0, Ri.t)(ui) : null;
-       return null !== Ui && Wi(ii, Ui)
-     }
-   },
-   44182: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       e: () => Ii
-     });
-     var ei = Ui(442);
- 
-     function Ri(ii, ui) {
-       const {
-         width: Ui,
-         height: ei
- ... (46 more removed lines; see GitHub link above)
+     function SZ(ZZ, fZ, QZ, rZ) {
+       const KZ = sZ.j.openCharacter(ZZ, "player");
+       let oZ = !1,
+         nZ = !1,
+         JZ = null,
+         bZ = {
+           alpha: aZ.c.player.yaw,
+           beta: aZ.c.player.pitch
+         };
+       let AZ = null,
+         SZ = null,
+         LZ = !1;
+       const eZ = ZZ => fZ => {
+           const QZ = () => {
+             (0, GZ.d)((() => {
+               const aZ = KZ.lastShown();
+ ... (96 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L158-L267` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/306.js#L212) · [Before (L158-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/306.js#L158-L267)

```diff
-   44104: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       c: () => Si
-     });
-     var ei = Ui(7164),
-       Ri = Ui(1019),
-       Wi = Ui(45),
-       mi = Ui(1017),
-       li = Ui(6242),
-       Gi = Ui(41756);
-     const Ii = "webGpuHiddenKills";
- 
-     function vi(ii, ui) {
-       const Ui = ii;
-       return {
-         lastKillAt: "number" === typeof(null === Ui || void 0 === Ui ? void 0 : Ui.lastKillAt) && Number.isFinite(Ui.lastKillAt) && Ui.lastKillAt <= ui ? Ui.lastKillAt : null,
- ... (94 more removed lines; see GitHub link above)
+   42092: (ZZ, fZ, QZ) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L593-L675` → after: `L218-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L218-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/306.js#L218-L220) · [Before (L593-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/306.js#L593-L675)

```diff
-     var ei = Ui(44176),
-       Ri = Ui(41975);
-     const Wi = new class {
-       constructor() {
-         this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
-       }
-       get current() {
-         return void 0 === this.session ? this.page : this.session
-       }
-       setPageFiles(ii) {
-         this.change((() => {
-           this.page = ii
-         }))
-       }
-       setSessionFiles(ii) {
-         const ui = void 0 !== this.session && void 0 === ii;
- ... (67 more removed lines; see GitHub link above)
+     const aZ = 4e5,
+       sZ = 16e5,
+       GZ = 2;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L678-L951` → after: `L223-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L223-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/306.js#L223-L226) · [Before (L678-L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/306.js#L678-L951)

```diff
-       return Ii(ii, (async () => {
-         var ii;
-         const Ui = await li(),
-           ei = null === Ui ? null : ui(Ui),
-           Ri = null !== (ii = null === ei || void 0 === ei ? void 0 : ei.slice(ei.lastIndexOf("/") + 1)) && void 0 !== ii ? ii : null;
-         return "Player_Atlas" === Ri ? null : Ri
-       }), Ui)
-     }
-     async function Ii(ii, ui, Ui) {
-       if (null !== ii) {
-         const Ui = await ui(),
-           ei = null === Ui ? null : ii.textureUrl(Ui);
-         if (null !== ei) return ei
-       }
-       return Ui()
-     }
- ... (258 more removed lines; see GitHub link above)
+       let [sZ, pZ] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ZZ, fZ], yZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : aZ, rZ = Math.min(Number.isFinite(QZ) && QZ > 0 ? QZ : 1, GZ);
+       const NZ = Math.max(0, sZ, ZZ) * Math.max(0, pZ, fZ) * rZ * rZ;
+       return NZ > yZ && (rZ *= Math.sqrt(yZ / NZ)), [Math.max(1, Math.floor(Math.max(0, ZZ) * rZ)), Math.max(1, Math.floor(Math.max(0, fZ) * rZ))]
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/307.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/307.js` (48 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710)

#### 1. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L4` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/307.js#L4-L15) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/307.js#L4)

```diff
-   44195: (ii, ui, Ui) => {
+   44816: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => IZ
+     });
+     var aZ = QZ(1621),
+       sZ = QZ(1247);
+     const GZ = "canvas gave no texture",
+       pZ = 8,
+       yZ = 5,
+       rZ = "canvasTextureLines",
+       NZ = /^(game|preview) (missing|back|long) (none|threw|stuck) (\d+) (\d+)$/;
+ 
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L6` → after: `L17-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L17-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/307.js#L17-L23) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/307.js#L6)

```diff
-       return "string" === typeof ii ? ii : ii.key
+       try {
+         var fZ;
+         const QZ = Number(null !== (fZ = sessionStorage.getItem(rZ)) && void 0 !== fZ ? fZ : 0);
+         return QZ < ("preview" === ZZ ? yZ : pZ) && (sessionStorage.setItem(rZ, String(QZ + 1)), !0)
+       } catch {
+         return !1
+       }
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L12-L23` → after: `L48-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L48-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/307.js#L48-L149) · [Before (L12-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/307.js#L12-L23)

```diff
-     class Ri {
-       constructor(ii, ui) {
-         this.layout = ui, this.layers = new Map;
-         const Ui = ii.split("\n"),
-           ei = ui.imagesPerAtlas.reduce(((ii, ui) => ii + ui), 0);
-         Ui.length === ei && ui.blockAtlasUrls.length === ui.imagesPerAtlas.length ? Ui.forEach(((ii, ui) => {
-           this.layers.set(ii, ui)
-         })) : console.warn(`[blockIcon] icons draw from texture files: ${Ui.length} texture names for the built atlas's ${ei} layers`)
-       }
-       cell(ii, ui) {
-         const Ui = this.layers.get(ii);
-         if (void 0 === Ui) return null;
+     var aZ = QZ(3085),
+       sZ = QZ(164);
+ 
+     function GZ(ZZ, fZ) {
+       return null !== ZZ.gameSource && (0, aZ.o)(fZ, ZZ.gameSource)
+     }
+ 
+     function pZ(ZZ, fZ) {
+       if (null === ZZ.gameSource || "" === ZZ.gameSource || null === fZ) return !0;
+       const QZ = (0, sZ.l)(fZ) ? (0, sZ.v)(fZ) : null;
+       return null !== QZ && GZ(ZZ, QZ)
+     }
+   },
+   44735: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => NZ
+ ... (86 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L25-L31` → after: `L151-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L151-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/307.js#L151-L178) · [Before (L25-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/307.js#L25-L31)

```diff
-           blockAtlasUrls: ei,
-           imagesPerAtlas: Ri,
-           blockAtlasWidth: Wi
-         } = this.layout;
-         let mi = 0,
-           li = Ui;
-         for (; li >= Ri[mi];) li -= Ri[mi], mi++;
+           width: GZ,
+           height: yZ,
+           pixels: rZ
+         } = await this.part(ZZ), NZ = function(ZZ, fZ) {
+           const QZ = new Uint8ClampedArray(ZZ.length);
+           for (let aZ = 0; aZ < ZZ.length; aZ += 4) QZ[aZ] = Math.round(ZZ[aZ] * fZ[0] / 255), QZ[aZ + 1] = Math.round(ZZ[aZ + 1] * fZ[1] / 255), QZ[aZ + 2] = Math.round(ZZ[aZ + 2] * fZ[2] / 255), QZ[aZ + 3] = ZZ[aZ + 3];
+           return QZ
+         }(rZ, function(ZZ) {
+           return [ZZ >>> 16 & 255, ZZ >>> 8 & 255, 255 & ZZ]
+         }(fZ)), gZ = null === QZ ? null : this.registerWithLevels((() => sZ({
+           width: GZ,
+           height: yZ,
+           pixels: new Uint8Array(NZ.buffer)
+         }, QZ.bleed)));
+         if (null !== gZ) return gZ;
+         const IZ = `grayscale armour ${aZ.b[ZZ]}`,
+ ... (12 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L33-L37` → after: `L180-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L180-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/307.js#L180-L182) · [Before (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/307.js#L33-L37)

```diff
-           key: `atlas:${Ui}`,
-           sheetUrl: ei[mi],
-           top: li * Wi,
-           size: Wi,
-           fileUrl: ui
+           id: this.register(KZ, new Uint8Array(NZ.buffer), CZ, IZ),
+           width: GZ,
+           height: yZ
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L42` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/307.js#L306) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/307.js#L42)

```diff
-   44204: (ii, ui, Ui) => {
+   44733: (ZZ, fZ, QZ) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L45-L50` → after: `L311-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/307.js#L311-L312) · [Before (L45-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/307.js#L45-L50)

```diff
-       i: () => Di,
-       l: () => vi,
-       m: () => Si,
-       o: () => Gi,
-       p: () => Ii,
-       s: () => li
+       h: () => zZ,
+       j: () => oZ
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L52-L65` → after: `L314-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L314-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/307.js#L314-L342) · [Before (L52-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/307.js#L52-L65)

```diff
-     var ei = Ui(1653),
-       Ri = Ui(31);
-     const Wi = {
-       pageDraws: 0,
-       modelPageDraws: 0,
-       textureMs: 0,
-       rasterMs: 0,
-       encodeMs: 0,
-       modelMs: 0,
-       maxMs: 0,
-       workerDraws: 0,
-       workerAskedMs: -1,
-       workerStartedMs: -1
-     };
+     var aZ = QZ(3420),
+       sZ = QZ(1770),
+       GZ = QZ(42451),
+       pZ = QZ(42505),
+       yZ = QZ(42499),
+       rZ = QZ(44735),
+       NZ = QZ(44739);
+     const gZ = 396,
+       IZ = 1,
+       CZ = 2,
+       KZ = 3,
+       vZ = 1,
+       uZ = 2,
+       qZ = {
+         Glb: 1,
+         LifeformAtlas: 2,
+ ... (13 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L67-L68` → after: `L344-L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L344-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/307.js#L344-L568) · [Before (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/307.js#L67-L68)

```diff
-     function mi() {
-       return (0, ei.q)("frame")
+     function oZ(ZZ) {
+       (0, pZ.h)().catch((() => {}));
+       let fZ = null;
+       return {
+         glbUrl: ZZ,
+         lifeformAtlasUrl: async ZZ => (await (0, pZ.h)()).lifeformAtlasUrl(ZZ),
+         armourAtlasUrl: async () => (await QZ.e(9).then((() => QZ(40079)))).armourAtlasUrl,
+         capeUrl: async ZZ => (await (0, pZ.h)()).capeUrl(ZZ),
+         attachmentImageUrl: async ZZ => (await (0, pZ.h)()).attachmentImageUrl(ZZ),
+         blockImageUrl: async ZZ => (await (0, pZ.h)()).blockImageUrl(ZZ),
+         groupAtlasUrl: async ZZ => (await (0, pZ.h)()).groupAtlasUrl(ZZ),
+         particleTextureUrl: async ZZ => (await (0, pZ.h)()).particleTextureUrl(ZZ),
+         particleItemUrl: async ZZ => (fZ ??= QZ.e(52).then((() => QZ(55994))).catch((ZZ => {
+           throw fZ = null, ZZ
+         })), (await fZ).particleItemUrl(ZZ))
+       }
+ ... (209 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L72-L78` → after: `L572-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L572-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/307.js#L572-L577) · [Before (L72-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/307.js#L72-L78)

```diff
-       if (!mi()) return ui();
-       const Ui = performance.now();
-       try {
-         return ui()
-       } finally {
-         const ui = performance.now() - Ui;
-         Wi[ii] += ui, Wi.maxMs = Math.max(Wi.maxMs, ui)
+       if (null === ZZ) throw new bZ(GZ.d.NoUrl, `no URL for image ${JZ(fZ)}`);
+       return ZZ
+     }
+     class bZ extends Error {
+       constructor(ZZ, fZ) {
+         super(`${fZ} is missing`), this.status = ZZ, this.name = "MissingImageError"
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L83` → after: `L582-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L582-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/307.js#L582-L587) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/307.js#L83)

```diff
-       mi() && (ii ? Wi.modelPageDraws++ : Wi.pageDraws++)
+       if (ZZ instanceof bZ) return ZZ.status;
+       const fZ = !(ZZ instanceof NZ.c);
+       if (fZ && !(0, sZ.i)(ZZ)) return GZ.d.Other;
+       if (!fZ && "decode" === ZZ.stage) return GZ.d.Decode;
+       const QZ = fZ ? null : ZZ.cause;
+       return QZ instanceof aZ.e ? QZ.retryable ? GZ.d.HttpServer : GZ.d.HttpRefused : "onLine" in navigator && !navigator.onLine ? GZ.d.Offline : fZ ? GZ.d.gC : QZ instanceof aZ.j ? GZ.d.Stalled : GZ.d.Fetch
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L86-L87` → after: `L591-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L591-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/307.js#L591-L595) · [Before (L86-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/307.js#L86-L87)

```diff
-     function Ii() {
-       mi() && Wi.workerDraws++
+     function SZ(ZZ, fZ, QZ) {
+       var aZ, sZ, GZ;
+       const pZ = new Uint8Array(16),
+         yZ = new DataView(pZ.buffer);
+       return yZ.setUint8(0, ZZ.kind), yZ.setUint8(1, ZZ.index), yZ.setUint8(2, fZ), yZ.setUint32(4, ZZ.word, !0), yZ.setUint32(8, null !== (aZ = null === QZ || void 0 === QZ ? void 0 : QZ.id) && void 0 !== aZ ? aZ : 0, !0), yZ.setUint16(12, Math.min(null !== (sZ = null === QZ ||  … [truncated]
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L90-L91` → after: `L601-L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L601-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/307.js#L601-L779) · [Before (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/307.js#L90-L91)

```diff
-     function vi() {
-       mi() && Wi.workerAskedMs < 0 && (Wi.workerAskedMs = performance.now())
+     function XZ(ZZ) {
+       var fZ;
+       const QZ = new DataView(ZZ.buffer, ZZ.byteOffset, ZZ.byteLength);
+       if (ZZ.byteLength < 20 || QZ.getUint32(0, !0) !== LZ || QZ.getUint32(16, !0) !== eZ) return [];
+       let aZ, sZ = 20 + QZ.getUint32(12, !0);
+       try {
+         aZ = JSON.parse((new TextDecoder).decode(ZZ.subarray(20, sZ)))
+       } catch {
+         return []
+       }
+       for (; sZ + 8 <= ZZ.byteLength && QZ.getUint32(sZ + 4, !0) !== MZ;) sZ += 8 + QZ.getUint32(sZ, !0);
+       const GZ = null !== (fZ = aZ.images) && void 0 !== fZ ? fZ : [];
+       if (0 === GZ.length || sZ + 8 > ZZ.byteLength) return GZ.map((() => null));
+       const pZ = ZZ.subarray(sZ + 8, Math.min(ZZ.byteLength, sZ + 8 + QZ.getUint32(sZ, !0)));
+       return GZ.map((ZZ => {
+         var fZ, QZ, sZ;
+ ... (163 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L95` → after: `L783-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L783-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/307.js#L783-L801) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/307.js#L95)

```diff
-       mi() && Wi.workerStartedMs < 0 && (Wi.workerStartedMs = performance.now())
+       return (0, sZ.h)().catch((() => null))
+     }
+ 
+     function rZ(ZZ, fZ, QZ) {
+       return NZ(ZZ, (async () => {
+         var ZZ;
+         const QZ = await yZ(),
+           aZ = null === QZ ? null : fZ(QZ),
+           sZ = null !== (ZZ = null === aZ || void 0 === aZ ? void 0 : aZ.slice(aZ.lastIndexOf("/") + 1)) && void 0 !== ZZ ? ZZ : null;
+         return "Player_Atlas" === sZ ? null : sZ
+       }), QZ)
+     }
+     async function NZ(ZZ, fZ, QZ) {
+       if (null !== ZZ) {
+         const QZ = await fZ(),
+           aZ = null === QZ ? null : ZZ.textureUrl(QZ);
+ ... (3 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L97` → after: `L803-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L803-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/307.js#L803-L826) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/307.js#L97)

```diff
-     let Pi = null;
+     const gZ = 0;
+ 
+     function IZ(ZZ) {
+       const fZ = [aZ.e.ArmourAtlas, aZ.e.LifeformAtlas, aZ.e.GroupAtlas, aZ.e.BlockImage, aZ.e.Particle];
+       ZZ.reload(fZ, (ZZ => {
+         switch (ZZ.kind) {
+           case aZ.e.Particle:
+             return ZZ.index === aZ.h.Item;
+           case aZ.e.LifeformAtlas:
+             return ZZ.word !== gZ;
+           default:
+             return !0
+         }
+       }))
+     }
+   },
+ ... (8 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L100` → after: `L829-L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L829-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/307.js#L829-L831) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/307.js#L100)

```diff
-       return Pi
+       rZ((() => {
+         window.location.reload()
+       }))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L104-L106` → after: `L835-L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L835-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/307.js#L835-L868) · [Before (L104-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/307.js#L104-L106)

```diff
-       return {
-         ...Wi
-       }
+       return new Promise((() => {}))
+     }
+ 
+     function pZ(ZZ) {
+       rZ((() => {
+         window.location.replace(ZZ(window.location.href))
+       }))
+     }
+ 
+     function yZ(ZZ) {
+       Promise.resolve().then((() => QZ(128))).then((fZ => {
+         let {
+           currentUrl: QZ
+         } = fZ;
+         pZ((() => QZ.mergeSearchParamsInto(ZZ)))
+       }), (() => {
+ ... (18 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L115` → after: `L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/307.js#L871) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/307.js#L115)

```diff
-   44188: (ii, ui, Ui) => {
+   42087: (ZZ, fZ, QZ) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L118` → after: `L877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/307.js#L877) · [Before (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/307.js#L118)

```diff
-       g: () => ai,
+       h: () => oZ,
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L120` → after: `L879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/307.js#L879) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/307.js#L120)

```diff
-       l: () => Fi,
+       j: () => WZ,
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L122-L123` → after: `L881-L884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L881-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/307.js#L881-L884) · [Before (L122-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/307.js#L122-L123)

```diff
-       p: () => ki,
-       t: () => Vi
+       q: () => bZ,
+       r: () => nZ,
+       u: () => EZ,
+       y: () => SZ
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L125-L140` → after: `L886-L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L886-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/307.js#L886-L895) · [Before (L125-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/307.js#L125-L140)

```diff
-     var ei = Ui(812),
-       Ri = Ui(121);
-     const Wi = new(Ui(41611).b)(new URL(Ui.p + Ui.u(2), Ui.b), {
-       name: "blockIconWorker",
-       type: "module"
-     });
-     var mi = Ui(1129),
-       li = Ui(3047),
-       Gi = Ui(44195),
-       Ii = Ui(44204);
-     const vi = 1e4,
-       Si = 3e4,
-       Pi = 2e3,
-       Di = 1e4;
-     let Zi = null,
-       Xi = null,
+     var aZ = QZ(7599);
+     const sZ = 30,
+       GZ = 4,
+       pZ = 10,
+       yZ = 5,
+       rZ = 3;
+     let NZ = 0,
+       gZ = [],
+       IZ = !1,
+       CZ = !1,
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L144-L150` → after: `L898-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L898-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/307.js#L898-L901) · [Before (L144-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/307.js#L144-L150)

```diff
-       di = 0;
-     const si = new Map;
-     let Oi = null;
-     const ti = new Map,
-       Ti = new Map,
-       qi = new Map,
-       gi = new Map;
+       uZ = Number.NEGATIVE_INFINITY,
+       qZ = [],
+       zZ = [],
+       hZ = [];
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L152-L161` → after: `L903-L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L903-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/307.js#L903-L908) · [Before (L152-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/307.js#L152-L161)

```diff
-     function ri(ii) {
-       const ui = new Promise(((ui, Ui) => {
-         const ei = new Image;
-         ei.crossOrigin = "anonymous", ei.fetchPriority = "high", ei.onload = () => {
-           ui(ei)
-         }, ei.onerror = () => {
-           Ui(new Error(`A block icon's texture did not load: ${ii.slice(0,100)}`))
-         }, ei.src = ii
-       }));
-       return (0, li.h)(ui)
+     function oZ() {
+       0 === NZ && (IZ = !1, CZ = !1, KZ = null, vZ = !1), NZ++;
+       let ZZ = !1;
+       return () => {
+         ZZ || (ZZ = !0, NZ--)
+       }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L164-L171` → after: `L911-L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L911-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/307.js#L911-L922) · [Before (L164-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/307.js#L164-L171)

```diff
-     function ki(ii) {
-       let ui = gi.get(ii);
-       if (void 0 === ui) {
-         ui = (0, mi.n)(ri(ii), Di, "the block atlas sheet timed out"), gi.set(ii, ui);
-         const Ui = () => {
-           gi.delete(ii)
-         };
-         ui.then(Ui, Ui)
+     function nZ() {
+       var ZZ;
+       let fZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sZ,
+         QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       NZ + gZ.length === 0 && (IZ = !1);
+       const aZ = {
+         fps: fZ,
+         costAware: null !== (ZZ = QZ.costAware) && void 0 !== ZZ && ZZ
+       };
+       return aZ.costAware && !gZ.some(eZ) && (zZ = []), gZ.push(aZ), () => {
+         const ZZ = gZ.indexOf(aZ);
+         ZZ >= 0 && gZ.splice(ZZ, 1)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L177-L180` → after: `L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/307.js#L927) · [Before (L177-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/307.js#L177-L180)

```diff
-       var ui, Ui;
-       Yi || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${ii}`), Yi = !0, null === (ui = Zi) || void 0 === ui || ui.terminate(), Zi = null, Xi = null, ti.clear(), qi.clear(), Ti.clear();
-       for (const ei of si.values()) ei(null);
-       si.clear(), null === (Ui = Oi) || void 0 === Ui || Ui()
+       ZZ && !CZ && (CZ = !0, KZ = performance.now())
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L184` → after: `L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/307.js#L931) · [Before (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/307.js#L184)

```diff
-       return null !== Xi
+       return KZ
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L187-L220` → after: `L934-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L934-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/307.js#L934-L935) · [Before (L187-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/307.js#L187-L220)

```diff
-     function Vi() {
-       return (0, Ii.l)(), Qi ??= async function() {
-         if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
-         if ("page" === ei.c.ios_icon_worker_v1 && (0, Ri.isWebKit)()) return;
-         try {
-           Zi = await async function() {
-             return await Wi.ready(), Wi.start()
-           }()
-         } catch (li) {
-           return void ji(`did not start (${String(li)})`)
-         }
-         let ii = () => {};
-         const ui = new Promise((ui => {
-           ii = ui
-         }));
-         Zi.onmessage = ui => {
- ... (18 more removed lines; see GitHub link above)
+     function bZ(ZZ) {
+       vZ = ZZ
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L224-L233` → after: `L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/307.js#L939) · [Before (L224-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/307.js#L224-L233)

```diff
-       if (null !== Oi || 0 === si.size) return;
-       const ii = new Promise((ii => {
-           Oi = ii
-         })),
-         ui = `did not answer in ${vi/1e3} s`;
-       (0, mi.n)(ii, vi, ui).then((() => {
-         Oi = null, Hi()
-       }), (() => {
-         Oi = null, ji(ui)
-       }))
+       return vZ
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L236-L238` → after: `L942-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L942-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/307.js#L942-L943) · [Before (L236-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/307.js#L236-L238)

```diff
-     function Ei(ii, ui) {
-       let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-       ii.postMessage(ui, Ui)
+     function WZ(ZZ) {
+       IZ = ZZ
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L241-L253` → after: `L946-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L946-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/307.js#L946-L947) · [Before (L241-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/307.js#L241-L253)

```diff
-     function fi(ii, ui, Ui) {
-       let ei = ii.get(ui);
-       return void 0 === ei && (ei = Ui(), ei.catch((() => {
-         ii.get(ui) === ei && ii.delete(ui)
-       })), ii.set(ui, ei)), ei
-     }
-     async function Ni(ii, ui, Ui) {
-       try {
-         const ei = await createImageBitmap(ui);
-         Ei(ii, Ui(ei), [ei])
-       } catch (ei) {
-         ji(`could not take an image (${String(ei)})`)
-       }
+     function SZ() {
+       return NZ > 0
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L256-L299` → after: `L950-L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L950-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/307.js#L950-L955) · [Before (L256-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/307.js#L256-L299)

```diff
-     function yi(ii, ui) {
-       const Ui = (0, Gi.e)(ui);
-       return fi(ti, Ui, (async () => {
-         if ("string" !== typeof ui) try {
-           return void await
-           function(ii, ui) {
-             let {
-               sheetUrl: Ui,
-               key: ei,
-               top: Ri,
-               size: Wi
-             } = ui, mi = qi.get(Ui);
-             if (void 0 === mi) {
-               const ui = [];
-               mi = {
-                 cells: ui,
- ... (28 more removed lines; see GitHub link above)
+     function LZ(ZZ) {
+       if ((0, aZ.c)(ZZ), NZ + gZ.length > 0) {
+         const fZ = MZ() ? zZ.length < rZ ? 0 : Math.min(...zZ) : 0;
+         if (IZ || ZZ - uZ < function(ZZ, fZ) {
+             return Math.max(1e3 / ZZ, pZ * fZ)
+           }(Math.min(NZ > 0 ? sZ : 1 / 0, ...gZ.map((ZZ => ZZ.fps))), fZ) - GZ) return !1
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L302-L308` → after: `L959-L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L959-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/307.js#L959-L961) · [Before (L302-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/307.js#L302-L308)

```diff
-     async function ci(ii, ui) {
-       Vi();
-       const Ui = Xi;
-       if (null === Ui) return null;
-       if (await ii(Ui), Xi !== Ui) return null;
-       const ei = await oi(Ui, ui);
-       return "drawn" === (null === ei || void 0 === ei ? void 0 : ei.type) ? ei.url : null
+ 
+     function eZ(ZZ) {
+       return ZZ.costAware
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L311-L315` → after: `L964-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L964-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/307.js#L964-L965) · [Before (L311-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/307.js#L311-L315)

```diff
-     function oi(ii, ui, Ui) {
-       const ei = ++di;
-       return new Promise((Ri => {
-         si.set(ei, Ri), Ei(ii, ui(ei), Ui), Hi()
-       }))
+     function MZ() {
+       return 0 === NZ && gZ.length > 0 && gZ.every(eZ)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L317-L344` → after: `L967-L974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L967-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/307.js#L967-L974) · [Before (L317-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/307.js#L317-L344)

```diff
-     async function Fi(ii, ui, Ui) {
-       const ei = Vi();
-       if (Yi) return "no_worker";
-       if (zi > 0) return "late";
-       let Ri = !1;
-       const Wi = (async () => {
-         var Wi;
-         if (null === Xi && await ei, null === Xi || Ri) return "no_worker";
-         const mi = ii.slice(),
-           li = await oi(Xi, (ii => ({
-             type: "levels",
-             id: ii,
-             png: mi,
-             flipY: ui,
-             bleed: Ui
-           })), [mi.buffer]);
- ... (12 more removed lines; see GitHub link above)
+ 
+     function XZ() {
+       const ZZ = {
+         draws: 0,
+         costMs: 0,
+         maxMs: 0
+       };
+       return hZ.push(ZZ), () => (hZ = hZ.filter((fZ => fZ !== ZZ)), ZZ)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L347-L365` → after: `L977-L980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L977-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/307.js#L977-L980) · [Before (L347-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/307.js#L347-L365)

```diff
-     function xi(ii, ui, Ui) {
-       return ci((ui => Promise.all([ii.top, ii.left, ii.right].map((ii => yi(ui, ii))))), (ei => {
-         const {
-           top: Ri,
-           left: Wi,
-           right: mi,
-           itemType: li
-         } = ii;
-         return {
-           type: "draw",
-           id: ei,
-           top: (0, Gi.e)(Ri),
-           left: (0, Gi.e)(Wi),
-           right: (0, Gi.e)(mi),
-           itemType: li,
-           size: ui,
- ... (3 more removed lines; see GitHub link above)
+     function dZ(ZZ) {
+       return qZ.push(ZZ), () => {
+         qZ = qZ.filter((fZ => fZ !== ZZ))
+       }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L368-L388` → after: `L983-L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L983-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/307.js#L983-L993) · [Before (L368-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/307.js#L368-L388)

```diff
-     function ai(ii, ui, Ui, ei) {
-       return ci((Ui => function(ii, ui, Ui) {
-         return fi(Ti, ui, (async () => {
-           const {
-             texture: ei,
-             ...Ri
-           } = await Ui();
-           await Ni(ii, await ri(ei), (ii => ({
-             type: "model",
-             name: ui,
-             bitmap: ii,
-             geometry: Ri
-           })))
-         }))
-       }(Ui, ii, ui)), (ui => ({
-         type: "drawModel",
- ... (5 more removed lines; see GitHub link above)
+     function EZ(ZZ) {
+       MZ() && (zZ.push(ZZ), zZ.length > yZ && zZ.shift());
+       for (const aZ of hZ) aZ.draws++, aZ.costMs += ZZ, aZ.maxMs = Math.max(aZ.maxMs, ZZ);
+       if (0 === qZ.length) return;
+       const fZ = qZ;
+       qZ = [];
+       for (const aZ of fZ) try {
+         aZ()
+       } catch (QZ) {
+         console.warn("[bloxd-previews] an after-draw callback threw", QZ)
+       }
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L391` → after: `L996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/307.js#L996) · [Before (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/307.js#L391)

```diff
-   41611: (ii, ui, Ui) => {
+   44799: (ZZ, fZ, QZ) => {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L393` → after: `L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/307.js#L998) · [Before (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/307.js#L393)

```diff
-       b: () => Ri
+       e: () => GZ
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L395-L403` → after: `L1000-L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R1000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L1000-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/307.js#L1000-L1002) · [Before (L395-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/307.js#L395-L403)

```diff
-     const ei = {
-       wait: function(ii) {
-         return new Promise((ui => {
-           setTimeout(ui, ii)
-         }))
-       },
-       stallMs: 2e4
-     };
-     class Ri {
+     var aZ = QZ(44805),
+       sZ = QZ(44795);
+     const GZ = new class {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L405-L412` → after: `L1004-L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L1004-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/307.js#L1004-L1020) · [Before (L405-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/307.js#L405-L412)

```diff
-         let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-           Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ei;
-         this.url = ii, this.options = ui, this.timing = Ui, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ii
-       }
-       ready() {
-         if (null === this.fetched) {
-           const ii = new AbortController;
-           this.fetchAbort = ii, this.fetched = this.fetchWithRetries(ii.signal).then((ui => (this.fetchAbort === ii && (this.fetchAbort = null), ui)))
+         this.pack = ZZ, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, ZZ.onWanted((() => {
+           this.release()
+         }))
+       }
+       setGame(ZZ) {
+         if (void 0 === ZZ && null !== this.hold) return void(this.endedWhileHeld = !0);
+         this.hold = null, this.endedWhileHeld = !1;
+         const fZ = this.inGame();
+         if (this.game = ZZ, this.update(), this.inGame() !== fZ)
+           for (const QZ of this.gameListeners) QZ()
+       }
+       inGame() {
+         return void 0 !== this.game
+       }
+       onGameChange(ZZ) {
+         return this.gameListeners.add(ZZ), () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L416-L417` → after: `L1023-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L1023-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/307.js#L1023-L1026) · [Before (L416-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/307.js#L416-L417)

```diff
-       cancel() {
-         null !== this.fetchAbort && (this.fetchAbort.abort(), this.fetchAbort = null, this.fetched = null)
+       unwantedLeave(ZZ) {
+         ZZ && void 0 !== this.game ? this.hold = {
+           game: this.game
+         } : this.release()
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L419-L420` → after: `L1028-L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R1028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L1028-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/307.js#L1028-L1029) · [Before (L419-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/307.js#L419-L420)

```diff
-       forgetFailedFetch() {
-         this.fetched = null
+       rejoinHold() {
+         return this.hold
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L422-L423` → after: `L1031-L1032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L1031-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/307.js#L1031-L1032) · [Before (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/307.js#L422-L423)

```diff
-       get href() {
-         return this.url.href
+       releaseHold(ZZ) {
+         null !== ZZ && ZZ === this.hold && this.release()
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L425-L426` → after: `L1034-L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L1034-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/307.js#L1034-L1037) · [Before (L425-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/307.js#L425-L426)

```diff
-       start() {
-         return new Worker(this.scriptUrl, this.options)
+       release() {
+         if (null === this.hold) return;
+         const ZZ = this.endedWhileHeld;
+         this.hold = null, this.endedWhileHeld = !1, ZZ && this.setGame(void 0)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L428-L434` → after: `L1039-L1040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R1039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L1039-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/307.js#L1039-L1040) · [Before (L428-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/307.js#L428-L434)

```diff
-       async fetchWithRetries(ii) {
-         for (let ui = 0;; ui++) {
-           const Ui = new URL(this.url);
-           if (ui > 0 && Ui.searchParams.set("cache-bust", `${Date.now()}-${ui}`), await this.fetchWhole(Ui, ii)) return this.scriptUrl = Ui, !0;
-           if (ui >= 3 || ii.aborted) return !1;
-           if (await this.timing.wait(500 * 2 ** ui), ii.aborted) return !1
-         }
+       setSettled(ZZ) {
+         this.settle = ZZ, this.update()
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L436-L469` → after: `L1042-L1043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L1042-L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/307.js#L1042-L1043) · [Before (L436-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/307.js#L436-L469)

```diff
-       async fetchWhole(ii, ui) {
-         const Ui = new AbortController;
-         let ei;
-         const Ri = () => {
-             clearTimeout(ei), ei = setTimeout((() => {
-               Ui.abort()
-             }), this.timing.stallMs)
-           },
-           Wi = () => {
-             Ui.abort()
-           };
-         ui.addEventListener("abort", Wi, {
-           once: !0
-         }), Ri();
-         try {
-           var mi;
- ... (18 more removed lines; see GitHub link above)
+       update() {
+         void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, aZ.d)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L471` → after: `L1045-L1060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R1045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L1045-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/307.js#L1045-L1060) · [Before (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/307.js#L471)

```diff
-     }
+     }(sZ.e)
+   },
+   44789: ZZ => {
+     ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
+   },
+   44772: ZZ => {
+     ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
+   },
+   44779: ZZ => {
+     ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
+   },
+   44769: ZZ => {
+     ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
+   },
+   44784: ZZ => {
+     ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/308.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/308.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L4-L6` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/308.js#L4-L10) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/308.js#L4-L6)

```diff
-   41618: (ii, ui, Ui) => {
-     Ui.r(ui), Ui.d(ui, {
-       rasterNametag: () => mi
+   44747: (ZZ, fZ, QZ) => {
+     function aZ(ZZ) {
+       return "string" === typeof ZZ ? ZZ : ZZ.key
+     }
+     QZ.d(fZ, {
+       b: () => sZ,
+       d: () => aZ
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L8-L33` → after: `L12-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L12-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/308.js#L12-L38) · [Before (L8-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/308.js#L8-L33)

```diff
-     var ei = Ui(41621),
-       Ri = Ui(41629),
-       Wi = Ui(41715);
-     async function mi(ii) {
-       var ui;
-       await Wi.g.load();
-       const Ui = {
-           name: ii.name,
-           info: null,
-           colour: null !== (ui = ii.nameColour) && void 0 !== ui ? ui : "default",
-           ranks: ii.ranks,
-           effects: [],
-           health: null,
-           jv: null,
-           hideNameSeed: null,
-           player: !ii.isYou && void 0 === ii.relation
- ... (10 more removed lines; see GitHub link above)
+     class sZ {
+       constructor(ZZ, fZ) {
+         this.layout = fZ, this.layers = new Map;
+         const QZ = ZZ.split("\n"),
+           aZ = fZ.imagesPerAtlas.reduce(((ZZ, fZ) => ZZ + fZ), 0);
+         QZ.length === aZ && fZ.blockAtlasUrls.length === fZ.imagesPerAtlas.length ? QZ.forEach(((ZZ, fZ) => {
+           this.layers.set(ZZ, fZ)
+         })) : console.warn(`[blockIcon] icons draw from texture files: ${QZ.length} texture names for the built atlas's ${aZ} layers`)
+       }
+       cell(ZZ, fZ) {
+         const QZ = this.layers.get(ZZ);
+         if (void 0 === QZ) return null;
+         const {
+           blockAtlasUrls: aZ,
+           imagesPerAtlas: sZ,
+           blockAtlasWidth: GZ
+ ... (11 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L37` → after: `L42-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L42-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/308.js#L42-L240) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/308.js#L37)

```diff
-   41638: (ii, ui, Ui) => {
+   44752: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => vZ,
+       d: () => KZ,
+       g: () => gZ,
+       j: () => IZ,
+       k: () => rZ,
+       n: () => NZ,
+       r: () => yZ
+     });
+     var aZ = QZ(2275),
+       sZ = QZ(23);
+     const GZ = {
+       pageDraws: 0,
+       modelPageDraws: 0,
+       textureMs: 0,
+ ... (183 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L39-L41` → after: `L242-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L242-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/308.js#L242-L253) · [Before (L39-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/308.js#L39-L41)

```diff
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(ii, ui).getContext("2d", Ui);
-       const ei = document.createElement("canvas");
-       return ei.width = ii, ei.height = ui, ei.getContext("2d", Ui)
+       let aZ = ZZ.get(fZ);
+       return void 0 === aZ && (aZ = QZ(), aZ.catch((() => {
+         ZZ.get(fZ) === aZ && ZZ.delete(fZ)
+       })), ZZ.set(fZ, aZ)), aZ
+     }
+     async function iZ(ZZ, fZ, QZ) {
+       try {
+         const aZ = await createImageBitmap(fZ);
+         EZ(ZZ, QZ(aZ), [aZ])
+       } catch (aZ) {
+         eZ(`could not take an image (${String(aZ)})`)
+       }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L45-L46` → after: `L257-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L257-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/308.js#L257-L391) · [Before (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/308.js#L45-L46)

```diff
-       return ii.getContext("2d", ui)
-     }
+       const QZ = (0, rZ.d)(fZ);
+       return tZ(cZ, QZ, (async () => {
+         if ("string" !== typeof fZ) try {
+           return void await
+           function(ZZ, fZ) {
+             let {
+               sheetUrl: QZ,
+               key: aZ,
+               top: sZ,
+               size: GZ
+             } = fZ, pZ = AZ.get(QZ);
+             if (void 0 === pZ) {
+               const fZ = [];
+               pZ = {
+                 cells: fZ,
+                 sent: PZ(ZZ, QZ, fZ)
+ ... (119 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L48-L50` → after: `L393-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L393-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/308.js#L393-L471) · [Before (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/308.js#L48-L50)

```diff
-       e: () => Ri,
-       h: () => ei
-     })
+       d: () => sZ
+     });
+     const aZ = {
+       wait: function(ZZ) {
+         return new Promise((fZ => {
+           setTimeout(fZ, ZZ)
+         }))
+       },
+       stallMs: 2e4
+     };
+     class sZ {
+       constructor(ZZ) {
+         let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+           QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aZ;
+         this.url = ZZ, this.options = fZ, this.timing = QZ, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ZZ
+       }
+ ... (63 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/309.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/309.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/309.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/309.js#L4-L6)

```diff
-   44394: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       d: () => li
+   42114: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       rasterNametag: () => pZ
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L8-L19` → after: `L8-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L8-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/309.js#L8-L23) · [Before (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/309.js#L8-L19)

```diff
-     var ei = Ui(42049),
-       Ri = Ui(2631),
-       Wi = Ui(5450);
-     const mi = 1e3;
- 
-     function li(ii) {
-       let ui;
-       const Ui = () => {
-           clearTimeout(ui);
-           const ii = (0, Wi.z)(),
-             Ui = (0, ei.g)(ii);
-           null !== Ui && (ui = setTimeout(li, Math.min(Ui - ii + mi, Ri.e)))
+     var aZ = QZ(42120),
+       sZ = QZ(42129),
+       GZ = QZ(42205);
+     async function pZ(ZZ) {
+       var fZ;
+       await GZ.l.load();
+       const QZ = {
+           name: ZZ.name,
+           info: null,
+           colour: null !== (fZ = ZZ.nameColour) && void 0 !== fZ ? fZ : "default",
+           ranks: ZZ.ranks,
+           effects: [],
+           health: null,
+           lg: null,
+           hideNameSeed: null,
+           player: !ZZ.isYou && void 0 === ZZ.relation
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L21-L26` → after: `L25-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L25-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/309.js#L25-L33) · [Before (L21-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/309.js#L21-L26)

```diff
-         li = () => {
-           ii(), Ui()
-         },
-         Gi = (0, Wi.r)(li);
-       return Ui(), () => {
-         clearTimeout(ui), Gi()
+         pZ = document.createElement("canvas");
+       pZ.getContext("2d", {
+         willReadFrequently: !0
+       });
+       const [yZ, rZ] = (0, sZ.b)((0, sZ.f)(aZ.c.Nametag, QZ), pZ, !0);
+       return 0 === yZ || 0 === rZ ? null : {
+         src: pZ.toDataURL("image/png"),
+         width: yZ,
+         height: rZ
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L30-L74` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/309.js#L37-L41) · [Before (L30-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/309.js#L30-L74)

```diff
-   44390: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       e: () => Wi,
-       h: () => mi,
-       k: () => Ri
-     });
-     var ei = Ui(41650);
- 
-     function Ri(ii) {
-       const ui = new Map;
-       for (const ei of ii) {
-         var Ui;
-         if (ei) ui.set(ei.currency, (null !== (Ui = ui.get(ei.currency)) && void 0 !== Ui ? Ui : 0) + ei.amount)
-       }
-       return [...ui].map((ii => {
-         let [ui, Ui] = ii;
- ... (29 more removed lines; see GitHub link above)
+   42131: (ZZ, fZ, QZ) => {
+     function aZ(ZZ, fZ, QZ) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(ZZ, fZ).getContext("2d", QZ);
+       const aZ = document.createElement("canvas");
+       return aZ.width = ZZ, aZ.height = fZ, aZ.getContext("2d", QZ)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L78-L84` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/309.js#L45) · [Before (L78-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/309.js#L78-L84)

```diff
-       const Ui = [ii.newLevel, ui.newLevel].filter((ii => null !== ii));
-       return {
-         keys: [...ii.keys, ...ui.keys],
-         xp: ii.xp + ui.xp,
-         rewards: Ri([...ii.rewards, ...ui.rewards]),
-         newLevel: 0 === Ui.length ? null : Math.max(...Ui)
-       }
+       return ZZ.getContext("2d", fZ)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L788-L949` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/309.js#L49-L50) · [Before (L788-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/309.js#L788-L949)

```diff
-       e: () => li,
-       g: () => Pi,
-       i: () => Ii,
-       m: () => Di
-     });
-     var ei = Ui(159),
-       Ri = Ui(4724),
-       Wi = Ui(4729),
-       mi = Ui(4722);
-     const li = 3,
-       Gi = 64,
-       Ii = 20,
-       vi = 64,
-       Si = 1;
-     new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "allowanceFullAt", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);
- 
- ... (146 more removed lines; see GitHub link above)
+       d: () => aZ
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/310.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/310.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L4` → after: `L4-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L4-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/310.js#L4-L621) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/310.js#L4)

```diff
-   41730: (ii, ui, Ui) => {
+   44970: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       d: () => yZ
+     });
+     var aZ = QZ(42589),
+       sZ = QZ(2662),
+       GZ = QZ(5046);
+     const pZ = 1e3;
+ 
+     function yZ(ZZ) {
+       let fZ;
+       const QZ = () => {
+           clearTimeout(fZ);
+           const ZZ = (0, GZ.x)(),
+             QZ = (0, aZ.i)(ZZ);
+           null !== QZ && (fZ = setTimeout(yZ, Math.min(QZ - ZZ + pZ, sZ.c)))
+ ... (602 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L6-L15` → after: `L623-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L623-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/310.js#L623-L785) · [Before (L6-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/310.js#L6-L15)

```diff
-       return Ui(41735)
-     }
- 
-     function Ri() {
-       return Ui(41741)
-     }
- 
-     function Wi(ii) {
-       return ["pl", "ru", "tr", "uk", "vi"].includes(ii)
-     }
+       return {
+         hasRecord: !1,
+         releasedScopes: gZ.e.releasedSets,
+         scopes: [],
+         rewardScopes: [],
+         unlocks: (0, aZ.j)(),
+         claims: (0, aZ.j)(),
+         counters: (0, aZ.j)(),
+         showcase: [],
+         creatorGames: [],
+         creatorSet: null,
+         companions: (0, aZ.j)()
+       }
+     }
+ 
+     function nZ(ZZ) {
+ ... (147 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L20-L26` → after: `L928-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L928-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/310.js#L928-L949) · [Before (L20-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/310.js#L20-L26)

```diff
-     })
-   },
-   41735: (ii, ui, Ui) => {
-     ii.exports = Ui.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
-   },
-   41741: (ii, ui, Ui) => {
-     ii.exports = Ui.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
+     });
+     var aZ = QZ(4768),
+       sZ = QZ(4775);
+ 
+     function GZ(ZZ, fZ) {
+       var QZ, GZ;
+       const pZ = (0, aZ.i)(fZ),
+         yZ = pZ && ZZ.getAchievementSet(pZ.scope),
+         rZ = null === (QZ = ZZ.getDefinition(fZ)) || void 0 === QZ || null === (GZ = QZ.progress) || void 0 === GZ ? void 0 : GZ.counter;
+       return yZ && void 0 !== rZ ? (0, sZ.fb)(yZ, rZ).map((ZZ => (0, aZ.e)(yZ.scope, ZZ))) : []
+     }
+ 
+     function pZ(ZZ, fZ, QZ) {
+       const aZ = ZZ.indexOf(fZ);
+       return aZ >= 0 && aZ < ZZ.indexOf(QZ) ? QZ : fZ
+     }
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/311.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/311.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L4-L945` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/311.js#L4) · [Before (L4-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/311.js#L4-L945)

```diff
-   41764: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       d: () => ei,
-       h: () => Ri
-     });
-     const ei = "renderer",
-       Ri = "bloxdRenderer"
-   },
-   41759: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       b: () => sU,
-       e: () => su,
-       f: () => Su,
-       g: () => qU,
-       i: () => ku,
-       m: () => ou,
- ... (926 more removed lines; see GitHub link above)
+   42213: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L947-L1035` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/311.js#L6) · [Before (L947-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/311.js#L947-L1035)

```diff
-       let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
-       try {
-         return "webgpu" === Nu(new URLSearchParams(ii).get(Si.d))
-       } catch {
-         return !1
-       }
-     }
- 
-     function ZU(ii) {
-       return !!QU(ii) || ii instanceof Error && !(ii instanceof WebAssembly.RuntimeError) && ii.message.startsWith(`${ji.z.RenderSurfaceUnusable}:`)
-     }
-     const XU = /^GPU(?:CommandEncoder\.(?:beginRenderPass|beginComputePass|finish)|RenderBundleEncoder\.finish|Texture\.createView): Unable to /;
- 
-     function QU(ii) {
-       const ui = ii instanceof Hi.c ? ii.trap : ii,
-         {
- ... (73 more removed lines; see GitHub link above)
+       return QZ(42221)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L1050` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/311.js#L10) · [Before (L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/311.js#L1050)

```diff
-       return (0, Ri.j)() || (0, mi.shaderPackPresetV2ArmLowAppliesOnGl)() || (0, Wi.g)() ? "low" : "classic"
+       return QZ(42230)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L1068-L1076` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/311.js#L14) · [Before (L1068-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/311.js#L1068-L1076)

```diff
-       const ui = Zi[ii] ??= ("low" === ii ? Ui.e(46).then((() => Ui.t(45246, 17))) : Ui.e(45).then((() => Ui.t(45253, 17)))).then((ii => {
-         let {
-           default: ui
-         } = ii;
-         return ui
-       }));
-       return ui.catch((() => {
-         Zi[ii] === ui && delete Zi[ii]
-       })), ui
+       return ["pl", "ru", "tr", "uk", "vi"].includes(ZZ)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L1206-L1598` → after: `L19-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L19-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/311.js#L19-L20) · [Before (L1206-L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/311.js#L1206-L1598)

```diff
-       h: () => Xu,
-       k: () => Ci,
-       o: () => zu,
-       q: () => Du,
-       r: () => Li,
-       u: () => uu,
-       v: () => wi,
-       z: () => Wu,
-       A: () => lu,
-       B: () => qu,
-       C: () => Tu,
-       E: () => Pu,
-       I: () => eu,
-       M: () => vu,
-       N: () => gu,
-       P: () => hu,
- ... (377 more removed lines; see GitHub link above)
+       h: () => sZ
+     })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L1600-L1631` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/311.js#L22-L23) · [Before (L1600-L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/311.js#L1600-L1631)

```diff
-   41855: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       b: () => mi,
-       d: () => Wi
-     });
-     var ei = Ui(41858);
-     const Ri = new WeakSet;
-     const Wi = {
-         webgpu: async () => (function() {
-           let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
-           if (void 0 === ii || Ri.has(ii.prototype)) return;
-           Ri.add(ii.prototype);
-           const ui = ii.prototype.requestDevice;
-           ii.prototype.requestDevice = function(ii) {
-             var Ui;
-             const Ri = null !== (Ui = null === ii || void 0 === ii ? void 0 : ii.requiredLimits) && void 0 !== Ui ? Ui : {},
- ... (16 more removed lines; see GitHub link above)
+   42221: (ZZ, fZ, QZ) => {
+     ZZ.exports = QZ.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L1633-L1709` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/311.js#L25-L26) · [Before (L1633-L1709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/311.js#L1633-L1709)

```diff
-   41846: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       d: () => Ii
-     });
-     var ei = Ui(966),
-       Ri = Ui(121),
-       Wi = Ui(806);
-     const mi = new Set(["android", "ios"]);
-     let li = null;
- 
-     function Gi() {
-       return li ??= function() {
-         let ii = null;
-         try {
-           var ui, Ui, Ri;
-           const mi = document.createElement("canvas"),
- ... (61 more removed lines; see GitHub link above)
+   42230: (ZZ, fZ, QZ) => {
+     ZZ.exports = QZ.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/312.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/312.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/312.js#L4)

```diff
-   41820: (ii, ui, Ui) => {
+   42259: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L6-L8` → after: `L6-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L6-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L6-L18) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/312.js#L6-L8)

```diff
-       e: () => ni,
-       i: () => wi,
-       k: () => Ji,
+       c: () => aZ,
+       d: () => sZ
+     });
+     const aZ = "renderer",
+       sZ = "bloxdRenderer"
+   },
+   42254: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => nQ,
+       f: () => hf,
+       h: () => Nf,
+       l: () => AQ,
+       n: () => Lf,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L11-L12` → after: `L21-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L21-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L21-L56) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/312.js#L11-L12)

```diff
-       v: () => Mi,
-       w: () => ai
+       s: () => CQ,
+       w: () => Af,
+       x: () => bf,
+       A: () => hQ,
+       D: () => rQ,
+       F: () => NQ,
+       I: () => qQ,
+       M: () => vQ,
+       O: () => bQ,
+       S: () => Of,
+       T: () => Pf,
+       X: () => Xf,
+       Z: () => ef,
+       _: () => jf,
+       cb: () => xf,
+       gb: () => lf,
+ ... (20 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L14-L63` → after: `L58-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L58-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L58-L206) · [Before (L14-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/312.js#L14-L63)

```diff
-     var ei = Ui(914),
-       Ri = Ui(121),
-       Wi = Ui(829),
-       mi = Ui(978),
-       li = Ui(6252),
-       Gi = Ui(7145),
-       Ii = Ui(1194),
-       vi = Ui(1620),
-       Si = Ui(7152),
-       Pi = Ui(3144),
-       Di = Ui(7160),
-       Zi = Ui(41828),
-       Xi = Ui(41834),
-       Qi = Ui(41840);
-     const zi = 1048576,
-       Yi = 1024 * zi,
- ... (34 more removed lines; see GitHub link above)
+     var aZ = QZ(817),
+       sZ = QZ(481),
+       GZ = QZ(957),
+       pZ = QZ(965),
+       yZ = QZ(20),
+       rZ = QZ(2275),
+       NZ = QZ(1626),
+       gZ = QZ(7430),
+       IZ = QZ(42259),
+       CZ = QZ(6240),
+       KZ = QZ(116),
+       vZ = QZ(806),
+       uZ = QZ(826),
+       qZ = QZ(1024),
+       zZ = QZ(34),
+       hZ = QZ(1018),
+ ... (133 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L66-L77` → after: `L250-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L250-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L250-L320) · [Before (L66-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/312.js#L66-L77)

```diff
-       return "number" === typeof ei && Number.isFinite(ei) && ei > 0 ? {
-         footprintBytes: ei * Yi * Oi,
-         basis: `memory-${ei}`,
-         namesLimit: !0
-       } : "android" === Ui ? {
-         footprintBytes: qi,
-         basis: "android",
-         namesLimit: !0
-       } : {
-         footprintBytes: ji(Zi.l, ui),
-         basis: "unreported",
-         namesLimit: !1
+       const KZ = [kZ, kZ],
+         vZ = ZZ.createTexture({
+           size: KZ,
+           format: QZ,
+           sampleCount: 4,
+           usage: GPUTextureUsage.RENDER_ATTACHMENT
+         }),
+         uZ = ZZ.createTexture({
+           size: KZ,
+           format: QZ,
+           usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC
+         }),
+         qZ = ZZ.createBuffer({
+           size: OZ * kZ,
+           usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
+         }),
+ ... (55 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L82-L83` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L343) · [Before (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/312.js#L82-L83)

```diff
-       var ui;
-       return di + (0, Xi.g)(null !== (ui = ii.jsFloor) && void 0 !== ui ? ui : null) - Xi.d
+       return ZZ.includes("Web page caused context loss and was blocked")
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L87` → after: `L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L347) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/312.js#L87)

```diff
-       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : di) + ii * si
+       return /\bGL_(?:VENDOR|RENDERER) = Disabled\b/.test(ZZ) || ZZ.includes("disabled by enterprise policy or commandline switch")
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L91-L98` → after: `L351-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L351-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L351-L362) · [Before (L91-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/312.js#L91-L98)

```diff
-       let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : yi(),
-         ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Wi.siteUsed;
-       if ("android" !== ii.os || "mobileAndroid" === ui) return !0;
-       const {
-         footprintBytes: Ui,
-         basis: ei
-       } = ri(ii, ki(ii));
-       return "android" === ei || Ui > 2 * Yi
+       const ZZ = document.createElement("canvas");
+       let fZ = "";
+       ZZ.addEventListener("webglcontextcreationerror", (ZZ => {
+         fZ = ZZ.statusMessage
+       }));
+       try {
+         var QZ, aZ;
+         null === (QZ = ZZ.getContext("webgl")) || void 0 === QZ || null === (aZ = QZ.getExtension("WEBGL_lose_context")) || void 0 === aZ || aZ.loseContext()
+       } catch (sZ) {
+         return String(sZ)
+       }
+       return fZ
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L102-L103` → after: `L412-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L412-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L412-L418) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/312.js#L102-L103)

```diff
-       const Ui = Math.min(ii, ji(Zi.e, ui));
-       return ui + Math.max(0, Ui - ui) / 2
+       if ("chrome_os" !== ZZ) return !1;
+       const QZ = fZ();
+       return null !== QZ && nf.has((0, pZ.l)(QZ.vendor, QZ.renderer))
+     }
+ 
+     function bf(ZZ) {
+       return vf.has(ZZ)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L107-L130` → after: `L422-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L422-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L422-L460) · [Before (L107-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/312.js#L107-L130)

```diff
-       var Ri, Wi, mi, Gi, Ii;
-       let vi = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const Pi = ki(ii);
-       let {
-         footprintBytes: Xi,
-         basis: Qi,
-         namesLimit: zi
-       } = ri(ii, Pi);
-       Ui && (Xi = Vi(Xi, Pi), Qi += "+killed", zi = !0), null !== ui && ji(ui, Pi) < Xi && (Xi = ji(ui, Pi), Qi += "+learned", zi = !0), Qi += (0, Di.w)(null !== (Ri = ii.x32) && void 0 !== Ri ? Ri : null) + (0, Si.j)(null !== (Wi = ii.lowRam) && void 0 !== Wi ? Wi : null) + (0,  … [truncated]
-       const Yi = function(ii) {
-           let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : di;
-           const Ui = Math.floor((ii - ui) / si);
-           return Math.min(Zi.e, Math.max(Zi.h, Ui))
-         }(Xi, Pi),
-         Oi = zi && Yi < Zi.e ? Math.min(Yi, Zi.g) : Yi,
-         Ti = (0, Zi.p)(Oi);
- ... (8 more removed lines; see GitHub link above)
+       if ("android_qualcomm" === ZZ && fZ === Cf && "mobileAndroid" === QZ) return "adreno6_webgl2";
+       if (!Nf.has(ZZ)) return null;
+       if ("android_arm" === ZZ && fZ === If) return "bifrost_webgl2";
+       if ("chromeos_intel" === ZZ) return "cros_intel_webgl2";
+       const aZ = "windows_intel_low" === ZZ ? Kf.get(fZ) : void 0;
+       return void 0 !== aZ ? aZ : "android_arm" === ZZ && fZ === gf && "mobileAndroid" !== QZ ? "webgpu_default" : "webgl_default"
+     }
+ 
+     function Wf(ZZ) {
+       let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       return Ef((() => {
+         var QZ, aZ, sZ, yZ;
+         const rZ = null !== (QZ = null === (aZ = ZZ.info) || void 0 === aZ ? void 0 : aZ.vendor) && void 0 !== QZ ? QZ : "";
+         return "windows" === (0, KZ.getOperatingSystem)() && "" !== rZ && "intel" !== (0, KZ.normaliseGpuVendor)(rZ) ? null : ((0, KZ.seedGpuVendor)(rZ), (0, cZ.i)() ? "webgl_default" : Af((0, GZ.e)(), function(ZZ, fZ, QZ) {
+           let aZ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+           return QZ !== If || "" !== ZZ && !(0, pZ.t)(ZZ, If) ? aZ && null !== QZ && (0, pZ.t)(ZZ, QZ) ? QZ : (0, pZ.h)(ZZ, fZ) : If
+ ... (23 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L137-L147` → after: `L464-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L464-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L464-L562) · [Before (L137-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/312.js#L137-L147)

```diff
-       var ii, ui, Ui;
-       return Ei ??= {
-         os: (0, Ri.getOperatingSystem)(),
-         deviceMemory: navigator.deviceMemory,
-         ...(0, mi.l)(),
-         oldIosLowMem: (0, Pi.i)()
-       }, {
-         ...Ei,
-         x32: null !== (ii = (0, Di.v)()) && void 0 !== ii ? ii : void 0,
-         lowRam: null !== (ui = (0, Si.f)()) && void 0 !== ui ? ui : void 0,
-         jsFloor: null !== (Ui = (0, li.b)()) && void 0 !== Ui ? Ui : void 0
+       var ZZ;
+       return {
+         gpu: null !== (ZZ = navigator.gpu) && void 0 !== ZZ ? ZZ : null,
+         webgl2: UZ.g,
+         webgl1: () => function(ZZ) {
+           let fZ, QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MZ.b;
+           try {
+             fZ = ZZ.getContext("webgl")
+           } catch {
+             fZ = null
+           }
+           if (null === fZ) return [af];
+           const aZ = [];
+           try {
+             for (const sZ of QZ.extensions) null === fZ.getExtension(sZ) && aZ.push(sZ);
+             for (const [sZ, GZ] of Object.entries(QZ.limits)) {
+ ... (83 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L152` → after: `L567-L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L567-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L567-L568) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/312.js#L152)

```diff
-       return Hi(yi(), (0, Gi.f)(), (0, Ii.R)("wasm").length > 0, ai())
+       var ZZ, fZ;
+       return null !== (ZZ = null === (fZ = df(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === fZ ? void 0 : fZ.asked) && void 0 !== ZZ ? ZZ : null
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L156` → after: `L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L573) · [Before (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/312.js#L156)

```diff
-       return Ni ??= (0, Qi.k)(Hi(yi(), null, !1, ai()).chunkCap), Ni
+       return Mf
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L165` → after: `L577-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L577-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L577-L603) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/312.js#L165)

```diff
-       let ii = null;
+       let ZZ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+       if ((0, rZ.l)("render") && "webgl1" === (0, rZ.k)("renderer")) return {
+         asked: "webgl1",
+         from: "debug"
+       };
+       const fZ = [
+         ["url", () => new URLSearchParams(window.location.search).get(IZ.c)],
+         ["key", () => zZ.j.getItem(IZ.d)],
+         ["legacy", () => {
+           const fZ = localStorage.getItem(Qf);
+           return null !== fZ && ZZ && localStorage.removeItem(Qf), "1" === fZ ? "webgl2" : null
+         }]
+       ];
+       for (const [QZ, aZ] of fZ) {
+         let ZZ = null;
+         try {
+ ... (11 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L167-L168` → after: `L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L605) · [Before (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/312.js#L167-L168)

```diff
-         var ui;
-         ii = JSON.parse(null !== (ui = (0, vi.l)((0, vi.s)(), oi)) && void 0 !== ui ? ui : "null")
+         return ZZ()
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L172-L175` → after: `L728-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L728-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L728-L734) · [Before (L172-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/312.js#L172-L175)

```diff
-       if ("object" !== typeof ii || null === ii) return Fi;
-       const {
-         halvedAt: Ui,
-         reloadSpent: ei
+     }
+ 
+     function kf(ZZ, fZ, QZ) {
+       let {
+         intelGen9: aZ,
+         webGlArm: sZ,
+         webGlDefaultFamily: GZ
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L177-L179` → after: `L736-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L736-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L736-L795) · [Before (L177-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/312.js#L177-L179)

```diff
-       return {
-         halvedAt: "number" === typeof Ui && Number.isFinite(Ui) ? Ui : null,
-         reloadSpent: !0 === ei
+       return "default" !== ZZ ? null : aZ && QZ.intelGen9OnWebGl() ? "intel_gen9" : null !== sZ && QZ.gpuClassOnWebGl(sZ) ? "gpu_class_webgl" : GZ ? "gpu_wasm_arm" : null
+     }
+ 
+     function Vf(ZZ, fZ) {
+       let {
+         source: QZ
+       } = fZ;
+       return "pack" === QZ || "claim" === QZ ? void 0 : (0, PZ.j)(QZ, ZZ.defaultCompatibility)
+     }
+ 
+     function Df(ZZ) {
+       const fZ = ZZ.override(),
+         QZ = ZZ.webGpuSetting(),
+         aZ = null === fZ && !0 !== QZ && ZZ.VK(),
+         sZ = null !== fZ || null !== QZ || aZ ? null : ZZ.claimed(),
+         GZ = null !== fZ ? "override" : !0 === QZ ? "setting" : aZ ? "pack" : !1 === QZ ? "setting" : null !== sZ ? "claim" : "default",
+ ... (44 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L183-L184` → after: `L799-L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L799-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L799-L916) · [Before (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/312.js#L183-L184)

```diff
-     function ai() {
-       return null !== xi().halvedAt
+     function Ff(ZZ, fZ, QZ) {
+       var aZ;
+       return "webgpu" === ZZ.backend && (null !== (aZ = yQ(ZZ, fZ, "indirectDraws", "off", "on")) && void 0 !== aZ ? aZ : Tf(ZZ, QZ))
+     }
+ 
+     function Tf(ZZ, fZ) {
+       return "vega_webgpu_no_indirect" === ZZ.vegaArm || (!(null === ZZ.adapter || !(0, oZ.x)(ZZ.adapter, fZ) || "gen9_no_indirect" !== vZ.c.intel_gen9_indirect_v1) || (!(null === ZZ.adapter || !(0, oZ.w)(ZZ.adapter, fZ)) || null))
+     }
+     async function Rf(ZZ, fZ) {
+       let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Lf().gpu,
+         aZ = arguments.length > 3 ? arguments[3] : void 0;
+       const sZ = Ff(ZZ, fZ, aZ);
+       if (null !== sZ) return sZ;
+       if (null === QZ) return !1;
+       try {
+         var GZ;
+ ... (102 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L188-L189` → after: `L920-L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L920-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L920-L946) · [Before (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/312.js#L188-L189)

```diff
-       const ui = (0, vi.s)(),
-         Ui = JSON.stringify(ii);
+       let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !KQ(),
+         QZ = arguments.length > 2 ? arguments[2] : void 0;
+       return fZ ? function(ZZ) {
+         let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yZ.e,
+           QZ = arguments.length > 2 ? arguments[2] : void 0;
+         try {
+           const aZ = "start_failed" === ZZ || "pipeline_failed" === ZZ,
+             sZ = (0, ff.f)(ZZ, QZ),
+             GZ = fZ.turnOffWebGpuAfterDeviceLoss(aZ ? "visible" : (0, hZ.l)((0, qZ.j)()), aZ, sZ);
+           return Yf && (0, NZ.r)("webgpuLoss"), fZ.isWebGpuOffAfterLoss() && "webgpu" === Hf(zZ.j.getItem(IZ.d)) && zZ.j.removeItem(IZ.d), (0, rZ.l)("webgpuloss") && (0, gZ.d)((fZ => {
+             var QZ;
+             fZ.noteWebGpuLoss(GZ ? ZZ : `${ZZ}, which storage didn't keep`, null !== (QZ = sZ.message) && void 0 !== QZ ? QZ : null)
+           })), GZ
+         } catch {
+           return !1
+         }
+ ... (11 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L191` → after: `L948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L948) · [Before (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/312.js#L191)

```diff
-         null === ui || void 0 === ui || ui.setItem(oi, Ui)
+         return "webgpu" === Hf(new URLSearchParams(ZZ).get(IZ.c))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L198-L208` → after: `L954-L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L954-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L954-L955) · [Before (L198-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/312.js#L198-L208)

```diff
-     function Mi() {
-       let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
-         ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       const Ui = xi();
-       return null === Ui.halvedAt ? Ai({
-         halvedAt: ii,
-         reloadSpent: ui
-       }) ? (Ni = null, fi = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : Ui.reloadSpent ? "spent" : Ai({
-         ...Ui,
-         reloadSpent: !0
-       }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
+     function vQ(ZZ) {
+       return !!qQ(ZZ) || ZZ instanceof Error && !(ZZ instanceof WebAssembly.RuntimeError) && ZZ.message.startsWith(`${eZ.H.RenderSurfaceUnusable}:`)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L211-L212` → after: `L959-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L959-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L959-L965) · [Before (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/312.js#L211-L212)

```diff
-     function bi() {
-       return fi ??= Ki(), fi
+     function qQ(ZZ) {
+       const fZ = ZZ instanceof dZ.b ? ZZ.trap : ZZ,
+         {
+           name: QZ,
+           message: aZ
+         } = null !== fZ && void 0 !== fZ ? fZ : {};
+       return "InvalidStateError" === QZ && "string" === typeof aZ && (aZ.startsWith("GPUDevice.") || uQ.test(aZ))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L215-L217` → after: `L968-L969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L968-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L968-L969) · [Before (L215-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/312.js#L215-L217)

```diff
-     function Ji() {
-       var ii;
-       return (null !== (ii = fi) && void 0 !== ii ? ii : Ki()).basis
+     function zQ(ZZ, fZ) {
+       return ZZ === nQ ? vQ(fZ) ? "start_failed" : null : qQ(fZ) ? "frames_refused" : null
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L220-L221` → after: `L972-L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L972-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L972-L1034) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/312.js#L220-L221)

```diff
-     function wi(ii, ui) {
-       return ii.setChunkCap(ui.chunkCap)
+     function hQ(ZZ) {
+       const fZ = ZZ;
+       return "function" === typeof fZ.rT && "function" === typeof fZ.jT ? fZ : null
+     }
+ 
+     function oQ(ZZ) {
+       return "function" === typeof ZZ.Kv ? ZZ : null
+     }
+     const nQ = "openRenderer";
+     const JQ = 5e3,
+       cQ = 15e3;
+     async function bQ(ZZ, fZ, QZ, aZ, sZ, GZ) {
+       const pZ = () => (0, XZ.i)(function(ZZ, fZ, QZ, aZ, sZ, GZ) {
+           const pZ = (0, dZ.c)(ZZ, fZ, (() => ZZ.Kv(QZ, aZ, sZ, GZ.indirectHangs, GZ.storagePullBreaks, GZ.splitPassBreaks, GZ.earlySky, GZ.instancedTerrain, GZ.cellLight, GZ.framesAhead, GZ.webGpuRestores, GZ.bufferCopiesCrash, GZ.khrWarmLinks, GZ.heldFrames, GZ.lifeformFold, GZ … [truncated]
+             {
+               firstVertex: yZ
+ ... (47 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L224` → after: `L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L1037) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/312.js#L224)

```diff
-   41834: (ii, ui, Ui) => {
+   42310: (ZZ, fZ, QZ) => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L227-L229` → after: `L1040-L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1040-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L1040-L1041) · [Before (L227-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/312.js#L227-L229)

```diff
-       d: () => mi,
-       g: () => vi,
-       j: () => Ii
+       e: () => zZ,
+       f: () => yZ
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L231-L236` → after: `L1043-L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1043-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L1043-L1046) · [Before (L231-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/312.js#L231-L236)

```diff
-     var ei = Ui(41550);
-     const Ri = 216 * ei.h,
-       Wi = 92 * ei.d,
-       mi = 64 * ei.h,
-       li = 136 * ei.h,
-       Gi = 16 * ei.h;
+     var aZ = QZ(8099),
+       sZ = QZ(6246),
+       GZ = QZ(1093),
+       pZ = QZ(6261);
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L239-L240` → after: `L1049-L1097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1049-L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L1049-L1097) · [Before (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/312.js#L239-L240)

```diff
-       var ii, ui;
-       return null !== (ii = null === (ui = performance.memory) || void 0 === ui ? void 0 : ui.ZY) && void 0 !== ii ? ii : null
+       return (0, sZ.i)() || (0, pZ.shaderPackPresetV2ArmLowAppliesOnGl)() || (0, GZ.f)() ? "low" : "classic"
+     }
+     const rZ = {
+         classic: 0,
+         low: 1
+       },
+       NZ = 0,
+       gZ = 1,
+       IZ = 2,
+       CZ = 3,
+       KZ = {
+         [gZ]: "another build's",
+         [IZ]: "altered",
+         [CZ]: "not a look's file"
+       },
+       vZ = {};
+ ... (33 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L244` → after: `L1101-L1119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1101-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L1101-L1119) · [Before (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/312.js#L244)

```diff
-       return "floor" === ii ? li : mi
+       const fZ = ZZ;
+       return "function" !== typeof fZ.WZZ || "function" !== typeof fZ.AZZ ? null : new qZ(fZ)
+     }
+   },
+   42276: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => aZ,
+       e: () => pZ,
+       h: () => sZ,
+       j: () => GZ
+     });
+     const aZ = 1e4;
+ 
+     function sZ(ZZ) {
+       return ZZ instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(ZZ.message)
+     }
+ ... (3 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L247-L248` → after: `L1122-L1132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1122-L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L1122-L1132) · [Before (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/312.js#L247-L248)

```diff
-       constructor(ii, ui) {
-         this.budgetBytes = ii, this.reads = ui, this.estimate = null, this.shedAt = null
+       constructor(ZZ) {
+         var fZ, QZ;
+         this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = ZZ => {
+           var fZ;
+           ZZ.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (fZ = this.wake) || void 0 === fZ || fZ.call(this)
+         }, this.onRestored = () => {
+           var ZZ;
+           this.restoredSeen = !0, null === (ZZ = this.wake) || void 0 === ZZ || ZZ.call(this)
+         };
+         const aZ = ZZ;
+         this.target = "function" === typeof(null === aZ || void 0 === aZ ? void 0 : aZ.addEventListener) && "function" === typeof aZ.removeEventListener ? aZ : null, null === (fZ = this.target) || void 0 === fZ || fZ.addEventListener("webglcontextlost", this.onLost), null === (QZ … [truncated]
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L250` → after: `L1134-L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1134-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L1134-L1181) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/312.js#L250)

```diff
-       read(ii) {
+       waitForRestore() {
+         if (null === this.target) return Promise.resolve("no_loss_event");
+         const ZZ = Date.now();
+         return new Promise((fZ => {
+           let QZ = null;
+           const sZ = ZZ => {
+               this.wake = null, null !== QZ && clearTimeout(QZ), fZ(ZZ)
+             },
+             GZ = () => {
+               if (this.restoredSeen) return void sZ("restored");
+               null !== QZ && clearTimeout(QZ);
+               const fZ = Date.now() - ZZ,
+                 pZ = this.lossSeen ? aZ : 1e3;
+               fZ >= pZ ? sZ(this.lossSeen ? "not_restored" : "no_loss_event") : QZ = setTimeout(GZ, pZ - fZ)
+             };
+           this.wake = GZ, GZ()
+ ... (32 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L252-L262` → after: `L1183-L1321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1183-L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L1183-L1321) · [Before (L252-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/312.js#L252-L262)

```diff
-         const Ui = this.reads.storedChunks(),
-           ei = this.reads.gpuBytes(),
-           mi = Math.max(null !== (ui = this.reads.jsHeapBytes()) && void 0 !== ui ? ui : 0, this.reads.jsHeapFloorBytes),
-           li = Ri + ii + mi + ei + Ui * Wi;
-         this.estimate = {
-           wasmBytes: ii,
-           jsHeapBytes: mi,
-           gpuBytes: ei,
-           storedChunks: Ui,
-           totalBytes: li
-         }
+         null === (ZZ = (0, aZ.v)()) || void 0 === ZZ || ZZ.removeItem(pZ)
+       } catch {}
+     }
+   },
+   42291: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       e: () => NZ,
+       i: () => yZ,
+       m: () => rZ,
+       n: () => KZ,
+       p: () => CZ,
+       q: () => uZ,
+       s: () => vZ,
+       u: () => IZ,
+       v: () => gZ,
+       x: () => zZ,
+ ... (123 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L264-L265` → after: `L1323-L1345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1323-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L1323-L1345) · [Before (L264-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/312.js#L264-L265)

```diff
-       last() {
-         return this.estimate
+     }
+ 
+     function UZ() {
+       let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
+           ...(0, uZ.n)(),
+           override: () => (0, uZ.Z)(!1)
+         },
+         fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PZ;
+       try {
+         const QZ = fZ();
+         if (null === QZ) return !1;
+         const aZ = (0, uZ.Vb)(ZZ);
+         if (!("gpu" in aZ) || aZ.heldBack && (!ZZ.windows() || !(0, uZ.x)(QZ.family))) return !1;
+         if ("windows" === QZ.os && "qualcomm" === QZ.vendor && void 0 === (0, uZ.o)(ZZ, aZ)) return !1;
+         const sZ = "windows" === QZ.os && "intel_gen9" === QZ.family,
+           GZ = {
+ ... (7 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L267-L273` → after: `L1347-L1365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1347-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L1347-L1365) · [Before (L267-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/312.js#L267-L273)

```diff
-       takeShed() {
-         const {
-           estimate: ii,
-           budgetBytes: ui,
-           shedAt: Ui
-         } = this;
-         return !(null === ii || null === ui || ii.totalBytes < ui || null !== Ui && ii.totalBytes < Ui + Gi) && (this.shedAt = ii.totalBytes, !0)
+     }
+     var kZ = QZ(42380),
+       VZ = QZ(2232),
+       DZ = QZ(1045);
+ 
+     function YZ(ZZ, fZ) {
+       let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
+       switch (ZZ) {
+         case "override":
+           return `override:${null!==fZ&&void 0!==fZ?fZ:"unknown"}`;
+         case "setting":
+           return `setting:${(0,DZ.l)(!1,QZ)}`;
+         case "claim":
+           return "claim:diag";
+         case "pack":
+         case "default":
+ ... (3 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L275-L280` → after: `L1367-L1443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1367-L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L1367-L1443) · [Before (L275-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/312.js#L275-L280)

```diff
-       describe() {
-         const {
-           estimate: ii,
-           budgetBytes: ui
-         } = this;
-         return null === ii ? null : `estimate ${(0,ei.k)(ii.totalBytes)} MiB of budget ${null===ui?"none":(0,ei.k)(ui)}: wasm ${(0,ei.k)(ii.wasmBytes)} js ${(0,ei.k)(ii.jsHeapBytes)} gpu ${(0,ei.k)(ii.gpuBytes)} chunks ${ii.storedChunks}`
+     }
+     var OZ = QZ(42293);
+     const FZ = "wasmJoinBuild";
+     let TZ = null,
+       RZ = null,
+       mZ = null;
+ 
+     function lZ(ZZ) {
+       mZ = ZZ
+     }
+     let xZ = !1;
+ 
+     function wZ() {
+       xZ = !0
+     }
+ 
+ ... (61 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L282-L294` → after: `L1445-L1691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1445-L1691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L1445-L1691) · [Before (L282-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/312.js#L282-L294)

```diff
-       snapshot() {
-         const {
-           estimate: ii,
-           budgetBytes: ui
-         } = this;
-         return {
-           ...null === ii ? {} : {
-             footprintMiB: Number((0, ei.k)(ii.totalBytes)),
-             footprintJsMiB: Number((0, ei.k)(ii.jsHeapBytes)),
-             gpuMiB: Number((0, ei.k)(ii.gpuBytes)),
-             storedChunks: ii.storedChunks
-           },
-           footprintBudgetMiB: null === ui ? -1 : Number((0, ei.k)(ui))
+       return TZ
+     }
+ 
+     function If() {
+       return RZ
+     }
+ 
+     function Cf(ZZ) {
+       return ZZ ? ZZ.load() : Promise.resolve().then((function() {
+         var ZZ = new Error("Cannot find module '@bloxd/wasm/client'");
+         throw ZZ.code = "MODULE_NOT_FOUND", ZZ
+       })).then((ZZ => ZZ.bloxdWasmClient))
+     }
+ 
+     function Kf(ZZ) {
+       CZ.j.setItem(FZ, ZZ)
+ ... (231 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/313.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/313.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207)

#### 1. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4-L131` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/313.js#L4) · [Before (L4-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/313.js#L4-L131)

```diff
-   42034: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       c: () => Xi
-     });
-     var ei = Ui(80),
-       Ri = Ui(1320),
-       Wi = Ui.n(Ri),
-       mi = Ui(42039),
-       li = Ui(4724),
-       Gi = Ui(42036),
-       Ii = Ui(1845),
-       vi = Ui(1366);
-     const Si = new Map;
-     const Pi = 128;
-     let Di = 0;
- 
- ... (112 more removed lines; see GitHub link above)
+   42321: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L134` → after: `L7-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/313.js#L7-L12) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/313.js#L134)

```diff
-       e: () => mi
+       e: () => mZ,
+       i: () => RZ,
+       j: () => TZ,
+       k: () => UZ,
+       l: () => FZ,
+       m: () => YZ
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L136-L139` → after: `L14-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L14-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/313.js#L14-L79) · [Before (L136-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/313.js#L136-L139)

```diff
-     var ei = Ui(4729);
-     const Ri = new Map([
-       [ei.mb, () => Ui.e(355).then((() => Ui(54348))).then((ii => ii.default))]
-     ]);
+     var aZ = QZ(913),
+       sZ = QZ(116),
+       GZ = QZ(826),
+       pZ = QZ(977),
+       yZ = QZ(6341),
+       rZ = QZ(7295),
+       NZ = QZ(1224),
+       gZ = QZ(1631),
+       IZ = QZ(7301),
+       CZ = QZ(3180),
+       KZ = QZ(7313),
+       vZ = QZ(42326),
+       uZ = QZ(42335),
+       qZ = QZ(42338);
+     const zZ = 1048576,
+       hZ = 1024 * zZ,
+ ... (50 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L142-L146` → after: `L82-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L82-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/313.js#L82-L221) · [Before (L142-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/313.js#L142-L146)

```diff
-       return Ri.has(ii)
-     }
-     async function mi(ii) {
-       const ui = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ri).get(ii);
-       return ui ? ui().catch((ui => (console.error(`Failed to load achievement art for ${ii}`, ui), null))) : null
+       var fZ;
+       return oZ + (0, uZ.f)(null !== (fZ = ZZ.jsFloor) && void 0 !== fZ ? fZ : null) - uZ.e
+     }
+ 
+     function eZ(ZZ) {
+       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oZ) + ZZ * nZ
+     }
+ 
+     function MZ() {
+       let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : HZ(),
+         fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GZ.siteUsed;
+       if ("android" !== ZZ.os || "mobileAndroid" === fZ) return !0;
+       const {
+         footprintBytes: QZ,
+         basis: aZ
+       } = SZ(ZZ, LZ(ZZ));
+ ... (124 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L149` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/313.js#L224) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/313.js#L149)

```diff
-   42056: (ii, ui, Ui) => {
+   42335: (ZZ, fZ, QZ) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L151-L161` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/313.js#L226) · [Before (L151-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/313.js#L151-L161)

```diff
-       B: () => li,
-       F: () => Oi,
-       G: () => ki,
-       I: () => si,
-       L: () => vi,
-       O: () => Qi,
-       P: () => Yi,
-       S: () => Di,
-       V: () => zi,
-       Z: () => ni,
-       _: () => Pi,
+       c: () => IZ,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L163-L169` → after: `L228-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/313.js#L228-L229) · [Before (L163-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/313.js#L163-L169)

```diff
-       g: () => ri,
-       j: () => Ii,
-       n: () => ti,
-       o: () => di,
-       s: () => ji,
-       v: () => Ti,
-       z: () => qi
+       f: () => gZ,
+       h: () => NZ
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L171-L202` → after: `L231-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L231-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/313.js#L231-L250) · [Before (L171-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/313.js#L171-L202)

```diff
-     var ei = Ui(4729),
-       Ri = Ui(4724),
-       Wi = Ui(42049),
-       mi = Ui(5450);
- 
-     function li(ii, ui) {
-       return ii(`achievements:set_${ui}`)
-     }
-     const Gi = {
-       anyLobby: "achievements:countsInAnyLobby",
-       publicLobbies: "achievements:countsInPublicLobbies",
-       publicGames: "achievements:countsInPublicGames",
-       publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
-       publicGameVisits: "achievements:countsInPublicGameVisits",
-       publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
-       everywhere: "achievements:countsEverywhere"
- ... (16 more removed lines; see GitHub link above)
+     var aZ = QZ(42048);
+     const sZ = 216 * aZ.f,
+       GZ = 92 * aZ.e,
+       pZ = 64 * aZ.f,
+       yZ = 136 * aZ.f,
+       rZ = 16 * aZ.f;
+ 
+     function NZ() {
+       var ZZ, fZ;
+       return null !== (ZZ = null === (fZ = performance.memory) || void 0 === fZ ? void 0 : fZ.mJ) && void 0 !== ZZ ? ZZ : null
+     }
+ 
+     function gZ(ZZ) {
+       return "floor" === ZZ ? yZ : pZ
+     }
+     class IZ {
+ ... (4 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L204-L345` → after: `L252-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L252-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/313.js#L252-L297) · [Before (L204-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/313.js#L204-L345)

```diff
-         return (null === (ui = (0, Ri.k)(ii)) || void 0 === ui ? void 0 : ui.scope) === Ui
-       })).length;
-       if (Ui === ei.mb) return 1 === mi ? ii("achievements:toastBackfillAccountOne") : ii("achievements:toastBackfillAccountMany", {
-         count: mi.toLocaleString(ui)
-       });
-       const Gi = li(ii, Ui);
-       return 1 === mi ? ii("achievements:toastBackfillOne", {
-         game: Gi
-       }) : ii("achievements:toastBackfillMany", {
-         count: mi.toLocaleString(ui),
-         game: Gi
-       })
-     }
- 
-     function Si(ii, ui, Ui) {
-       const ei = Ui.amount.toLocaleString(ui);
- ... (126 more removed lines; see GitHub link above)
+         const QZ = this.reads.storedChunks(),
+           aZ = this.reads.gpuBytes(),
+           pZ = Math.max(null !== (fZ = this.reads.jsHeapBytes()) && void 0 !== fZ ? fZ : 0, this.reads.jsHeapFloorBytes),
+           yZ = sZ + ZZ + pZ + aZ + QZ * GZ;
+         this.estimate = {
+           wasmBytes: ZZ,
+           jsHeapBytes: pZ,
+           gpuBytes: aZ,
+           storedChunks: QZ,
+           totalBytes: yZ
+         }
+       }
+       last() {
+         return this.estimate
+       }
+       takeShed() {
+ ... (30 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/314.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/314.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/314.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/314.js#L4)

```diff
-   42034: (ii, ui, Ui) => {
+   42560: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/314.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/314.js#L6)

```diff
-       c: () => Xi
+       d: () => uZ
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/314.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/314.js#L8-L9)

```diff
-     var ei = Ui(80),
-       Ri = Ui(1320),
+     var aZ = QZ(74),
+       sZ = QZ(1360),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L11-L15` → after: `L11-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L11-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/314.js#L11-L15) · [Before (L11-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/314.js#L11-L15)

```diff
-       mi = Ui(42039),
-       li = Ui(4724),
-       Gi = Ui(42036),
-       Ii = Ui(1845),
-       vi = Ui(1366);
+       pZ = QZ(42574),
+       yZ = QZ(4768),
+       rZ = QZ(42565),
+       NZ = QZ(1829),
+       gZ = QZ(1395);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/314.js#L27) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/314.js#L27)

```diff
-       const li = `AchievementArtOutline${Ri}${Ui?"Silhouette":""}`;
+       const yZ = `AchievementArtOutline${sZ}${QZ?"Silhouette":""}`;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/314.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/314.js#L71)

```diff
-           filter: `url(#${li})`,
+           filter: `url(#${yZ})`,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/314.js#L91) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/314.js#L91)

```diff
-             if (null === ii || Si.has(ii) || !(0, Gi.d)(ii)) return;
+             if (null === ZZ || IZ.has(ZZ) || !(0, rZ.e)(ZZ)) return;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L93` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/314.js#L93) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/314.js#L93)

```diff
-             return (0, Gi.e)(ii).then((Ui => {
+             return (0, rZ.i)(ZZ).then((QZ => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L101` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/314.js#L101) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/314.js#L101)

```diff
-           }), [ii]), null === ii ? null : (null === Ui || void 0 === Ui ? void 0 : Ui.scope) === ii ? Ui.art : null !== (ui = Si.get(ii)) && void 0 !== ui ? ui : null
+           }), [ZZ]), null === ZZ ? null : (null === QZ || void 0 === QZ ? void 0 : QZ.scope) === ZZ ? QZ.art : null !== (fZ = IZ.get(ZZ)) && void 0 !== fZ ? fZ : null
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L106` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/314.js#L106) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/314.js#L106)

```diff
-           return null !== (Ui = null === (ei = mi.g.getDefinition((0, li.c)(ii, ui))) || void 0 === ei ? void 0 : ei.category) && void 0 !== Ui ? Ui : null
+           return null !== (QZ = null === (aZ = pZ.e.getDefinition((0, yZ.e)(ZZ, fZ))) || void 0 === aZ ? void 0 : aZ.category) && void 0 !== QZ ? QZ : null
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L109` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/314.js#L109) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/314.js#L109)

```diff
-         className: Wi()("AchievementIcon", Yi && `AchievementTile-${Yi}`, Xi, {
+         className: GZ()("AchievementIcon", hZ && `AchievementTile-${hZ}`, uZ, {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L124` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/314.js#L124) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/314.js#L124)

```diff
-           children: (0, vi.jsx)(Ii.e, {
+           children: (0, gZ.jsx)(NZ.d, {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L131` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/314.js#L131) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/314.js#L131)

```diff
-   42036: (ii, ui, Ui) => {
+   42565: (ZZ, fZ, QZ) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L133-L134` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/314.js#L133-L134) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/314.js#L133-L134)

```diff
-       d: () => Wi,
-       e: () => mi
+       e: () => GZ,
+       i: () => pZ
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/314.js#L136) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/314.js#L136)

```diff
-     var ei = Ui(4729);
+     var aZ = QZ(4775);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L138` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/314.js#L138) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/314.js#L138)

```diff
-       [ei.mb, () => Ui.e(355).then((() => Ui(54348))).then((ii => ii.default))]
+       [aZ.pb, () => QZ.e(355).then((() => QZ(54719))).then((ZZ => ZZ.default))]
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L146` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/314.js#L146) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/314.js#L146)

```diff
-       return ui ? ui().catch((ui => (console.error(`Failed to load achievement art for ${ii}`, ui), null))) : null
+       return fZ ? fZ().catch((fZ => (console.error(`Failed to load achievement art for ${ZZ}`, fZ), null))) : null
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L149-L154` → after: `L149-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L149-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/314.js#L149-L169) · [Before (L149-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/314.js#L149-L154)

```diff
-   55506: (ii, ui, Ui) => {
-     Ui.r(ui), Ui.d(ui, {
-       FriendsFeedAchievementIcon: () => Si,
-       getFriendsFeedAchievementDescription: () => Ii,
-       getFriendsFeedAchievementTitle: () => Gi,
-       hasFriendsFeedAchievementIcon: () => vi
+   42598: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       B: () => JZ,
+       C: () => LZ,
+       D: () => nZ,
+       H: () => gZ,
+       J: () => qZ,
+       L: () => hZ,
+       P: () => KZ,
+       Q: () => zZ,
+       R: () => MZ,
+       V: () => CZ,
+       c: () => WZ,
+       g: () => SZ,
+       j: () => NZ,
+       m: () => cZ,
+ ... (5 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L156-L185` → after: `L171-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L171-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/314.js#L171-L238) · [Before (L156-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/314.js#L156-L185)

```diff
-     var ei = Ui(42039),
-       Ri = Ui(4724),
-       Wi = Ui(42034),
-       mi = Ui(42036),
-       li = Ui(1366);
- 
-     function Gi(ii) {
-       var ui, Ui;
-       return null !== (ui = null === (Ui = ei.g.getDefinition(ii)) || void 0 === Ui ? void 0 : Ui.title) && void 0 !== ui ? ui : null
-     }
- 
-     function Ii(ii) {
-       var ui, Ui;
-       return null !== (ui = null === (Ui = ei.g.getDefinition(ii)) || void 0 === Ui ? void 0 : Ui.description) && void 0 !== ui ? ui : null
-     }
- 
- ... (14 more removed lines; see GitHub link above)
+     var aZ = QZ(4775),
+       sZ = QZ(4768),
+       GZ = QZ(42589),
+       pZ = QZ(5046);
+ 
+     function yZ(ZZ, fZ) {
+       return ZZ(`achievements:set_${fZ}`)
+     }
+     const rZ = {
+       anyLobby: "achievements:countsInAnyLobby",
+       publicLobbies: "achievements:countsInPublicLobbies",
+       publicGames: "achievements:countsInPublicGames",
+       publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
+       publicGameVisits: "achievements:countsInPublicGameVisits",
+       publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
+       everywhere: "achievements:countsEverywhere"
+ ... (52 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/315.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/315.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/315.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/315.js#L4)

```diff
-   42044: (ii, ui, Ui) => {
+   42560: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/315.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/315.js#L6-L8)

```diff
-       b: () => vi,
-       e: () => Pi,
-       f: () => Si
+       d: () => uZ
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L10` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/315.js#L8-L18) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/315.js#L10)

```diff
-     var ei = Ui(4729);
+     var aZ = QZ(74),
+       sZ = QZ(1360),
+       GZ = QZ.n(sZ),
+       pZ = QZ(42574),
+       yZ = QZ(4768),
+       rZ = QZ(42565),
+       NZ = QZ(1829),
+       gZ = QZ(1395);
+     const IZ = new Map;
+     const CZ = 128;
+     let KZ = 0;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L13` → after: `L21-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L21-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/315.js#L21-L76) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/315.js#L13)

```diff
-       return Number.isInteger(ii) && ii > 0 && ii <= ei.t
+       let {
+         src: fZ,
+         silhouette: QZ
+       } = ZZ;
+       const [sZ] = (0, aZ.useState)((() => KZ++)), [GZ, pZ] = (0, aZ.useState)(!1);
+       if (GZ) return null;
+       const yZ = `AchievementArtOutline${sZ}${QZ?"Silhouette":""}`;
+       return (0, gZ.jsxs)("svg", {
+         className: "AchievementIconArt",
+         viewBox: "-8 -8 144 144",
+         children: [(0, gZ.jsxs)("filter", {
+           id: yZ,
+           colorInterpolationFilters: "sRGB",
+           children: [(0, gZ.jsx)("feComponentTransfer", {
+             in: QZ ? "SourceAlpha" : "SourceGraphic",
+             result: "art",
+ ... (40 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L15-L20` → after: `L78-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L78-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/315.js#L78-L139) · [Before (L15-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/315.js#L15-L20)

```diff
- 
-     function Wi(ii, ui, Ui, Wi) {
-       const Gi = (0, ei.ub)(ui);
-       return void 0 === ui.reward || Wi && Ri(ui.reward) || Gi.push(`reward must be an integer 1-${ei.t}, in a set with a reward`), (0, ei.qb)(ii) || Gi.push(`id must match ${ei.f} and not be a prototype key`), ui.progress && (Object.hasOwn(Ui, ui.progress.counter) || Gi.push(`pr … [truncated]
-     }
-     const mi = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";
+     const uZ = (0, aZ.memo)((function(ZZ) {
+       let {
+         scope: fZ,
+         id: QZ,
+         locked: sZ,
+         hidden: CZ = !1,
+         lockBadge: KZ = !0,
+         className: uZ
+       } = ZZ;
+       const qZ = function(ZZ) {
+           var fZ;
+           const [QZ, sZ] = (0, aZ.useState)(null);
+           return (0, aZ.useEffect)((() => {
+             if (null === ZZ || IZ.has(ZZ) || !(0, rZ.e)(ZZ)) return;
+             let fZ = !0;
+             return (0, rZ.i)(ZZ).then((QZ => {
+ ... (46 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L23` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/315.js#L142) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/315.js#L23)

```diff
-       return void 0 === ii || /(Z|[+-]\d\d:\d\d)$/.test(ii) && !Number.isNaN(Date.parse(ii))
+       return sZ.has(ZZ)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L25-L702` → after: `L144-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/315.js#L144-L146) · [Before (L25-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/315.js#L25-L702)

```diff
- 
-     function Gi(ii, ui) {
-       return void 0 === ui || void 0 !== ii.retiresAt && Date.parse(ii.retiresAt) <= Date.parse(ui) ? ii : {
-         ...ii,
-         retiresAt: ui
-       }
-     }
-     const Ii = function(ii) {
-         var ui, Ui, Ii, vi, Si;
-         const Pi = null !== (ui = ii.counters) && void 0 !== ui ? ui : {},
-           Di = function(ii) {
-             const ui = [],
-               Ui = ii.scope === ei.mb;
-             (0, ei.qb)(ii.scope) || ui.push(`scope must match ${ei.f} and not be a prototype key`), Ui !== (ii.games === ei.C) ? ui.push(`games is "${ei.C}" exactly for the ${ei.mb} set`) : 0 === ii.games.length && ui.push("games must list at least one analytics id"), Number.isNa … [truncated]
-             const {
-               seedVersion: Ri = null
- ... (662 more removed lines; see GitHub link above)
+     async function pZ(ZZ) {
+       const fZ = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sZ).get(ZZ);
+       return fZ ? fZ().catch((fZ => (console.error(`Failed to load achievement art for ${ZZ}`, fZ), null))) : null
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L705-L710` → after: `L149-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L149-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/315.js#L149-L154) · [Before (L705-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/315.js#L705-L710)

```diff
-   42049: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       b: () => li,
-       e: () => mi,
-       g: () => Gi,
-       j: () => Wi
+   55893: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       FriendsFeedAchievementIcon: () => IZ,
+       getFriendsFeedAchievementDescription: () => NZ,
+       getFriendsFeedAchievementTitle: () => rZ,
+       hasFriendsFeedAchievementIcon: () => gZ
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L712-L713` → after: `L156-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L156-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/315.js#L156-L160) · [Before (L712-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/315.js#L712-L713)

```diff
-     var ei = Ui(2080),
-       Ri = Ui(4729);
+     var aZ = QZ(42574),
+       sZ = QZ(4768),
+       GZ = QZ(42560),
+       pZ = QZ(42565),
+       yZ = QZ(1395);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L716-L726` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/315.js#L163-L164) · [Before (L716-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/315.js#L716-L726)

```diff
-       return null !== function(ii) {
-         return (0, ei.f)(ii)
-       }(ii)
-     }
- 
-     function mi(ii, ui) {
-       return Wi(ui) ? (0, Ri.fb)(ii) : 0
-     }
- 
-     function li(ii, ui, Ui) {
-       return null !== ui || mi(ii, Ui) > 0
+       var fZ, QZ;
+       return null !== (fZ = null === (QZ = aZ.e.getDefinition(ZZ)) || void 0 === QZ ? void 0 : QZ.title) && void 0 !== fZ ? fZ : null
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L730-L737` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/315.js#L168-L169) · [Before (L730-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/315.js#L730-L737)

```diff
-       let ui = null;
-       for (const {
-           startsAtMs: Ui,
-           endsAtMs: Ri
-         }
-         of ei.k)
-         for (const ei of [Ui, Ri]) ei > ii && (null === ui || ei < ui) && (ui = ei);
-       return ui
+       var fZ, QZ;
+       return null !== (fZ = null === (QZ = aZ.e.getDefinition(ZZ)) || void 0 === QZ ? void 0 : QZ.description) && void 0 !== fZ ? fZ : null
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L739-L801` → after: `L171-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L171-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/315.js#L171-L174) · [Before (L739-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/315.js#L739-L801)

```diff
-   },
-   42039: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       c: () => li,
-       g: () => Gi
-     });
-     var ei = Ui(4724),
-       Ri = Ui(4729),
-       Wi = Ui(42044),
-       mi = Ui(42049);
-     class li {
-       constructor(ii) {
-         this.sets = ii, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
-         const ui = ii.filter((ii => ii.games === Ri.C));
-         if (1 !== ui.length) throw new Error(`Expected one global achievement set, got ${ui.length}`);
-         this.globalSet = ui[0];
- ... (47 more removed lines; see GitHub link above)
+ 
+     function gZ(ZZ) {
+       const fZ = (0, sZ.i)(ZZ);
+       return null !== fZ && void 0 !== aZ.e.getDefinition(ZZ) && (0, pZ.e)(fZ.scope)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L803` → after: `L176-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L176-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/315.js#L176-L177) · [Before (L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/315.js#L803)

```diff
-     const Gi = new li(Wi.b.map((ii => {
+ 
+     function IZ(ZZ) {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L805` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/315.js#L179) · [Before (L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/315.js#L805)

```diff
-         set: ui
+         achievementKey: fZ
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L807-L808` → after: `L181-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L181-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/315.js#L181-L187) · [Before (L807-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/315.js#L807-L808)

```diff
-       return ui
-     })).sort(((ii, ui) => Number(ui.games === Ri.C) - Number(ii.games === Ri.C) || (ii.scope < ui.scope ? -1 : ii.scope > ui.scope ? 1 : 0))))
+       const QZ = (0, sZ.i)(fZ);
+       return QZ && aZ.e.getDefinition(fZ) ? (0, yZ.jsx)(GZ.d, {
+         scope: QZ.scope,
+         id: QZ.name,
+         locked: !1
+       }) : null
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/316.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/316.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4-L9` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/316.js#L4-L8) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/316.js#L4-L9)

```diff
-   42068: (ii, ui, Ui) => {
-     Ui.r(ui), Ui.d(ui, {
-       getPlayerAchievementsRequest: () => Oi,
-       invalidatePlayerAchievements: () => Xi,
-       prefetchPlayerAchievements: () => ti,
-       usePlayerAchievements: () => Ti
+   42582: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       d: () => gZ,
+       g: () => CZ,
+       k: () => IZ
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L11-L30` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/316.js#L10) · [Before (L11-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/316.js#L11-L30)

```diff
-     var ei = Ui(80),
-       Ri = Ui(2240),
-       Wi = Ui.n(Ri),
-       mi = Ui(433),
-       li = Ui(458),
-       Gi = Ui(2396),
-       Ii = Ui(1996),
-       vi = Ui(2248),
-       Si = Ui(2246),
-       Pi = Ui(1397);
-     const Di = new(Wi())({
-         ttl: 6e4,
-         max: 100
-       }),
-       Zi = new Set;
- 
- ... (4 more removed lines; see GitHub link above)
+     var aZ = QZ(4775);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L33-L38` → after: `L13-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L13-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/316.js#L13-L24) · [Before (L33-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/316.js#L33-L38)

```diff
-       var ui, Ui, ei;
-       return `${null!==(ui=ii.playerUrlId)&&void 0!==ui?ui:""}|${null!==(Ui=ii.playerLowerCaseName)&&void 0!==Ui?Ui:""}|${null!==(ei=ii.achScope)&&void 0!==ei?ei:""}|${!0===ii.achAll}`
-     }
-     const zi = new Set([420, 435]),
-       Yi = new WeakSet;
-     const di = 1500;
+       return Number.isInteger(ZZ) && ZZ > 0 && ZZ <= aZ.v
+     }
+ 
+     function GZ(ZZ, fZ, QZ, GZ) {
+       const rZ = (0, aZ.Ab)(fZ);
+       return void 0 === fZ.reward || GZ && sZ(fZ.reward) || rZ.push(`reward must be an integer 1-${aZ.v}, in a set with a reward`), (0, aZ.tb)(ZZ) || rZ.push(`id must match ${aZ.j} and not be a prototype key`), fZ.progress && (Object.hasOwn(QZ, fZ.progress.counter) || rZ.push(`pr … [truncated]
+     }
+     const pZ = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";
+ 
+     function yZ(ZZ) {
+       return void 0 === ZZ || /(Z|[+-]\d\d:\d\d)$/.test(ZZ) && !Number.isNaN(Date.parse(ZZ))
+     }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L41-L51` → after: `L27-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L27-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/316.js#L27-L71) · [Before (L41-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/316.js#L41-L51)

```diff
-       const Ui = Qi(ui),
-         ei = Di.get(Ui);
-       if ((null === ei || void 0 === ei ? void 0 : ei.userContext) === ii) return ei.response;
-       const Ri = async function(ii, ui) {
-         try {
-           return await ii()
-         } catch (ei) {
-           var Ui;
-           if (!(ei instanceof mi.d) || 429 !== ei.httpCode) throw ei;
-           if (await (0, li.I)((0, vi.i)(Math.max(di, null !== (Ui = ei.retryAfterMs) && void 0 !== Ui ? Ui : 0))), !ui()) throw Yi.add(ei), ei;
-           return ii()
+       return void 0 === fZ || void 0 !== ZZ.retiresAt && Date.parse(ZZ.retiresAt) <= Date.parse(fZ) ? ZZ : {
+         ...ZZ,
+         retiresAt: fZ
+       }
+     }
+     const NZ = function(ZZ) {
+         var fZ, QZ, NZ, gZ, IZ;
+         const CZ = null !== (fZ = ZZ.counters) && void 0 !== fZ ? fZ : {},
+           KZ = function(ZZ) {
+             const fZ = [],
+               QZ = ZZ.scope === aZ.pb;
+             (0, aZ.tb)(ZZ.scope) || fZ.push(`scope must match ${aZ.j} and not be a prototype key`), QZ !== (ZZ.games === aZ.D) ? fZ.push(`games is "${aZ.D}" exactly for the ${aZ.pb} set`) : 0 === ZZ.games.length && fZ.push("games must list at least one analytics id"), Number.isNa … [truncated]
+             const {
+               seedVersion: sZ = null
+             } = ZZ;
+             null === sZ || Number.isInteger(sZ) && sZ > 0 || fZ.push("seedVersion must be a positive integer");
+ ... (29 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L53-L61` → after: `L73-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/316.js#L73-L75) · [Before (L53-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/316.js#L53-L61)

```diff
-       }((() => Ii.d.makeSocialApiRequest("/social/get-player-achievements", ii, ui)), (() => {
-         var ii;
-         return (null === (ii = Di.get(Ui)) || void 0 === ii ? void 0 : ii.response) === Ri
-       })).then((ii => function(ii) {
-         var ui, Ui;
-         return null === ii.achView ? ii : {
-           ...ii,
-           achReleasedScopes: null !== (ui = ii.achReleasedScopes) && void 0 !== ui ? ui : [],
-           achOwnAll: null !== (Ui = ii.achOwnAll) && void 0 !== Ui ? Ui : null
+         if (KZ.length > 0) {
+           const fZ = `Invalid achievement set "${ZZ.scope}":\n${KZ.join("\n")}`;
+           0, console.error(fZ)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L63-L73` → after: `L77-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L77-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/316.js#L77-L713) · [Before (L63-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/316.js#L63-L73)

```diff
-       }(ii)));
-       return Di.set(Ui, {
-         userContext: ii,
-         response: Ri
-       }), Ri.catch((ii => {
-         var ui;
-         ! function(ii) {
-           ii instanceof mi.d && zi.has(ii.httpCode) || ii instanceof Error && Yi.has(ii) || (0, Gi.reportClientError)("uncaught", ii, `achievements_${(0,Si.f)(ii)}`)
-         }(ii), (null === (ui = Di.get(Ui)) || void 0 === ui ? void 0 : ui.response) === Ri && Di.delete(Ui)
-       })), Ri
-     }
+         return {
+           scope: ZZ.scope,
+           games: ZZ.games,
+           earnIn: null !== (NZ = ZZ.earnIn) && void 0 !== NZ ? NZ : "publicLobbies",
+           seedVersion: null !== (gZ = ZZ.seedVersion) && void 0 !== gZ ? gZ : null,
+           killsPerVictim: null !== (IZ = ZZ.killsPerVictim) && void 0 !== IZ ? IZ : 3,
+           reward: uZ,
+           launchedAt: ZZ.launchedAt,
+           counters: CZ,
+           achievements: zZ
+         }
+       }({
+         scope: aZ.pb,
+         games: aZ.D,
+         launchedAt: "2026-11-12",
+         seedVersion: 3,
+ ... (621 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L76-L80` → after: `L716-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L716-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/316.js#L716-L718) · [Before (L76-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/316.js#L76-L80)

```diff
-       return ii.urlId ? {
-         playerUrlId: ii.urlId
-       } : {
-         playerLowerCaseName: ii.name.toLowerCase()
-       }
+       return null !== function(ZZ) {
+         return (0, aZ.e)(ZZ)
+       }(ZZ)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L84` → after: `L722-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L722-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/316.js#L722-L726) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/316.js#L84)

```diff
-       si(ii, Oi(ui))
+       return GZ(fZ) ? (0, sZ.ib)(ZZ) : 0
+     }
+ 
+     function yZ(ZZ, fZ, QZ) {
+       return null !== fZ || pZ(ZZ, QZ) > 0
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L88-L95` → after: `L730-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L730-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/316.js#L730-L733) · [Before (L88-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/316.js#L88-L95)

```diff
-       const {
-         userContext: ui,
-         isUserContextUpdating: Ui
-       } = (0, Pi.d)(), Ri = null === ii || void 0 === ii ? void 0 : ii.playerUrlId, Wi = null === ii || void 0 === ii ? void 0 : ii.playerLowerCaseName, mi = null === ii || void 0 === ii ? void 0 : ii.achScope, li = null === ii || void 0 === ii ? void 0 : ii.achAll, Gi = ii && Qi … [truncated]
-         key: null,
-         userContext: null,
-         state: {
-           status: "loading"
+       let fZ = null;
+       for (const {
+           startsAtMs: QZ,
+           endsAtMs: sZ
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L97-L112` → after: `L735-L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L735-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/316.js#L735-L764) · [Before (L97-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/316.js#L97-L112)

```diff
-       }), [Si, Di] = (0, ei.useState)(0);
-       return (0, ei.useEffect)((() => {
-         const ii = () => {
-           Di((ii => ii + 1))
-         };
-         return Zi.add(ii), () => {
-           Zi.delete(ii)
-         }
-       }), []), (0, ei.useEffect)((() => {
-         if (null === Gi || Ui) return;
-         let ii = !0;
-         return vi((ii => ii.key === Gi && ii.userContext === ui && "loaded" === ii.state.status ? ii : {
-           key: Gi,
-           userContext: ui,
-           state: {
-             status: "loading"
+         of aZ.l)
+         for (const aZ of [QZ, sZ]) aZ > ZZ && (null === fZ || aZ < fZ) && (fZ = aZ);
+       return fZ
+     }
+   },
+   42574: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       b: () => yZ,
+       e: () => rZ
+     });
+     var aZ = QZ(4768),
+       sZ = QZ(4775),
+       GZ = QZ(42582),
+       pZ = QZ(42589);
+     class yZ {
+       constructor(ZZ) {
+ ... (14 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L114-L142` → after: `L766-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L766-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/316.js#L766-L808) · [Before (L114-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/316.js#L114-L142)

```diff
-         })), si(ui, {
-           playerUrlId: Ri,
-           playerLowerCaseName: Wi,
-           achScope: mi,
-           achAll: li
-         }).then((Ui => {
-           ii && vi({
-             key: Gi,
-             userContext: ui,
-             state: {
-               status: "loaded",
-               response: Ui
-             }
-           })
-         })).catch((Ui => {
-           console.error("Failed to load player achievements", Ui), ii && vi({
- ... (13 more removed lines; see GitHub link above)
+       }
+       getAchievementSet(ZZ) {
+         var fZ;
+         return null !== (fZ = this.setByScope.get(ZZ)) && void 0 !== fZ ? fZ : null
+       }
+       getAchievementSetsForGame(ZZ) {
+         var fZ;
+         return null !== (fZ = this.setsByGame.get(ZZ)) && void 0 !== fZ ? fZ : []
+       }
+       getModeKey(ZZ) {
+         var fZ, QZ;
+         return null !== (fZ = null === (QZ = this.getAchievementSetsForGame(ZZ)[0]) || void 0 === QZ ? void 0 : QZ.scope) && void 0 !== fZ ? fZ : ZZ
+       }
+       getDefinition(ZZ) {
+         const fZ = (0, aZ.i)(ZZ),
+           QZ = fZ && this.getAchievementSet(fZ.scope);
+ ... (27 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/317.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/317.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691)

#### 1. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/317.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/317.js#L2)

```diff
- export const ids = [316, 317];
+ export const ids = [317];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L4-L681` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/317.js#L4) · [Before (L4-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/317.js#L4-L681)

```diff
-   44410: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       e: () => Gi,
-       g: () => li
-     });
-     var ei = Ui(4729),
-       Ri = Ui(1470),
-       Wi = Ui(42056),
-       mi = Ui(1366);
- 
-     function li(ii) {
-       return `AchievementDifficulty-${ii}`
-     }
- 
-     function Gi(ii) {
-       let {
- ... (662 more removed lines; see GitHub link above)
+   42612: (ZZ, fZ, QZ) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L688-L689` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/317.js#L11-L12) · [Before (L688-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/317.js#L688-L689)

```diff
-     var ei = Ui(80),
-       Ri = Ui(2240),
+     var aZ = QZ(74),
+       sZ = QZ(2174),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L691-L697` → after: `L14-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L14-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/317.js#L14-L20) · [Before (L691-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/317.js#L691-L697)

```diff
-       mi = Ui(433),
-       li = Ui(458),
-       Gi = Ui(2396),
-       Ii = Ui(1996),
-       vi = Ui(2248),
-       Si = Ui(2246),
-       Pi = Ui(1397);
+       pZ = QZ(459),
+       yZ = QZ(472),
+       rZ = QZ(2379),
+       NZ = QZ(1957),
+       gZ = QZ(2195),
+       IZ = QZ(2188),
+       CZ = QZ(1422);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L711` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/317.js#L34) · [Before (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/317.js#L711)

```diff
-       return `${null!==(ui=ii.playerUrlId)&&void 0!==ui?ui:""}|${null!==(Ui=ii.playerLowerCaseName)&&void 0!==Ui?Ui:""}|${null!==(ei=ii.achScope)&&void 0!==ei?ei:""}|${!0===ii.achAll}`
+       return `${null!==(fZ=ZZ.playerUrlId)&&void 0!==fZ?fZ:""}|${null!==(QZ=ZZ.playerLowerCaseName)&&void 0!==QZ?QZ:""}|${null!==(aZ=ZZ.achScope)&&void 0!==aZ?aZ:""}|${!0===ZZ.achAll}`
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L726-L727` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/317.js#L49-L50) · [Before (L726-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/317.js#L726-L727)

```diff
-           if (!(ei instanceof mi.d) || 429 !== ei.httpCode) throw ei;
-           if (await (0, li.I)((0, vi.i)(Math.max(di, null !== (Ui = ei.retryAfterMs) && void 0 !== Ui ? Ui : 0))), !ui()) throw Yi.add(ei), ei;
+           if (!(aZ instanceof pZ.e) || 429 !== aZ.httpCode) throw aZ;
+           if (await (0, yZ.N)((0, gZ.k)(Math.max(oZ, null !== (QZ = aZ.retryAfterMs) && void 0 !== QZ ? QZ : 0))), !fZ()) throw hZ.add(aZ), aZ;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L730` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/317.js#L53) · [Before (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/317.js#L730)

```diff
-       }((() => Ii.d.makeSocialApiRequest("/social/get-player-achievements", ii, ui)), (() => {
+       }((() => NZ.c.makeSocialApiRequest("/social/get-player-achievements", ZZ, fZ)), (() => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L735` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/317.js#L58) · [Before (L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/317.js#L735)

```diff
-         return null === ii.achView ? ii : {
+         return null === ZZ.achView ? ZZ : {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L737-L738` → after: `L60-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/317.js#L60-L61) · [Before (L737-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/317.js#L737-L738)

```diff
-           achReleasedScopes: null !== (ui = ii.achReleasedScopes) && void 0 !== ui ? ui : [],
-           achOwnAll: null !== (Ui = ii.achOwnAll) && void 0 !== Ui ? Ui : null
+           achReleasedScopes: null !== (fZ = ZZ.achReleasedScopes) && void 0 !== fZ ? fZ : [],
+           achOwnAll: null !== (QZ = ZZ.achOwnAll) && void 0 !== QZ ? QZ : null
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L747` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/317.js#L70) · [Before (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/317.js#L747)

```diff
-           ii instanceof mi.d && zi.has(ii.httpCode) || ii instanceof Error && Yi.has(ii) || (0, Gi.reportClientError)("uncaught", ii, `achievements_${(0,Si.f)(ii)}`)
+           ZZ instanceof pZ.e && zZ.has(ZZ.httpCode) || ZZ instanceof Error && hZ.has(ZZ) || (0, rZ.reportClientError)("uncaught", ZZ, `achievements_${(0,IZ.i)(ZZ)}`)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L785` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/317.js#L108) · [Before (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/317.js#L785)

```diff
-         return vi((ii => ii.key === Gi && ii.userContext === ui && "loaded" === ii.state.status ? ii : {
+         return gZ((ZZ => ZZ.key === rZ && ZZ.userContext === fZ && "loaded" === ZZ.state.status ? ZZ : {
```
