# Changed — Bundle Modifications Report (Part 008 / 102)

- **Updated at**: `2026-12-18T01:20 JST`
- **Part**: `8 / 102` (**433** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 007](part-007.md) · [Part 009 →](part-009.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/104.js` (awn0ps.888c7eee → kq0h7.48001e13 · continued)

- **File**: `bundles/bloxd.io/chunks/js/104.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9)

#### 3. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L9-L35` → after: `L154-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/104.js#L154-L155) · [Before (L9-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/104.js#L9-L35)

```diff
-       "AK-47": {
-         gunType: "semi_automatic",
-         scopeType: "none",
-         muzzleFlashOffsetFromGun: [-5.5, -.25, 0],
-         muzzleFlashScale: 1.5,
-         autoFireWithMouse: !0,
-         fireRate: 600,
-         cadenceMs: 75,
-         equipDelay: 24,
-         damage: 20,
-         reloadTime: 2300,
-         clipSize: 30,
-         tagSpeedMult: .8,
-         subsequentTagSpeedReductionScalar: .55,
-         inaccuracyStanding: 10,
-         inaccuracyFromShot: 22,
- ... (11 more removed lines; see GitHub link above)
+         "Belt Lift": 1,
+         "Belt Drop": -1
```

#### 4. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L37-L63` → after: `L157-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L157-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/104.js#L157-L179) · [Before (L37-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/104.js#L37-L63)

```diff
-       M16: {
-         gunType: "semi_automatic",
-         scopeType: "none",
-         muzzleFlashOffsetFromGun: [-5.5, -.5, 0],
-         muzzleFlashScale: 1.5,
-         autoFireWithMouse: !0,
-         fireRate: 708,
-         cadenceMs: 60 / 900 * 1e3,
-         equipDelay: 23,
-         damage: 17,
-         reloadTime: 2300,
-         clipSize: 30,
-         tagSpeedMult: .8,
-         subsequentTagSpeedReductionScalar: .55,
-         inaccuracyStanding: 8,
-         inaccuracyFromShot: 12,
- ... (11 more removed lines; see GitHub link above)
+       HO = "Belt Tunnel",
+       IO = 5,
+       uO = "|exit";
+ 
+     function kO(OO, DO) {
+       return DO ? `${HO}|meta|rot${OO}${uO}` : 1 === OO ? HO : `${HO}|meta|rot${OO}`
+     }
+ 
+     function aO(OO) {
+       return OO.endsWith(uO) && OO.startsWith(`${HO}|`)
+     }
+     const QO = [
+         [0, -1],
+         [-1, 0],
+         [0, 1],
+         [1, 0]
+ ... (7 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L65-L91` → after: `L181-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L181-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/104.js#L181-L184) · [Before (L65-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/104.js#L65-L91)

```diff
-       MP40: {
-         gunType: "submachine",
-         scopeType: "none",
-         muzzleFlashOffsetFromGun: [-5.5, -.25, 0],
-         muzzleFlashScale: 1.5,
-         autoFireWithMouse: !0,
-         fireRate: 900,
-         cadenceMs: 40,
-         equipDelay: 22,
-         damage: 14,
-         reloadTime: 1700,
-         clipSize: 30,
-         tagSpeedMult: .85,
-         subsequentTagSpeedReductionScalar: .4,
-         inaccuracyStanding: 13,
-         inaccuracyFromShot: 15,
- ... (11 more removed lines; see GitHub link above)
+       EO = {
+         leftRight: ["right", "left"],
+         leftFront: ["left", "front"],
+         frontRight: ["front", "right"]
```

#### 6. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L93-L119` → after: `L186-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L186-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/104.js#L186-L268) · [Before (L93-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/104.js#L93-L119)

```diff
-       "TAR-21": {
-         gunType: "rifle",
-         scopeType: "none",
-         muzzleFlashOffsetFromGun: [-7.5, -.5, 0],
-         muzzleFlashScale: 3,
-         autoFireWithMouse: !1,
-         fireRate: 128,
-         cadenceMs: 400,
-         equipDelay: 119,
-         damage: 50,
-         reloadTime: 2300,
-         clipSize: 20,
-         tagSpeedMult: .75,
-         subsequentTagSpeedReductionScalar: .6,
-         inaccuracyStanding: 10,
-         inaccuracyFromShot: 60,
- ... (11 more removed lines; see GitHub link above)
+       PO = "|right";
+ 
+     function xO(OO) {
+       return OO.split("|")[0] !== LO ? null : OO.endsWith(zO.leftFront) ? "leftFront" : OO.endsWith(zO.frontRight) ? "frontRight" : "leftRight"
+     }
+ 
+     function XO(OO, DO, MO) {
+       return function(OO) {
+         const DO = xO(OO);
+         return null === DO ? [] : EO[DO]
+       }(OO).map((OO => "right" === OO ? [MO, -DO] : "left" === OO ? [-MO, DO] : [DO, MO]))
+     }
+ 
+     function pO(OO) {
+       return OO.split("|")[0] === gO && OO.endsWith(PO)
+     }
+ ... (67 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L121-L146` → after: `L270-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L270-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/104.js#L270-L277) · [Before (L121-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/104.js#L121-L146)

```diff
-       M1911: {
-         gunType: "pistol",
-         scopeType: "none",
-         muzzleFlashOffsetFromGun: [-3.5, -1, 0],
-         autoFireWithMouse: !1,
-         fireRate: 600,
-         cadenceMs: 75,
-         equipDelay: 24,
-         damage: 22,
-         reloadTime: 1500,
-         clipSize: 16,
-         tagSpeedMult: .8,
-         subsequentTagSpeedReductionScalar: .55,
-         inaccuracyStanding: 15,
-         inaccuracyFromShot: 20,
-         inaccuracyMovement: 15,
- ... (10 more removed lines; see GitHub link above)
+       itemTexture: "slime_trail",
+       solid: !1,
+       model: "rotatable",
+       modelScale: 8,
+       customModelInfo: {
+         yOffset: -.5,
+         unlit: !0,
+         yRotOffset: -Math.PI / 2
```

#### 8. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L148-L173` → after: `L279-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L279-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/104.js#L279-L658) · [Before (L148-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/104.js#L148-L173)

```diff
-       "One Shot Pistol": {
-         gunType: "semi_automatic",
-         scopeType: "none",
-         muzzleFlashOffsetFromGun: [-3.5, -1, 0],
-         autoFireWithMouse: !1,
-         fireRate: 600,
-         cadenceMs: 75,
-         equipDelay: 24,
-         damage: 1,
-         reloadTime: 5e3,
-         clipSize: 1,
-         tagSpeedMult: .8,
-         subsequentTagSpeedReductionScalar: .55,
-         inaccuracyStanding: 0,
-         inaccuracyFromShot: 25,
-         inaccuracyMovement: 15,
- ... (10 more removed lines; see GitHub link above)
+       blockModel: "slime_trail",
+       heldItemGlb: "Slime Trail",
+       unlitStandaloneMesh: !0,
+       Ox: [14, 8, 11],
+       drops: null,
+       specialToolDrop: {
+         tool: [...PO.Id],
+         drops: "Slime Trail"
+       }
+     };
+ 
+     function eO(OO, DO) {
+       let {
+         textureAnimation: MO,
+         rotatable: TO = !0
+       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+ ... (364 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L175-L205` → after: `L660-L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L660-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/104.js#L660-L898) · [Before (L175-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/104.js#L175-L205)

```diff
-       "Double Barrel": {
-         gunType: "shotgun",
-         scopeType: "none",
-         muzzleFlashOffsetFromGun: [-6.5, -1, 0],
-         muzzleFlashScale: 5,
-         autoFireWithMouse: !1,
-         fireRate: 150,
-         cadenceMs: 120,
-         equipDelay: 284,
-         damage: 12,
-         shotPelletCount: 10,
-         clipSize: 2,
-         reloadBulletsIndividually: !0,
-         bulletReloadTime: 650,
-         cockTime: 400,
-         tagSpeedMult: .65,
- ... (15 more removed lines; see GitHub link above)
+       WO = {
+         Glass: {
+           displayName: {
+             translationKey: "item:glass"
+           },
+           ttb: 450,
+           textureInfo: "glass",
+           transTex: !0,
+           connectedTexture: !0,
+           harvestType: "wood",
+           soundType: {
+             break: "glass",
+             place: "stone"
+           }
+         },
+         "Black Glass": {
+ ... (223 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L207-L234` → after: `L900-L15317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L900-L15317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/104.js#L900-L15317) · [Before (L207-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/104.js#L207-L234)

```diff
-       AWP: {
-         gunType: "rifle",
-         scopeType: "sniper",
-         muzzleFlashOffsetFromGun: [-8, -2, 0],
-         muzzleFlashScale: 2,
-         autoFireWithMouse: !1,
-         fireRate: 42.8,
-         cadenceMs: 60 / 43 * 1e3,
-         equipDelay: 156,
-         damage: 70,
-         reloadTime: 2500,
-         clipSize: 5,
-         tagSpeedMult: .75,
-         subsequentTagSpeedReductionScalar: .6,
-         inaccuracyStanding: 150,
-         inaccuracyFromShot: 200,
- ... (12 more removed lines; see GitHub link above)
+       fO = {
+         Unloaded: {
+           ttb: 100,
+           textureInfo: "unloaded",
+           harvestType: "granule"
+         },
+         Dirt: {
+           displayName: {
+             translationKey: "item:dirt"
+           },
+           ttb: 600,
+           textureInfo: "dirt",
+           harvestType: "granule"
+         },
+         "Messy Dirt": {
+           displayName: {
+ ... (14402 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L236-L262` → after: `L15319-L15320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R15319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L15319-L15320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/104.js#L15319-L15320) · [Before (L236-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/104.js#L236-L262)

```diff
-       Deagle: {
-         gunType: "rifle",
-         scopeType: "none",
-         muzzleFlashOffsetFromGun: [-3.5, -1, 0],
-         muzzleFlashScale: 1.3,
-         autoFireWithMouse: !1,
-         fireRate: 200,
-         cadenceMs: 60 / 220 * 1e3,
-         equipDelay: 44,
-         damage: 36,
-         reloadTime: 2e3,
-         clipSize: 7,
-         tagSpeedMult: .78,
-         subsequentTagSpeedReductionScalar: .55,
-         inaccuracyStanding: 9,
-         inaccuracyFromShot: 22,
- ... (11 more removed lines; see GitHub link above)
+       QO = {
+         underside: "electric_drill_bottom"
```

#### 12. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L264-L292` → after: `L15322-L15323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R15322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L15322-L15323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/104.js#L15322-L15323) · [Before (L264-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/104.js#L264-L292)

```diff
-       "Striker-12": {
-         gunType: "shotgun",
-         scopeType: "none",
-         muzzleFlashOffsetFromGun: [-6.5, -1, 0],
-         muzzleFlashScale: 3.5,
-         autoFireWithMouse: !0,
-         fireRate: 185,
-         cadenceMs: 250,
-         equipDelay: 92,
-         damage: 5,
-         shotPelletCount: 12,
-         clipSize: 12,
-         reloadTime: 2600,
-         tagSpeedMult: .68,
-         subsequentTagSpeedReductionScalar: .58,
-         inaccuracyStanding: 144,
- ... (13 more removed lines; see GitHub link above)
+       LO = {
+         underside: "deep_drill_bottom"
```

#### 13. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L294-L322` → after: `L15325-L15326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R15325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L15325-L15326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/104.js#L15325-L15326) · [Before (L294-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/104.js#L294-L322)

```diff
-       VSR: {
-         gunType: "submachine",
-         scopeType: "sniper",
-         keepScopeOnShot: !0,
-         muzzleFlashOffsetFromGun: [-6.5, -.5, 0],
-         muzzleFlashScale: 2,
-         autoFireWithMouse: !0,
-         fireRate: 450,
-         cadenceMs: 60 / 620 * 1e3,
-         equipDelay: 45,
-         damage: 15,
-         reloadTime: 1700,
-         clipSize: 20,
-         tagSpeedMult: .78,
-         subsequentTagSpeedReductionScalar: .58,
-         inaccuracyStanding: 44,
- ... (13 more removed lines; see GitHub link above)
+       gO = {
+         backRuns: !0
```

#### 14. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L324-L351` → after: `L15328-L15329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R15328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L15328-L15329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/104.js#L15328-L15329) · [Before (L324-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/104.js#L324-L351)

```diff
-       Minigun: {
-         gunType: "submachine",
-         scopeType: "none",
-         muzzleFlashOffsetFromGun: [-8, -2, 0],
-         muzzleFlashScale: 5,
-         autoFireWithMouse: !0,
-         fireRate: 1800,
-         cadenceMs: 15,
-         equipDelay: 19,
-         damage: 20,
-         reloadTime: 2400,
-         clipSize: 100,
-         tagSpeedMult: .75,
-         subsequentTagSpeedReductionScalar: .6,
-         inaccuracyStanding: 25,
-         inaccuracyFromShot: 15,
- ... (12 more removed lines; see GitHub link above)
+       zO = {
+         backRuns: !0
```

#### 15. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L353-L379` → after: `L15331-L15332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R15331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L15331-L15332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/104.js#L15331-L15332) · [Before (L353-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/104.js#L353-L379)

```diff
-       SKAR: {
-         gunType: "semi_automatic",
-         scopeType: "none",
-         muzzleFlashOffsetFromGun: [-5.5, -.5, 0],
-         muzzleFlashScale: 1.5,
-         autoFireWithMouse: !0,
-         fireRate: 450,
-         cadenceMs: 60 / 550 * 1e3,
-         equipDelay: 27,
-         damage: 33,
-         reloadTime: 2800,
-         clipSize: 20,
-         tagSpeedMult: .8,
-         subsequentTagSpeedReductionScalar: .55,
-         inaccuracyStanding: 8,
-         inaccuracyFromShot: 22,
- ... (11 more removed lines; see GitHub link above)
+       EO = {
+         underside: "sky_tap_bottom"
```

#### 16. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L381-L409` → after: `L15334-L15335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R15334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L15334-L15335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/104.js#L15334-L15335) · [Before (L381-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/104.js#L381-L409)

```diff
-       FMR: {
-         gunType: "semi_automatic",
-         scopeType: "none",
-         muzzleFlashOffsetFromGun: [-5.5, -.5, 0],
-         muzzleFlashScale: 1.5,
-         autoFireWithMouse: !1,
-         fireRate: 450,
-         cadenceMs: 150,
-         equipDelay: 16,
-         burstCount: 3,
-         burstDelay: 200 / 3,
-         damage: 17,
-         reloadTime: 2200,
-         clipSize: 21,
-         tagSpeedMult: .8,
-         subsequentTagSpeedReductionScalar: .55,
- ... (13 more removed lines; see GitHub link above)
+       PO = {
+         uniform: !0
```

#### 17. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L411-L438` → after: `L15337-L15608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R15337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L15337-L15608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/104.js#L15337-L15608) · [Before (L411-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/104.js#L411-L438)

```diff
-       "Block-19": {
-         gunType: "pistol",
-         scopeType: "none",
-         muzzleFlashOffsetFromGun: [-3.5, -1, 0],
-         autoFireWithMouse: !1,
-         fireRate: 200,
-         cadenceMs: 60 / 210 * 1e3,
-         equipDelay: 45,
-         burstCount: 4,
-         burstDelay: 38,
-         damage: 20,
-         reloadTime: 1350,
-         clipSize: 24,
-         tagSpeedMult: .8,
-         subsequentTagSpeedReductionScalar: .55,
-         inaccuracyStanding: 12,
- ... (12 more removed lines; see GitHub link above)
+       xO = {
+         burner_drill_side: {
+           animationInterval: 200
+         },
+         crusher_side: {
+           animationInterval: 400,
+           interpolateFrames: !1
+         },
+         smelter_side: {
+           animationInterval: 650
+         },
+         press_side: {
+           animationInterval: 400,
+           interpolateFrames: !1
+         },
+         wire_mill_side: {
+ ... (256 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L440-L465` → after: `L15610-L15656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R15610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L15610-L15656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/104.js#L15610-L15656) · [Before (L440-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/104.js#L440-L465)

```diff
-       "Mini Izu": {
-         gunType: "pistol",
-         scopeType: "none",
-         muzzleFlashOffsetFromGun: [-5.5, -1, 0],
-         autoFireWithMouse: !0,
-         fireRate: 923,
-         cadenceMs: 60 / 1615 * 1e3,
-         equipDelay: 21,
-         damage: 13,
-         reloadTime: 1400,
-         clipSize: 22,
-         tagSpeedMult: .85,
-         subsequentTagSpeedReductionScalar: .4,
-         inaccuracyStanding: 15,
-         inaccuracyFromShot: 20,
-         inaccuracyMovement: 8,
- ... (10 more removed lines; see GitHub link above)
+       iO = "reactor_frame",
+       YO = 4,
+       WO = 4,
+       fO = 400;
+ 
+     function NO(OO) {
+       let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4,
+         MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "_running",
+         TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 250;
+       return {
+         animTextures: Array.from({
+           length: DO
+         }, ((DO, TO) => `${OO}${MO}${TO}`)),
+         animationInterval: TO
+       }
+     }
+ ... (31 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L467-L494` → after: `L15658-L15660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R15658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L15658-L15660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/104.js#L15658-L15660) · [Before (L467-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/104.js#L467-L494)

```diff
-       GPMG: {
-         gunType: "rifle",
-         scopeType: "none",
-         muzzleFlashOffsetFromGun: [-12.5, -.5, 0],
-         muzzleFlashScale: 2,
-         autoFireWithMouse: !0,
-         fireRate: 600,
-         cadenceMs: 60 / 700 * 1e3,
-         equipDelay: 25,
-         damage: 24,
-         reloadTime: 4500,
-         clipSize: 75,
-         tagSpeedMult: .78,
-         subsequentTagSpeedReductionScalar: .55,
-         inaccuracyStanding: 10,
-         inaccuracyFromShot: 24,
- ... (12 more removed lines; see GitHub link above)
+       rO = {
+         ...hO,
+         altActionable: !0
```

#### 20. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L496-L524` → after: `L15662-L15764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R15662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L15662-L15764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/104.js#L15662-L15764) · [Before (L496-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/104.js#L496-L524)

```diff
-       DMR: {
-         gunType: "semi_automatic",
-         scopeType: "sniper",
-         keepScopeOnShot: !0,
-         muzzleFlashOffsetFromGun: [-6, -.5, 0],
-         muzzleFlashScale: 1.6,
-         autoFireWithMouse: !1,
-         fireRate: 270,
-         cadenceMs: 200,
-         equipDelay: 37,
-         damage: 34,
-         reloadTime: 2200,
-         clipSize: 8,
-         tagSpeedMult: .78,
-         subsequentTagSpeedReductionScalar: .55,
-         inaccuracyStanding: 8,
- ... (13 more removed lines; see GitHub link above)
+       cO = {
+         ttb: 5e11,
+         drops: null
+       };
+ 
+     function JO(OO, DO, MO, TO) {
+       return {
+         [OO]: DO,
+         [`${OO}|meta|rot1|${MO}`]: {
+           ...DO,
+           ...TO
+         }
+       }
+     }
+ 
+     function BO(OO, DO, MO) {
+ ... (87 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L527` → after: `L16268-L16764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R16268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L16268-L16764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/104.js#L16268-L16764) · [Before (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/104.js#L527)

```diff
-     for (const Dw of Object.values(Fw)) Dw.msPerRound = 60 / Dw.fireRate * 1e3, Dw.msPerRoundTouchScreen = void 0 !== Dw.fireRateWithHeldTouch ? 60 / Dw.fireRateWithHeldTouch * 1e3 : Dw.msPerRound, Dw.cadenceMs ??= Dw.msPerRound, Dw.altYVelocityInaccuracy ??= Dw.yVelocityInaccura … [truncated]
+ 
+     function aO(OO, DO) {
+       const [MO, SO] = TO.e[OO];
+       return "left" === DO ? [-MO, -SO] : [MO, SO]
+     }
+   },
+   9632: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => gO,
+       d: () => SO,
+       g: () => QO,
+       j: () => LO,
+       m: () => zO,
+       p: () => uO,
+       q: () => aO,
+       s: () => IO,
+ ... (481 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/105.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/105.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8)

#### 1. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/105.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/105.js#L4)

```diff
-   42628: (ww, Pw, Uw) => {
+   9734: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L64-L82` → after: `L9-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L9-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/105.js#L9-L524) · [Before (L64-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/105.js#L64-L82)

```diff
-       name: "diamondVariants",
-       materials: uw.n,
-       kinds: uw.j.map((ww => ww.trimStart())),
-       inheritsFrom: ww => ({
-         material: "Diamond",
-         kind: ww
-       }),
-       hiddenKinds: ["Crossbow Charged"],
-       creativeKinds: ["", "Fragment", "Pickaxe", "Axe", "Spade", "Hoe", "Sword", "Bow", "Crossbow", "Spear", "Dagger", "Club", "Mace", "Whip", "Boomerang", "Helmet", "Chestplate", "Gauntlets", "Leggings", "Boots"],
-       description: (ww, Pw) => {
-         if ("Fragment" === Pw) return {
-           translationKey: "Magmasteel" === ww ? "item:forgeFragmentDescription" : "item:elementalShardDescription"
-         }
-       }
-     };
- 
- ... (3 more removed lines; see GitHub link above)
+       "AK-47": {
+         gunType: "semi_automatic",
+         scopeType: "none",
+         muzzleFlashOffsetFromGun: [-5.5, -.25, 0],
+         muzzleFlashScale: 1.5,
+         autoFireWithMouse: !0,
+         fireRate: 600,
+         cadenceMs: 75,
+         equipDelay: 24,
+         damage: 20,
+         reloadTime: 2300,
+         clipSize: 30,
+         tagSpeedMult: .8,
+         subsequentTagSpeedReductionScalar: .55,
+         inaccuracyStanding: 10,
+         inaccuracyFromShot: 22,
+ ... (500 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L8885-L9698` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/105.js#L527) · [Before (L8885-L9698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/105.js#L8885-L9698)

```diff
-     for (const [fw, Bw] of [
-         ["Doom Rivet", "doomRivet"],
-         ["Doom Crest", "doomCrest"]
-       ]) Ew[fw] = {
-       displayName: {
-         translationKey: `item:${Bw}`
-       },
-       description: {
-         translationKey: `item:${Bw}Description`
-       },
-       type: "Item",
-       textureInfo: (0, Fw.Md)(fw),
-       weight: 1,
-       heldItemScale: 1,
-       stackable: !0,
-       showInCreativeInven: !1
- ... (798 more removed lines; see GitHub link above)
+     for (const SO of Object.values(TO)) SO.msPerRound = 60 / SO.fireRate * 1e3, SO.msPerRoundTouchScreen = void 0 !== SO.fireRateWithHeldTouch ? 60 / SO.fireRateWithHeldTouch * 1e3 : SO.msPerRound, SO.cadenceMs ??= SO.msPerRound, SO.altYVelocityInaccuracy ??= SO.yVelocityInaccura … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/106.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/106.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e)

#### 1. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/106.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/106.js#L4)

```diff
-   42608: (ww, Pw, Uw) => {
+   9746: (OO, DO, MO) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/107.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/107.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa)

#### 1. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/107.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/107.js#L4)

```diff
-   42613: (ww, Pw, Uw) => {
+   9755: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L10-L12` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/107.js#L8-L12) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/107.js#L10-L12)

```diff
-         j: () => aw,
-         m: () => gw
-       }), 57 == Uw.j) var Fw = Uw(42622);
+         m: () => IO,
+         n: () => HO,
+         r: () => ZO,
+         u: () => XO
+       }), 57 == MO.j) var TO = MO(9758);
```

#### 3. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L148` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/107.js#L148) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/107.js#L148)

```diff
-           describe: ww => `${dw(.06*ww)} less damage taken`
+           describe: OO => `${sO(.06*OO)} less damage taken`
```

#### 4. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L153` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/107.js#L153) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/107.js#L153)

```diff
-           describe: ww => `Mobs you slay drop ${Math.round(4*ww)}+ extra coins`
+           describe: OO => `Mobs you slay drop ${Math.round(4*OO)}+ extra coins`
```

#### 5. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L159` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/107.js#L159) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/107.js#L159)

```diff
-           describe: ww => `${dw(.12*ww)} chance to strike for +60% damage`
+           describe: OO => `${sO(.12*OO)} chance to strike for +60% damage`
```

#### 6. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L164` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/107.js#L164) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/107.js#L164)

```diff
-           describe: ww => `+${dw(.2*ww)} damage to bosses`
+           describe: OO => `+${sO(.2*OO)} damage to bosses`
```

#### 7. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L171` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/107.js#L171) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/107.js#L171)

```diff
-           describe: ww => `${dw(.15*ww)} chance to leave a fire pool under the mob that burns for 3s`
+           describe: OO => `${sO(.15*OO)} chance to leave a fire pool under the mob that burns for 3s`
```

#### 8. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L176` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/107.js#L176) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/107.js#L176)

```diff
-           describe: ww => `Heal ${dw(.06*ww)} of the damage you deal`
+           describe: OO => `Heal ${sO(.06*OO)} of the damage you deal`
```

#### 9. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L183` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/107.js#L183) · [Before (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/107.js#L183)

```diff
-           describe: ww => `${dw(.1*ww)} chance to call a falling star that hits nearby mobs and slows them`
+           describe: OO => `${sO(.1*OO)} chance to call a falling star that hits nearby mobs and slows them`
```

#### 10. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L228` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/107.js#L228) · [Before (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/107.js#L228)

```diff
-       Ew = 57 == Uw.j ? Fw.b : null,
+       PO = 57 == MO.j ? TO.e : null,
```

#### 11. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L232` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/107.js#L232) · [Before (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/107.js#L232)

```diff
-       return `${ww} ${Pw}`
+       return `${OO} ${DO}`
```

#### 12. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L242` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/107.js#L242) · [Before (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/107.js#L242)

```diff
-       return `${Zw}${Pw.toLowerCase()}-${Uw.toLowerCase()}-${Fw.toLowerCase()}`
+       return `${xO}${DO.toLowerCase()}-${MO.toLowerCase()}-${TO.toLowerCase()}`
```

#### 13. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L272` → after: `L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/107.js#L272) · [Before (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/107.js#L272)

```diff
-         } = ww, mw = jw, fw = aw === qw && qw === Mw, Bw = lw((1 + mw[aw].bladeDamage) * (fw ? 1 + ew : 1)), zw = null !== (Uw = Pw.damageMultiplier) && void 0 !== Uw ? Uw : Bw, Yw = null !== (Fw = Pw.cooldownMultiplier) && void 0 !== Fw ? Fw : mw[Mw].handleCooldown, Sw = null != … [truncated]
+         } = OO, eO = IO, yO = ZO === RO && RO === jO, iO = UO((1 + eO[ZO].bladeDamage) * (yO ? 1 + gO : 1)), YO = null !== (MO = DO.damageMultiplier) && void 0 !== MO ? MO : iO, WO = null !== (TO = DO.cooldownMultiplier) && void 0 !== TO ? TO : eO[jO].handleCooldown, fO = null != … [truncated]
```

#### 14. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L278` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/107.js#L278) · [Before (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/107.js#L278)

```diff
-             null !== uw && (Pw[uw] = (null !== (Fw = Pw[uw]) && void 0 !== Fw ? Fw : 0) + Lw[pw], Uw[uw] = (null !== (Dw = Uw[uw]) && void 0 !== Dw ? Dw : 0) + 1)
+             null !== HO && (DO[HO] = (null !== (TO = DO[HO]) && void 0 !== TO ? TO : 0) + aO[uO], MO[HO] = (null !== (SO = MO[HO]) && void 0 !== SO ? SO : 0) + 1)
```

#### 15. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L281` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/107.js#L281) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/107.js#L281)

```diff
-             const ww = 3 === Uw[uw] ? tw : 2 === Uw[uw] ? Kw : 1;
+             const OO = 3 === MO[HO] ? LO : 2 === MO[HO] ? QO : 1;
```

#### 16. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L285` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/107.js#L285) · [Before (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/107.js#L285)

```diff
-         }(ww), Gw = null !== (gw = Pw.ability) && void 0 !== gw ? gw : null, vw = void 0 !== Pw.name, Cw = null !== (nw = Pw.name) && void 0 !== nw ? nw : fw ? `Pure ${aw} Sword` : `${mw[qw].epithet} ${aw} Sword`, yw = null !== (sw = Pw.lore) && void 0 !== sw ? sw : `Forged by th … [truncated]
+         }(OO), qO = null !== (XO = DO.ability) && void 0 !== XO ? XO : null, hO = void 0 !== DO.name, rO = null !== (wO = DO.name) && void 0 !== wO ? wO : yO ? `Pure ${ZO} Sword` : `${eO[RO].epithet} ${ZO} Sword`, cO = null !== (CO = DO.lore) && void 0 !== CO ? CO : `Forged by th … [truncated]
```

#### 17. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L294-L298` → after: `L294-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L294-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/107.js#L294-L298) · [Before (L294-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/107.js#L294-L298)

```diff
-         1 !== zw && Jw.push(`${Hw(zw-1)} damage`);
-         1 !== Yw && Jw.push(`${dw(1/Yw-1)} faster strikes`);
-         1 !== Sw && Jw.push(`${Hw(Sw-1)} knockback`);
-         iw > 0 && Jw.push(`+${iw} reach`);
-         kw > 0 && Jw.push(`${dw(kw)} less damage taken while held`);
+         1 !== YO && FO.push(`${AO(YO-1)} damage`);
+         1 !== WO && FO.push(`${sO(1/WO-1)} faster strikes`);
+         1 !== fO && FO.push(`${AO(fO-1)} knockback`);
+         NO > 0 && FO.push(`+${NO} reach`);
+         lO > 0 && FO.push(`${sO(lO)} less damage taken while held`);
```

#### 18. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L300-L301` → after: `L300-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L300-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/107.js#L300-L301) · [Before (L300-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/107.js#L300-L301)

```diff
-         for (const uw of Object.keys(xw)) Vw.push(`${Qw[uw].name}: ${Qw[uw].describe(xw[uw])}`);
-         null !== Gw && Vw.push(`${hw[Gw].name}: ${hw[Gw].description}`);
+         for (const HO of Object.keys(dO)) tO.push(`${zO[HO].name}: ${zO[HO].describe(dO[HO])}`);
+         null !== qO && tO.push(`${EO[qO].name}: ${EO[qO].description}`);
```

#### 19. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L322` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/107.js#L322) · [Before (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/107.js#L322)

```diff
-       }(Fw, null !== (Pw = Uw[Dw]) && void 0 !== Pw ? Pw : {});
+       }(TO, null !== (DO = MO[SO]) && void 0 !== DO ? DO : {});
```

#### 20. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L335-L339` → after: `L335-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L335-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/107.js#L335-L339) · [Before (L335-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/107.js#L335-L339)

```diff
-       return `${Math.round(100*ww)}%`
-     }
- 
-     function Hw(ww) {
-       return `${ww>=0?"+":""}${dw(ww)}`
+       return `${Math.round(100*OO)}%`
+     }
+ 
+     function AO(OO) {
+       return `${OO>=0?"+":""}${sO(OO)}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/108.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/108.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141)

#### 1. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/108.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/108.js#L4)

```diff
-   42635: (ww, Pw, Uw) => {
+   9768: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/108.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/108.js#L6-L7)

```diff
-       d: () => ow,
-       h: () => Dw,
+       e: () => kO,
```

#### 3. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L12` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/108.js#L10-L12) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/108.js#L12)

```diff
-       p: () => jw
+       m: () => QO,
+       p: () => HO,
+       q: () => IO
```

#### 4. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L18` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/108.js#L18) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/108.js#L18)

```diff
-       return `Car Dash ${ww} Silhouette`
+       return `Car Dash ${OO} Silhouette`
```

#### 5. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/108.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/108.js#L26)

```diff
-       return `INTERNAL_MESH_Dash ${ww.replace(/^Car Dash /,"")}`
+       return `INTERNAL_MESH_Dash ${OO.replace(/^Car Dash /,"")}`
```

#### 6. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/108.js#L31) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/108.js#L31)

```diff
-       return `Car Dash Driver ${ww}`
+       return `Car Dash Driver ${OO}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/109.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/109.js` (70 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df)

#### 1. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L4)

```diff
-   7573: (ww, Pw, Uw) => {
+   7545: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L6)

```diff
-       d: () => Kw
+       c: () => QO
```

#### 3. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L8-L11)

```diff
-     var Fw = Uw(18),
-       Dw = Uw(25),
-       uw = Uw(1632),
-       jw = Uw(1691);
+     var TO = MO(13),
+       SO = MO(18),
+       HO = MO(1609),
+       IO = MO(1687);
```

#### 4. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L16` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L16) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L16)

```diff
-       return "visible" === document.visibilityState && "inGame" === Fw.d.get("gameState") && (0, uw.A)()
+       return "visible" === document.visibilityState && "inGame" === TO.e.get("gameState") && (0, HO.t)()
```

#### 5. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L20) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L20)

```diff
-       (0, jw.n)() || function(ww, Pw, Uw) {
+       (0, IO.m)() || function(OO, DO, MO) {
```

#### 6. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L27) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L27)

```diff
-           ww(`saved for the player after ${pw/1e3} s of play`), (0, jw.A)(), Dw.l.Kt("chat", {
+           OO(`saved for the player after ${uO/1e3} s of play`), (0, IO.y)(), SO.k.kL("chat", {
```

#### 7. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L39` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L39) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L39)

```diff
-   44005: (ww, Pw, Uw) => {
+   44106: (OO, DO, MO) => {
```

#### 8. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L41) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L41)

```diff
-       c: () => Ew,
+       d: () => PO,
```

#### 9. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L43-L44` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L43-L44) · [Before (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L43-L44)

```diff
-       g: () => dw,
-       k: () => lw
+       i: () => sO,
+       l: () => UO
```

#### 10. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L46-L49` → after: `L46-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L46-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L46-L49) · [Before (L46-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L46-L49)

```diff
-     var Fw = Uw(7573),
-       Dw = Uw(12205),
-       uw = Uw(1691),
-       jw = Uw(7782);
+     var TO = MO(7545),
+       SO = MO(12702),
+       HO = MO(1687),
+       IO = MO(7740);
```

#### 11. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L62) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L62)

```diff
-       return ww === jw.Tb.Waiting ? 3e4 : 5e3
+       return OO === IO.Nb.Waiting ? 3e4 : 5e3
```

#### 12. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L130` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L130) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L130)

```diff
-         return "shown" === (null === Fw || void 0 === Fw ? void 0 : Fw.end) && Fw.endedAt >= Pw.since ? (this.staleChunks.delete(ww), void this.staleLine(`stale mesh (${ww}) fixed after ${ow(Uw-Pw.since)} s: job ${Fw.jobId} shown`)) : Pw.emptiedAt > 0 ? (this.staleChunks.delete(w … [truncated]
+         return "shown" === (null === TO || void 0 === TO ? void 0 : TO.end) && TO.endedAt >= DO.since ? (this.staleChunks.delete(OO), void this.staleLine(`stale mesh (${OO}) fixed after ${kO(MO-DO.since)} s: job ${TO.jobId} shown`)) : DO.emptiedAt > 0 ? (this.staleChunks.delete(O … [truncated]
```

#### 13. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L151` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L151) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L151)

```diff
-         return ` | audit: ${Pw.stale} stale, ${Pw.due} due of ${Pw.checked} chunks${Uw>0?`, ${Uw} stale unlisted`:""}${Fw}`
+         return ` | audit: ${DO.stale} stale, ${DO.due} due of ${DO.checked} chunks${MO>0?`, ${MO} stale unlisted`:""}${TO}`
```

#### 14. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L154-L155` → after: `L154-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L154-L155) · [Before (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L154-L155)

```diff
-         const Fw = Object.keys(pw).filter((ww => 0 !== (Pw.flags & jw.Tb[ww]))).map((ww => `, ${pw[ww]}`)),
-           Dw = Pw.shown < 0 ? "no mesh on screen" : `mesh on screen v${Pw.shown}`,
+         const TO = Object.keys(uO).filter((OO => 0 !== (DO.flags & IO.Nb[OO]))).map((OO => `, ${uO[OO]}`)),
+           SO = DO.shown < 0 ? "no mesh on screen" : `mesh on screen v${DO.shown}`,
```

#### 15. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L157-L159` → after: `L157-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L157-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L157-L159) · [Before (L157-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L157-L159)

```diff
-           Lw = ww => `${ow(Uw-ww)} s ago`,
-           Kw = void 0 === uw ? "no job seen" : `last job ${uw.jobId} sent ${Lw(uw.sentAt)}` + (uw.receivedAt > 0 ? `, back ${Lw(uw.receivedAt)}` : ", not back") + (null !== uw.end ? `, ${uw.end} ${Lw(uw.endedAt)}` : "");
-         return `stale mesh (${ww}) for ${ow(Uw-Pw.since)} s: voxels v${Pw.version}, ${Dw}${Fw.join("")} | ${Kw}`
+           aO = OO => `${kO(MO-OO)} s ago`,
+           QO = void 0 === HO ? "no job seen" : `last job ${HO.jobId} sent ${aO(HO.sentAt)}` + (HO.receivedAt > 0 ? `, back ${aO(HO.receivedAt)}` : ", not back") + (null !== HO.end ? `, ${HO.end} ${aO(HO.endedAt)}` : "");
+         return `stale mesh (${OO}) for ${kO(MO-DO.since)} s: voxels v${DO.version}, ${SO}${TO.join("")} | ${QO}`
```

#### 16. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L172` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L172) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L172)

```diff
-       return `${ww},${Pw},${Uw}`
+       return `${OO},${DO},${MO}`
```

#### 17. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L176` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L176) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L176)

```diff
-         this.remote = (0, uw.n)(), this.summaryMs = this.remote ? 6e4 : 1e3, this.outlierMs = this.remote ? 1e3 : 100, this.staleMeshes = new Kw((ww => {
+         this.remote = (0, HO.m)(), this.summaryMs = this.remote ? 6e4 : 1e3, this.outlierMs = this.remote ? 1e3 : 100, this.staleMeshes = new QO((OO => {
```

#### 18. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L182` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L182) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L182)

```diff
-         const Fw = null !== (Uw = this.pending.get(ww)) && void 0 !== Uw ? Uw : [];
+         const TO = null !== (MO = this.pending.get(OO)) && void 0 !== MO ? MO : [];
```

#### 19. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L201` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L201) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L201)

```diff
-         for (const ow of null !== (pw = this.pending.get(ww)) && void 0 !== pw ? pw : []) {
+         for (const kO of null !== (uO = this.pending.get(OO)) && void 0 !== uO ? uO : []) {
```

#### 20. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L216` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L216) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L216)

```diff
-         for (const uw of null !== (Dw = this.pending.get(ww)) && void 0 !== Dw ? Dw : []) {
+         for (const HO of null !== (SO = this.pending.get(OO)) && void 0 !== SO ? SO : []) {
```

#### 21. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L246` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L246) · [Before (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L246)

```diff
-         this.staleMeshes.recordsLost(), this.line(`${ww} core records lost to a full log`)
+         this.staleMeshes.recordsLost(), this.line(`${OO} core records lost to a full log`)
```

#### 22. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L250` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L250) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L250)

```diff
-           if (200 === Qw && (Qw++, (0, uw.i)("remesh", "line cap (200) reached: no more remesh lines this page")), Qw > 200) return;
+           if (200 === zO && (zO++, (0, HO.f)("remesh", "line cap (200) reached: no more remesh lines this page")), zO > 200) return;
```

#### 23. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L252` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L252) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L252)

```diff
-         }(0, uw.i)("remesh", ww)
+         }(0, HO.f)("remesh", OO)
```

#### 24. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L274` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L274) · [Before (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L274)

```diff
-         if (this.edits[this.nextEdit] = Dw, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(Dw.totalMs), this.Wt(1), Dw.totalMs < this.outlierMs || ++this.outliers > 5) return;
+         if (this.edits[this.nextEdit] = SO, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(SO.totalMs), this.xL(1), SO.totalMs < this.outlierMs || ++this.outliers > 5) return;
```

#### 25. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L276` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L276) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L276)

```diff
-         this.line(`slow edit (${ww}) shown in ${uw(Dw.totalMs)} ms: slot ${uw(Dw.slotMs)}, worker ${uw(Dw.workerMs)} (${Dw.ahead} ahead, ${Dw.inFlight}/${Dw.capacity} in flight; job ${uw(Dw.jobMs)}), apply ${uw(Dw.applyMs)}`)
+         this.line(`slow edit (${OO}) shown in ${HO(SO.totalMs)} ms: slot ${HO(SO.slotMs)}, worker ${HO(SO.workerMs)} (${SO.ahead} ahead, ${SO.inFlight}/${SO.capacity} in flight; job ${HO(SO.jobMs)}), apply ${HO(SO.applyMs)}`)
```

#### 26. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L282` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L282) · [Before (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L282)

```diff
-           this.gaveUp += Fw.length - Pw.length, this.Wt(Fw.length - Pw.length), Pw.length > 0 ? this.pending.set(Uw, Pw) : this.pending.delete(Uw)
+           this.gaveUp += TO.length - DO.length, this.xL(TO.length - DO.length), DO.length > 0 ? this.pending.set(MO, DO) : this.pending.delete(MO)
```

#### 27. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L289` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L289) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L289)

```diff
-           this.line(`${Math.round(this.frames/Pw)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,Dw.e)(Uw,.5))} max ${Math.round((0,Dw.e)(Uw,1)) … [truncated]
+           this.line(`${Math.round(this.frames/DO)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,SO.f)(MO,.5))} max ${Math.round((0,SO.f)(MO,1)) … [truncated]
```

#### 28. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L296) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L296)

```diff
-           return `${ww}: p50 ${Math.round((0,Dw.e)(Pw,.5))} p90 ${Math.round((0,Dw.e)(Pw,.9))} max ${Math.round((0,Dw.e)(Pw,1))}`
+           return `${OO}: p50 ${Math.round((0,SO.f)(DO,.5))} p90 ${Math.round((0,SO.f)(DO,.9))} max ${Math.round((0,SO.f)(DO,1))}`
```

#### 29. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L318` → after: `L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L318) · [Before (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L318)

```diff
-       return Ww = ww, (0, uw.n)() || ((0, uw.h)("remesh", (() => ww.dump())), (0, uw.c)("remeshStats", (() => {
+       return pO = OO, (0, HO.m)() || ((0, HO.e)("remesh", (() => OO.dump())), (0, HO.b)("remeshStats", (() => {
```

#### 30. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L320` → after: `L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L320) · [Before (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L320)

```diff
-       })), sw || (sw = !0, (0, Fw.d)((Pw => {
+       })), CO || (CO = !0, (0, TO.c)((DO => {
```

#### 31. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L330` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L330) · [Before (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L330)

```diff
-   44015: (ww, Pw, Uw) => {
+   44118: (OO, DO, MO) => {
```

#### 32. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L333-L334` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L333) · [Before (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L333-L334)

```diff
-       g: () => Sw,
-       i: () => Mw,
+       f: () => fO,
```

#### 33. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L336-L338` → after: `L335-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L335-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L335-L338) · [Before (L336-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L336-L338)

```diff
-       l: () => Gw,
-       o: () => vw,
-       q: () => qw
+       m: () => NO,
+       p: () => qO,
+       s: () => hO,
+       w: () => RO
```

#### 34. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L340-L342` → after: `L340-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L340-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L340-L342) · [Before (L340-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L340-L342)

```diff
-     var Fw = Uw(44019),
-       Dw = Uw(55),
-       uw = Uw(3);
+     var TO = MO(44124),
+       SO = MO(42),
+       HO = MO(6);
```

#### 35. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L359` → after: `L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L359) · [Before (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L359)

```diff
-       return -1 === Pw ? ww : "abcdefghijklmnopqrstuvwxyz" [Pw]
+       return -1 === DO ? OO : "abcdefghijklmnopqrstuvwxyz" [DO]
```

#### 36. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L391` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L391) · [Before (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L391)

```diff
-       return ew(Fw, 0, Fw.length, pw) ? Dw + uw : Dw + (Qw ? function(ww) {
+       return gO(TO, 0, TO.length, uO) ? SO + HO : SO + (zO ? function(OO) {
```

#### 37. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L403` → after: `L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L403) · [Before (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L403)

```diff
-         for (let pw = Pw - Uw === 2 && ew(ww, Fw, Uw - 1, Kw) && -1 !== Dw ? Dw : Fw; pw < Pw; pw++) jw += ww[pw];
+         for (let uO = DO - MO === 2 && gO(OO, TO, MO - 1, QO) && -1 !== SO ? SO : TO; uO < DO; uO++) IO += OO[uO];
```

#### 38. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L453` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L453) · [Before (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L453)

```diff
-         const Uw = (0, uw.m)(uw.R, Aw, [lw(ww, Pw)]);
+         const MO = (0, HO.o)(HO.X, KO, [UO(OO, DO)]);
```

#### 39. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L462` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L462) · [Before (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L462)

```diff
-       const Fw = (0, uw.m)(uw.R, nw, [lw(ww, Pw)]),
+       const TO = (0, HO.o)(HO.X, wO, [UO(OO, DO)]),
```

#### 40. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L480` → after: `L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L480) · [Before (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L480)

```diff
-       return (0, Fw.B)(mw(ww, Pw))
+       return (0, TO.t)(eO(OO, DO))
```

#### 41. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L484` → after: `L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L484) · [Before (L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L484)

```diff
-       const uw = (0, Dw.f)(ww);
+       const HO = (0, SO.e)(OO);
```

#### 42. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L487` → after: `L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L487) · [Before (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L487)

```diff
-       return (0, Fw.h)(mw(uw, pw < Uw ? Pw[pw] : null))
+       return (0, TO.g)(eO(HO, uO < MO ? DO[uO] : null))
```

#### 43. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L497` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L497) · [Before (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L497)

```diff
-         Kw = (0, uw.m)(uw.R, Fw, [ww]);
+         QO = (0, HO.o)(HO.X, TO, [OO]);
```

#### 44. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L499` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L499) · [Before (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L499)

```diff
-         const Uw = (0, uw.m)(uw.R, Dw, [Kw[0]]),
+         const MO = (0, HO.o)(HO.X, SO, [QO[0]]),
```

#### 45. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L504-L506` → after: `L504-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L504-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L504-L506) · [Before (L504-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L504-L506)

```diff
-             Pw = (0, uw.m)(uw.R, hw, [Kw[0]]),
-             Fw = null !== (0, uw.m)(uw.R, Ew, [ww]) ? ww : null === Pw ? null : Pw[1],
-             Dw = null === Fw ? null : (0, uw.m)(uw.R, pw, [Fw]);
+             DO = (0, HO.o)(HO.X, EO, [QO[0]]),
+             TO = null !== (0, HO.o)(HO.X, PO, [OO]) ? OO : null === DO ? null : DO[1],
+             SO = null === TO ? null : (0, HO.o)(HO.X, uO, [TO]);
```

#### 46. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L509` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L509) · [Before (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L509)

```diff
-         null !== Uw && (null === ow ? ow = Uw[0] : null === Lw && Uw[0] !== ow && (Lw = dw(Kw[0], Uw))), Kw = (0, uw.m)(uw.R, Fw, [ww])
+         null !== MO && (null === kO ? kO = MO[0] : null === aO && MO[0] !== kO && (aO = sO(QO[0], MO))), QO = (0, HO.o)(HO.X, TO, [OO])
```

#### 47. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L511` → after: `L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L511) · [Before (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L511)

```diff
-       return null !== (Uw = Lw) && void 0 !== Uw ? Uw : null === ow ? "none" : "own"
+       return null !== (MO = aO) && void 0 !== MO ? MO : null === kO ? "none" : "own"
```

#### 48. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L516-L517` → after: `L516-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L516-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L516-L517) · [Before (L516-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L516-L517)

```diff
-       const Uw = (0, uw.m)(uw.R, fw, [Pw]);
-       return null === Uw ? ww : ww + ":" + Uw[1] + ":" + Uw[2]
+       const MO = (0, HO.o)(HO.X, yO, [DO]);
+       return null === MO ? OO : OO + ":" + MO[1] + ":" + MO[2]
```

#### 49. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L526` → after: `L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L526) · [Before (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L526)

```diff
-         ow = (0, uw.m)(uw.R, Pw, [ww]);
+         kO = (0, HO.o)(HO.X, DO, [OO]);
```

#### 50. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L528-L530` → after: `L528-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L528-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L528-L530) · [Before (L528-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L528-L530)

```diff
-         const Lw = (0, uw.m)(uw.R, Uw, [ow[0]]),
-           Kw = null === Lw ? (0, uw.m)(uw.R, hw, [ow[0]]) : null,
-           tw = null !== Kw && null !== (0, uw.m)(uw.R, Ew, [Kw[1]]) && 0 !== jw(Kw[1], "wasm:") ? Kw[1] : null;
+         const aO = (0, HO.o)(HO.X, MO, [kO[0]]),
+           QO = null === aO ? (0, HO.o)(HO.X, EO, [kO[0]]) : null,
+           LO = null !== QO && null !== (0, HO.o)(HO.X, PO, [QO[1]]) && 0 !== IO(QO[1], "wasm:") ? QO[1] : null;
```

#### 51. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L557` → after: `L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L557) · [Before (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L557)

```diff
-         ow = (0, uw.m)(uw.R, Pw, [ww])
+         kO = (0, HO.o)(HO.X, DO, [OO])
```

#### 52. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L567` → after: `L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L567) · [Before (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L567)

```diff
-       return (0, Fw.g)(Qw(zw(ww).reader, ww))
+       return (0, TO.e)(zO(YO(OO).reader, OO))
```

#### 53. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L571` → after: `L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L571) · [Before (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L571)

```diff
-       return (0, Fw.f)(Cw(Pw), zw(ww).frame)
+       return (0, TO.d)(rO(DO), YO(OO).frame)
```

#### 54. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L578` → after: `L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L578) · [Before (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L578)

```diff
-       return (0, Fw.j)(Uw, Pw)
+       return (0, TO.h)(MO, DO)
```

#### 55. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L590` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L590) · [Before (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L590)

```diff
-           if (1 === Uw && null !== (0, uw.m)(uw.R, kw, [pw])) {
+           if (1 === MO && null !== (0, HO.o)(HO.X, lO, [uO])) {
```

#### 56. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L600` → after: `L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L600) · [Before (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L600)

```diff
-       return (0, Fw.w)(Qw(zw(Pw).reader, Pw))
+       return (0, TO.r)(zO(YO(DO).reader, DO))
```

#### 57. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L604` → after: `L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L604) · [Before (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L604)

```diff
-       return (0, Fw.s)(Cw(Pw), zw(xw(ww)).frame)
+       return (0, TO.p)(rO(DO), YO(dO(OO)).frame)
```

#### 58. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L611` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L611) · [Before (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L611)

```diff
-       for (let Dw = 0; Dw <= Uw; Dw++) Pw ^= Dw === Uw ? ww.length : (0, uw.m)(uw.ab, ww, [Dw]), Pw = Pw + (Pw << 1) + (Pw << 4) + (Pw << 7) + (Pw << 8) + (Pw << 24) >>> 0;
+       for (let SO = 0; SO <= MO; SO++) DO ^= SO === MO ? OO.length : (0, HO.o)(HO.ib, OO, [SO]), DO = DO + (DO << 1) + (DO << 4) + (DO << 7) + (DO << 8) + (DO << 24) >>> 0;
```

#### 59. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L617` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L617) · [Before (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L617)

```diff
-   44019: (ww, Pw, Uw) => {
+   44124: (OO, DO, MO) => {
```

#### 60. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L625` → after: `L623-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L623-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L623-L624) · [Before (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L625)

```diff
-       f: () => mw,
+       d: () => eO,
+       e: () => RO,
```

#### 61. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L628-L629` → after: `L627-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L627-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L627-L628) · [Before (L628-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L628-L629)

```diff
-       j: () => Yw,
-       k: () => pw,
+       i: () => uO,
+       l: () => IO,
```

#### 62. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L631` → after: `L630-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L630-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L630-L631) · [Before (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L631)

```diff
-       q: () => uw,
+       p: () => yO,
+       r: () => jO,
```

#### 63. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L633-L634` → after: `L633-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L633-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L633-L634) · [Before (L633-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L633-L634)

```diff
-       w: () => Mw,
-       x: () => ow
+       t: () => wO,
+       v: () => XO
```

#### 64. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L658` → after: `L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L658) · [Before (L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L658)

```diff
-       return `~${function(ww){return ww.length<2?ww:":"===ww[1]?ww[0]:ww[0]+ww[1]}(Pw)}~${ww}`
+       return `~${function(OO){return OO.length<2?OO:":"===OO[1]?OO[0]:OO[0]+OO[1]}(DO)}~${OO}`
```

#### 65. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L727` → after: `L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L727) · [Before (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L727)

```diff
-       if (Dw <= Pw) return `t ${ww}`;
+       if (SO <= DO) return `t ${OO}`;
```

#### 66. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L779` → after: `L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L779) · [Before (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L779)

```diff
-   43962: ww => {
+   44073: OO => {
```

#### 67. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L782` → after: `L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L782) · [Before (L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L782)

```diff
-   43940: ww => {
+   44056: OO => {
```

#### 68. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L785` → after: `L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L785) · [Before (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L785)

```diff
-   43948: ww => {
+   44062: OO => {
```

#### 69. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L788` → after: `L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L788) · [Before (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L788)

```diff
-   43934: ww => {
+   44050: OO => {
```

#### 70. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L791` → after: `L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/109.js#L791) · [Before (L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/109.js#L791)

```diff
-   43956: ww => {
+   44070: OO => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/110.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/110.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a)

#### 1. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/110.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/110.js#L4)

```diff
-   7592: (ww, Pw, Uw) => {
+   7561: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/110.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/110.js#L6-L7)

```diff
-       c: () => ZU,
-       d: () => PU,
+       b: () => PM,
```

#### 3. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L9` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/110.js#L8-L10) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/110.js#L9)

```diff
-       i: () => SP,
+       j: () => bD,
+       k: () => WD,
+       l: () => EM,
```

#### 4. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L11-L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/110.js#L12) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/110.js#L11-L12)

```diff
-       n: () => hU,
-       o: () => yP
+       q: () => rD
```

#### 5. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L14` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/110.js#L14) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/110.js#L14)

```diff
-     var Fw = Uw(3392);
+     var TO = MO(3330);
```

#### 6. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L53` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/110.js#L53) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/110.js#L53)

```diff
-       return ww === `function ${Pw}() { [native code] }` || ww === `function ${Pw}() {\n    [native code]\n}`
+       return OO === `function ${DO}() { [native code] }` || OO === `function ${DO}() {\n    [native code]\n}`
```

#### 7. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L107` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/110.js#L107) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/110.js#L107)

```diff
-       Yw = ww >= 3 ? zw : jw, Bw = ww % 3
+       WO = OO >= 3 ? YO : IO, iO = OO % 3
```

#### 8. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L130-L131` → after: `L130-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L130-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/110.js#L130-L131) · [Before (L130-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/110.js#L130-L131)

```diff
-         Fw = Uw.length > Xw ? Xw : Uw.length,
-         Dw = `#${function(ww,Pw){const Uw=Yw(Cw,Vw,[Pw]);if(null===Uw)return"s";const Fw=Uw[1];if("ProxyObject"===Fw)return"p";if(""!==Fw)return Yw(Rw,Fw,["bound "])?"b":"n";try{const Pw=Gw(ww,"name"),Uw=void 0!==Pw&&Yw(vw,Pw,["value"])?Pw.value:void 0;return"string"===typeof Uw& … [truncated]
+         TO = MO.length > VO ? VO : MO.length,
+         SO = `#${function(OO,DO){const MO=WO(rO,tO,[DO]);if(null===MO)return"s";const TO=MO[1];if("ProxyObject"===TO)return"p";if(""!==TO)return WO(JO,TO,["bound "])?"b":"n";try{const DO=qO(OO,"name"),MO=void 0!==DO&&WO(hO,DO,["value"])?DO.value:void 0;return"string"===typeof MO& … [truncated]
```

#### 9. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L134-L137` → after: `L134-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L134-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/110.js#L134-L137) · [Before (L134-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/110.js#L134-L137)

```diff
-     var PP = Uw(3406);
- 
-     function UP(ww, Pw) {
-       return "load" === Pw ? `wb:${ww}` : `wb:${ww}:${Pw}`
+     var OD = MO(3353);
+ 
+     function DD(OO, DO) {
+       return "load" === DO ? `wb:${OO}` : `wb:${OO}:${DO}`
```

#### 10. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/110.js#L177) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/110.js#L177)

```diff
-         native: new RegExp(`^function (get )?${Uw}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
+         native: new RegExp(`^function (get )?${MO}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
```

#### 11. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L293` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/110.js#L293) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/110.js#L293)

```diff
-         return wU(Uw, ww) ? kP(ww, !0) : `${kP(ww,!1)}${wP(Uw??Pw)}`
+         return nD(MO, OO) ? ND(OO, !0) : `${ND(OO,!1)}${nO(MO??DO)}`
```

#### 12. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L295` → after: `L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/110.js#L295) · [Before (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/110.js#L295)

```diff
-         return `${kP(ww,!1)}${wP(void 0)}`
+         return `${ND(OO,!1)}${nO(void 0)}`
```

#### 13. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L304` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/110.js#L304) · [Before (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/110.js#L304)

```diff
-       return `wh:${Uw}${Pw?"-dbg":""}:${Fw}`
+       return `wh:${MO}${DO?"-dbg":""}:${TO}`
```

#### 14. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L323` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/110.js#L323) · [Before (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/110.js#L323)

```diff
-       return new Set(HP.filter((Pw => Pw.tier === ww)).map((ww => `wh:${ww.code}`)))
+       return new Set(sD.filter((DO => DO.tier === OO)).map((OO => `wh:${OO.code}`)))
```

#### 15. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L327` → after: `L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/110.js#L327) · [Before (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/110.js#L327)

```diff
-       JP = new Set(PP.b),
+       FD = new Set(OD.c),
```

#### 16. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L417` → after: `L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/110.js#L417) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/110.js#L417)

```diff
-       const Pw = `wh:${ww.code}`;
+       const DO = `wh:${OO.code}`;
```

#### 17. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L420` → after: `L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/110.js#L420) · [Before (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/110.js#L420)

```diff
-         return `${Pw}${wP(eU(ww))}`
+         return `${DO}${nO(LM(OO))}`
```

#### 18. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L422` → after: `L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/110.js#L422) · [Before (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/110.js#L422)

```diff
-         return `${Pw}${wP(void 0)}`
+         return `${DO}${nO(void 0)}`
```

#### 19. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L436` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/110.js#L436) · [Before (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/110.js#L436)

```diff
-         return null === Pw ? ww : Pw[1]
+         return null === DO ? OO : DO[1]
```

#### 20. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L460` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/110.js#L460) · [Before (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/110.js#L460)

```diff
-             Pw((0, PP.k)());
+             DO((0, OD.m)());
```

#### 21. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L487` → after: `L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/110.js#L487) · [Before (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/110.js#L487)

```diff
-       const Pw = (0, Fw.p)();
+       const DO = (0, TO.q)();
```

#### 22. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L498` → after: `L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/110.js#L498) · [Before (L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/110.js#L498)

```diff
-       }(ww) : `wn:${Pw}`
+       }(OO) : `wn:${DO}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/111.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/111.js` (275 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4)

#### 1. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2)

```diff
- export const ids = [111, 286, 287];
+ export const ids = [111, 289, 290];
```

#### 2. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L4)

```diff
-   38678: (ww, Pw, Uw) => {
+   38948: (OO, DO, MO) => {
```

#### 3. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L8-L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L8-L9)

```diff
-       l: () => pw,
-       m: () => uw
+       j: () => HO
```

#### 4. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L11-L12` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L11-L12) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L11-L12)

```diff
-     var Fw = Uw(472),
-       Dw = Uw(38686);
+     var TO = MO(390),
+       SO = MO(38950);
```

#### 5. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L20) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L20)

```diff
-       return null !== (Uw = null === Pw || void 0 === Pw || null === (Fw = Pw[ww]) || void 0 === Fw ? void 0 : Fw.icon) && void 0 !== Uw ? Uw : `${ww} Enchantment`
+       return null !== (MO = null === DO || void 0 === DO || null === (TO = DO[OO]) || void 0 === TO ? void 0 : TO.icon) && void 0 !== MO ? MO : `${OO} Enchantment`
```

#### 6. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L25` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L25) · [Before (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L25)

```diff
-       return `${ww}\xa0${null!==(Uw=(0,Fw.I)(Pw))&&void 0!==Uw?Uw:Pw}`
+       return `${OO}\xa0${null!==(MO=(0,TO.R)(DO))&&void 0!==MO?MO:DO}`
```

#### 7. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L30)

```diff
-         Lw = (0, Fw.Ab)(ww);
+         aO = (0, TO.zb)(OO);
```

#### 8. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L38) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L38)

```diff
-         str: `${pw(Fw,Dw)}\n`
+         str: `${uO(TO,SO)}\n`
```

#### 9. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L46` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L46) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L46)

```diff
-           Pw = null !== (Kw = null === Uw || void 0 === Uw || null === (tw = Uw[Fw]) || void 0 === tw ? void 0 : tw.description) && void 0 !== Kw ? Kw : (0, Dw.f)(Fw);
+           DO = null !== (QO = null === MO || void 0 === MO || null === (LO = MO[TO]) || void 0 === LO ? void 0 : LO.description) && void 0 !== QO ? QO : (0, SO.i)(TO);
```

#### 10. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L67` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L67) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L67)

```diff
-   38692: (ww, Pw, Uw) => {
+   39030: (OO, DO, MO) => {
```

#### 11. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L69-L71` → after: `L69-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L69-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L69-L71) · [Before (L69-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L69-L71)

```diff
-       b: () => ew,
-       d: () => aw,
-       f: () => nw,
+       c: () => EO,
+       e: () => QO,
+       h: () => LO,
```

#### 12. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L77-L78` → after: `L143-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L143-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L143-L146) · [Before (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L77-L78)

```diff
-       t: () => tw,
-       v: () => hw
+       r: () => PO,
+       u: () => pO,
+       x: () => LO,
+       z: () => EO
```

#### 13. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L80-L86` → after: `L148-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L148-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L148-L154) · [Before (L80-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L80-L86)

```diff
-     var Fw = Uw(785),
-       Dw = Uw(459),
-       uw = Uw(797),
-       jw = Uw(472),
-       pw = Uw(4e3),
-       ow = Uw(38694),
-       Lw = Uw(38678);
+     var TO = MO(664),
+       SO = MO(383),
+       HO = MO(675),
+       IO = MO(390),
+       uO = MO(3901),
+       kO = MO(38963),
+       aO = MO(38948);
```

#### 14. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L95` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L163) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L95)

```diff
-       return Pw < Fw.length ? null !== (uw = Fw[Pw]) && void 0 !== uw ? uw : null : null !== (Uw = Dw[Pw - Fw.length]) && void 0 !== Uw ? Uw : null
+       return DO < TO.length ? null !== (HO = TO[DO]) && void 0 !== HO ? HO : null : null !== (MO = SO[DO - TO.length]) && void 0 !== MO ? MO : null
```

#### 15. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L101-L102` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L169-L170) · [Before (L101-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L101-L102)

```diff
-       if (Pw >= uw || !ww.chest) return [0, uw - Fw.b.length];
-       const [jw, pw] = null !== (Uw = null === (Dw = (0, ow.c)(ww.chest.type)) || void 0 === Dw ? void 0 : Dw.quickMoveRange) && void 0 !== Uw ? Uw : [0, ww.chest.numSlots];
+       if (DO >= HO || !OO.chest) return [0, HO - TO.e.length];
+       const [IO, uO] = null !== (MO = null === (SO = (0, kO.c)(OO.chest.type)) || void 0 === SO ? void 0 : SO.quickMoveRange) && void 0 !== MO ? MO : [0, OO.chest.numSlots];
```

#### 16. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L108` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L176) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L108)

```diff
-       return null !== (Pw = ww.amount) && void 0 !== Pw ? Pw : 0
+       return null !== (DO = OO.amount) && void 0 !== DO ? DO : 0
```

#### 17. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L128` → after: `L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L196) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L128)

```diff
-       return (0, uw.C)(Fw) ? "string" !== typeof Pw ? "" : (!Zw.has(Pw) && Zw.size < gw && (Zw.add(Pw), console.warn(`No item called "${Pw}", so its hover shows the name as given`)), Pw) : Fw
+       return (0, HO.B)(TO) ? "string" !== typeof DO ? "" : (!xO.has(DO) && xO.size < XO && (xO.add(DO), console.warn(`No item called "${DO}", so its hover shows the name as given`)), DO) : TO
```

#### 18. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L134-L135` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L202-L203) · [Before (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L134-L135)

```diff
-         dw = null !== (Fw = null === (ow = Pw[ww.name]) || void 0 === ow ? void 0 : ow.rootName) && void 0 !== Fw ? Fw : ww.name,
-         Hw = null !== (Kw = null !== (tw = lw.customDisplayName) && void 0 !== tw ? tw : null === (ew = Pw[ww.name]) || void 0 === ew ? void 0 : ew.displayName) && void 0 !== Kw ? Kw : Ww(Pw, dw);
+         sO = null !== (TO = null === (kO = DO[OO.name]) || void 0 === kO ? void 0 : kO.rootName) && void 0 !== TO ? TO : OO.name,
+         AO = null !== (QO = null !== (LO = UO.customDisplayName) && void 0 !== LO ? LO : null === (gO = DO[OO.name]) || void 0 === gO ? void 0 : gO.displayName) && void 0 !== QO ? QO : pO(DO, sO);
```

#### 19. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L138-L139` → after: `L206-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L206-L207) · [Before (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L138-L139)

```diff
-       Mw && (qw = (0, jw.Ab)(Hw, {
-         colour: jw.tb[Mw]
+       jO && (RO = (0, IO.zb)(AO, {
+         colour: IO.sb[jO]
```

#### 20. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L144-L145` → after: `L212-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L212-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L212-L213) · [Before (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L144-L145)

```diff
-         const Fw = (0, Dw.xc)(ww);
-         return Fw.every((ww => "string" === typeof ww)) ? ww : Fw.map((ww => "string" === typeof ww ? ww : {
+         const TO = (0, SO.zc)(OO);
+         return TO.every((OO => "string" === typeof OO)) ? OO : TO.map((OO => "string" === typeof OO ? OO : {
```

#### 21. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L151` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L219) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L151)

```diff
-       }(lw.customDescription, lw)) && void 0 !== Zw ? Zw : null === (gw = Pw[ww.name]) || void 0 === gw ? void 0 : gw.description) && void 0 !== Ew ? Ew : null === (nw = Pw[dw]) || void 0 === nw ? void 0 : nw.description) && void 0 !== hw ? hw : "";
+       }(UO.customDescription, UO)) && void 0 !== xO ? xO : null === (XO = DO[OO.name]) || void 0 === XO ? void 0 : XO.description) && void 0 !== PO ? PO : null === (wO = DO[sO]) || void 0 === wO ? void 0 : wO.description) && void 0 !== EO ? EO : "";
```

#### 22. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L153-L154` → after: `L221-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L221-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L221-L222) · [Before (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L153-L154)

```diff
-       if (null !== (sw = lw.customAttributes) && void 0 !== sw && sw.enchantments) fw = (0, Lw.e)(mw, lw.customAttributes.enchantments, lw.customAttributes.enchantmentData);
-       else if (Uw[dw]) fw = (0, jw.Ab)(mw), fw.push({
+       if (null !== (CO = UO.customAttributes) && void 0 !== CO && CO.enchantments) yO = (0, aO.d)(eO, UO.customAttributes.enchantments, UO.customAttributes.enchantmentData);
+       else if (MO[sO]) yO = (0, IO.zb)(eO), yO.push({
```

#### 23. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L168` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L236) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L168)

```diff
-         if (fw = [], (0, uw.C)(lw.customAttributes.health) || (fw.push({
+         if (yO = [], (0, HO.B)(UO.customAttributes.health) || (yO.push({
```

#### 24. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L179` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L247) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L179)

```diff
-           }), (0, uw.C)(ww.maxHealth) || (fw.push({
+           }), (0, HO.B)(OO.maxHealth) || (yO.push({
```

#### 25. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L183` → after: `L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L251) · [Before (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L183)

```diff
-           }))), !(0, uw.C)(ww.attackDamage) && ww.attackDamage > 0 && (fw.push({
+           }))), !(0, HO.B)(OO.attackDamage) && OO.attackDamage > 0 && (yO.push({
```

#### 26. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L194` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L262) · [Before (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L194)

```diff
-           })), !(0, uw.C)(ww.secondaryAttackDamage) && ww.secondaryAttackDamage > 0 && (fw.push({
+           })), !(0, HO.B)(OO.secondaryAttackDamage) && OO.secondaryAttackDamage > 0 && (yO.push({
```

#### 27. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L205` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L273) · [Before (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L205)

```diff
-           })), (0, uw.C)(ww.baseRunningSpeed) || (fw.push({
+           })), (0, HO.B)(OO.baseRunningSpeed) || (yO.push({
```

#### 28. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L225` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L293) · [Before (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L225)

```diff
-           icon: null !== (Yw = null === (Sw = ww.tameInfo) || void 0 === Sw ? void 0 : Sw.saddleItemName) && void 0 !== Yw ? Yw : "Saddle",
+           icon: null !== (WO = null === (fO = OO.tameInfo) || void 0 === fO ? void 0 : fO.saddleItemName) && void 0 !== WO ? WO : "Saddle",
```

#### 29. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L235` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L303) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L235)

```diff
-           const Pw = pw.c.getIconsFromFriendshipPoints(ww.petInfo.friendshipPoints);
+           const DO = uO.b.getIconsFromFriendshipPoints(OO.petInfo.friendshipPoints);
```

#### 30. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L245-L246` → after: `L313-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L313-L314) · [Before (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L245-L246)

```diff
-           const Uw = pw.c.getMobHungerLevel(ww.petInfo.lastFedAt);
-           for (const ww of pw.c.hungerLevelIcons[Uw]) fw.push({
+           const MO = uO.b.getMobHungerLevel(OO.petInfo.lastFedAt);
+           for (const OO of uO.b.hungerLevelIcons[MO]) yO.push({
```

#### 31. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L255` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L323) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L255)

```diff
-             str: pw.c.hungerLevelTranslations[Uw],
+             str: uO.b.hungerLevelTranslations[MO],
```

#### 32. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L263` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L331) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L263)

```diff
-           let Pw = null !== (iw = ww.tameInfo.likedFoods) && void 0 !== iw ? iw : [];
+           let DO = null !== (NO = OO.tameInfo.likedFoods) && void 0 !== NO ? NO : [];
```

#### 33. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L270` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L338) · [Before (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L270)

```diff
-               color: pw.c.feedTextColours[pw.c.MobFoodType.Superliked]
+               color: uO.b.feedTextColours[uO.b.MobFoodType.Superliked]
```

#### 34. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L290` → after: `L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L358) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L290)

```diff
-               color: pw.c.feedTextColours[pw.c.MobFoodType.Liked]
+               color: uO.b.feedTextColours[uO.b.MobFoodType.Liked]
```

#### 35. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L307` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L375) · [Before (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L307)

```diff
-               color: pw.c.feedTextColours[pw.c.MobFoodType.Neutral]
+               color: uO.b.feedTextColours[uO.b.MobFoodType.Neutral]
```

#### 36. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L312` → after: `L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L380) · [Before (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L312)

```diff
-           for (const Uw of null !== (xw = ww.tameInfo.neutralFoods) && void 0 !== xw ? xw : []) {
+           for (const MO of null !== (dO = OO.tameInfo.neutralFoods) && void 0 !== dO ? dO : []) {
```

#### 37. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L327` → after: `L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L395) · [Before (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L327)

```diff
-               color: pw.c.feedTextColours[pw.c.MobFoodType.Disliked]
+               color: uO.b.feedTextColours[uO.b.MobFoodType.Disliked]
```

#### 38. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L332` → after: `L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L400) · [Before (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L332)

```diff
-           for (const Uw of null !== (Gw = ww.tameInfo.dislikedFoods) && void 0 !== Gw ? Gw : []) {
+           for (const MO of null !== (qO = OO.tameInfo.dislikedFoods) && void 0 !== qO ? qO : []) {
```

#### 39. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L342` → after: `L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L410) · [Before (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L342)

```diff
-         fw.length > 0 ? (fw.shift(), fw.unshift(...(0, jw.Ab)(mw))) : fw = (0, jw.Ab)(mw)
+         yO.length > 0 ? (yO.shift(), yO.unshift(...(0, IO.zb)(eO))) : yO = (0, IO.zb)(eO)
```

#### 40. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L359-L360` → after: `L427-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L427-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L427-L428) · [Before (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L359-L360)

```diff
-         const ww = null !== (ow = null === (Lw = Dw.attributes.customAttributes) || void 0 === Lw ? void 0 : Lw.enchantmentTier) && void 0 !== ow ? ow : "Tier 0",
-           Pw = null !== (tw = null === (ew = uw.attributes.customAttributes) || void 0 === ew ? void 0 : ew.enchantmentTier) && void 0 !== tw ? tw : "Tier 0";
+         const OO = null !== (kO = null === (aO = SO.attributes.customAttributes) || void 0 === aO ? void 0 : aO.enchantmentTier) && void 0 !== kO ? kO : "Tier 0",
+           DO = null !== (LO = null === (gO = HO.attributes.customAttributes) || void 0 === gO ? void 0 : gO.enchantmentTier) && void 0 !== LO ? LO : "Tier 0";
```

#### 41. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L369` → after: `L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L437) · [Before (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L369)

```diff
-         const Uw = document.querySelector(`[data-inven-idx="${ww}"]`);
+         const MO = document.querySelector(`[data-inven-idx="${OO}"]`);
```

#### 42. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L379` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L447) · [Before (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L379)

```diff
-   38438: (ww, Pw, Uw) => {
+   38822: (OO, DO, MO) => {
```

#### 43. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L382-L383` → after: `L450-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L450-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L450-L451) · [Before (L382-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L382-L383)

```diff
-       d: () => hw,
-       e: () => Ew
+       f: () => EO,
+       i: () => PO
```

#### 44. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L385-L392` → after: `L453-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L453-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L453-L460) · [Before (L385-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L385-L392)

```diff
-     var Fw = Uw(1597),
-       Dw = Uw(76),
-       uw = Uw(38441),
-       jw = Uw(1768),
-       pw = Uw(6985),
-       ow = Uw(4282),
-       Lw = Uw(127),
-       Kw = Uw(2683),
+     var TO = MO(1564),
+       SO = MO(63),
+       HO = MO(38828),
+       IO = MO(1770),
+       uO = MO(6974),
+       kO = MO(4184),
+       aO = MO(96),
+       QO = MO(2654),
```

#### 45. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L394` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L462) · [Before (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L394)

```diff
-       ew = Uw(1428);
+       gO = MO(1386);
```

#### 46. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L405-L406` → after: `L473-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L473-L474) · [Before (L405-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L405-L406)

```diff
-       } = (0, Kw.i)("connectedGame"), Qw = (0, ow.b)(Dw, uw, !1);
-       return Lw.featureFlags.canUseInviteLinks && (0, ew.jsx)(pw.e, {
+       } = (0, QO.i)("connectedGame"), zO = (0, kO.d)(SO, HO, !1);
+       return aO.featureFlags.canUseInviteLinks && (0, gO.jsx)(uO.b, {
```

#### 47. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L414` → after: `L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L482) · [Before (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L414)

```diff
-         children: (0, ew.jsxs)(Fw.d, {
+         children: (0, gO.jsxs)(TO.b, {
```

#### 48. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L426` → after: `L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L494) · [Before (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L426)

```diff
-             }), "Game: ", null === Qw ? (0, ew.jsx)(tw.d, {}) : Qw, (0, ew.jsx)("br", {}), "Lobby Name: ", jw, (0, ew.jsx)("br", {}), (0, ew.jsx)("br", {}), (0, ew.jsx)("br", {}), (0, ew.jsx)("div", {
+             }), "Game: ", null === zO ? (0, gO.jsx)(LO.c, {}) : zO, (0, gO.jsx)("br", {}), "Lobby Name: ", IO, (0, gO.jsx)("br", {}), (0, gO.jsx)("br", {}), (0, gO.jsx)("br", {}), (0, gO.jsx)("div", {
```

#### 49. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L437` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L505) · [Before (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L437)

```diff
-       const Pw = null !== (ww = Ew(Lw.featureFlags.canUseInviteLinks)) && void 0 !== ww ? ww : "Loading Link...";
+       const DO = null !== (OO = PO(aO.featureFlags.canUseInviteLinks)) && void 0 !== OO ? OO : "Loading Link...";
```

#### 50. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L448` → after: `L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L516) · [Before (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L448)

```diff
-         return (0, jw.r)().then((ww => {
+         return (0, IO.D)().then((OO => {
```

#### 51. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L458` → after: `L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L526) · [Before (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L458)

```diff
-   38293: (ww, Pw, Uw) => {
+   38733: (OO, DO, MO) => {
```

#### 52. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L460` → after: `L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L528) · [Before (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L460)

```diff
-       e: () => gw
+       b: () => XO
```

#### 53. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L462` → after: `L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L530) · [Before (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L462)

```diff
-     var Fw = Uw(1390),
+     var TO = MO(1348),
```

#### 54. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L464-L475` → after: `L532-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L532-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L532-L543) · [Before (L464-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L464-L475)

```diff
-       uw = Uw(76),
-       jw = Uw(97),
-       pw = Uw(38300),
-       ow = Uw(38281),
-       Lw = Uw(9719),
-       Kw = Uw(5241),
-       tw = Uw(5074),
-       ew = Uw(1448),
-       Qw = Uw(38305),
-       hw = Uw(1182),
-       Ew = Uw(5247),
-       Zw = Uw(1428);
+       HO = MO(63),
+       IO = MO(80),
+       uO = MO(38739),
+       kO = MO(38719),
+       aO = MO(10151),
+       QO = MO(5173),
+       LO = MO(4987),
+       gO = MO(1407),
+       zO = MO(38746),
+       EO = MO(1109),
+       PO = MO(5182),
+       xO = MO(1386);
```

#### 55. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L489` → after: `L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L557) · [Before (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L489)

```diff
-         lw = null !== nw && void 0 !== nw ? nw : Aw,
+         UO = null !== wO && void 0 !== wO ? wO : KO,
```

#### 56. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L492-L494` → after: `L560-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L560-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L560-L563) · [Before (L492-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L492-L494)

```diff
-           body: Hw
-         } = (0, uw.useContext)(ow.k);
-       (0, Lw.g)(Hw, sw && null !== dw, (ww => {
+           body: AO,
+           pageTabs: RO
+         } = (0, HO.useContext)(kO.f);
+       (0, aO.f)(AO, CO && null !== sO, (OO => {
```

#### 57. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L499` → after: `L568-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L568-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L568-L569) · [Before (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L499)

```diff
-       const qw = (0, hw.k)(ew.s) || aw;
+       const jO = (0, EO.r)(gO.y) || ZO || RO,
+         eO = RO && DO.length < 2;
```

#### 58. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L501` → after: `L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L571) · [Before (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L501)

```diff
-           attached: null !== dw
+           attached: null !== sO && !eO
```

#### 59. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L505-L506` → after: `L575-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L575-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L575-L576) · [Before (L505-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L505-L506)

```diff
-           ww && Pw && (0, Ew.d)(ww, Pw, "x")
-         }), [Uw, dw, lw, qw]), null === dw) return null;
+           OO && DO && (0, PO.b)(OO, DO, "x")
+         }), [MO, sO, UO, jO]), null === sO || eO) return null;
```

#### 60. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L512` → after: `L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L582) · [Before (L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L512)

```diff
-           children: [(0, Zw.jsx)(pw.c, {
+           children: [(0, xO.jsx)(uO.b, {
```

#### 61. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L527` → after: `L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L597) · [Before (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L527)

```diff
-         children: [qw && (0, Zw.jsx)(Kw.b, {
+         children: [jO && (0, xO.jsx)(QO.d, {
```

#### 62. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L546` → after: `L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L616) · [Before (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L546)

```diff
-   38285: (ww, Pw, Uw) => {
+   38727: (OO, DO, MO) => {
```

#### 63. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L549-L550` → after: `L619-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L619-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L619-L620) · [Before (L549-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L549-L550)

```diff
-       e: () => Ww,
-       g: () => gw
+       d: () => pO,
+       h: () => XO
```

#### 64. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L552` → after: `L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L622) · [Before (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L552)

```diff
-     var Fw = Uw(1390),
+     var TO = MO(1348),
```

#### 65. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L554-L564` → after: `L624-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L624-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L624-L634) · [Before (L554-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L554-L564)

```diff
-       uw = Uw(76),
-       jw = Uw(38281),
-       pw = Uw(38293),
-       ow = Uw(38307),
-       Lw = Uw(38311),
-       Kw = Uw(1448),
-       tw = Uw(1182),
-       ew = Uw(5247),
-       Qw = Uw(18),
-       hw = Uw(4564),
-       Ew = Uw(1428);
+       HO = MO(63),
+       IO = MO(38719),
+       uO = MO(38733),
+       kO = MO(38749),
+       aO = MO(38755),
+       QO = MO(1407),
+       LO = MO(1109),
+       gO = MO(5182),
+       zO = MO(13),
+       EO = MO(4464),
+       PO = MO(1386);
```

#### 66. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L574` → after: `L645-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L645-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L645-L646) · [Before (L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L574)

```diff
-           FullScreenMenuBleed: Fw
+           FullScreenMenuBleed: TO,
+           FullScreenMenuClearFoot: HO
```

#### 67. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L583-L584` → after: `L655-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L655-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L655-L656) · [Before (L583-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L583-L584)

```diff
-       } = (0, Qw.p)(["gameState"]);
-       return (0, tw.k)(Kw.k) ? "upright" : !(0, Qw.g)(ww) && (0, hw.g)() ? "sideways" : null
+       } = (0, zO.n)(["gameState"]);
+       return (0, LO.r)(QO.k) ? "upright" : !(0, zO.g)(OO) && (0, EO.k)() ? "sideways" : null
```

#### 68. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L599-L600` → after: `L671-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L671-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L671-L675) · [Before (L599-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L599-L600)

```diff
-       const nw = null !== gw();
-       (0, jw.o)(!nw);
+       const wO = null !== XO(),
+         {
+           pageTabs: CO
+         } = (0, HO.useContext)(IO.f);
+       (0, IO.g)(!wO && !CO);
```

#### 69. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L608` → after: `L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L683) · [Before (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L608)

```diff
-         ww && Pw && (0, ew.d)(ww, Pw, "y")
+         OO && DO && (0, gO.b)(OO, DO, "y")
```

#### 70. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L611` → after: `L686-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L686-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L686-L687) · [Before (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L611)

```diff
-           TabbedMenuTabsInBar: nw
+           TabbedMenuTabsInBar: wO,
+           TabbedMenuUnderBar: CO && !wO
```

#### 71. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L613` → after: `L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L689) · [Before (L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L613)

```diff
-         children: [nw && (0, Ew.jsx)(pw.e, {
+         children: [wO && (0, PO.jsx)(uO.b, {
```

#### 72. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L623` → after: `L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L699) · [Before (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L623)

```diff
-           children: [(0, Ew.jsx)(ow.d, {
+           children: [!CO && (0, PO.jsx)(kO.e, {
```

#### 73. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L628` → after: `L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L704) · [Before (L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L628)

```diff
-             children: (0, Ew.jsx)(Lw.e, {
+             children: (0, PO.jsx)(aO.b, {
```

#### 74. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L650` → after: `L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L727) · [Before (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L650)

```diff
-   38307: (ww, Pw, Uw) => {
+   38749: (OO, DO, MO) => {
```

#### 75. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L652-L653` → after: `L729-L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L729-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L729-L730) · [Before (L652-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L652-L653)

```diff
-       b: () => Ew,
-       d: () => Zw
+       d: () => PO,
+       e: () => xO
```

#### 76. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L655-L656` → after: `L732-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L732-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L732-L733) · [Before (L655-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L655-L656)

```diff
-     var Fw = Uw(76),
-       Dw = Uw(1390),
+     var TO = MO(63),
+       SO = MO(1348),
```

#### 77. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L658-L666` → after: `L735-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L735-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L735-L743) · [Before (L658-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L658-L666)

```diff
-       jw = Uw(18),
-       pw = Uw(12235),
-       ow = Uw(1392),
-       Lw = Uw(1416),
-       Kw = Uw(1409),
-       tw = Uw(1527),
-       ew = Uw(1853),
-       Qw = Uw(1943),
-       hw = Uw(1428);
+       IO = MO(13),
+       uO = MO(12731),
+       kO = MO(1357),
+       aO = MO(1381),
+       QO = MO(1372),
+       LO = MO(1489),
+       gO = MO(1844),
+       zO = MO(1940),
+       EO = MO(1386);
```

#### 78. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L677-L678` → after: `L755-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L755-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L755-L756) · [Before (L677-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L677-L678)

```diff
-       } = (0, tw.F)();
-       return (0, hw.jsx)(Qw.P, {
+       } = (0, LO.E)(), kO = IO("settingsMenu:exitGame");
+       return (0, EO.jsx)(zO.R, {
```

#### 79. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L692` → after: `L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L771) · [Before (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L692)

```diff
-             children: uw("settingsMenu:exitGame")
+             children: kO
```

#### 80. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L703` → after: `L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L782) · [Before (L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L703)

```diff
-       } = (0, jw.p)(["gameState"]), Fw = (0, Kw.z)((0, Lw.c)((0, ow.i)()));
+       } = (0, IO.n)(["gameState"]), TO = (0, QO.z)((0, aO.b)((0, kO.n)()));
```

#### 81. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L713` → after: `L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L793) · [Before (L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L713)

```diff
-           value: (0, Kw.l)(Fw).toLowerCase()
+           value: (0, QO.m)(TO)
```

#### 82. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L718` → after: `L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L798) · [Before (L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L718)

```diff
-   38612: (ww, Pw, Uw) => {
+   38931: (OO, DO, MO) => {
```

#### 83. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L720` → after: `L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L800) · [Before (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L720)

```diff
-       e: () => Lw
+       c: () => aO
```

#### 84. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L722-L723` → after: `L802-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L802-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L802-L803) · [Before (L722-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L722-L723)

```diff
-     var Fw = Uw(76),
-       Dw = Uw(1390),
+     var TO = MO(63),
+       SO = MO(1348),
```

#### 85. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L725-L726` → after: `L805-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L805-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L805-L806) · [Before (L725-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L725-L726)

```diff
-       jw = Uw(2683),
-       pw = Uw(1428);
+       IO = MO(2654),
+       uO = MO(1386);
```

#### 86. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L732-L733` → after: `L812-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L812-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L812-L813) · [Before (L732-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L732-L733)

```diff
-         Dw = `${Uw.toString().padStart(2,"0")}:${Fw.toString().padStart(2,"0")}`;
-       return Pw > 0 ? `${Pw}:${Dw}` : Dw
+         SO = `${MO.toString().padStart(2,"0")}:${TO.toString().padStart(2,"0")}`;
+       return DO > 0 ? `${DO}:${SO}` : SO
```

#### 87. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L758` → after: `L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L838) · [Before (L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L758)

```diff
-   38981: (ww, Pw, Uw) => {
+   39132: (OO, DO, MO) => {
```

#### 88. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L760` → after: `L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L840) · [Before (L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L760)

```diff
-       e: () => ow
+       d: () => kO
```

#### 89. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L762` → after: `L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L842) · [Before (L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L762)

```diff
-     var Fw = Uw(1390),
+     var TO = MO(1348),
```

#### 90. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L764` → after: `L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L844) · [Before (L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L764)

```diff
-       uw = Uw(1428);
+       HO = MO(1386);
```

#### 91. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L814` → after: `L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L894) · [Before (L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L814)

```diff
-             strokeDasharray: `${Kw*pw} ${pw}`,
+             strokeDasharray: `${QO*uO} ${uO}`,
```

#### 92. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L829` → after: `L909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L909) · [Before (L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L829)

```diff
-   8003: (ww, Pw, Uw) => {
+   7933: (OO, DO, MO) => {
```

#### 93. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L831` → after: `L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L911) · [Before (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L831)

```diff
-       d: () => Zw
+       c: () => xO
```

#### 94. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L833-L834` → after: `L913-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L913-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L913-L914) · [Before (L833-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L833-L834)

```diff
-     var Fw = Uw(76),
-       Dw = Uw(1390),
+     var TO = MO(63),
+       SO = MO(1348),
```

#### 95. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L836` → after: `L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L916) · [Before (L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L836)

```diff
-       jw = Uw(7963),
+       IO = MO(7900),
```

#### 96. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L838-L841` → after: `L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L918) · [Before (L838-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L838-L841)

```diff
-       ow = Uw(1527),
-       Lw = Uw(6063),
-       Kw = Uw(6193),
-       tw = Uw(1853),
+       kO = MO(1489),
```

#### 97. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L843-L845` → after: `L920-L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L920-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L920-L925) · [Before (L843-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L843-L845)

```diff
-       Qw = Uw(8007),
-       hw = Uw(8010),
-       Ew = Uw(1428);
+       QO = MO(6211),
+       LO = MO(1844),
+       gO = MO(6073),
+       zO = MO(7937),
+       EO = MO(7944),
+       PO = MO(1386);
```

#### 98. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L857` → after: `L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L937) · [Before (L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L857)

```diff
-       } = (0, ow.F)(), [sw, aw] = (0, Fw.useState)(!1), [Aw, lw] = (0, Fw.useState)(null), [dw, Hw] = (0, Fw.useState)(null), qw = (0, Fw.useRef)(null);
+       } = (0, kO.E)(), [CO, ZO] = (0, TO.useState)(!1), [KO, UO] = (0, TO.useState)(null), [sO, AO] = (0, TO.useState)(null), RO = (0, TO.useRef)(null);
```

#### 99. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L861-L862` → after: `L941-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L941-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L941-L942) · [Before (L861-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L861-L862)

```diff
-           const Pw = await (0, Lw.o)(ww);
-           if ("customGame" === Ww && (0, Kw.n)(Pw)) return void lw(nw(Kw.d));
+           const DO = await (0, aO.t)(OO);
+           if ("customGame" === pO && (0, QO.m)(DO)) return void UO(wO(QO.e));
```

#### 100. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L873` → after: `L953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L953) · [Before (L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L873)

```diff
-               Fw && Uw.e(305).then((() => Uw(39113))).then((Uw => {
+               TO && MO.e(309).then((() => MO(39233))).then((MO => {
```

#### 101. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L888-L890` → after: `L968-L970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L968-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L968-L970) · [Before (L888-L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L888-L890)

```diff
-           if (Pw instanceof ew.c) {
-             const ww = "customTexturePack:invalidPack" !== Pw.translationKey || (0, hw.h)() ? Pw.translationKey : "customTexturePack:invalidPackZip";
-             lw((0, Qw.j)(nw, ww, Pw.params))
+           if (DO instanceof gO.b) {
+             const OO = "customTexturePack:invalidPack" !== DO.translationKey || (0, EO.d)() ? DO.translationKey : "customTexturePack:invalidPackZip";
+             UO((0, zO.g)(wO, OO, DO.params))
```

#### 102. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L901` → after: `L981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L981) · [Before (L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L901)

```diff
-       } = (0, jw.b)({
+       } = (0, IO.c)({
```

#### 103. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L937` → after: `L1017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1017) · [Before (L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L937)

```diff
-             children: (0, Ew.jsx)(pw.d, {})
+             children: (0, PO.jsx)(uO.c, {})
```

#### 104. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L956` → after: `L1036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1036) · [Before (L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L956)

```diff
-               children: nw((0, hw.h)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
+               children: wO((0, EO.d)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
```

#### 105. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L958` → after: `L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1038) · [Before (L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L958)

```diff
-           }), !sw && (0, Ew.jsx)(hw.e, {
+           }), !CO && (0, PO.jsx)(EO.b, {
```

#### 106. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L969` → after: `L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1049) · [Before (L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L969)

```diff
-   8010: (ww, Pw, Uw) => {
+   7944: (OO, DO, MO) => {
```

#### 107. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L971-L972` → after: `L1051-L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1051-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1051-L1052) · [Before (L971-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L971-L972)

```diff
-       e: () => Kw,
-       h: () => Lw
+       b: () => QO,
+       d: () => aO
```

#### 108. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L974-L979` → after: `L1054-L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1054-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1054-L1059) · [Before (L974-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L974-L979)

```diff
-     var Fw = Uw(76),
-       Dw = Uw(1943),
-       uw = Uw(1527),
-       jw = Uw(127),
-       pw = Uw(6022),
-       ow = Uw(1428);
+     var TO = MO(63),
+       SO = MO(1940),
+       HO = MO(1489),
+       IO = MO(96),
+       uO = MO(6020),
+       kO = MO(1386);
```

#### 109. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L993` → after: `L1073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1073) · [Before (L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L993)

```diff
-       } = (0, uw.F)(), tw = (0, Fw.useRef)(null);
+       } = (0, HO.E)(), LO = (0, TO.useRef)(null);
```

#### 110. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1006` → after: `L1086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1086) · [Before (L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1006)

```diff
-         }), Lw() && (0, ow.jsx)(Dw.g, {
+         }), aO() && (0, kO.jsx)(SO.f, {
```

#### 111. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1010` → after: `L1090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1090) · [Before (L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1010)

```diff
-         }), (0, ow.jsx)(Dw.g, {
+         }), (0, kO.jsx)(SO.f, {
```

#### 112. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1013` → after: `L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1093) · [Before (L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1013)

```diff
-             (0, pw.f)(tw.current)
+             (0, uO.e)(LO.current)
```

#### 113. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1020` → after: `L1100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1100) · [Before (L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1020)

```diff
-   7994: (ww, Pw, Uw) => {
+   7931: (OO, DO, MO) => {
```

#### 114. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1022-L1023` → after: `L1102-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1102-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1102-L1103) · [Before (L1022-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1022-L1023)

```diff
-       c: () => Ew,
-       d: () => Zw
+       e: () => PO,
+       h: () => xO
```

#### 115. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1025-L1028` → after: `L1105-L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1105-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1105-L1108) · [Before (L1025-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1025-L1028)

```diff
-     var Fw = Uw(6063),
-       Dw = Uw(3040),
-       uw = Uw(76),
-       jw = Uw(1390),
+     var TO = MO(6067),
+       SO = MO(2988),
+       HO = MO(63),
+       IO = MO(1348),
```

#### 116. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1030` → after: `L1110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1110) · [Before (L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1030)

```diff
-       ow = Uw(1597),
+       kO = MO(1564),
```

#### 117. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1032-L1036` → after: `L1112-L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1112-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1112-L1116) · [Before (L1032-L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1032-L1036)

```diff
-       Kw = Uw(6061),
-       tw = Uw(1813),
-       ew = Uw(8003),
-       Qw = Uw(8012),
-       hw = Uw(1428);
+       QO = MO(6065),
+       LO = MO(1804),
+       gO = MO(7933),
+       zO = MO(7950),
+       EO = MO(1386);
```

#### 118. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1043-L1045` → after: `L1123-L1125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1123-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1123-L1125) · [Before (L1043-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1043-L1045)

```diff
-         Kw.c.setFromJson(ww, "player");
-         const Uw = Kw.c.saveTexturePack(),
-           Fw = Kw.c.toJson();
+         QO.b.setFromJson(OO, "player");
+         const MO = QO.b.saveTexturePack(),
+           TO = QO.b.toJson();
```

#### 119. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1047` → after: `L1127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1127) · [Before (L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1047)

```diff
-           ww && (0, Qw.e)(Fw)
+           OO && (0, zO.c)(TO)
```

#### 120. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1051-L1052` → after: `L1131-L1132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1131-L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1131-L1132) · [Before (L1051-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1051-L1052)

```diff
-         if (Kw.c.getId() !== ww.metaData.id) {
-           if (Kw.c.getId() === Dw.o.CUSTOM && Kw.c.getFromFolderName()) {
+         if (QO.b.getId() !== OO.metaData.id) {
+           if (QO.b.getId() === SO.n.CUSTOM && QO.b.getFromFolderName()) {
```

#### 121. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1057` → after: `L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1137) · [Before (L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1057)

```diff
-               destructive: !0,
+               tone: "destructive",
```

#### 122. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1067-L1068` → after: `L1147-L1148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1147-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1147-L1148) · [Before (L1067-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1067-L1068)

```diff
-       const pw = Fw.c,
-         ow = [pw, ...Object.values(Dw.o).filter((ww => ww !== pw))];
+       const uO = TO.d,
+         kO = [uO, ...Object.values(SO.n).filter((OO => OO !== uO))];
```

#### 123. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1076` → after: `L1156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1156) · [Before (L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1076)

```diff
-               isSelected: ww === Kw.c.getId(),
+               isSelected: OO === QO.b.getId(),
```

#### 124. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1079-L1080` → after: `L1159-L1160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1159-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1159-L1160) · [Before (L1079-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1079-L1080)

```diff
-           }), Kw.c.getId() === Dw.o.CUSTOM && (0, hw.jsx)(ew.d, {
-             folderName: null !== (ww = Kw.c.getFromFolderName()) && void 0 !== ww ? ww : null,
+           }), QO.b.getId() === SO.n.CUSTOM && (0, EO.jsx)(gO.c, {
+             folderName: null !== (OO = QO.b.getFromFolderName()) && void 0 !== OO ? OO : null,
```

#### 125. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1099` → after: `L1179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1179) · [Before (L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1099)

```diff
-         (0, Fw.m)(Pw).then((ww => {
+         (0, TO.q)(DO).then((OO => {
```

#### 126. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1101` → after: `L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1181) · [Before (L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1101)

```diff
-           ww && (sw.current = ww, ew(!1), Ew(sw.current.metaData.name), gw(sw.current.metaData.author), nw(null !== (Pw = sw.current.metaData.previewImage) && void 0 !== Pw ? Pw : ""))
+           OO && (CO.current = OO, gO(!1), PO(CO.current.metaData.name), XO(CO.current.metaData.author), wO(null !== (DO = CO.current.metaData.previewImage) && void 0 !== DO ? DO : ""))
```

#### 127. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1103` → after: `L1183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1183) · [Before (L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1103)

```diff
-           console.warn(`Failed to fetch texture pack ${Pw}`, ww)
+           console.warn(`Failed to fetch texture pack ${DO}`, OO)
```

#### 128. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1105` → after: `L1185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1185) · [Before (L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1105)

```diff
-       }), [Pw]), (0, hw.jsxs)(ow.d, {
+       }), [DO]), (0, EO.jsxs)(kO.b, {
```

#### 129. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1111` → after: `L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1191) · [Before (L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1111)

```diff
-           Custom: Pw === Dw.o.CUSTOM,
+           Custom: DO === SO.n.CUSTOM,
```

#### 130. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1120` → after: `L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1200) · [Before (L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1120)

```diff
-             backgroundImage: Ww ? `url(${Ww})` : void 0
+             backgroundImage: pO ? `url(${pO})` : void 0
```

#### 131. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1124` → after: `L1204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1204) · [Before (L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1124)

```diff
-           children: (0, hw.jsx)(Lw.d, {})
+           children: (0, EO.jsx)(aO.c, {})
```

#### 132. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1135` → after: `L1215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1215) · [Before (L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1135)

```diff
-   8007: (ww, Pw, Uw) => {
+   7937: (OO, DO, MO) => {
```

#### 133. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1138-L1139` → after: `L1218-L1219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1218-L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1218-L1219) · [Before (L1138-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1138-L1139)

```diff
-       g: () => jw,
-       j: () => uw
+       d: () => IO,
+       g: () => HO
```

#### 134. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1141` → after: `L1221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1221) · [Before (L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1141)

```diff
-     var Fw = Uw(5732);
+     var TO = MO(5672);
```

#### 135. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1147` → after: `L1227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1227) · [Before (L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1147)

```diff
-       for (const Dw in Uw) Fw[Dw] = `\0${Dw}\0`;
+       for (const SO in MO) TO[SO] = `\0${SO}\0`;
```

#### 136. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1152` → after: `L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1232) · [Before (L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1152)

```diff
-       return null === ww.file ? null : ww.line > 0 ? `${ww.file}:${ww.line}` : ww.file
+       return null === OO.file ? null : OO.line > 0 ? `${OO.file}:${OO.line}` : OO.file
```

#### 137. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1165` → after: `L1245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1245) · [Before (L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1165)

```diff
-     const Lw = Dw.map((ww => new Set(Fw.f.map(ww)).size));
+     const aO = SO.map((OO => new Set(TO.g.map(OO)).size));
```

#### 138. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1186` → after: `L1266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1266) · [Before (L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1186)

```diff
-         Uw.set(ww, [...null !== (Fw = Uw.get(ww)) && void 0 !== Fw ? Fw : [], Dw])
+         MO.set(OO, [...null !== (TO = MO.get(OO)) && void 0 !== TO ? TO : [], SO])
```

#### 139. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1191` → after: `L1271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1271) · [Before (L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1191)

```diff
-   38441: (ww, Pw, Uw) => {
+   38828: (OO, DO, MO) => {
```

#### 140. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1195-L1199` → after: `L1275-L1279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1275-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1275-L1279) · [Before (L1195-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1195-L1199)

```diff
-     var Fw = Uw(5363),
-       Dw = Uw(1527),
-       uw = Uw(5399),
-       jw = Uw(1943),
-       pw = Uw(1428);
+     var TO = MO(5307),
+       SO = MO(1489),
+       HO = MO(5342),
+       IO = MO(1940),
+       uO = MO(1386);
```

#### 141. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1208` → after: `L1288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1288) · [Before (L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1208)

```diff
-       } = (0, Dw.F)(), [Lw, Kw] = (0, uw.h)(), tw = void 0 !== Uw && (0, uw.b)();
+       } = (0, SO.E)(), [aO, QO] = (0, HO.k)(), LO = void 0 !== MO && (0, HO.e)();
```

#### 142. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1214` → after: `L1294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1294) · [Before (L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1214)

```diff
-         }), (0, pw.jsx)(jw.g, {
+         }), (0, uO.jsx)(IO.f, {
```

#### 143. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1217` → after: `L1297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1297) · [Before (L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1217)

```diff
-             tw ? (0, uw.e)(Pw, {
+             LO ? (0, HO.i)(DO, {
```

#### 144. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1222` → after: `L1302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1302) · [Before (L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1222)

```diff
-             }) : ((0, Fw.g)(Pw).catch((ww => {
+             }) : ((0, TO.l)(DO).catch((OO => {
```

#### 145. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1227` → after: `L1307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1307) · [Before (L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1227)

```diff
-           children: Lw ? ow("general:copied") : tw ? Uw : ow("general:copy")
+           children: aO ? kO("general:copied") : LO ? MO : kO("general:copy")
```

#### 146. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1232` → after: `L1312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1312) · [Before (L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1232)

```diff
-   38311: (ww, Pw, Uw) => {
+   38755: (OO, DO, MO) => {
```

#### 147. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1234` → after: `L1314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1314) · [Before (L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1234)

```diff
-       e: () => Kw
+       b: () => QO
```

#### 148. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1236` → after: `L1316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1316) · [Before (L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1236)

```diff
-     var Fw = Uw(1390),
+     var TO = MO(1348),
```

#### 149. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1238-L1242` → after: `L1318-L1322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1318-L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1318-L1322) · [Before (L1238-L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1238-L1242)

```diff
-       uw = Uw(1853),
-       jw = Uw(2873),
-       pw = Uw(1943),
-       ow = Uw(38300),
-       Lw = Uw(1428);
+       HO = MO(1844),
+       IO = MO(2828),
+       uO = MO(1940),
+       kO = MO(38739),
+       aO = MO(1386);
```

#### 150. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1273` → after: `L1353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1353) · [Before (L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1273)

```diff
-             onMouseDown: pw.fb,
+             onMouseDown: uO.gb,
```

#### 151. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1279` → after: `L1359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1359) · [Before (L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1279)

```diff
-               children: (0, Lw.jsx)(ow.c, {
+               children: (0, aO.jsx)(kO.b, {
```

#### 152. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1285` → after: `L1365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1365) · [Before (L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1285)

```diff
-             }), ww.redDot && (0, Lw.jsx)(jw.b, {
+             }), OO.redDot && (0, aO.jsx)(IO.c, {
```

#### 153. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1291` → after: `L1371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1371) · [Before (L1291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1291)

```diff
-           ...(0, pw.ib)(),
+           ...(0, uO.kb)(),
```

#### 154. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1310` → after: `L1390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1390) · [Before (L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1310)

```diff
-   9593: (ww, Pw, Uw) => {
+   39039: (OO, DO, MO) => {
```

#### 155. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1312` → after: `L1392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1392) · [Before (L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1312)

```diff
-       e: () => uw
+       b: () => uO
```

#### 156. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1314-L1315` → after: `L1394-L1413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1394-L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1394-L1413) · [Before (L1314-L1315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1314-L1315)

```diff
-     var Fw = Uw(76),
-       Dw = Uw(36);
+     var TO = MO(685),
+       SO = MO(2654),
+       HO = MO(4238),
+       IO = MO(4184);
+ 
+     function uO() {
+       const {
+         requestedGameNameWithVariation: OO,
+         gameNameWithVariation: DO,
+         lobbyName: MO
+       } = (0, SO.i)("connectedGame"), uO = (0, IO.d)(OO, MO, !1), kO = (0, HO.i)("customVariationTitle") || (0, TO.t)(DO || OO || "");
+       return null !== uO && kO ? `${uO} ${kO}` : uO
+     }
+   },
+   10020: (OO, DO, MO) => {
+     MO.d(DO, {
+ ... (4 more added lines; see GitHub link above)
```

#### 157. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1319` → after: `L1417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1417) · [Before (L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1319)

```diff
-       const [uw, jw] = (0, Fw.useState)(null !== (Uw = Dw.h.getItem(ww)) && void 0 !== Uw ? Uw : Pw);
+       const [HO, IO] = (0, TO.useState)(null !== (MO = SO.g.getItem(OO)) && void 0 !== MO ? MO : DO);
```

#### 158. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1321` → after: `L1419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1419) · [Before (L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1321)

```diff
-         Dw.h.setItem(ww, Pw), jw(Pw)
+         SO.g.setItem(OO, DO), IO(DO)
```

#### 159. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1325` → after: `L1423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1423) · [Before (L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1325)

```diff
-   38305: (ww, Pw, Uw) => {
+   38746: (OO, DO, MO) => {
```

#### 160. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1329` → after: `L1427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1427) · [Before (L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1329)

```diff
-     var Fw = Uw(76);
+     var TO = MO(63);
```

#### 161. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1353` → after: `L1451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1451) · [Before (L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1353)

```diff
-   38736: (ww, Pw, Uw) => {
+   39e3: (OO, DO, MO) => {
```

#### 162. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1355-L1356` → after: `L1453-L1454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1453-L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1453-L1454) · [Before (L1355-L1356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1355-L1356)

```diff
-       d: () => Kw,
-       e: () => tw
+       b: () => QO,
+       c: () => LO
```

#### 163. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1358-L1362` → after: `L1456-L1460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1456-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1456-L1460) · [Before (L1358-L1362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1358-L1362)

```diff
-     var Fw = Uw(12138),
-       Dw = Uw(25),
-       uw = Uw(1938),
-       jw = Uw(38704),
-       pw = Uw(38720);
+     var TO = MO(12615),
+       SO = MO(18),
+       HO = MO(1926),
+       IO = MO(38976),
+       uO = MO(38985);
```

#### 164. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1367-L1368` → after: `L1465-L1466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1465-L1466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1465-L1466) · [Before (L1367-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1367-L1368)

```diff
-       const Uw = (0, pw.H)(ww, (ww => (0, jw.d)(Pw, ww, (0, Fw.c)(ww, null))));
-       JSON.stringify(Uw) !== JSON.stringify(Lw) && (Lw = Uw, Dw.l.Kt(ow, Uw, !0))
+       const MO = (0, uO.J)(OO, (OO => (0, IO.g)(DO, OO, (0, TO.e)(OO, null))));
+       JSON.stringify(MO) !== JSON.stringify(aO) && (aO = MO, SO.k.kL(kO, MO, !0))
```

#### 165. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1372` → after: `L1470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1470) · [Before (L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1372)

```diff
-       return (0, uw.m)(ow, Lw)
+       return (0, HO.g)(kO, aO)
```

#### 166. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1375` → after: `L1473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1473) · [Before (L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1375)

```diff
-   38720: (ww, Pw, Uw) => {
+   38985: (OO, DO, MO) => {
```

#### 167. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1377` → after: `L1475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1475) · [Before (L1377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1377)

```diff
-       A: () => Mw,
+       C: () => QO,
```

#### 168. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1381-L1384` → after: `L1479-L1484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1479-L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1479-L1484) · [Before (L1381-L1384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1381-L1384)

```diff
-       N: () => lw,
-       Q: () => aw,
-       R: () => nw,
-       d: () => Zw,
+       K: () => sO,
+       O: () => UO,
+       S: () => ZO,
+       W: () => wO,
+       b: () => xO,
+       f: () => kO,
```

#### 169. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1387-L1390` → after: `L1487-L1488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1487-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1487-L1488) · [Before (L1387-L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1387-L1390)

```diff
-       m: () => Hw,
-       p: () => Qw,
-       q: () => Aw,
-       u: () => tw,
+       n: () => zO,
+       r: () => KO,
```

#### 170. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1394-L1396` → after: `L1492-L1494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1492-L1494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1492-L1494) · [Before (L1394-L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1394-L1396)

```diff
-     var Fw = Uw(38729),
-       Dw = Uw(38704),
-       uw = Uw(1448);
+     var TO = MO(38994),
+       SO = MO(38976),
+       HO = MO(1407);
```

#### 171. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1411` → after: `L1509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1509) · [Before (L1411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1411)

```diff
-       return (0, uw.s)(ww, Pw) ? "upright" : (0, uw.o)(ww, Pw) ? "phone" : "wide"
+       return (0, HO.y)(OO, DO) ? "upright" : (0, HO.n)(OO, DO) ? "phone" : "wide"
```

#### 172. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1429` → after: `L1527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1527) · [Before (L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1429)

```diff
-       for (const Fw of (0, Dw.j)(ww)) {
+       for (const TO of (0, SO.q)(OO)) {
```

#### 173. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1458` → after: `L1556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1556) · [Before (L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1458)

```diff
-       }))) || void 0 === Fw ? void 0 : Fw.categoryKey) && void 0 !== Uw ? Uw : null
+       }))) || void 0 === TO ? void 0 : TO.categoryKey) && void 0 !== MO ? MO : null
```

#### 174. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1484` → after: `L1582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1582) · [Before (L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1484)

```diff
-       } : "upright" === Pw ? pw : jw
+       } : "upright" === DO ? uO : IO
```

#### 175. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1511-L1512` → after: `L1609-L1610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1609-L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1609-L1610) · [Before (L1511-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1511-L1512)

```diff
-           ow = Aw(jw) ? pw : 0;
-         Fw.set(`${pw}:${ow}`, {
+           kO = KO(IO) ? uO : 0;
+         TO.set(`${uO}:${kO}`, {
```

#### 176. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1521` → after: `L1619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1619) · [Before (L1521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1521)

```diff
-       return `max(${[{rows:gw(ww,Pw),chipRows:0},...Ww(ww,Pw,Uw)].map((ww=>{let{rows:Pw,chipRows:Uw}=ww;return`
+       return `max(${[{rows:XO(OO,DO),chipRows:0},...pO(OO,DO,MO)].map((OO=>{let{rows:DO,chipRows:MO}=OO;return`
```

#### 177. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1536` → after: `L1634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1634) · [Before (L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1536)

```diff
-       const Fw = null !== Uw && void 0 !== Uw ? Uw : Math.ceil(dw(ww).length / Pw);
+       const TO = null !== MO && void 0 !== MO ? MO : Math.ceil(sO(OO).length / DO);
```

#### 178. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1559` → after: `L1657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1657) · [Before (L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1559)

```diff
-       return (0, Dw.j)(ww).filter((Pw => {
+       return (0, SO.q)(OO).filter((DO => {
```

#### 179. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1567` → after: `L1665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1665) · [Before (L1567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1567)

```diff
-       for (const Dw of Fw.f)
+       for (const SO of TO.h)
```

#### 180. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1585` → after: `L1683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1683) · [Before (L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1585)

```diff
-       return null !== (Pw = hw(ww, Mw)) && void 0 !== Pw ? Pw : hw(ww, (ww => "upgrades" === ww))
+       return null !== (DO = EO(OO, jO)) && void 0 !== DO ? DO : EO(OO, (OO => "upgrades" === OO))
```

#### 181. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1600-L1925` → after: `L1698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1698) · [Before (L1600-L1925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1600-L1925)

```diff
-   38574: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       b: () => Ew,
-       e: () => hw
-     });
-     Uw(38579);
-     var Fw = Uw(1390),
-       Dw = Uw.n(Fw),
-       uw = Uw(76),
-       jw = Uw(38552);
- 
-     function pw(ww, Pw) {
-       return Math.max(1, Math.round(ww * Pw))
-     }
- 
-     function ow(ww, Pw) {
- ... (310 more removed lines; see GitHub link above)
+   38719: (OO, DO, MO) => {
```

#### 182. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1929-L2195` → after: `L1701-L1703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1701-L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1701-L1703) · [Before (L1929-L2195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L1929-L2195)

```diff
-       d: () => Ew
-     });
-     var Fw = Uw(38552);
-     const Dw = "XH1-",
-       uw = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
-       jw = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
-       pw = ["color", "outlineColor"],
-       ow = 1 + 3 * pw.length + jw.length + 1,
-       Lw = Math.ceil(8 * ow / Math.log2(62)),
-       Kw = Dw.length + Lw;
- 
-     function tw(ww) {
-       let Pw = 90;
-       for (const Uw of ww) Pw = 31 * Pw + Uw & 255;
-       return Pw
-     }
- ... (251 more removed lines; see GitHub link above)
+       e: () => uO,
+       f: () => HO,
+       g: () => kO
```

#### 183. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2197-L2198` → after: `L1705-L1706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1705-L1706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1705-L1706) · [Before (L2197-L2198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2197-L2198)

```diff
-     var Fw = Uw(76),
-       Dw = Uw(97);
+     var TO = MO(63),
+       SO = MO(80);
```

#### 184. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2204` → after: `L1712-L1713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1712-L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1712-L1713) · [Before (L2204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2204)

```diff
-         }
+         },
+         pageTabs: !1
```

#### 185. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2227` → after: `L1736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1736) · [Before (L2227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2227)

```diff
-   38300: (ww, Pw, Uw) => {
+   38739: (OO, DO, MO) => {
```

#### 186. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2229` → after: `L1738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1738) · [Before (L2229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2229)

```diff
-       c: () => uw
+       b: () => HO
```

#### 187. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2231-L2232` → after: `L1740-L1741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1740-L1741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1740-L1741) · [Before (L2231-L2232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2231-L2232)

```diff
-     var Fw = Uw(1853),
-       Dw = Uw(1428);
+     var TO = MO(1844),
+       SO = MO(1386);
```

#### 188. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2243` → after: `L1752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1752) · [Before (L2243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2243)

```diff
-   38462: (ww, Pw, Uw) => {
+   38849: (OO, DO, MO) => {
```

#### 189. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2245-L2246` → after: `L1754-L1755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1754-L1755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1754-L1755) · [Before (L2245-L2246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2245-L2246)

```diff
-       e: () => Dw,
-       i: () => Fw
+       d: () => SO,
+       g: () => TO
```

#### 190. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2251` → after: `L1760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1760) · [Before (L2251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2251)

```diff
-   38470: (ww, Pw, Uw) => {
+   38853: (OO, DO, MO) => {
```

#### 191. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2254-L2255` → after: `L1764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1764) · [Before (L2254-L2255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2254-L2255)

```diff
-       i: () => Lw,
-       k: () => Kw
+       i: () => QO
```

#### 192. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2257-L2261` → after: `L1766-L1770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1766-L1770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1766-L1770) · [Before (L2257-L2261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2257-L2261)

```diff
-     var Fw = Uw(2308),
-       Dw = Uw(6114),
-       uw = Uw(127),
-       jw = Uw(2372),
-       pw = Uw(38462);
+     var TO = MO(2256),
+       SO = MO(6120),
+       HO = MO(96),
+       IO = MO(2349),
+       uO = MO(38849);
```

#### 193. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2272-L2273` → after: `L1781-L1782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1781-L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1781-L1782) · [Before (L2272-L2273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2272-L2273)

```diff
-           data: await (0, Dw.f)(ww),
-           mimeType: pw.i
+           data: await (0, SO.g)(OO),
+           mimeType: uO.g
```

#### 194. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2287` → after: `L1796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1796) · [Before (L2287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2287)

```diff
-         if (Pw instanceof DOMException && "AbortError" === Pw.name) return "bP";
+         if (DO instanceof DOMException && "AbortError" === DO.name) return "WO";
```

#### 195. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2293` → after: `L1802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1802) · [Before (L2293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2293)

```diff
-   38459: (ww, Pw, Uw) => {
+   38842: (OO, DO, MO) => {
```

#### 196. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2297-L2298` → after: `L1807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1807) · [Before (L2297-L2298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2297-L2298)

```diff
-       h: () => Zw,
-       l: () => gw
+       j: () => XO
```

#### 197. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2300-L2303` → after: `L1809-L1812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1809-L1812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1809-L1812) · [Before (L2300-L2303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2300-L2303)

```diff
-     var Fw = Uw(18),
-       Dw = Uw(38318),
-       uw = Uw(2162),
-       jw = Uw(12199);
+     var TO = MO(13),
+       SO = MO(38762),
+       HO = MO(2146),
+       IO = MO(12694);
```

#### 198. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2332` → after: `L1841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1841) · [Before (L2332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2332)

```diff
-     var Kw = Uw(38462);
+     var QO = MO(38849);
```

#### 199. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2338` → after: `L1847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1847) · [Before (L2338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2338)

```diff
-         super(`The photo came out blank ${ww} times`), this.name = "BlankPhotoError"
+         super(`The photo came out blank ${OO} times`), this.name = "BlankPhotoError"
```

#### 200. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2343` → after: `L1852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1852) · [Before (L2343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2343)

```diff
-       (0, uw.i)(), Fw.d.set({
+       (0, HO.i)(), TO.e.set({
```

#### 201. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2349` → after: `L1858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1858) · [Before (L2349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2349)

```diff
-       Fw.d.set({
+       TO.e.set({
```

#### 202. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2397` → after: `L1906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1906) · [Before (L2397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2397)

```diff
-             type: Kw.i,
+             type: QO.g,
```

#### 203. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2403` → after: `L1912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1912) · [Before (L2403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2403)

```diff
-         Uw.e(361).then((() => Uw(44586))).then((Uw => {
+         MO.e(360).then((() => MO(44707))).then((MO => {
```

#### 204. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2416-L2418` → after: `L1925-L1927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1925-L1927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1925-L1927) · [Before (L2416-L2418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2416-L2418)

```diff
-               Uw = `${ww.getFullYear()}${Pw(ww.getMonth()+1)}${Pw(ww.getDate())}`,
-               Fw = `${Pw(ww.getHours())}${Pw(ww.getMinutes())}${Pw(ww.getSeconds())}`;
-             return `bloxd-${Uw}-${Fw}.${Kw.e}`
+               MO = `${OO.getFullYear()}${DO(OO.getMonth()+1)}${DO(OO.getDate())}`,
+               TO = `${DO(OO.getHours())}${DO(OO.getMinutes())}${DO(OO.getSeconds())}`;
+             return `bloxd-${MO}-${TO}.${QO.d}`
```

#### 205. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2420` → after: `L1929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1929) · [Before (L2420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2420)

```diff
-             type: Kw.i
+             type: QO.g
```

#### 206. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2429` → after: `L1938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1938) · [Before (L2429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2429)

```diff
-   38704: (ww, Pw, Uw) => {
+   38976: (OO, DO, MO) => {
```

#### 207. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2431-L2432` → after: `L1940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1940) · [Before (L2431-L2432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2431-L2432)

```diff
-       c: () => pw,
-       d: () => uw,
+       e: () => uO,
```

#### 208. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2434-L2435` → after: `L1942-L1944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1942-L1944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1942-L1944) · [Before (L2434-L2435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2434-L2435)

```diff
-       h: () => ow,
-       j: () => jw
+       j: () => SO,
+       m: () => kO,
+       q: () => IO
```

#### 209. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2437` → after: `L1946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1946) · [Before (L2437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2437)

```diff
-     var Fw = Uw(797);
+     var TO = MO(675);
```

#### 210. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2440` → after: `L1949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1949) · [Before (L2440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2440)

```diff
-       return !(0, Fw.C)(Pw) && !(0, Fw.C)(ww) && Pw in ww
+       return !(0, TO.B)(DO) && !(0, TO.B)(OO) && DO in OO
```

#### 211. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2445` → after: `L1954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1954) · [Before (L2445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2445)

```diff
-       return (isNaN(Uw) || (0, Fw.C)(Pw.currency) || !(0, Fw.C)(ww) && Pw.currency in ww && Uw <= ww[Pw.currency].amount) && (null === (Dw = Pw.canBuy) || void 0 === Dw || Dw) && !(null !== (uw = Pw.hidden) && void 0 !== uw && uw)
+       return (isNaN(MO) || (0, TO.B)(DO.currency) || !(0, TO.B)(OO) && DO.currency in OO && MO <= OO[DO.currency].amount) && (null === (SO = DO.canBuy) || void 0 === SO || SO) && !(null !== (HO = DO.hidden) && void 0 !== HO && HO)
```

#### 212. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2451-L2452` → after: `L1960-L1961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1960-L1961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1960-L1961) · [Before (L2451-L2452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2451-L2452)

```diff
-         const pw = (null !== (Fw = null === (Dw = ww[Uw]) || void 0 === Dw ? void 0 : Dw.sortPriority) && void 0 !== Fw ? Fw : 0) - (null !== (uw = null === (jw = ww[Pw]) || void 0 === jw ? void 0 : jw.sortPriority) && void 0 !== uw ? uw : 0);
-         return 0 !== pw ? pw : Pw.localeCompare(Uw)
+         const uO = (null !== (TO = null === (SO = OO[MO]) || void 0 === SO ? void 0 : SO.sortPriority) && void 0 !== TO ? TO : 0) - (null !== (HO = null === (IO = OO[DO]) || void 0 === IO ? void 0 : IO.sortPriority) && void 0 !== HO ? HO : 0);
+         return 0 !== uO ? uO : DO.localeCompare(MO)
```

#### 213. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2458` → after: `L1967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1967) · [Before (L2458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2458)

```diff
-   38447: (ww, Pw, Uw) => {
+   38834: (OO, DO, MO) => {
```

#### 214. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2463-L2466` → after: `L1972-L1975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1972-L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1972-L1975) · [Before (L2463-L2466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2463-L2466)

```diff
-     var Fw = Uw(76),
-       Dw = Uw(18),
-       uw = Uw(1768),
-       jw = Uw(1807);
+     var TO = MO(63),
+       SO = MO(13),
+       HO = MO(1770),
+       IO = MO(1797);
```

#### 215. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2469` → after: `L1978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1978) · [Before (L2469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2469)

```diff
-       const [ww, Pw] = (0, Fw.useState)(uw.q);
+       const [OO, DO] = (0, TO.useState)(HO.A);
```

#### 216. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2472` → after: `L1981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1981) · [Before (L2472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2472)

```diff
-           Pw((0, uw.q)())
+           DO((0, HO.A)())
```

#### 217. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2481` → after: `L1990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1990) · [Before (L2481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2481)

```diff
-       } = (0, Dw.p)(["clientEscMenuOptions"]);
+       } = (0, SO.n)(["clientEscMenuOptions"]);
```

#### 218. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2485` → after: `L1994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1994) · [Before (L2485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2485)

```diff
-   39015: (ww, Pw, Uw) => {
+   39155: (OO, DO, MO) => {
```

#### 219. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2487` → after: `L1996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1996) · [Before (L2487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2487)

```diff
-       c: () => ow,
+       b: () => kO,
```

#### 220. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2490-L2493` → after: `L1999-L2002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1999-L2002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L1999-L2002) · [Before (L2490-L2493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2490-L2493)

```diff
-     var Fw = Uw(76),
-       Dw = Uw(7608),
-       uw = Uw(127),
-       jw = Uw(2683);
+     var TO = MO(63),
+       SO = MO(7575),
+       HO = MO(96),
+       IO = MO(2654);
```

#### 221. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2507` → after: `L2016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2016) · [Before (L2507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2507)

```diff
-       return pw(Pw, ww, ".InvenBody", (0, jw.h)("inventory", (ww => null !== ww.chest)) ? "chest" : "inventory"), Pw
+       return uO(DO, OO, ".InvenBody", (0, IO.e)("inventory", (OO => null !== OO.chest)) ? "chest" : "inventory"), DO
```

#### 222. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2510` → after: `L2019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2019) · [Before (L2510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2510)

```diff
-   38617: (ww, Pw, Uw) => {
+   38938: (OO, DO, MO) => {
```

#### 223. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2512` → after: `L2021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2021) · [Before (L2512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2512)

```diff
-       b: () => uw,
+       c: () => HO,
```

#### 224. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2514-L2516` → after: `L2023-L2025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2023-L2025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2023-L2025) · [Before (L2514-L2516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2514-L2516)

```diff
-       g: () => ow,
-       j: () => Lw,
-       l: () => pw
+       h: () => kO,
+       k: () => aO,
+       m: () => uO
```

#### 225. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2518-L2519` → after: `L2027-L2028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2027-L2028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2027-L2028) · [Before (L2518-L2519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2518-L2519)

```diff
-     var Fw = Uw(127),
-       Dw = Uw(2372);
+     var TO = MO(96),
+       SO = MO(2349);
```

#### 226. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2524` → after: `L2033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2033) · [Before (L2524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2524)

```diff
-       return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${uw}`
+       return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${HO}`
```

#### 227. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2538` → after: `L2047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2047) · [Before (L2538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2538)

```diff
-   39051: (ww, Pw, Uw) => {
+   39177: (OO, DO, MO) => {
```

#### 228. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2540-L2541` → after: `L2049-L2050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2049-L2050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2049-L2050) · [Before (L2540-L2541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2540-L2541)

```diff
-       b: () => jw,
-       c: () => uw
+       c: () => IO,
+       f: () => HO
```

#### 229. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2543` → after: `L2052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2052) · [Before (L2543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2543)

```diff
-     var Fw = Uw(12450);
+     var TO = MO(12899);
```

#### 230. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2546` → after: `L2055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2055) · [Before (L2546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2546)

```diff
-         throw new Error(Fw.d.viewerLoadFailed.text)
+         throw new Error(TO.e.viewerLoadFailed.text)
```

#### 231. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2562` → after: `L2071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2071) · [Before (L2562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2562)

```diff
-   12450: (ww, Pw, Uw) => {
+   12899: (OO, DO, MO) => {
```

#### 232. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2564-L2567` → after: `L2073-L2076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2073-L2076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2073-L2076) · [Before (L2564-L2567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2564-L2567)

```diff
-       d: () => jw,
-       g: () => Lw,
-       j: () => Kw,
-       m: () => ow
+       e: () => IO,
+       h: () => aO,
+       l: () => QO,
+       p: () => kO
```

#### 233. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2569` → after: `L2078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2078) · [Before (L2569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2569)

```diff
-     var Fw = Uw(25);
+     var TO = MO(18);
```

#### 234. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2688` → after: `L2197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2197) · [Before (L2688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2688)

```diff
-       Fw.l.Kt("hideBottomMessage", ww.text)
+       TO.k.kL("hideBottomMessage", OO.text)
```

#### 235. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2693-L2694` → after: `L2202-L2203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2202-L2203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2202-L2203) · [Before (L2693-L2694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2693-L2694)

```diff
-       const Uw = null !== (Pw = ww.timeoutMs) && void 0 !== Pw ? Pw : "Error" === ww.type ? Dw : uw;
-       Fw.l.Kt("showBottomMessage", {
+       const MO = null !== (DO = OO.timeoutMs) && void 0 !== DO ? DO : "Error" === OO.type ? SO : HO;
+       TO.k.kL("showBottomMessage", {
```

#### 236. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2701` → after: `L2210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2210) · [Before (L2701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2701)

```diff
-   38538: (ww, Pw, Uw) => {
+   7575: (OO, DO, MO) => {
```

#### 237. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2704-L2719` → after: `L2213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2213) · [Before (L2704-L2719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2704-L2719)

```diff
-       h: () => Dw
-     });
-     var Fw = Uw(18);
- 
-     function Dw(ww, Pw) {
-       return ww && !Pw
-     }
- 
-     function uw() {
-       return Dw(Fw.d.get("isTouchScreen"), Fw.d.get("clientEscMenuOptions").touchActionButtons)
-     }
-   },
-   7608: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       e: () => uw,
-       f: () => Dw
+       g: () => SO
```

#### 238. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2731` → after: `L2225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2225) · [Before (L2731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2731)

```diff
-   38320: (ww, Pw, Uw) => {
+   38766: (OO, DO, MO) => {
```

#### 239. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2733` → after: `L2227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2227) · [Before (L2733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2733)

```diff
-       b: () => Fw
+       c: () => TO
```

#### 240. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2737` → after: `L2231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2231) · [Before (L2737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2737)

```diff
-   38318: (ww, Pw, Uw) => {
+   38762: (OO, DO, MO) => {
```

#### 241. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2742` → after: `L2236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2236) · [Before (L2742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2742)

```diff
-     var Fw = Uw(1644);
+     var TO = MO(1624);
```

#### 242. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2744` → after: `L2238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2238) · [Before (L2744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2744)

```diff
-       tools: Uw(38320).b,
+       tools: MO(38766).c,
```

#### 243. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2763` → after: `L2257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2257) · [Before (L2763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2763)

```diff
-         this.host = null !== ww && void 0 !== ww ? ww : Dw
+         this.host = null !== OO && void 0 !== OO ? OO : SO
```

#### 244. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2781` → after: `L2275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2275) · [Before (L2781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2781)

```diff
-     (0, Fw.$)((() => {
+     (0, TO.Z)((() => {
```

#### 245. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2785` → after: `L2279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2279) · [Before (L2785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2785)

```diff
-   38838: (ww, Pw, Uw) => {
+   39049: (OO, DO, MO) => {
```

#### 246. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2787-L2788` → after: `L2281-L2282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2281-L2282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2281-L2282) · [Before (L2787-L2788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2787-L2788)

```diff
-       e: () => jw,
-       f: () => Kw
+       b: () => IO,
+       e: () => QO
```

#### 247. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2790-L2792` → after: `L2284-L2286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2284-L2286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2284-L2286) · [Before (L2790-L2792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2790-L2792)

```diff
-     var Fw = Uw(2069),
-       Dw = Uw(4905),
-       uw = Uw(4920);
+     var TO = MO(2048),
+       SO = MO(4811),
+       HO = MO(4823);
```

#### 248. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2797-L2798` → after: `L2291-L2292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2291-L2292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2291-L2292) · [Before (L2797-L2798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2797-L2798)

```diff
-         ...Dw.c.store,
-         yaw: Dw.c.store.yaw + (null !== (Pw = Fw.c[ww].previewYaw) && void 0 !== Pw ? Pw : 0)
+         ...SO.e.store,
+         yaw: SO.e.store.yaw + (null !== (DO = TO.e[OO].previewYaw) && void 0 !== DO ? DO : 0)
```

#### 249. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2891` → after: `L2385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2385) · [Before (L2891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2891)

```diff
-         } : null !== (ww = null === (Pw = (Uw = this.opened).drawWaitState) || void 0 === Pw ? void 0 : Pw.call(Uw)) && void 0 !== ww ? ww : {}
+         } : null !== (OO = null === (DO = (MO = this.opened).drawWaitState) || void 0 === DO ? void 0 : DO.call(MO)) && void 0 !== OO ? OO : {}
```

#### 250. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2944` → after: `L2438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2438) · [Before (L2944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2944)

```diff
-   38831: (ww, Pw, Uw) => {
+   39046: (OO, DO, MO) => {
```

#### 251. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2946-L2948` → after: `L2440-L2442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2440-L2442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2440-L2442) · [Before (L2946-L2948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2946-L2948)

```diff
-       b: () => Fw.e,
-       d: () => jw,
-       e: () => Fw.f
+       e: () => TO.b,
+       h: () => IO,
+       i: () => TO.e
```

#### 252. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2950` → after: `L2444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2444) · [Before (L2950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2950)

```diff
-     var Fw = Uw(38838);
+     var TO = MO(39049);
```

#### 253. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2963` → after: `L2457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2457) · [Before (L2963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2963)

```diff
-         this.client = "js", this.sharesCharacter = !0, this.mobScene = new Dw((() => Promise.all([Uw.e(137), Uw.e(103), Uw.e(104), Uw.e(107), Uw.e(106), Uw.e(108), Uw.e(105), Uw.e(365), Uw.e(340), Uw.e(339), Uw.e(110), Uw.e(253), Uw.e(135), Uw.e(325), Uw.e(259), Uw.e(167), Uw.e(3 … [truncated]
+         this.client = "js", this.sharesCharacter = !0, this.mobScene = new SO((() => Promise.all([MO.e(104), MO.e(139), MO.e(105), MO.e(107), MO.e(106), MO.e(108), MO.e(103), MO.e(364), MO.e(341), MO.e(340), MO.e(110), MO.e(262), MO.e(137), MO.e(328), MO.e(227), MO.e(178), MO.e(1 … [truncated]
```

#### 254. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2980` → after: `L2474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2474) · [Before (L2980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2980)

```diff
-       return Fw.f.openMobLineup(ww)
+       return TO.e.openMobLineup(OO)
```

#### 255. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2982` → after: `L2476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2476) · [Before (L2982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2982)

```diff
-     Fw.f.setDefaultHost((() => new uw))
+     TO.e.setDefaultHost((() => new HO))
```

#### 256. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2984` → after: `L2478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2478) · [Before (L2984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2984)

```diff
-   38694: (ww, Pw, Uw) => {
+   38963: (OO, DO, MO) => {
```

#### 257. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2987` → after: `L2481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2481) · [Before (L2987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2987)

```diff
-       f: () => uw
+       g: () => HO
```

#### 258. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2993` → after: `L2487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2487) · [Before (L2993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L2993)

```diff
-       return null === ww ? null : null !== (Pw = Fw.get(ww)) && void 0 !== Pw ? Pw : null
+       return null === OO ? null : null !== (DO = TO.get(OO)) && void 0 !== DO ? DO : null
```

#### 259. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L3002` → after: `L2496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2496) · [Before (L3002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L3002)

```diff
-   8017: (ww, Pw, Uw) => {
+   7954: (OO, DO, MO) => {
```

#### 260. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L3014-L3017` → after: `L2508-L2511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2508-L2511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2508-L2511) · [Before (L3014-L3017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L3014-L3017)

```diff
-         textureOverrides: null !== (Pw = ww.textureOverrides) && void 0 !== Pw ? Pw : {},
-         modelOverrides: null !== (Uw = ww.modelOverrides) && void 0 !== Uw ? Uw : {},
-         skyBoxes: null !== (Fw = ww.skyBoxes) && void 0 !== Fw ? Fw : {},
-         customCss: null !== (Dw = ww.customCss) && void 0 !== Dw ? Dw : {
+         textureOverrides: null !== (DO = OO.textureOverrides) && void 0 !== DO ? DO : {},
+         modelOverrides: null !== (MO = OO.modelOverrides) && void 0 !== MO ? MO : {},
+         skyBoxes: null !== (TO = OO.skyBoxes) && void 0 !== TO ? TO : {},
+         customCss: null !== (SO = OO.customCss) && void 0 !== SO ? SO : {
```

#### 261. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L3021` → after: `L2515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2515) · [Before (L3021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L3021)

```diff
-         animations: null !== (uw = ww.animations) && void 0 !== uw ? uw : {}
+         animations: null !== (HO = OO.animations) && void 0 !== HO ? HO : {}
```

#### 262. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L3034-L3035` → after: `L2528-L2529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2528-L2529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2528-L2529) · [Before (L3034-L3035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L3034-L3035)

```diff
-       c: () => Dw,
-       f: () => Fw
+       e: () => SO,
+       h: () => TO
```

#### 263. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L3038` → after: `L2532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2532) · [Before (L3038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L3038)

```diff
-   8012: (ww, Pw, Uw) => {
+   7950: (OO, DO, MO) => {
```

#### 264. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L3040-L3041` → after: `L2534-L2535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2534-L2535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2534-L2535) · [Before (L3040-L3041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L3040-L3041)

```diff
-       e: () => jw,
-       h: () => pw
+       c: () => IO,
+       f: () => uO
```

#### 265. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L3043-L3044` → after: `L2537-L2538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2537-L2538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2537-L2538) · [Before (L3043-L3044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L3043-L3044)

```diff
-     var Fw = Uw(3040),
-       Dw = Uw(8017);
+     var TO = MO(2988),
+       SO = MO(7954);
```

#### 266. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L3049` → after: `L2543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2543) · [Before (L3049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L3049)

```diff
-         pack: ww.metaData.id === Fw.c ? null : ww
+         pack: OO.metaData.id === TO.d ? null : OO
```

#### 267. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L3054` → after: `L2548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2548) · [Before (L3054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L3054)

```diff
-       return !(null === uw || !(0, Dw.f)(uw.pack, ww)) && (uw = null, !0)
+       return !(null === HO || !(0, SO.h)(HO.pack, OO)) && (HO = null, !0)
```

#### 268. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L3057` → after: `L2551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2551) · [Before (L3057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L3057)

```diff
-   38686: (ww, Pw, Uw) => {
+   38950: (OO, DO, MO) => {
```

#### 269. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L3060-L3062` → after: `L2554-L2556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2554-L2556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2554-L2556) · [Before (L3060-L3062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L3060-L3062)

```diff
-       f: () => jw,
-       j: () => Lw,
-       m: () => ow
+       i: () => IO,
+       k: () => aO,
+       l: () => kO
```

#### 270. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L3064` → after: `L2558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2558) · [Before (L3064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L3064)

```diff
-     var Fw = Uw(472);
+     var TO = MO(390);
```

#### 271. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L3143` → after: `L2637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2637) · [Before (L3143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L3143)

```diff
-       return null !== (Pw = uw[ww]) && void 0 !== Pw ? Pw : {
+       return null !== (DO = HO[OO]) && void 0 !== DO ? DO : {
```

#### 272. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L3243` → after: `L2737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2737) · [Before (L3243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L3243)

```diff
-       } = pw[ww][Pw], uw = Fw.c.sampleUniformIntDistribution(Uw, Dw, "includeMax");
+       } = uO[OO][DO], HO = TO.e.sampleUniformIntDistribution(MO, SO, "includeMax");
```

#### 273. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L3250` → after: `L2744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2744) · [Before (L3250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L3250)

```diff
-   38729: (ww, Pw, Uw) => {
+   38994: (OO, DO, MO) => {
```

#### 274. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L3252-L3253` → after: `L2746-L2747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2746-L2747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2746-L2747) · [Before (L3252-L3253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L3252-L3253)

```diff
-       b: () => Fw,
-       f: () => Dw
+       d: () => TO,
+       h: () => SO
```

#### 275. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L3257-L3258` → after: `L2751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/111.js#L2751) · [Before (L3257-L3258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/111.js#L3257-L3258)

```diff
-   },
-   38579: () => {}
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/112.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/112.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e)

#### 1. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/112.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/112.js#L4)

```diff
-   9801: (ww, Pw, Uw) => {
+   10233: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L8-L13` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/112.js#L8-L13) · [Before (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/112.js#L8-L13)

```diff
-     var Fw = Uw(1775),
-       Dw = Uw(425),
-       uw = Uw(1512),
-       jw = Uw(960),
-       pw = Uw(5843),
-       ow = Uw(5845);
+     var TO = MO(1774),
+       SO = MO(355),
+       HO = MO(1476),
+       IO = MO(863),
+       uO = MO(5791),
+       kO = MO(5797);
```

#### 3. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L34-L36` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/112.js#L34-L36) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/112.js#L34-L36)

```diff
-     var Kw = Uw(943),
-       tw = Uw(5981),
-       ew = Uw(1993);
+     var QO = MO(854),
+       LO = MO(5979),
+       gO = MO(1981);
```

#### 4. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L42-L46` → after: `L42-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L42-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/112.js#L42-L46) · [Before (L42-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/112.js#L42-L46)

```diff
-       return Kw.n.test(Uw) ? Uw : ""
-     }
- 
-     function hw(ww) {
-       return "number" === typeof ww && Number.isSafeInteger(ww) && ww >= 0 ? ww : 0
+       return QO.m.test(MO) ? MO : ""
+     }
+ 
+     function EO(OO) {
+       return "number" === typeof OO && Number.isSafeInteger(OO) && OO >= 0 ? OO : 0
```

#### 5. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L51-L53` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/112.js#L51-L53) · [Before (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/112.js#L51-L53)

```diff
-       const Dw = "string" === typeof ww ? ww : "",
-         uw = "" === Dw ? null : null !== (Pw = null === (Uw = document.getElementById(Dw)) || void 0 === Uw ? void 0 : Uw.closest(`[${tw.d}]`)) && void 0 !== Pw ? Pw : null,
-         jw = null !== (Fw = null === uw || void 0 === uw ? void 0 : uw.getAttribute(tw.d)) && void 0 !== Fw ? Fw : "";
+       const SO = "string" === typeof OO ? OO : "",
+         HO = "" === SO ? null : null !== (DO = null === (MO = document.getElementById(SO)) || void 0 === MO ? void 0 : MO.closest(`[${LO.d}]`)) && void 0 !== DO ? DO : null,
+         IO = null !== (TO = null === HO || void 0 === HO ? void 0 : HO.getAttribute(LO.d)) && void 0 !== TO ? TO : "";
```

#### 6. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L55-L56` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/112.js#L55-L56) · [Before (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/112.js#L55-L56)

```diff
-         placement: Kw.o.test(jw) ? jw : "",
-         adUnit: ((null === uw || void 0 === uw ? void 0 : uw.id) || Dw).replace(/[^A-Za-z0-9_.-]/g, "_").slice(0, Kw.Y)
+         placement: QO.p.test(IO) ? IO : "",
+         adUnit: ((null === HO || void 0 === HO ? void 0 : HO.id) || SO).replace(/[^A-Za-z0-9_.-]/g, "_").slice(0, QO.kb)
```

#### 7. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/112.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/112.js#L69)

```diff
-         }), this.counts.size >= 20 && this.send()) : Uw.ads = Math.min(Uw.ads + 1, Kw.W)
+         }), this.counts.size >= 20 && this.send()) : MO.ads = Math.min(MO.ads + 1, QO.jb)
```

#### 8. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L90` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/112.js#L106) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/112.js#L90)

```diff
-           console.error(`AD: couldn't count ${ww}`, Fw)
+           console.error(`AD: couldn't count ${OO}`, TO)
```

#### 9. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L110` → after: `L113-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/112.js#L113-L114) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/112.js#L110)

```diff
-       const Pw = new Zw;
+       const DO = new xO,
+         MO = new XO;
```

#### 10. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L112-L122` → after: `L116-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/112.js#L116-L117) · [Before (L112-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/112.js#L112-L122)

```diff
-       const Fw = gw("a Prebid win", (ww => {
-           Uw || function(ww, Pw) {
-             var Uw;
-             ww.add({
-               ...Ew(null === Pw || void 0 === Pw ? void 0 : Pw.adUnitCode),
-               source: "prebid",
-               advertiserDomain: Qw(null === Pw || void 0 === Pw || null === (Uw = Pw.meta) || void 0 === Uw ? void 0 : Uw.advertiserDomains),
-               gptAdvertiserId: 0,
-               gptOrderId: 0
-             })
-           }(Pw, ww)
+       const SO = pO("a GPT request", (OO => {
+           MO.requested(OO)
```

#### 11. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L125-L126` → after: `L120-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/112.js#L120-L121) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/112.js#L125-L126)

```diff
-           Uw || function(ww, Pw) {
-             var Uw, Fw, Dw, uw;
+           TO || function(OO, DO, MO) {
+             var TO, SO;
```

#### 12. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L130` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/112.js#L125) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/112.js#L130)

```diff
-               advertiserDomain: Qw(null === (Dw = Pw.slot) || void 0 === Dw || null === (uw = Dw.getTargeting) || void 0 === uw ? void 0 : uw.call(Dw, "hb_adomain")),
+               advertiserDomain: DO.rendered(MO.slot),
```

#### 13. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L134` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/112.js#L129) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/112.js#L134)

```diff
-           }(Pw, ww)
+           }(DO, MO, OO)
```

#### 14. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L136-L143` → after: `L131-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L131-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/112.js#L131-L142) · [Before (L136-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/112.js#L136-L143)

```diff
-         uw = Ww("pbjs.que", (() => {
-           var Pw;
-           return null === (Pw = ww.pbjs) || void 0 === Pw ? void 0 : Pw.que
-         }), gw("Prebid's wins: no listener", (() => {
-           var Pw, Uw;
-           null === (Pw = ww.pbjs) || void 0 === Pw || null === (Uw = Pw.onEvent) || void 0 === Uw || Uw.call(Pw, "bidWon", Fw)
-         }))),
-         jw = Ww("googletag.cmd", (() => {
+         IO = function(OO, DO, MO) {
+           let TO = 0,
+             SO = null;
+           const HO = () => {
+             SO = null;
+             const IO = DO();
+             "function" === typeof(null === IO || void 0 === IO ? void 0 : IO.push) ? IO.push(MO): ++TO < 120 ? SO = setTimeout(HO, 1e3) : console.warn(`AD: no ${OO} to count ads from`)
+           };
+           return HO(), () => {
+             null !== SO && clearTimeout(SO)
+           }
+         }("googletag.cmd", (() => {
```

#### 15. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L146` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/112.js#L145) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/112.js#L146)

```diff
-         }), gw("GPT's renders: no listener", (() => {
+         }), pO("GPT's events: no listeners", (() => {
```

#### 16. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L148` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/112.js#L147-L148) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/112.js#L148)

```diff
-           null === (Pw = ww.googletag) || void 0 === Pw || null === (Uw = Pw.pubads) || void 0 === Uw || null === (Fw = (uw = Uw.call(Pw)).addEventListener) || void 0 === Fw || Fw.call(uw, "slotRenderEnded", Dw)
+           const uO = null === (DO = OO.googletag) || void 0 === DO || null === (MO = DO.pubads) || void 0 === MO ? void 0 : MO.call(DO);
+           null === uO || void 0 === uO || null === (TO = uO.addEventListener) || void 0 === TO || TO.call(uO, "slotRequested", SO), null === uO || void 0 === uO || null === (IO = uO.addEventListener) || void 0 === IO || IO.call(uO, "slotRenderEnded", HO)
```

#### 17. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L157-L162` → after: `L157-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L157-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/112.js#L157-L162) · [Before (L157-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/112.js#L157-L162)

```diff
-         Uw || (Uw = !0, uw(), jw(), clearInterval(pw), ow(), Pw.send())
-       }
-     }
-     var sw = Uw(7617),
-       aw = Uw(7622),
-       Aw = Uw(2337);
+         TO || (TO = !0, IO(), clearInterval(uO), kO(), DO.send())
+       }
+     }
+     var CO = MO(7578),
+       ZO = MO(7580),
+       KO = MO(2310);
```
