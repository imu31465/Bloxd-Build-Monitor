# Changed — Bundle Modifications Report (Part 016 / 077)

- **Updated at**: `2026-12-16T01:21 JST`
- **Part**: `16 / 77` (**292** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 015](part-015.md) · [Part 017 →](part-017.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/330.js` (bgtm8b.a4ed267c → f5x29.8b65fa83 · continued)

- **File**: `bundles/bloxd.io/chunks/js/330.js` (104 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2)

#### 97. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1068-L1073` → after: `L1892-L1911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1892-L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L1892-L1911) · [Before (L1068-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L1068-L1073)

```diff
-         blockName: OO.str(),
-         radius: OO.long(),
-         EL: OO.long(),
-         Zk: OO.long(),
-         vk: OO.long(),
-         kL: OO.float()
+         resourceLogs: [{
+           resource: {
+             attributes: fx(JD)
+           },
+           scopeLogs: [{
+             scope: {
+               name: FD,
+               version: kD
+             },
+             logRecords: DD
+           }]
+         }]
+       }
+     }
+     var bx = class {
+       constructor(DD) {
+ ... (4 more added lines; see GitHub link above)
```

#### 98. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1077-L1078` → after: `L1930-L1933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1930-L1933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L1930-L1933) · [Before (L1077-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L1077-L1078)

```diff
-     function sy(OO) {
-       return OO.wh(jy)
+     function ix(DD, JD, FD, kD) {
+       const sD = Math.min(Math.max(0, JD - 1), 6),
+         UD = DD * Math.pow(2, sD);
+       return Math.round((void 0 === kD ? UD : Math.min(UD, Math.max(kD, DD))) * FD)
```

#### 99. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1082-L1089` → after: `L2077-L2256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2077-L2256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L2077-L2256) · [Before (L1082-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L1082-L1089)

```diff
-       return {
-         Zk: OO.long(),
-         vk: OO.long(),
-         Jk: OO.long(),
-         pk: OO.bool(),
-         mk: Zy(OO),
-         rk: my(OO),
-         OL: sy(OO)
+       return String(DD) + "000000"
+     }
+ 
+     function Yx(DD, JD, FD, kD) {
+       let sD = "";
+       return kD && (sD = Object.keys(kD).sort().map((DD => `${JSON.stringify(DD)}:${JSON.stringify(kD[DD])}`)).join(",")), `${DD}\0${JD}\0${null!=FD?FD:""}\0${sD}`
+     }
+     var Mx = class {
+       constructor(DD, JD, FD) {
+         this._instance = DD, this._config = JD, this._logger = FD, this._series = new Map, this._flushTimer = new bx((() => this.flush().catch((DD => {
+           this._logger.error("Metrics flush failed:", DD)
+         })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new us, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
+       }
+       count(DD) {
+         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           FD = arguments.length > 2 ? arguments[2] : void 0;
+ ... (164 more added lines; see GitHub link above)
```

#### 100. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1093-L1094` → after: `L2381-L2386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2381-L2386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L2381-L2386) · [Before (L1093-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L1093-L1094)

```diff
-     function iy(OO) {
-       return OO.wh(oy)
+     function ox(DD, JD) {
+       if (!ZF(DD))
+         if (LF(DD)) DD.forEach(JD);
+         else if ((DD => DD instanceof FormData)(DD)) DD.forEach(((DD, FD) => JD(DD, FD)));
+       else
+         for (const FD in DD) GF.call(DD, FD) && JD(DD[FD], FD)
```

#### 101. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1098-L1101` → after: `L2396-L2409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2396-L2409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L2396-L2409) · [Before (L1098-L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L1098-L1101)

```diff
-       return 0 === OO.index(2) ? null : function(OO) {
-         return {
-           name: OO.str(),
-           dL: iO(OO)
+       const JD = Object.keys(DD);
+       let FD = JD.length;
+       const kD = new Array(FD);
+       for (; FD--;) kD[FD] = [JD[FD], DD[JD[FD]]];
+       return kD
+     }
+     const Px = function(DD) {
+         return function() {
+           try {
+             for (var JD = arguments.length, FD = new Array(JD), kD = 0; kD < JD; kD++) FD[kD] = arguments[kD];
+             return DD.apply(this, FD)
+           } catch (DD) {
+             ax.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), ax.critical(DD)
+           }
```

#### 102. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1103` → after: `L2411-L2424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2411-L2424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L2411-L2424) · [Before (L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L1103)

```diff
-       }(OO)
+       },
+       lx = function(DD) {
+         const JD = {};
+         return ox(DD, (function(DD, FD) {
+           (IF(DD) && DD.length > 0 || VF(DD)) && (JD[FD] = DD)
+         })), JD
+       };
+ 
+     function Ox(DD) {
+       const JD = fs({}, DD);
+       for (const FD of ["name", "message", "stack", "cause", "errors"]) try {
+         FD in DD && (JD[FD] = DD[FD])
+       } catch (DD) {}
+       return JD
```

#### 103. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1107-L1112` → after: `L2429-L2445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2429-L2445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L2429-L2445) · [Before (L1107-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L1107-L1112)

```diff
-       return 0 === OO.index(2) ? null : function(OO) {
-         return {
-           terrain: ly(OO),
-           BL: sy(OO)
-         }
-       }(OO)
+       const JD = null == DD ? void 0 : DD.hostname;
+       if (!IF(JD)) return !1;
+       const FD = JD.split(".").slice(-2).join(".");
+       for (const kD of Qx)
+         if (FD === kD) return !1;
+       return !0
+     }
+ 
+     function wx(DD, JD, FD, kD) {
+       const {
+         capture: sD = !1,
+         passive: UD = !0
+       } = null != kD ? kD : {};
+       null == DD || DD.addEventListener(JD, FD, {
+         capture: sD,
+         passive: UD
+ ... (1 more added lines; see GitHub link above)
```

#### 104. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1116-L1121` → after: `L2449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L2449) · [Before (L1116-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L1116-L1121)

```diff
-       return 0 === OO.index(2) ? null : function(OO) {
-         return {
-           layers: iy(OO),
-           LL: Ty(OO)
-         }
-       }(OO)
+       return "ph_toolbar_internal" === DD.name
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/331.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/331.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430)

#### 1. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L4` → after: `L4-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L4-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/331.js#L4-L80) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/331.js#L4)

```diff
-   43038: (OO, yO, EO) => {
+   42732: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       getBlockFaces: () => tD,
+       getBlockTextureUrl: () => eD,
+       getIngameIconUrl: () => rD,
+       getItemIconUrl: () => hD,
+       getItemTextureUrl: () => yD,
+       getParticleTextureUrl: () => GD
+     });
+     var kD = FD(12758),
+       sD = FD(42738),
+       UD = FD(12677),
+       xD = FD(5916);
+     const dD = new Set,
+       uD = new Set;
+     let pD = null;
+ ... (61 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L6-L21` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/331.js#L82) · [Before (L6-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/331.js#L6-L21)

```diff
-       e: () => LO,
-       f: () => zO
-     });
-     let kO = Number.NEGATIVE_INFINITY;
- 
-     function LO() {
-       kO = performance.now()
-     }
- 
-     function zO(OO, yO) {
-       return yO - kO <= OO
-     }
-   },
-   43009: (OO, yO, EO) => {
-     EO.d(yO, {
-       c: () => kO
+       e: () => kD
```

#### 3. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L24-L52` → after: `L85-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L85-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/331.js#L85-L240) · [Before (L24-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/331.js#L24-L52)

```diff
-       stop: () => kO,
-       fade: () => kO,
-       rate: () => kO,
-       getVolume: () => 0,
-       getRelativeVolume: () => 0,
-       setRelativeVolume: () => kO,
-       setPannerAttr: () => kO,
-       setPosition: () => kO,
-       setMuffle: () => kO
-     }
-   },
-   43046: (OO, yO, EO) => {
-     EO.d(yO, {
-       e: () => QO,
-       g: () => HO,
-       i: () => BO
- ... (13 more removed lines; see GitHub link above)
+       "skyblock:forged:astral-astral-astral": {
+         name: "Heart of the Cosmos",
+         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
+         damageMultiplier: 1.8,
+         cooldownMultiplier: .8,
+         ability: "starfall"
+       },
+       "skyblock:forged:astral-moonstone-sanguine": {
+         name: "Eclipse Edge",
+         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
+         damageMultiplier: 1.7,
+         cooldownMultiplier: .81,
+         ability: "eclipseField"
+       },
+       "skyblock:forged:astral-diamond-moonstone": {
+         name: "Starcutter",
+ ... (140 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/332.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/332.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1)

#### 1. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/332.js#L4-L6) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/332.js#L4-L8)

```diff
-   43171: (OO, yO, EO) => {
-     EO.d(yO, {
-       e: () => VO,
-       f: () => BO,
-       g: () => QO
+   42781: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       playDocsSound: () => uD
```

#### 2. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L10-L17` → after: `L8-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/332.js#L8-L26) · [Before (L10-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/332.js#L10-L17)

```diff
-     var kO = EO(2441),
-       LO = EO(1475),
-       zO = EO(42822),
-       nO = EO(42824),
-       dO = EO(42847);
-     const BO = new class {
-       constructor() {
-         this.members = new Map
+     var kD = FD(7616),
+       sD = FD(12619),
+       UD = FD(1455),
+       xD = FD(12612);
+     const dD = new Map;
+ 
+     function uD(DD, JD, FD, uD, pD) {
+       let zD, jD = 0;
+       if (JD) zD = new kD.Howl({
+         src: [`${UD.clientSideServerUrls.staticUrl}/sounds/music/${DD}.mp3`],
+         html5: !0,
+         volume: FD
+       });
+       else {
+         const JD = (0, sD.z)(DD);
+         jD = JD.ms / 1e3, zD = dD.get(DD), zD || (zD = new kD.Howl({
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L19-L23` → after: `L28-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L28-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/332.js#L28-L48) · [Before (L19-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/332.js#L19-L23)

```diff
-       apply(OO) {
-         const yO = {
-           added: [],
-           removed: [],
-           settingChanges: []
+       const tD = JD ? zD.play() : zD.play(xD.c);
+       (0, xD.e)(zD, FD, tD), uD > 0 && zD.seek(uD, tD);
+       const eD = () => {
+         const DD = zD.duration();
+         return JD || DD > 0 ? DD : jD
+       };
+       let yD = !1;
+       const hD = DD => {
+           yD || (yD = !0, zD.off("play", rD, tD), zD.off("end", GD, tD), zD.off("loaderror", LD), zD.off("playerror", BD, tD), JD && zD.unload(), pD.onEnd(DD))
+         },
+         rD = () => {
+           pD.onPlay(eD())
+         },
+         GD = () => {
+           hD(!1)
+         },
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L25-L38` → after: `L50-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L50-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/332.js#L50-L71) · [Before (L25-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/332.js#L25-L38)

```diff
-         for (const kO of OO.UO) {
-           let OO = this.members.get(kO.RO);
-           if (OO || (OO = {
-               name: null,
-               settings: {}
-             }, this.members.set(kO.RO, OO), yO.added.push(kO.RO)), null !== kO.KO && (OO.name = kO.KO), null !== kO.cO || kO.FO.length > 0) {
-             const EO = null === kO.cO ? {} : JSON.parse(kO.cO);
-             Object.assign(OO.settings, EO);
-             for (const yO of kO.FO) delete OO.settings[yO], EO[yO] = void 0;
-             yO.settingChanges.push({
-               playerId: kO.RO,
-               settings: EO
-             })
-           }
+       return zD.on("play", rD, tD), zD.once("end", GD, tD), zD.once("loaderror", LD), zD.once("playerror", BD, tD), {
+         pause: () => {
+           zD.pause(tD)
+         },
+         resume: () => {
+           zD.play(tD)
+         },
+         seek: DD => {
+           const JD = eD(),
+             FD = Math.max(DD, 0);
+           zD.seek(JD > 0 ? Math.min(FD, JD) : FD, tD)
+         },
+         PB: () => {
+           const DD = zD.seek(tD);
+           return "number" === typeof DD ? Math.max(0, DD) : 0
+         },
+ ... (6 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/333.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/333.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613)

#### 1. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4-L9` → after: `L5-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/333.js#L5-L25) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/333.js#L4-L9)

```diff
-   43232: (OO, yO, EO) => {
-     EO.r(yO), EO.d(yO, {
-       AchievementsMenuBody: () => vO,
-       AchievementsTabLabel: () => KO,
-       AchievementsTabShown: () => GO,
-       default: () => FO
+   45506: DD => {
+     DD.exports = function(DD) {
+       return null != DD && null != DD.constructor && "function" === typeof DD.constructor.isBuffer && DD.constructor.isBuffer(DD)
+     }
+   },
+   45490: (DD, JD, FD) => {
+     var kD = FD(45492),
+       sD = FD(45500),
+       UD = FD(45506);
+     FD.g.__TYPEDARRAY_POOL || (FD.g.__TYPEDARRAY_POOL = {
+       UINT8: sD([32, 0]),
+       UINT16: sD([32, 0]),
+       UINT32: sD([32, 0]),
+       INT8: sD([32, 0]),
+       INT16: sD([32, 0]),
+       INT32: sD([32, 0]),
+ ... (5 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11-L28` → after: `L27-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L27-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/333.js#L27-L54) · [Before (L11-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/333.js#L11-L28)

```diff
-     EO(40928);
-     var kO = EO(58),
-       LO = EO(399),
-       zO = EO(1235),
-       nO = EO(1358),
-       dO = EO(1787),
-       BO = EO(43237),
-       HO = EO(43279),
-       QO = EO(43282),
-       hO = EO(43298),
-       VO = EO(43362),
-       tO = EO(43312),
-       gO = EO(43368),
-       wO = EO(40967),
-       bO = EO(43380),
-       DO = EO(37715),
- ... (2 more removed lines; see GitHub link above)
+     var xD = "undefined" !== typeof Uint8ClampedArray,
+       dD = FD.g.__TYPEDARRAY_POOL;
+     dD.UINT8C || (dD.UINT8C = sD([32, 0])), dD.BUFFER || (dD.BUFFER = sD([32, 0]));
+     var uD = dD.DATA,
+       pD = dD.BUFFER;
+ 
+     function zD(DD) {
+       if (DD) {
+         var JD = DD.length || DD.byteLength,
+           FD = kD.log2(JD);
+         uD[FD].push(DD)
+       }
+     }
+ 
+     function jD(DD) {
+       DD = kD.nextPow2(DD);
+ ... (12 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L32-L58` → after: `L153-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L153-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/333.js#L153-L680) · [Before (L32-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/333.js#L32-L58)

```diff
-       let {
-         labelled: kO
-       } = OO;
-       const {
-         t: LO,
-         selectedLanguage: zO
-       } = (0, nO.B)(), {
-         claimable: dO
-       } = (0, HO.f)(), BO = (0, HO.i)(), QO = (0, wO.f)(BO ? null : gO.d), hO = (0, gO.g)("loaded" === QO.status ? QO.response : null, null), VO = BO ? dO.length : null !== (yO = null === (EO = hO.snapshot) || void 0 === EO ? void 0 : EO.claimable.length) && void 0 !== yO ? yO :  … [truncated]
-       return (0, UO.jsxs)(UO.Fragment, {
-         children: [(0, UO.jsx)("span", {
-           className: kO ? "PauseMenuIconName" : "VisuallyHidden",
-           children: LO("achievements:tab")
-         }), VO > 0 && (0, UO.jsx)("span", {
-           className: "AchievementsTabCount",
-           role: "img",
- ... (11 more removed lines; see GitHub link above)
+       return JD = (DD > 65535) << 4, JD |= FD = ((DD >>>= JD) > 255) << 3, JD |= FD = ((DD >>>= FD) > 15) << 2, (JD |= FD = ((DD >>>= FD) > 3) << 1) | (DD >>>= FD) >> 1
+     }, JD.log10 = function(DD) {
+       return DD >= 1e9 ? 9 : DD >= 1e8 ? 8 : DD >= 1e7 ? 7 : DD >= 1e6 ? 6 : DD >= 1e5 ? 5 : DD >= 1e4 ? 4 : DD >= 1e3 ? 3 : DD >= 100 ? 2 : DD >= 10 ? 1 : 0
+     }, JD.popCount = function(DD) {
+       return 16843009 * ((DD = (858993459 & (DD -= DD >>> 1 & 1431655765)) + (DD >>> 2 & 858993459)) + (DD >>> 4) & 252645135) >>> 24
+     }, JD.countTrailingZeros = FD, JD.nextPow2 = function(DD) {
+       return DD += 0 === DD, --DD, DD |= DD >>> 1, DD |= DD >>> 2, DD |= DD >>> 4, DD |= DD >>> 8, (DD |= DD >>> 16) + 1
+     }, JD.prevPow2 = function(DD) {
+       return DD |= DD >>> 1, DD |= DD >>> 2, DD |= DD >>> 4, DD |= DD >>> 8, (DD |= DD >>> 16) - (DD >>> 1)
+     }, JD.parity = function(DD) {
+       return DD ^= DD >>> 16, DD ^= DD >>> 8, DD ^= DD >>> 4, 27030 >>> (DD &= 15) & 1
+     };
+     var kD = new Array(256);
+     ! function(DD) {
+       for (var JD = 0; JD < 256; ++JD) {
+         var FD = JD,
+ ... (512 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L60-L62` → after: `L682-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L682-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/333.js#L682-L770) · [Before (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/333.js#L60-L62)

```diff
-       claimAll: async () => {
-         if (!BO.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
-         (0, wO.d)()
+       scanBipartite: function(DD, JD, FD, kD, sD, dD, zD, jD, tD, eD, GD, BD) {
+         var LD = 0,
+           SD = 2 * DD,
+           fD = JD,
+           nD = JD + DD,
+           qD = 1,
+           ID = 1;
+         kD ? ID = xD : qD = xD;
+         for (var cD = sD; cD < dD; ++cD) {
+           var CD = cD + qD,
+             ZD = SD * cD;
+           yD[LD++] = zD[ZD + fD], yD[LD++] = -CD, yD[LD++] = zD[ZD + nD], yD[LD++] = CD
+         }
+         for (cD = tD; cD < eD; ++cD) {
+           CD = cD + ID;
+           var VD = SD * cD;
+ ... (73 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L66-L147` → after: `L786-L1435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L786-L1435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/333.js#L786-L1435) · [Before (L66-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/333.js#L66-L147)

```diff
-     function FO() {
-       const OO = (0, HO.f)(),
-         yO = !0 === OO.hidden;
-       (0, kO.useEffect)((() => {
-         yO && zO.c.openPage(LO.m.SETTINGS)
-       }), [yO]);
-       const EO = (0, HO.i)(),
-         nO = (0, tO.f)(),
-         [BO] = (0, kO.useState)(bO.f);
-       (0, kO.useEffect)((() => {
-         (0, dO.reportAnalyticsClick)({
-           id: "achievements.open_menu"
-         }), (0, bO.d)()
-       }), []);
-       const QO = (0, wO.f)(EO ? null : gO.d),
-         hO = (0, gO.g)("loaded" === QO.status ? QO.response : null, gO.b);
- ... (66 more removed lines; see GitHub link above)
+     function hD(DD, JD, FD, kD) {
+       var sD = JD[kD],
+         UD = DD[FD - 1];
+       DD[sD] = UD, JD[UD] = sD
+     }
+ 
+     function rD(DD, JD, FD, kD) {
+       DD[FD] = kD, JD[kD] = FD
+     }
+   },
+   45500: DD => {
+     function JD(DD, FD, kD) {
+       var sD = 0 | DD[kD];
+       if (sD <= 0) return [];
+       var UD, xD = new Array(sD);
+       if (kD === DD.length - 1)
+ ... (634 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L149-L177` → after: `L1437-L1509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1437-L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/333.js#L1437-L1509) · [Before (L149-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/333.js#L149-L177)

```diff
-       return (0, UO.jsx)(DO.c, {
-         className: "AchievementsMenu",
-         children: (0, UO.jsxs)("div", {
-           className: "AchievementsMenuInner",
-           children: [(0, UO.jsxs)("div", {
-             className: "AchievementsMenuHeader",
-             children: [(0, UO.jsx)(VO.d, {
-               level: yO.level,
-               wide: !0
-             }), LO && (0, UO.jsx)(hO.d, {
-               snapshot: yO,
-               claims: LO,
-               className: "AchievementsMenuClaimAll",
-               failedClassName: "AchievementsMenuNotice"
-             }), !yO.hasRecord && (0, UO.jsx)("span", {
-               className: "AchievementsMenuNotice",
- ... (13 more removed lines; see GitHub link above)
+ 
+     function gJ(DD, JD) {
+       return !!(JD = null == JD ? sD : JD) && ("number" == typeof DD || mD.test(DD)) && DD > -1 && DD % 1 == 0 && DD < JD
+     }
+ 
+     function vJ(DD) {
+       var JD = DD && DD.constructor;
+       return DD === ("function" == typeof JD && JD.prototype || wD)
+     }
+ 
+     function PJ(DD) {
+       if (null != DD) {
+         try {
+           return DJ.call(DD)
+         } catch (JD) {}
+         try {
+ ... (57 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L180` → after: `L1512-L1770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1512-L1770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/333.js#L1512-L1770) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/333.js#L180)

```diff
-   43380: (OO, yO, EO) => {
+   45377: (DD, JD, FD) => {
+     var kD = FD(45379),
+       sD = FD(45381),
+       UD = "undefined" !== typeof Float64Array;
+ 
+     function xD(DD, JD) {
+       return DD[0] - JD[0]
+     }
+ 
+     function dD() {
+       var DD, JD = this.stride,
+         FD = new Array(JD.length);
+       for (DD = 0; DD < FD.length; ++DD) FD[DD] = [Math.abs(JD[DD]), DD];
+       FD.sort(xD);
+       var kD = new Array(FD.length);
+       for (DD = 0; DD < kD.length; ++DD) kD[DD] = FD[DD][1];
+ ... (243 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L184` → after: `L1774-L1778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1774-L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/333.js#L1774-L1778) · [Before (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/333.js#L184)

```diff
-       i: () => zO
+       j: () => eD,
+       l: () => uD,
+       p: () => jD,
+       s: () => zD,
+       u: () => pD
```

#### 9. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L186-L189` → after: `L1780-L1797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1780-L1797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/333.js#L1780-L1797) · [Before (L186-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/333.js#L186-L189)

```diff
-     const kO = 5e3;
-     let LO = null;
- 
-     function zO(OO) {
+     var kD = FD(43276),
+       sD = FD(43340),
+       UD = FD(43292);
+     class xD {
+       constructor(DD, JD, FD) {
+         this.name = DD, this.from = JD, this.to = FD
+       }
+       clone() {
+         return new xD(this.name, this.from, this.to)
+       }
+     }
+     var dD = FD(43326);
+     const uD = Object.freeze(new kD.d(0, 0, 0, 0)),
+       pD = Object.freeze(kD.l.Zero()),
+       zD = Object.freeze(kD.k.Zero()),
+       jD = Object.freeze(dD.b.Zero()),
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L191-L192` → after: `L1799-L3356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1799-L3356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/333.js#L1799-L3356) · [Before (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/333.js#L191-L192)

```diff
-         key: OO,
-         atMs: performance.now()
+         key: 0,
+         repeatCount: 0,
+         NJ: 2
+       };
+     class hD {
+       static _PrepareAnimation(DD, JD, FD, UD, xD, uD, pD, zD) {
+         let jD;
+         if (!isNaN(parseFloat(xD)) && isFinite(xD) ? jD = hD.ANIMATIONTYPE_FLOAT : xD instanceof kD.d ? jD = hD.ANIMATIONTYPE_QUATERNION : xD instanceof kD.l ? jD = hD.ANIMATIONTYPE_VECTOR3 : xD instanceof kD.k ? jD = hD.ANIMATIONTYPE_VECTOR2 : xD instanceof sD.d ? jD = hD.ANIMAT … [truncated]
+         const tD = new hD(DD, JD, FD, jD, pD),
+           eD = [{
+             frame: 0,
+             value: xD
+           }, {
+             frame: UD,
+             value: uD
+           }];
+ ... (1542 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L196-L197` → after: `L3360-L4618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3360-L4618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/333.js#L3360-L4618) · [Before (L196-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/333.js#L196-L197)

```diff
-     function nO() {
-       return LO && performance.now() - LO.atMs < kO ? LO.key : null
+     function RD(DD, JD) {
+       return isNaN(DD) ? JD : DD
+     }
+     let HD = (() => {
+         var DD;
+         let JD, FD, kD, pD, jD, tD, hD, rD, fD, qD, ID, cD, CD, ZD, VD, bD, TD, iD, mD, KD, YD, MD, ND, HD, oD, gD, vD, PD, lD = SD.d,
+           OD = [],
+           QD = [],
+           XD = [],
+           wD = [],
+           WD = [],
+           AD = [],
+           DJ = [],
+           JJ = [],
+           FJ = [],
+           kJ = [],
+ ... (1243 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L200-L201` → after: `L4621-L4782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4621-L4782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/333.js#L4621-L4782) · [Before (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/333.js#L200-L201)

```diff
-     function dO() {
-       LO = null
+     function nD(DD, JD) {
+       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+         kD = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+       const sD = JD.useDelayedTextureLoading;
+       JD.useDelayedTextureLoading = !1;
+       const UD = new LD(DD, JD, null, !1, null, null, null, void 0, !0, FD, kD);
+       return JD.useDelayedTextureLoading = sD, UD
+     }
+ 
+     function qD(DD, JD, FD) {
+       const kD = jD.b.Parse((() => {
+         let kD = !1;
+         return DD.prefiltered && (kD = DD.prefiltered), new LD(FD + (DD.url ?? DD.name), JD, DD.extensions, !1, DD.files || null, null, null, void 0, kD, DD.forcedExtension)
+       }), DD, JD);
+       if (DD.boundingBoxPosition && (kD.boundingBoxPosition = xD.l.FromArray(DD.boundingBoxPosition)), DD.boundingBoxSize && (kD.boundingBoxSize = xD.l.FromArray(DD.boundingBoxSize)), DD.animations)
+         for (let sD = 0; sD < DD.animations.length; sD++) {
+ ... (146 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/334.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/334.js` (82 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069)

#### 1. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L4)

```diff
-   43243: (OO, yO, EO) => {
+   43442: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L6)

```diff
-       d: () => zO,
+       e: () => dD,
+       f: () => hD,
```

#### 3. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L8` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L9) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L8)

```diff
-       i: () => LO
+       k: () => uD
```

#### 4. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L10` → after: `L11-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L11-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L11-L181) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L10)

```diff
-     var kO = EO(40977);
+     var kD = FD(43222),
+       sD = FD(43127),
+       UD = FD(43364),
+       xD = FD(43260);
+     class dD {
+       get qP() {
+         return this._isDisposed
+       }
+       constructor(DD, JD, FD) {
+         let sD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+           UD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           dD = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           uD = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+           pD = arguments.length > 7 ? arguments[7] : void 0,
+           zD = arguments.length > 8 ? arguments[8] : void 0;
+         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, xD.b)(), DD && DD.pW ? this._engine = DD.pW().vG() : this._engine = DD, this._updatable = FD, this._instanced = dD, this._divisor = pD || 1, this._label = zD, JD instanceof kD.c ? (this._data = null, this._buffer = JD) … [truncated]
+ ... (155 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L13-L16` → after: `L184-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L184-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L184-L204) · [Before (L13-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L13-L16)

```diff
-       const yO = new Map;
-       for (const kO of OO) {
-         var EO;
-         if (kO) yO.set(kO.currency, (null !== (EO = yO.get(kO.currency)) && void 0 !== EO ? EO : 0) + kO.amount)
+       switch (DD) {
+         case uD.UVKind:
+         case uD.UV2Kind:
+         case uD.UV3Kind:
+         case uD.UV4Kind:
+         case uD.UV5Kind:
+         case uD.UV6Kind:
+           return 2;
+         case uD.NormalKind:
+         case uD.PositionKind:
+           return 3;
+         case uD.ColorKind:
+         case uD.ColorInstanceKind:
+         case uD.MatricesIndicesKind:
+         case uD.MatricesIndicesExtraKind:
+         case uD.MatricesWeightsKind:
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18-L22` → after: `L206-L29676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L206-L29676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L206-L29676) · [Before (L18-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L18-L22)

```diff
-       return [...yO].map((OO => {
-         let [yO, EO] = OO;
-         return {
-           currency: yO,
-           amount: EO
+     }
+ 
+     function zD(DD) {
+       return DD instanceof Int8Array ? uD.BYTE : DD instanceof Uint8Array ? uD.UNSIGNED_BYTE : DD instanceof Int16Array ? uD.SHORT : DD instanceof Uint16Array ? uD.UNSIGNED_SHORT : DD instanceof Int32Array ? uD.INT : DD instanceof Uint32Array ? uD.UNSIGNED_INT : uD.FLOAT
+     }
+ 
+     function jD(DD) {
+       return (0, UD.q)(DD)
+     }
+ 
+     function tD(DD, JD, FD, kD, sD, xD, dD, uD) {
+       (0, UD.i)(DD, JD, FD, kD, sD, xD, dD, ((DD, JD) => {
+         for (let FD = 0; FD < kD; FD++) uD(DD[FD], JD + FD)
+       }))
+     }
+ 
+ ... (29455 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L24-L44` → after: `L29678-L29709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R29678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L29678-L29709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L29678-L29709) · [Before (L24-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L24-L44)

```diff
-       }))
-     }
- 
-     function zO(OO) {
-       let yO = 0;
-       for (const EO of OO.achClaims) yO += EO.achXp;
-       return {
-         keys: OO.achClaims.map((OO => {
-           let {
-             achKey: yO
-           } = OO;
-           return yO
-         })),
-         xp: yO,
-         rewards: LO(OO.achClaims.map((OO => {
-           let {
- ... (5 more removed lines; see GitHub link above)
+         if (!this.activeCamera) return;
+         this.onBeforeActiveMeshesEvaluationObservable.notifyObservers(this), this.activeCamera._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(),  … [truncated]
+         for (let sD = 0, UD = this._beforeEvaluateActiveMeshStage; sD < UD.length; sD++) {
+           UD[sD].action()
+         }
+         const DD = this.getActiveMeshCandidates(),
+           JD = DD.length,
+           FD = vD.c.Enabled,
+           kD = this.customLODSelector;
+         for (let sD = 0; sD < JD; sD++) {
+           const JD = DD.data[sD],
+             UD = !kD && !JD.fFD && !JD._internalMeshDataInfo?._LODLevels.length;
+           let xD, dD;
+           if ((UD || (xD = JD._internalAbstractMeshDataInfo._currentLOD.get(this.activeCamera), xD ? xD[1] = -1 : (xD = [JD, -1], JD._internalAbstractMeshDataInfo._currentLOD.set(this.activeCamera, xD))), !JD.isBlocked) && (FD && this._totalVertices.addCount(JD.getTotalVertices() … [truncated]
+             if (JD.computeWorldMatrix(), JD.actionManager && JD.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(JD), UD) dD = JD;
+             else if (dD = kD ? kD(JD, this.activeCamera) : JD.getLOD(this.activeCamera), xD[0] = dD, xD[1] = this._frameId, void 0 === dD || null === dD) continue;
+ ... (16 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L46-L47` → after: `L29711-L29712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R29711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L29711-L29712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L29711-L29712) · [Before (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L46-L47)

```diff
-         }))),
-         newLevel: kO.b ? OO.achNewLevel : null
+           this.onAfterParticlesRenderingObservable.notifyObservers(this)
+         }
```

#### 9. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L49-L57` → after: `L29714-L29715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R29714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L29714-L29715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L29714-L29715) · [Before (L49-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L49-L57)

```diff
-     }
- 
-     function nO(OO, yO) {
-       const EO = [OO.newLevel, yO.newLevel].filter((OO => null !== OO));
-       return {
-         keys: [...OO.keys, ...yO.keys],
-         xp: OO.xp + yO.xp,
-         rewards: LO([...OO.rewards, ...yO.rewards]),
-         newLevel: 0 === EO.length ? null : Math.max(...EO)
+       _prepareSkeleton(DD) {
+         this._skeletonsEnabled && DD.skeleton && (this._activeSkeletons.pushNoDuplicate(DD.skeleton) && (DD.skeleton.prepare(), this._activeBones.addCount(DD.skeleton.bones.length, !1)), DD.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(DD) && this.frameG … [truncated]
```

#### 10. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L59-L78` → after: `L29717-L29728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R29717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L29717-L29728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L29717-L29728) · [Before (L59-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L59-L78)

```diff
-     }
-   },
-   43247: (OO, yO, EO) => {
-     EO.d(yO, {
-       e: () => gO
-     });
-     var kO = EO(4226),
-       LO = EO(4230),
-       zO = EO(40942),
-       nO = EO(40964),
-       dO = EO(43252),
-       BO = EO(38300),
-       HO = EO(40977),
-       QO = EO(43270),
-       hO = EO(4221);
-     class VO {
- ... (4 more removed lines; see GitHub link above)
+       _activeMesh(DD, JD) {
+         this._prepareSkeleton(JD);
+         let FD = DD.qFD || DD.fFD || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || JD.rM;
+         if (JD && JD.eZ && JD.eZ.length > 0) {
+           const kD = this.getActiveSubMeshCandidates(JD),
+             sD = kD.length;
+           FD = FD || 1 === sD;
+           for (let UD = 0; UD < sD; UD++) {
+             const sD = kD.data[UD];
+             this._evaluateSubMesh(sD, JD, DD, FD)
+           }
+         }
```

#### 11. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L80-L81` → after: `L29730-L29737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R29730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L29730-L29737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L29730-L29737) · [Before (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L80-L81)

```diff
-       get release() {
-         return "function" === typeof this.releaseNow ? this.releaseNow() : this.releaseNow
+       updateTransformMatrix(DD) {
+         const JD = this.activeCamera;
+         if (JD)
+           if (JD._renderingMultiview) {
+             const FD = JD._rigCameras[0],
+               kD = JD._rigCameras[1];
+             this.setTransformMatrix(FD.getViewMatrix(), FD.getProjectionMatrix(DD), kD.getViewMatrix(), kD.getProjectionMatrix(DD))
+           } else this.setTransformMatrix(JD.getViewMatrix(), JD.getProjectionMatrix(DD))
```

#### 12. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L83-L84` → after: `L29739-L29741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R29739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L29739-L29741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L29739-L29741) · [Before (L83-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L83-L84)

```diff
-       isUnlocked(OO) {
-         return Object.hasOwn(this.record.unlocks, OO)
+       _bindFrameBuffer(DD) {
+         let JD = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         this._useCurrentFrameBuffer || (DD && DD._multiviewTexture ? DD._multiviewTexture._bindFrameBuffer() : DD && DD.outputRenderTarget ? DD.outputRenderTarget._bindFrameBuffer() : this._engine._currentFrameBufferIsDefaultFrameBuffer() || this._engine.restoreDefaultFramebuffer … [truncated]
```

#### 13. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L86-L87` → after: `L29743-L29748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R29743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L29743-L29748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L29743-L29748) · [Before (L86-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L86-L87)

```diff
-       isClaimed(OO) {
-         return Object.hasOwn(this.record.claims, OO)
+       _clearFrameBuffer(DD) {
+         if (DD && DD._multiviewTexture);
+         else if (DD && DD.outputRenderTarget && !DD._renderingMultiview) {
+           const JD = DD.outputRenderTarget;
+           JD.onClearObservable.hasObservers() ? JD.onClearObservable.notifyObservers(this._engine) : JD.skipInitialClear || DD.isRightCamera || (this.autoClear && this._engine.clear(JD.clearColor || this._clearColor, !JD._cleared, !0, !0), JD._cleared = !0)
+         } else this._defaultFrameBufferCleared ? this._engine.clear(null, !1, !0, !0) : (this._defaultFrameBufferCleared = !0, this._clear())
```

#### 14. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L89-L90` → after: `L29750-L29811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R29750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L29750-L29811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L29750-L29811) · [Before (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L89-L90)

```diff
-       isClaimable(OO) {
-         return this.isUnlocked(OO) && !this.isClaimed(OO) && null !== this.Rh.getDefinition(OO) && this.release.isKeyShown(OO)
+       _renderForCamera(DD, JD) {
+         let FD = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         if (DD && DD._skipRendering) return;
+         const sD = this._engine;
+         if (this._activeCamera = DD, !this.activeCamera) throw new Error("Active camera not set");
+         if (sD.setViewport(this.activeCamera.viewport), this.resetCachedMaterial(), this._renderId++, !this.prePass && FD) {
+           let JD = !0;
+           DD._renderingMultiview && DD.outputRenderTarget && (JD = DD.outputRenderTarget.skipInitialClear, this.autoClear && (this._defaultFrameBufferCleared = !1, DD.outputRenderTarget.skipInitialClear = !1)), this._bindFrameBuffer(this._activeCamera), DD._renderingMultiview &&  … [truncated]
+         }
+         this.updateTransformMatrix(), this.onBeforeCameraRenderObservable.notifyObservers(this.activeCamera), this._engine.currentRenderPassId = DD.outputRenderTarget?.renderPassId ?? DD.renderPassId ?? 0, this._evaluateActiveMeshes();
+         for (let kD = 0; kD < this._softwareSkinnedMeshes.length; kD++) {
+           const DD = this._softwareSkinnedMeshes.data[kD];
+           DD.applySkeleton(DD.skeleton)
+         }
+         this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.concatWithNoDuplicate(this._materialsRenderTargets), DD.customRenderTargets && DD.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(DD.customRenderTargets), JD  … [truncated]
+         for (let kD = 0, dD = this._gatherActiveCameraRenderTargetsStage; kD < dD.length; kD++) {
+ ... (46 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L92-L97` → after: `L29813-L29821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R29813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L29813-L29821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L29813-L29821) · [Before (L92-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L92-L97)

```diff
-       getClaimableKeys() {
-         let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-         return Object.keys(this.record.unlocks).filter((yO => {
-           var EO;
-           return this.isClaimable(yO) && (null === OO || (null === (EO = (0, kO.e)(yO)) || void 0 === EO ? void 0 : EO.scope) === OO)
-         })).sort(((OO, yO) => this.record.unlocks[OO] - this.record.unlocks[yO]))
+       _processSubCameras(DD) {
+         let JD = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         if (0 === DD.cameraRigMode || DD._renderingMultiview) return DD._renderingMultiview && !this._multiviewSceneUbo && this._createMultiviewUbo(), this._renderForCamera(DD, void 0, JD), void this.onAfterRenderCameraObservable.notifyObservers(DD);
+         if (DD._useMultiviewToSingleView) this._renderMultiviewToSingleView(DD);
+         else {
+           this.onBeforeCameraRenderObservable.notifyObservers(DD);
+           for (let JD = 0; JD < DD._rigCameras.length; JD++) this._renderForCamera(DD._rigCameras[JD], DD)
+         }
+         this._activeCamera = DD, this.updateTransformMatrix(), this.onAfterRenderCameraObservable.notifyObservers(DD)
```

#### 16. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L99-L101` → after: `L29823-L29840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R29823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L29823-L29840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L29823-L29840) · [Before (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L99-L101)

```diff
-       getCounter(OO, yO) {
-         var EO;
-         return OO === LO.ib && LO.D.includes(yO) ? this.getDerivedCounters()[yO] : null !== (EO = this.record.counters[(0, kO.c)(OO, yO)]) && void 0 !== EO ? EO : 0
+       _checkIntersections() {
+         for (let DD = 0; DD < this._meshesForIntersections.length; DD++) {
+           const JD = this._meshesForIntersections.data[DD];
+           if (JD.actionManager)
+             for (let DD = 0; JD.actionManager && DD < JD.actionManager.actions.length; DD++) {
+               const FD = JD.actionManager.actions[DD];
+               if (12 === FD.trigger || 13 === FD.trigger) {
+                 const DD = FD.getTriggerParameter(),
+                   kD = DD.mesh ? DD.mesh : DD,
+                   sD = kD.bkD(JD, DD.usePreciseIntersection),
+                   UD = JD._intersectionsInProgress.indexOf(kD);
+                 sD && -1 === UD ? 12 === FD.trigger ? (FD._executeCurrent(yD.CreateNew(JD, void 0, kD)), JD._intersectionsInProgress.push(kD)) : 13 === FD.trigger && JD._intersectionsInProgress.push(kD) : !sD && UD > -1 && (13 === FD.trigger && FD._executeCurrent(yD.CreateNew(JD, … [truncated]
+                   const JD = DD.mesh ? DD.mesh : DD;
+                   return kD === JD
+                 })) && 13 !== FD.trigger || JD._intersectionsInProgress.splice(UD, 1))
+               }
+ ... (2 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L103-L114` → after: `L29842-L29856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R29842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L29842-L29856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L29842-L29856) · [Before (L103-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L103-L114)

```diff
-       getDerivedCounters() {
-         const {
-           shown: OO
-         } = this.release;
-         let yO = 0;
-         for (const kO in this.record.unlocks) !kO.startsWith(`${LO.ib}/`) && OO.getDefinition(kO) && yO++;
-         const EO = OO.sets.filter((yO => yO !== OO.globalSet && this.isSetMastered(yO))).length;
-         return {
-           modes_played: this.record.modesPlayed.length,
-           achievements_unlocked: yO,
-           achievement_xp: this.getAchievementXp(),
-           games_mastered: EO
+       _advancePhysicsEngineStep(DD) {}
+       _animate(DD) {}
+       animate() {
+         if (this._engine.isDeterministicLockStep()) {
+           let DD = Math.max(UF.MinDeltaTime, Math.min(this._engine.getDeltaTime(), UF.MaxDeltaTime)) + this._timeAccumulator;
+           const JD = this._engine.getTimeStep(),
+             FD = 1e3 / JD / 1e3;
+           let kD = 0;
+           const sD = this._engine.getLockstepMaxSteps();
+           let UD = Math.floor(DD / JD);
+           for (UD = Math.min(UD, sD); DD > 0 && kD < UD;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = JD * FD, this._animate(JD), this.onAfterAnimationsObservable.notifyObservers(this), this.xsD && this._advancePhysicsEngineStep(JD), this.onAfterStep … [truncated]
+           this._timeAccumulator = DD < 0 ? 0 : DD
+         } else {
+           const DD = this.useConstantAnimationDeltaTime ? 16 : Math.max(UF.MinDeltaTime, Math.min(this._engine.getDeltaTime(), UF.MaxDeltaTime));
+           this._animationRatio = .06 * DD, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.xsD && this._advancePhysicsEngineStep(DD)
```

#### 18. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L117-L122` → after: `L29859-L29884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R29859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L29859-L29884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L29859-L29884) · [Before (L117-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L117-L122)

```diff
-       getShownDerivedCounters() {
-         const OO = this.getDerivedCounters(),
-           yO = {};
-         for (const EO of LO.D) {
-           const zO = (0, kO.c)(LO.ib, EO);
-           this.release.isCounterShown(zO) && (yO[zO] = OO[EO])
+       _clear() {
+         (this.autoClearDepthAndStencil || this.autoClear) && this._engine.clear(this._clearColor, this.autoClear || this.forceWireframe || this.forcePointsCloud, this.autoClearDepthAndStencil, this.autoClearDepthAndStencil)
+       }
+       _checkCameraRenderTarget(DD) {
+         if (DD?.outputRenderTarget && !DD?.isRigCamera && (DD.outputRenderTarget._cleared = !1), DD?.rigCameras?.length)
+           for (let JD = 0; JD < DD.rigCameras.length; ++JD) {
+             const FD = DD.rigCameras[JD].outputRenderTarget;
+             FD && (FD._cleared = !1)
+           }
+       }
+       resetDrawCache(DD) {
+         if (this.meshes)
+           for (const JD of this.meshes) JD.resetDrawCache(DD)
+       }
+       _renderWithFrameGraph() {
+         let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+ ... (10 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L126-L130` → after: `L29887-L29897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R29887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L29887-L29897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L29887-L29897) · [Before (L126-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L126-L130)

```diff
-       getAchievementXp() {
-         let OO = 0;
-         for (const yO in this.record.claims) {
-           const EO = this.Rh.getDefinition(yO);
-           EO && this.isUnlocked(yO) && (OO += (0, LO.eb)(EO))
+       _renderWithFrameGraphAfterBeforeRender(DD) {
+         this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.reset();
+         const JD = this._frameGraph?.findMainCamera() ?? null;
+         if (this.renderTargetsEnabled) {
+           this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture), this._renderTargets.concatWithNoDuplicate(this.customRenderTargets), kD.g.StartPerformanceCounter("Custom render targets", this._renderTarg … [truncated]
+           for (let DD = 0; DD < this._renderTargets.length; DD++) {
+             const FD = this._renderTargets.data[DD],
+               kD = FD.activeCamera || JD;
+             this._renderRenderTarget(FD, kD, !0, this.dumpNextRenderTargets)
+           }
+           kD.g.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
```

#### 20. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L132` → after: `L29899-L29932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R29899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L29899-L29932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L29899-L29932) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L132)

```diff
-         return OO
+         this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
+         for (let FD = 0, kD = this._beforeClearStage; FD < kD.length; FD++) {
+           kD[FD].action()
+         }
+         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
+         else {
+           const JD = this.getActiveMeshCandidates(),
+             FD = JD.length;
+           if (this._activeMeshesFrozen) {
+             if (!this._skipEvaluateActiveMeshesCompletely)
+               for (let DD = 0; DD < FD; DD++) {
+                 const FD = JD.data[DD];
+                 FD._internalAbstractMeshDataInfo._wasActiveLastFrame && FD.computeWorldMatrix()
+               }
+             if (this.particlesEnabled) {
+               const DD = this._activeParticleSystems.length;
+ ... (18 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L134-L136` → after: `L29934-L29941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R29934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L29934-L29941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L29934-L29941) · [Before (L134-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L134-L136)

```diff
-       getPlayXp() {
-         var OO;
-         return Math.floor(null !== (OO = this.record.counters[kO.b]) && void 0 !== OO ? OO : 0) * BO.d
+       _renderRenderTarget(DD, JD) {
+         let FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           kD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         if (this._intermediateRendering = !0, DD._shouldRender()) {
+           if (this._renderId++, this.activeCamera = JD, !this.activeCamera) throw new Error("Active camera not set");
+           this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), DD.render(FD, kD)
+         }
+         this._intermediateRendering = !1
```

#### 22. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L138-L139` → after: `L29943-L29952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R29943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L29943-L29952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L29943-L29952) · [Before (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L138-L139)

```diff
-       getXp() {
-         return this.getPlayXp() + this.getAchievementXp()
+       render() {
+         let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (this.qP) return;
+         const FD = this._renderingMeshEvaluationDepth;
+         try {
+           this._renderFrame(DD, JD)
+         } finally {
+           this._renderingMeshEvaluationDepth = FD
+         }
```

#### 23. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L141-L142` → after: `L29954-L30008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R29954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L29954-L30008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L29954-L30008) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L141-L142)

```diff
-       getLevel() {
-         return (0, HO.j)(this.getXp())
+       _renderFrame(DD, JD) {
+         if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), rD.d.pW = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCamer … [truncated]
+           for (const FD of this.activeCameras) this._checkCameraRenderTarget(FD);
+         this._registerTransientComponents(), this._activeParticles.fetchNewFrame(), this._totalVertices.fetchNewFrame(), this._activeIndices.fetchNewFrame(), this._activeBones.fetchNewFrame(), this._meshesForIntersections.reset(), this.resetCachedMaterial(), this.onBeforeAnimatio … [truncated]
+         for (let FD = 0, kD = this._beforeCameraUpdateStage; FD < kD.length; FD++) {
+           kD[FD].action()
+         }
+         if (DD)
+           if (this.activeCameras && this.activeCameras.length > 0)
+             for (let FD = 0; FD < this.activeCameras.length; FD++) {
+               const DD = this.activeCameras[FD];
+               if (DD.update(), 0 !== DD.cameraRigMode)
+                 for (let JD = 0; JD < DD._rigCameras.length; JD++) DD._rigCameras[JD].update()
+             } else if (this.activeCamera && (this.activeCamera.update(), 0 !== this.activeCamera.cameraRigMode))
+               for (let FD = 0; FD < this.activeCamera._rigCameras.length; FD++) this.activeCamera._rigCameras[FD].update();
+         if (this.customRenderFunction) this._renderId++, this._engine.currentRenderPassId = 0, this._renderingMeshEvaluationDepth++, this.customRenderFunction(DD, JD);
+ ... (39 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L144-L146` → after: `L30010-L30011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30010-L30011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30010-L30011) · [Before (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L144-L146)

```diff
-       isSetMastered(OO) {
-         const yO = (0, LO.gb)(OO);
-         return (0, LO.gb)(OO, Number.POSITIVE_INFINITY).length > 0 && yO.length > 0 && yO.every((yO => this.isUnlocked((0, kO.c)(OO.scope, yO))))
+       freezeMaterials() {
+         for (let DD = 0; DD < this.materials.length; DD++) this.materials[DD].freeze()
```

#### 25. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L148-L150` → after: `L30013-L30014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30013-L30014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30013-L30014) · [Before (L148-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L148-L150)

```diff
-       applyIncrement(OO, yO, EO, kO) {
-         const LO = this.addToSum(OO, yO, EO);
-         return LO ? this.unlockReachedTargets(LO, yO, kO) : []
+       unfreezeMaterials() {
+         for (let DD = 0; DD < this.materials.length; DD++) this.materials[DD].unfreeze()
```

#### 26. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L152-L154` → after: `L30016-L30051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30016-L30051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30016-L30051) · [Before (L152-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L152-L154)

```diff
-       unlockCounterTargets(OO, yO, EO) {
-         const kO = this.getStoredCounterSet(OO, yO, "sum");
-         return kO ? this.unlockReachedTargets(kO, yO, EO) : []
+       dispose() {
+         if (this.qP) return;
+         if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStag … [truncated]
+           for (const DD of this._activeAnimatables) DD.onAnimationEndObservable.clear(), DD.onAnimationEnd = null;
+           this.stopAllAnimations()
+         }
+         this.resetCachedMaterial(), this.activeCamera && (this.activeCamera._activeMeshes.dispose(), this.activeCamera = null), this.activeCameras = null, this._activeMeshes.dispose(), this._renderingManager.dispose(), this._processedMaterials.dispose(), this._activeParticleSyste … [truncated]
+         const DD = this._activeRequests.slice();
+         for (const UD of DD) UD.abort();
+         this._activeRequests.length = 0;
+         try {
+           this.J9.notifyObservers(this)
+         } catch (sD) {
+           DF.b.Error("An error occurred while calling onDisposeObservable!", sD)
+         }
+         this.detachControl();
+ ... (20 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L156-L157` → after: `L30053-L30057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30053-L30057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30053-L30057) · [Before (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L156-L157)

```diff
-       applyMax(OO, yO, EO, kO) {
-         return this.raiseCounter(this.getStoredCounterSet(OO, yO, "max"), OO, yO, EO, kO)
+       _disposeList(DD, JD) {
+         const FD = DD.slice(0);
+         JD = JD ?? (DD => DD.dispose());
+         for (const kD of FD) JD(kD);
+         DD.length = 0
```

#### 28. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L159-L161` → after: `L30059-L30060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30059-L30060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30059-L30060) · [Before (L159-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L159-L161)

```diff
-       seedCounter(OO, yO, EO, kO) {
-         var LO;
-         return this.raiseCounter(null !== (LO = this.getStoredCounterSet(OO, yO, "sum")) && void 0 !== LO ? LO : this.getStoredCounterSet(OO, yO, "max"), OO, yO, EO, kO)
+       get qP() {
+         return this._isDisposed
```

#### 29. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L163-L167` → after: `L30062-L30066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30062-L30066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30062-L30066) · [Before (L163-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L163-L167)

```diff
-       raiseCounter(OO, yO, EO, LO, zO) {
-         var nO;
-         if (!OO || !(Number.isSafeInteger(LO) && LO >= 0)) return console.warn(`Ignored achievement counter ${yO}/${EO} raised to ${LO}`), [];
-         const dO = (0, kO.c)(yO, EO);
-         return LO <= (null !== (nO = this.record.counters[dO]) && void 0 !== nO ? nO : 0) ? [] : (this.record.counters[dO] = LO, this.unlockReachedTargets(OO, EO, zO))
+       clearCachedVertexData() {
+         for (let DD = 0; DD < this.meshes.length; DD++) {
+           const JD = this.meshes[DD].geometry;
+           JD && JD.clearCachedData()
+         }
```

#### 30. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L169-L170` → after: `L30068-L30071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30068-L30071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30068-L30071) · [Before (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L169-L170)

```diff
-       unlock(OO, yO, EO) {
-         return this.unlockWithoutMeta(OO, yO, EO) ? [(0, kO.c)(OO, yO), ...this.evaluateDerivedUnlocks(EO)] : []
+       cleanCachedTextureBuffer() {
+         for (const DD of this.textures) {
+           DD._buffer && (DD._buffer = null)
+         }
```

#### 31. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L172-L175` → after: `L30073-L30091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30073-L30091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30073-L30091) · [Before (L172-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L172-L175)

```diff
-       unlockWithoutMeta(OO, yO, EO) {
-         const zO = (0, kO.c)(OO, yO),
-           nO = this.Rh.getDefinition(zO);
-         return !nO || nO.progress || (0, LO.jb)(nO, 1e3 * EO) ? (console.warn(`Ignored direct unlock of achievement ${zO}`), !1) : !(this.isUnlocked(zO) || !this.isScopeUnlockable(OO)) && (this.record.unlocks[zO] = EO, !0)
+       getWorldExtends(DD) {
+         const JD = new zD.l(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
+           FD = new zD.l(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
+         DD = DD || (() => !0);
+         const kD = this.meshes.filter(DD);
+         for (const sD of kD) {
+           if (sD.computeWorldMatrix(!0), !sD.eZ || 0 === sD.eZ.length || sD.infiniteDistance) continue;
+           const DD = sD.zW(),
+             kD = DD.boundingBox.minimumWorld,
+             UD = DD.boundingBox.maximumWorld;
+           zD.l.CheckExtends(kD, JD, FD), zD.l.CheckExtends(UD, JD, FD)
+         }
+         return JD.x === Number.MAX_VALUE ? {
+           min: zD.l.Zero(),
+           max: zD.l.Zero()
+         } : {
+ ... (3 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L177-L181` → after: `L30093-L30094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30093-L30094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30093-L30094) · [Before (L177-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L177-L181)

```diff
-       takeUnannouncedOutOfGame() {
-         const {
-           announcedOutOfGame: OO
-         } = this.record, yO = hO.g.filter((yO => this.isUnlocked(yO) && !OO.includes(yO)));
-         return this.record.announcedOutOfGame = (0, nO.h)([...OO, ...yO]), yO
+       createPickingRay(DD, JD, FD, kD) {
+         throw (0, fD.h)("Ray")
```

#### 33. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L183-L185` → after: `L30096-L30097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30096-L30097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30096-L30097) · [Before (L183-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L183-L185)

```diff
-       markModePlayed(OO, yO) {
-         const EO = this.Rh.getModeKey(OO);
-         return !this.record.modesPlayed.includes(EO) && this.record.modesPlayed.length < nO.c && this.record.modesPlayed.push(EO), this.evaluateDerivedUnlocks(yO)
+       createPickingRayToRef(DD, JD, FD, kD, sD) {
+         throw (0, fD.h)("Ray")
```

#### 34. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L187-L196` → after: `L30099-L30100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30099-L30100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30099-L30100) · [Before (L187-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L187-L196)

```diff
-       evaluateDerivedUnlocks(OO) {
-         const yO = this.release.shown.globalSet,
-           EO = [];
-         let kO;
-         do {
-           kO = EO.length;
-           const zO = this.getDerivedCounters();
-           for (const kO of LO.D) Object.hasOwn(yO.counters, kO) && EO.push(...this.unlockTargetsAt(yO, kO, zO[kO], OO))
-         } while (EO.length > kO);
-         return EO
+       createPickingRayInCameraSpace(DD, JD, FD) {
+         throw (0, fD.h)("Ray")
```

#### 35. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L198-L206` → after: `L30102-L30103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30102-L30103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30102-L30103) · [Before (L198-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L198-L206)

```diff
-       getUnlockSteps(OO) {
-         return OO.map((OO => {
-           const yO = this.Rh.getDefinition(OO);
-           return {
-             key: OO,
-             unlockedAt: this.record.unlocks[OO],
-             xp: yO ? (0, LO.eb)(yO) : 0
-           }
-         }))
+       createPickingRayInCameraSpaceToRef(DD, JD, FD, kD) {
+         throw (0, fD.h)("Ray")
```

#### 36. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L208-L210` → after: `L30105-L30107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30105-L30107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30105-L30107) · [Before (L208-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L208-L210)

```diff
-       claimWithoutMeta(OO, yO) {
-         const EO = (0, kO.e)(OO);
-         return !!(EO && this.isClaimable(OO) && this.isScopeUnlockable(EO.scope)) && (this.record.claims[OO] = yO, !0)
+       pe(DD, JD, FD, kD, sD, UD) {
+         const xD = (0, fD.h)("Ray", !0);
+         return xD && DF.b.Warn(xD), new eD.e
```

#### 37. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L212-L229` → after: `L30109-L30111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30109-L30111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30109-L30111) · [Before (L212-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L212-L229)

```diff
-       getClaimSteps(OO) {
-         const yO = OO.map((OO => {
-           const yO = this.Rh.getDefinition(OO);
-           return yO ? (0, LO.eb)(yO) : 0
-         }));
-         let EO = this.getXp();
-         for (const LO of yO) EO -= LO;
-         let kO = (0, HO.j)(EO).level;
-         return OO.map(((OO, LO) => {
-           EO += yO[LO];
-           const zO = (0, HO.j)(EO).level,
-             nO = {
-               key: OO,
-               xp: yO[LO],
-               newLevel: zO > kO ? zO : null
-             };
- ... (2 more removed lines; see GitHub link above)
+       pickWithBoundingInfo(DD, JD, FD, kD, sD) {
+         const UD = (0, fD.h)("Ray", !0);
+         return UD && DF.b.Warn(UD), new eD.e
```

#### 38. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L231-L234` → after: `L30113-L30114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30113-L30114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30113-L30114) · [Before (L231-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L231-L234)

```diff
-       setShowcase(OO) {
-         let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-         const EO = OO.length <= nO.d && new Set(OO).size === OO.length && OO.every((OO => this.isUnlocked(OO) && null !== this.Rh.getDefinition(OO) && this.release.isKeyShown(OO)));
-         return EO && (this.record.showcase = [...OO], this.record.showcaseChosenAt = Math.max(yO, this.record.showcaseChosenAt + 1)), EO
+       pickWithRay(DD, JD, FD, kD) {
+         throw (0, fD.h)("Ray")
```

#### 39. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L236-L238` → after: `L30116-L30117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30116-L30117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30116-L30117) · [Before (L236-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L236-L238)

```diff
-       unlockStoredTargets(OO, yO) {
-         const EO = this.Rh.getAchievementSet(OO);
-         return EO ? Object.keys(EO.counters).flatMap((OO => "derived" === (0, LO.I)(EO, OO) ? [] : this.unlockReachedTargets(EO, OO, yO))) : []
+       multiPick(DD, JD, FD, kD, sD) {
+         throw (0, fD.h)("Ray")
```

#### 40. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L240-L242` → after: `L30119-L30120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30119-L30120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30119-L30120) · [Before (L240-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L240-L242)

```diff
-       getStoredCounterSet(OO, yO, EO) {
-         const kO = this.Rh.getAchievementSet(OO);
-         return kO && Object.hasOwn(kO.counters, yO) && (0, LO.I)(kO, yO) === EO ? kO : null
+       multiPickWithRay(DD, JD, FD) {
+         throw (0, fD.h)("Ray")
```

#### 41. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L244-L249` → after: `L30122-L30126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30122-L30126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30122-L30126) · [Before (L244-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L244-L249)

```diff
-       addToSum(OO, yO, EO) {
-         var LO;
-         const zO = this.getStoredCounterSet(OO, yO, "sum");
-         if (!zO || !(Number.isSafeInteger(EO) && EO > 0)) return console.warn(`Ignored achievement increment of ${OO}/${yO} by ${EO}`), null;
-         const nO = (0, kO.c)(OO, yO);
-         return this.record.counters[nO] = (null !== (LO = this.record.counters[nO]) && void 0 !== LO ? LO : 0) + EO, zO
+       setPointerOverMesh(DD, JD, FD) {
+         this._inputManager.setPointerOverMesh(DD, JD, FD)
+       }
+       getPointerOverMesh() {
+         return this._inputManager.getPointerOverMesh()
```

#### 42. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L251-L253` → after: `L30128-L30135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30128-L30135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30128-L30135) · [Before (L251-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L251-L253)

```diff
-       unlockReachedTargets(OO, yO, EO) {
-         const LO = this.unlockTargetsAt(OO, yO, this.record.counters[(0, kO.c)(OO.scope, yO)], EO);
-         return LO.length > 0 ? [...LO, ...this.evaluateDerivedUnlocks(EO)] : []
+       _rebuildGeometries() {
+         for (const DD of this.geometries) DD._rebuild();
+         for (const DD of this.meshes) DD._rebuild();
+         this.postProcessManager && this.postProcessManager._rebuild();
+         for (const DD of this._components) DD.rebuild();
+         for (const DD of this.VZ) DD.rebuild();
+         if (this.spriteManagers)
+           for (const DD of this.spriteManagers) DD.rebuild()
```

#### 43. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L255` → after: `L30137-L30142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30137-L30142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30137-L30142) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L255)

```diff
-       unlockTargetsAt(OO, yO, EO, zO) {
+       _rebuildTextures() {
+         for (const DD of this.textures) DD._rebuild(!0);
+         this.markAllMaterialsAsDirty(1)
+       }
+       _getByTags(DD, JD, FD) {
+         if (void 0 === JD) return DD;
```

#### 44. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L257-L261` → after: `L30144-L30146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30144-L30146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30144-L30146) · [Before (L257-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L257-L261)

```diff
-         if (!this.isScopeUnlockable(OO.scope)) return nO;
-         for (const dO of (0, LO.P)(OO, yO)) {
-           const yO = (0, kO.c)(OO.scope, dO),
-             BO = OO.achievements[dO];
-           !(0, LO.jb)(BO, 1e3 * zO) && !this.isUnlocked(yO) && EO >= BO.progress.target && (this.record.unlocks[yO] = zO, this.record.showcase = (0, QO.c)(this.Rh, yO, this.record.showcase), nO.push(yO))
+         for (const sD in DD) {
+           const UD = DD[sD];
+           pD.b && pD.b.MatchesQuery(UD, JD) && (!FD || FD(UD)) && kD.push(UD)
```

#### 45. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L265-L350` → after: `L30150-L30151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30150-L30151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30150-L30151) · [Before (L265-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L265-L350)

```diff
-     }
-     const tO = (0, kO.c)(LO.ib, "modes_played");
- 
-     function gO(OO) {
-       let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zO.f;
-       const EO = {
-           ...(0, nO.e)(),
-           unlocks: {
-             ...OO.unlocks
-           },
-           claims: {
-             ...OO.claims
-           },
-           counters: {
-             ...OO.counters
-           }
- ... (70 more removed lines; see GitHub link above)
+       getMeshesByTags(DD, JD) {
+         return this._getByTags(this.meshes, DD, JD)
```

#### 46. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L352-L356` → after: `L30153-L30154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30153-L30154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30153-L30154) · [Before (L352-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L352-L356)

```diff
-     }
-     class DO {
-       constructor(OO) {
-         let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zO.f;
-         this.sender = OO, this.Rh = yO, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new bO, this.backfills = new bO, this.claimed = new bO, this.announced = new Set, this.snapshot = this.buildSnapshot(UO())
+       getCamerasByTags(DD, JD) {
+         return this._getByTags(this.cameras, DD, JD)
```

#### 47. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L358-L359` → after: `L30156-L30157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30156-L30157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30156-L30157) · [Before (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L358-L359)

```diff
-       getSnapshot() {
-         return this.snapshot
+       getLightsByTags(DD, JD) {
+         return this._getByTags(this.lights, DD, JD)
```

#### 48. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L361-L364` → after: `L30159-L30160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30159-L30160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30159-L30160) · [Before (L361-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L361-L364)

```diff
-       subscribe(OO) {
-         return this.listeners.add(OO), () => {
-           this.listeners.delete(OO)
-         }
+       getMaterialByTags(DD, JD) {
+         return this._getByTags(this.materials, DD, JD).concat(this._getByTags(this.multiMaterials, DD, JD))
```

#### 49. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L366-L367` → after: `L30162-L30163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30162-L30163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30162-L30163) · [Before (L366-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L366-L367)

```diff
-       onUnlock(OO) {
-         return this.unlocks.subscribe(OO)
+       getTransformNodesByTags(DD, JD) {
+         return this._getByTags(this.transformNodes, DD, JD)
```

#### 50. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L369-L370` → after: `L30165-L30169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30165-L30169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30165-L30169) · [Before (L369-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L369-L370)

```diff
-       onBackfill(OO) {
-         return this.backfills.subscribe(OO)
+       setRenderingOrder(DD) {
+         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         this._renderingManager.setRenderingOrder(DD, JD, FD, kD)
```

#### 51. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L372-L373` → after: `L30171-L30174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30171-L30174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30171-L30174) · [Before (L372-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L372-L373)

```diff
-       onClaimed(OO) {
-         return this.claimed.subscribe(OO)
+       setRenderingAutoClearDepthStencil(DD, JD) {
+         let FD = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           kD = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         this._renderingManager.setRenderingAutoClearDepthStencil(DD, JD, FD, kD)
```

#### 52. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L375-L377` → after: `L30176-L30177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30176-L30177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30176-L30177) · [Before (L375-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L375-L377)

```diff
-       setRequestSender(OO) {
-         const yO = this.sender;
-         return this.sender = OO, yO
+       getAutoClearDepthStencilSetup(DD) {
+         return this._renderingManager.getAutoClearDepthStencilSetup(DD)
```

#### 53. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L379-L381` → after: `L30179-L30180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30179-L30180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30179-L30180) · [Before (L379-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L379-L381)

```diff
-       applyServerMessage(OO) {
-         const yO = (0, nO.g)(OO);
-         yO && this.apply(yO)
+       _forceBlockMaterialDirtyMechanism(DD) {
+         this._blockMaterialDirtyMechanism = DD
```

#### 54. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L383-L390` → after: `L30182-L30183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30182-L30183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30182-L30183) · [Before (L383-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L383-L390)

```diff
-       setShowcase(OO) {
-         return OO.length <= dO.d && new Set(OO).size === OO.length && OO.every((OO => Object.hasOwn(this.snapshot.unlocks, OO) && null !== this.snapshot.shown.getDefinition(OO))) && this.sendShown({
-           achKind: "setShowcase",
-           achKeys: [...OO]
-         }, {
-           ...this.snapshot,
-           showcase: [...OO]
-         })
+       get blockMaterialDirtyMechanism() {
+         return this._blockMaterialDirtyMechanism
```

#### 55. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L392-L403` → after: `L30185-L30186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30185-L30186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30185-L30186) · [Before (L392-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L392-L403)

```diff
-       claim(OO) {
-         const yO = [...new Set(OO)].filter((OO => this.snapshot.claimable.includes(OO)));
-         let EO = !1;
-         for (let kO = 0; kO < yO.length; kO += nO.b) {
-           const OO = yO.slice(kO, kO + nO.b);
-           if (!this.sendShown({
-               achKind: "claim",
-               achKeys: OO
-             }, this.withClaimed(OO))) break;
-           EO = !0
-         }
-         return EO
+       set blockMaterialDirtyMechanism(DD) {
+         this._blockMaterialDirtyMechanism !== DD && (this._blockMaterialDirtyMechanism = DD, DD || this.markAllMaterialsAsDirty(127))
```

#### 56. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L405-L413` → after: `L30188-L30190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30188-L30190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30188-L30190) · [Before (L405-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L405-L413)

```diff
-       claimAll(OO) {
-         const yO = this.snapshot.claimable.filter((yO => {
-           var EO;
-           return null === OO || (null === (EO = (0, BO.e)(yO)) || void 0 === EO ? void 0 : EO.scope) === OO
-         }));
-         return yO.length > 0 && this.sendShown({
-           achKind: "claimAll",
-           achScope: OO
-         }, this.withClaimed(yO))
+       markAllMaterialsAsDirty(DD, JD) {
+         if (!this._blockMaterialDirtyMechanism)
+           for (const FD of this.materials) JD && !JD(FD) || FD.MkD(DD)
```

#### 57. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L415-L417` → after: `L30192-L30196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30192-L30196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30192-L30196) · [Before (L415-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L415-L417)

```diff
-       sendShown(OO, yO) {
-         const EO = this.snapshot;
-         return this.snapshot = yO, this.notify(), !!this.sender.send(OO) || (this.snapshot === yO && (this.snapshot = EO, this.notify()), !1)
+       _loadFile(DD, JD, FD, kD, sD, UD, xD) {
+         const dD = (0, QD.m)(DD, JD, FD, kD ? this.offlineProvider : void 0, sD, UD, xD);
+         return this._activeRequests.push(dD), dD.onCompleteObservable.add((DD => {
+           this._activeRequests.splice(this._activeRequests.indexOf(DD), 1)
+         })), dD
```

#### 58. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L419-L448` → after: `L30198-L30205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30198-L30205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30198-L30205) · [Before (L419-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L419-L448)

```diff
-       apply(OO) {
-         switch (OO.achKind) {
-           case "snapshot":
-             return void this.applySnapshot(OO);
-           case "unlock":
-             return void this.applyUnlock(OO);
-           case "claimed": {
-             const yO = (0, hO.d)(OO);
-             return this.markClaimed(yO.keys), this.claimed.emit(yO), void LO.l.Bh("achievementsClaimed")
-           }
-           case "progress":
-             return this.snapshot = this.buildSnapshot({
-               ...this.snapshot,
-               hasRecord: !0,
-               counters: {
-                 ...this.snapshot.counters,
- ... (14 more removed lines; see GitHub link above)
+       async _loadFileAsync(DD, JD, FD, kD, sD) {
+         return await new Promise(((UD, xD) => {
+           this._loadFile(DD, (DD => {
+             UD(DD)
+           }), JD, FD, kD, ((DD, JD) => {
+             xD(JD)
+           }), sD)
+         }))
```

#### 59. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L450-L460` → after: `L30207-L30219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30207-L30219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30207-L30219) · [Before (L450-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L450-L460)

```diff
-       applyShown(OO) {
-         const yO = !OO;
-         if (yO !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
-           if (this.announced.clear(), yO)
-             for (const OO of [this.unlocks, this.backfills, this.claimed]) OO.dropHeld();
-           this.snapshot = this.buildSnapshot({
-             ...UO(),
-             ...yO ? {
-               hidden: !0
-             } : {}
-           }), this.notify()
+       async _loadDelayedFileAsync(DD, JD, FD) {
+         this._delayedFileRequests || (this._delayedFileRequests = new Map);
+         const kD = `${DD}|${JD?"binary":"string"}`;
+         let sD = this._delayedFileRequests.get(kD);
+         if (!sD) {
+           sD = JD ? this._loadFileAsync(DD, void 0, FD, !0) : this._loadFileAsync(DD, void 0, FD, !1);
+           const UD = sD;
+           (async () => {
+             try {
+               await UD
+             } catch {}
+             this._delayedFileRequests?.delete(kD)
+           })(), this._delayedFileRequests.set(kD, sD)
```

#### 60. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L463-L511` → after: `L30223-L30227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30223-L30227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30223-L30227) · [Before (L463-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L463-L511)

```diff
-       applySnapshot(OO) {
-         var yO;
-         const EO = OO.achCreatorSet;
-         for (const kO of this.announced) Object.hasOwn(OO.achUnlocks, kO) || this.announced.delete(kO);
-         this.snapshot = this.buildSnapshot({
-           hasRecord: !0,
-           releasedScopes: null !== (yO = OO.achReleasedScopes) && void 0 !== yO ? yO : [],
-           scopes: OO.achScopes,
-           rewardScopes: OO.achRewardScopes,
-           unlocks: RO(OO.achUnlocks),
-           claims: RO(OO.achClaims),
-           counters: RO(OO.achCounters),
-           companions: RO(OO.achCompanions),
-           showcase: OO.achShowcase,
-           creatorGames: OO.achCreatorGames.map((OO => {
-             let {
- ... (33 more removed lines; see GitHub link above)
+       _requestFile(DD, JD, FD, kD, sD, UD, xD) {
+         const dD = (0, QD.x)(DD, JD, FD, kD ? this.offlineProvider : void 0, sD, UD, xD);
+         return this._activeRequests.push(dD), dD.onCompleteObservable.add((DD => {
+           this._activeRequests.splice(this._activeRequests.indexOf(DD), 1)
+         })), dD
```

#### 61. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L513-L541` → after: `L30229-L30236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30229-L30236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30229-L30236) · [Before (L513-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L513-L541)

```diff
-       applyUnlock(OO) {
-         const {
-           achKey: yO
-         } = OO;
-         if (this.announced.has(yO)) return;
-         this.announced.add(yO);
-         const EO = {
-             ...this.snapshot.unlocks,
-             [yO]: OO.achUnlockedAt
-           },
-           kO = (0, HO.c)(this.Rh, yO, this.snapshot.showcase),
-           LO = this.withCreatorGameFirst(yO, OO.achUnlockedAt),
-           zO = OO.achWith,
-           nO = null === zO ? this.snapshot.companions : {
-             ...this.snapshot.companions,
-             [yO]: zO
- ... (13 more removed lines; see GitHub link above)
+       async _requestFileAsync(DD, JD, FD, kD, sD) {
+         return await new Promise(((UD, xD) => {
+           this._requestFile(DD, (DD => {
+             UD(DD)
+           }), JD, FD, kD, (DD => {
+             xD(DD)
+           }), sD)
+         }))
```

#### 62. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L543-L556` → after: `L30238-L30242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30238-L30242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30238-L30242) · [Before (L543-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L543-L556)

```diff
-       markClaimed(OO) {
-         const yO = this.withClaimed(OO);
-         yO !== this.snapshot && (this.snapshot = yO, this.notify())
-       }
-       withClaimed(OO) {
-         const yO = OO.filter((OO => !Object.hasOwn(this.snapshot.claims, OO)));
-         if (0 === yO.length) return this.snapshot;
-         const EO = Math.floor(Date.now() / 1e3),
-           kO = RO(this.snapshot.claims);
-         for (const LO of yO) kO[LO] = EO;
-         return this.buildSnapshot({
-           ...this.snapshot,
-           claims: kO
-         })
+       _readFile(DD, JD, FD, kD, sD) {
+         const UD = (0, QD.t)(DD, JD, FD, kD, sD);
+         return this._activeRequests.push(UD), UD.onCompleteObservable.add((DD => {
+           this._activeRequests.splice(this._activeRequests.indexOf(DD), 1)
+         })), UD
```

#### 63. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L558-L570` → after: `L30244-L30251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30244-L30251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30244-L30251) · [Before (L558-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L558-L570)

```diff
-       withCreatorGameFirst(OO, yO) {
-         var EO;
-         const {
-           creatorGames: kO,
-           creatorSet: LO
-         } = this.snapshot, zO = null === (EO = (0, BO.e)(OO)) || void 0 === EO ? void 0 : EO.scope;
-         if (!LO || zO !== LO.game.scope) return kO;
-         const nO = kO.filter((OO => OO.scope !== zO));
-         return [{
-           scope: zO,
-           name: LO.game.name,
-           playedAt: yO
-         }, ...nO].slice(0, dO.g)
+       async _readFileAsync(DD, JD, FD) {
+         return await new Promise(((kD, sD) => {
+           this._readFile(DD, (DD => {
+             kD(DD)
+           }), JD, FD, (DD => {
+             sD(DD)
+           }))
+         }))
```

#### 64. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L572-L573` → after: `L30253-L30254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30253-L30254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30253-L30254) · [Before (L572-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L572-L573)

```diff
-       buildSnapshot(OO) {
-         return (0, VO.e)(OO, this.Rh)
+       getPerfCollector() {
+         throw (0, fD.h)("performanceViewerSceneExtension")
```

#### 65. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L575-L576` → after: `L30256-L30257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30256-L30257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30256-L30257) · [Before (L575-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L575-L576)

```diff
-       notify() {
-         for (const OO of this.listeners) OO()
+       setActiveCameraByID(DD) {
+         return this.setActiveCameraById(DD)
```

#### 66. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L578-L592` → after: `L30259-L30260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30259-L30260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30259-L30260) · [Before (L578-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L578-L592)

```diff
-     }
- 
-     function UO() {
-       return {
-         hasRecord: !1,
-         releasedScopes: QO.e.releasedSets,
-         scopes: [],
-         rewardScopes: [],
-         unlocks: (0, kO.k)(),
-         claims: (0, kO.k)(),
-         counters: (0, kO.k)(),
-         showcase: [],
-         creatorGames: [],
-         creatorSet: null,
-         companions: (0, kO.k)()
+       getMaterialByID(DD) {
+         return this.getMaterialById(DD)
```

#### 67. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L594-L605` → after: `L30262-L30263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30262-L30263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30262-L30263) · [Before (L594-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L594-L605)

```diff
-     }
- 
-     function RO(OO) {
-       const yO = (0, kO.k)();
-       for (const EO in OO) yO[EO] = OO[EO];
-       return yO
-     }
-     const KO = new DO(new class {
-       constructor() {
-         this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, wO.d.subscribe("connectedGameChanged", (() => {
-           (0, gO.e)().websocketUrl !== this.queuedFor && this.dropQueued()
-         }))
+       getLastMaterialByID(DD) {
+         return this.getLastMaterialById(DD)
```

#### 68. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L607-L615` → after: `L30265-L30266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30265-L30266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30265-L30266) · [Before (L607-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L607-L615)

```diff
-       send(OO) {
-         if (null === (0, gO.e)().websocketUrl) return !1;
-         0 === this.queued.length && (this.queuedFor = (0, gO.e)().websocketUrl), this.queued.push(OO);
-         try {
-           this.flush()
-         } catch (yO) {
-           return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", yO), !1
-         }
-         return !0
+       getTextureByUniqueID(DD) {
+         return this.getTextureByUniqueId(DD)
```

#### 69. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L617-L618` → after: `L30268-L30269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30268-L30269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30268-L30269) · [Before (L617-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L617-L618)

```diff
-       dropQueued() {
-         this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
+       getCameraByID(DD) {
+         return this.getCameraById(DD)
```

#### 70. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L620-L634` → after: `L30271-L30272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30271-L30272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30271-L30272) · [Before (L620-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L620-L634)

```diff
-       flush() {
-         const OO = Date.now();
-         for (; this.sentAtMs.length > 0 && OO - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
-         for (; this.queued.length > 0 && this.sentAtMs.length < 9;) {
-           const yO = this.queued.shift();
-           tO.gameBridge.send("achievementRequest", yO), this.sentAtMs.push(OO)
-         }
-         this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
-           this.timer = null;
-           try {
-             this.flush()
-           } catch (OO) {
-             this.dropQueued(), console.warn("Dropped achievement requests", OO)
-           }
-         }), this.sentAtMs[0] + 1e4 - OO))
+       getCameraByUniqueID(DD) {
+         return this.getCameraByUniqueId(DD)
```

#### 71. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L636` → after: `L30274-L30325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30274-L30325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30274-L30325) · [Before (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L636)

```diff
-     })
+       getBoneByID(DD) {
+         return this.getBoneById(DD)
+       }
+       getLightByID(DD) {
+         return this.getLightById(DD)
+       }
+       getLightByUniqueID(DD) {
+         return this.getLightByUniqueId(DD)
+       }
+       getParticleSystemByID(DD) {
+         return this.getParticleSystemById(DD)
+       }
+       getGeometryByID(DD) {
+         return this.getGeometryById(DD)
+       }
+       getMeshByID(DD) {
+ ... (36 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L638` → after: `L30327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30327) · [Before (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L638)

```diff
-   43261: (OO, yO, EO) => {
+   43459: (DD, JD, FD) => {
```

#### 73. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L641-L642` → after: `L30330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30330) · [Before (L641-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L641-L642)

```diff
-       f: () => BO,
-       i: () => HO
+       g: () => sD
```

#### 74. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L644-L659` → after: `L30332-L30354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30332-L30354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30332-L30354) · [Before (L644-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L644-L659)

```diff
-     var kO = EO(40950),
-       LO = EO(4234),
-       zO = EO(4226),
-       nO = EO(4230);
- 
-     function dO(OO) {
-       return (0, LO.c)() || kO.i.includes(OO)
-     }
- 
-     function BO(OO, yO) {
-       let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
-       return (0, LO.c)() || (0, kO.f)(OO, yO, EO)
-     }
- 
-     function HO(OO, yO) {
-       return yO === nO.ib || (0, zO.d)(yO) || ("all" === OO || OO.includes(yO)) && dO(yO)
+     class kD {}
+     kD.NAME_EFFECTLAYER = "EffectLayer", kD.NAME_LAYER = "Layer", kD.NAME_LENSFLARESYSTEM = "LensFlareSystem", kD.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", kD.NAME_PARTICLESYSTEM = "ParticleSystem", kD.NAME_GAMEPAD = "Gamepad", kD.NAME_SIMPLIFICATIONQUEUE = "Simplificatio … [truncated]
+     class sD extends Array {
+       constructor(DD) {
+         super(...DD)
+       }
+       static Create() {
+         return Object.create(sD.prototype)
+       }
+       registerStep(DD, JD, FD) {
+         let kD, sD = 0;
+         for (; sD < this.length; sD++) {
+           if (kD = this[sD].index, DD < kD) break
+         }
+         this.splice(sD, 0, {
+           index: DD,
+ ... (7 more added lines; see GitHub link above)
```

#### 75. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L672` → after: `L30357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30357) · [Before (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L672)

```diff
-   43252: (OO, yO, EO) => {
+   43307: (DD, JD, FD) => {
```

#### 76. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L674` → after: `L30359-L30362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30359-L30362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30359-L30362) · [Before (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L674)

```diff
-       c: () => wO
+       b: () => UD,
+       f: () => xD,
+       h: () => kD,
+       l: () => sD
```

#### 77. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L690-L703` → after: `L30365-L30368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30365-L30368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30365-L30368) · [Before (L690-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L690-L703)

```diff
-     function QO(OO, yO, EO) {
-       return BO(OO).filter((kO => {
-         const LO = OO.achievements[kO].progress;
-         return (null === LO || void 0 === LO ? void 0 : LO.counter) === yO && LO.target > EO
-       }))
-     }
- 
-     function hO(OO) {
-       const yO = yO => (0, LO.f)(OO.scope, yO),
-         EO = yO => (0, LO.f)(OO.scope, yO, "counter");
-       return Object.keys(OO.achievements).every(yO) && Object.keys(OO.counters).every(EO) ? OO : {
-         ...OO,
-         achievements: (0, kO.l)(OO.achievements, yO),
-         counters: (0, kO.l)(OO.counters, EO)
+     function kD(DD, JD, FD, kD, sD, UD) {
+       function xD(DD) {
+         if (void 0 !== DD && "function" !== typeof DD) throw new TypeError("Function expected");
+         return DD
```

#### 78. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L705-L717` → after: `L30370-L30376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30370-L30376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30370-L30376) · [Before (L705-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L705-L717)

```diff
-     }
-     class VO {
-       constructor(OO, yO) {
-         this.shown = void 0, this.scopes = void 0, this.isScopeShown = OO => (0, zO.d)(OO) || null !== this.shown.getAchievementSet(OO), this.isKeyShown = OO => {
-           var yO;
-           const EO = null === (yO = (0, zO.e)(OO)) || void 0 === yO ? void 0 : yO.scope;
-           return void 0 !== EO && ((0, zO.d)(EO) || null !== this.shown.getDefinition(OO))
-         }, this.isCounterShown = OO => {
-           const yO = (0, zO.e)(OO);
-           if (!yO) return !1;
-           if ((0, zO.d)(yO.scope)) return !0;
-           const EO = this.shown.getAchievementSet(yO.scope);
-           return null !== EO && Object.hasOwn(EO.counters, yO.name)
+       for (var dD, uD = kD.kind, pD = "getter" === uD ? "get" : "setter" === uD ? "set" : "value", zD = !JD && DD ? kD.static ? DD : DD.prototype : null, jD = JD || (zD ? Object.getOwnPropertyDescriptor(zD, kD.name) : {}), tD = !1, eD = FD.length - 1; eD >= 0; eD--) {
+         var yD = {};
+         for (var hD in kD) yD[hD] = "access" === hD ? {} : kD[hD];
+         for (var hD in kD.access) yD.access[hD] = kD.access[hD];
+         yD.addInitializer = function(DD) {
+           if (tD) throw new TypeError("Cannot add initializers after decoration has completed");
+           UD.push(xD(DD || null))
```

#### 79. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L719-L752` → after: `L30378-L30386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30378-L30386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30378-L30386) · [Before (L719-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L719-L752)

```diff
-         const EO = OO.sets.filter((EO => EO !== OO.globalSet && (0, LO.i)(yO, EO.scope))).map(hO),
-           kO = function(OO, yO) {
-             const EO = yO.reduce(((OO, yO) => OO + BO(yO).length), 0),
-               kO = yO.filter((OO => BO(OO).length > 0)).length,
-               LO = [...QO(OO, "achievements_unlocked", EO), ...QO(OO, "games_mastered", kO)],
-               zO = BO(OO).flatMap((yO => {
-                 const EO = OO.achievements[yO].progress;
-                 return "achievement_xp" === (null === EO || void 0 === EO ? void 0 : EO.counter) ? [{
-                   id: yO,
-                   target: EO.target
-                 }] : []
-               })).sort(((OO, yO) => OO.target - yO.target)),
-               nO = BO(OO).filter((OO => !LO.includes(OO) && !zO.some((yO => yO.id === OO))));
-             let hO = HO(OO, nO) + yO.reduce(((OO, yO) => OO + HO(yO)), 0),
-               VO = 0;
-             for (; VO < zO.length && zO[VO].target <= hO;) hO += (0, dO.eb)(OO.achievements[zO[VO].id]), VO++;
- ... (18 more removed lines; see GitHub link above)
+         var rD = (0, FD[eD])("accessor" === uD ? {
+           get: jD.get,
+           set: jD.set
+         } : jD[pD], yD);
+         if ("accessor" === uD) {
+           if (void 0 === rD) continue;
+           if (null === rD || "object" !== typeof rD) throw new TypeError("Object expected");
+           (dD = xD(rD.get)) && (jD.get = dD), (dD = xD(rD.set)) && (jD.set = dD), (dD = xD(rD.init)) && sD.unshift(dD)
+         } else(dD = xD(rD)) && ("field" === uD ? sD.unshift(dD) : jD[pD] = dD)
```

#### 80. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L773-L778` → after: `L30391-L30393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30391-L30393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30391-L30393) · [Before (L773-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L773-L778)

```diff
-     function zO(OO, yO) {
-       var EO, zO;
-       const nO = (0, kO.e)(yO),
-         dO = nO && OO.getAchievementSet(nO.scope),
-         BO = null === (EO = OO.getDefinition(yO)) || void 0 === EO || null === (zO = EO.progress) || void 0 === zO ? void 0 : zO.counter;
-       return dO && void 0 !== BO ? (0, LO.$)(dO, BO).map((OO => (0, kO.c)(dO.scope, OO))) : []
+     function sD(DD, JD, FD) {
+       for (var kD = arguments.length > 2, sD = 0; sD < JD.length; sD++) FD = kD ? JD[sD].call(DD, FD) : JD[sD].call(DD);
+       return kD ? FD : void 0
```

#### 81. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L781-L783` → after: `L30398-L30401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30398-L30401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30398-L30401) · [Before (L781-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L781-L783)

```diff
-     function nO(OO, yO, EO) {
-       const kO = OO.indexOf(yO);
-       return kO >= 0 && kO < OO.indexOf(EO) ? EO : yO
+     function UD(DD, JD, FD, kD) {
+       if ("a" === FD && !kD) throw new TypeError("Private accessor was defined without a getter");
+       if ("function" === typeof JD ? DD !== JD || !kD : !JD.has(DD)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
+       return "m" === FD ? kD : "a" === FD ? kD.call(DD) : kD ? kD.value : JD.get(DD)
```

#### 82. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L786-L789` → after: `L30404-L30408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R30404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L30404-L30408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/334.js#L30404-L30408) · [Before (L786-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/334.js#L786-L789)

```diff
-     function dO(OO, yO, EO) {
-       const kO = zO(OO, yO),
-         LO = EO.map((OO => nO(kO, OO, yO)));
-       return [...new Set(LO)]
+     function xD(DD, JD, FD, kD, sD) {
+       if ("m" === kD) throw new TypeError("Private method is not writable");
+       if ("a" === kD && !sD) throw new TypeError("Private accessor was defined without a setter");
+       if ("function" === typeof JD ? DD !== JD || !sD : !JD.has(DD)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
+       return "a" === kD ? sD.call(DD, FD) : sD ? sD.value = FD : JD.set(DD, FD), FD
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/335.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/335.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6)

#### 1. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/335.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/335.js#L4)

```diff
-   43282: (OO, yO, EO) => {
+   43510: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/335.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/335.js#L6)

```diff
-       b: () => SO
+       e: () => CD
```

#### 3. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8-L162` → after: `L8-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/335.js#L8-L241) · [Before (L8-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/335.js#L8-L162)

```diff
-     var kO = EO(58),
-       LO = EO(74),
-       zO = EO(1230),
-       nO = EO.n(zO),
-       dO = EO(4230),
-       BO = EO(40964),
-       HO = EO(1358),
-       QO = EO(37724),
-       hO = EO(6556),
-       VO = EO(43285),
-       tO = EO(43289),
-       gO = EO(1768),
-       wO = EO(1643),
-       bO = EO(1674),
-       DO = EO(43298),
-       UO = EO(43301),
- ... (139 more removed lines; see GitHub link above)
+     var kD = FD(43307),
+       sD = FD(43310),
+       UD = FD(43276),
+       xD = FD(43516),
+       dD = FD(43548),
+       uD = FD(43470),
+       pD = FD(43397);
+     let zD = (() => {
+       var DD;
+       let JD, FD, xD, dD, zD, jD, tD, eD, yD, hD, rD, GD = [],
+         BD = [],
+         LD = [],
+         SD = [],
+         fD = [],
+         nD = [],
+         qD = [],
+ ... (218 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L164-L243` → after: `L243-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L243-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/335.js#L243-L363) · [Before (L164-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/335.js#L164-L243)

```diff
-       }) : yO.hidden ? (0, JO.jsx)("span", {
-         className: "AchievementCabinetDetailSecret",
-         children: EO("achievements:secretProgress")
-       }) : yO.progress && (0, JO.jsx)(fO.b, {
-         value: yO.progress.value,
-         target: yO.progress.target
-       })
-     }
- 
-     function jO(OO) {
-       let {
-         view: yO,
-         next: EO,
-         onPick: kO
-       } = OO;
-       const {
- ... (64 more removed lines; see GitHub link above)
+       })(), DD
+     })();
+     dD.e.FreeCameraKeyboardMoveInput = zD;
+     var jD = FD(43112),
+       tD = FD(43467);
+     let eD = (() => {
+       var DD;
+       let JD, FD, UD = [],
+         xD = [],
+         dD = [],
+         uD = [];
+       return DD = class {
+         _applyPointerRotation(DD, JD) {
+           this._pointerConditions.button = this._currentActiveButton;
+           const FD = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions);
+           if (!FD || "rotate" !== FD.interaction) return;
+ ... (105 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L245-L271` → after: `L365-L982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L365-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/335.js#L365-L982) · [Before (L245-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/335.js#L245-L271)

```diff
-       })
-     }
- 
-     function oO(OO) {
-       let {
-         badge: yO,
-         snapshot: EO,
-         save: LO
-       } = OO;
-       const {
-         t: zO
-       } = (0, HO.B)(), [nO, dO] = (0, kO.useState)(!1), QO = (0, FO.f)(), [hO, VO] = (0, kO.useState)(null), DO = OO => (0, tO.e)(yO, OO), UO = EO.showcase.some(DO), RO = !UO && EO.showcase.length >= BO.d;
-       return (0, JO.jsxs)(JO.Fragment, {
-         children: [(0, JO.jsx)(wO.g, {
-           tooltipInner: zO("achievements:showcaseFull"),
-           hideTooltip: !RO,
- ... (11 more removed lines; see GitHub link above)
+       })(), DD
+     })();
+     dD.e.FreeCameraMouseInput = eD;
+     var yD = FD(43476);
+     let hD = (() => {
+       var DD;
+       let JD, FD, UD, xD = [],
+         dD = [],
+         uD = [],
+         zD = [],
+         eD = [],
+         hD = [];
+       return DD = class {
+         constructor() {
+           this.wheelPrecisionX = (0, kD.l)(this, xD, 3), this.wheelPrecisionY = ((0, kD.l)(this, dD), (0, kD.l)(this, uD, 3)), this.wheelPrecisionZ = ((0, kD.l)(this, zD), (0, kD.l)(this, eD, 3)), this.onChangedObservable = ((0, kD.l)(this, hD), new jD.e), this._wheelDeltaX = 0,  … [truncated]
+         }
+ ... (602 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L273-L517` → after: `L984-L995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L984-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/335.js#L984-L995) · [Before (L273-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/335.js#L273-L517)

```diff
-             children: [(0, JO.jsx)(bO.c, {
-               name: "star"
-             }), zO(UO ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
-           })
-         }), hO === yO.face.key && (0, JO.jsx)("span", {
-           className: "AchievementCabinetDetailActionFailed",
-           children: zO("achievements:showcaseFailed")
-         })]
-       })
-     }
-     var iO = EO(404);
-     const lO = (0, kO.memo)((function(OO) {
-       let {
-         badge: yO,
-         rarities: EO,
-         picked: kO,
- ... (229 more removed lines; see GitHub link above)
+             metadata: UD
+           }, jD, tD), (0, kD.h)(null, null, FD, {
+             kind: "field",
+             name: "ellipsoidOffset",
+             static: !1,
+             private: !1,
+             access: {
+               has: DD => "ellipsoidOffset" in DD,
+               get: DD => DD.ellipsoidOffset,
+               set: (DD, JD) => {
+                 DD.ellipsoidOffset = JD
+               }
```

#### 7. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L519-L807` → after: `L997-L1008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L997-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/335.js#L997-L1008) · [Before (L519-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/335.js#L519-L807)

```diff
-             children: [(0, JO.jsx)(IO.e, {
-               icon: OO.icon
-             }), OO.label]
-           }, OO.value)))
-         }), BO && (0, JO.jsx)(XO, {
-           direction: 1,
-           onClick: HO
-         })]
-       })
-     }
- 
-     function XO(OO) {
-       let {
-         direction: yO,
-         onClick: EO
-       } = OO;
- ... (273 more removed lines; see GitHub link above)
+             metadata: UD
+           }, eD, yD), (0, kD.h)(null, null, dD, {
+             kind: "field",
+             name: "checkCollisions",
+             static: !1,
+             private: !1,
+             access: {
+               has: DD => "checkCollisions" in DD,
+               get: DD => DD.checkCollisions,
+               set: (DD, JD) => {
+                 DD.checkCollisions = JD
+               }
```

#### 8. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L809-L810` → after: `L1010-L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1010-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/335.js#L1010-L1021) · [Before (L809-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/335.js#L809-L810)

```diff
-             onClose: () => {
-               ny(!1)
+             metadata: UD
+           }, hD, rD), (0, kD.h)(null, null, uD, {
+             kind: "field",
+             name: "applyGravity",
+             static: !1,
+             private: !1,
+             access: {
+               has: DD => "applyGravity" in DD,
+               get: DD => DD.applyGravity,
+               set: (DD, JD) => {
+                 DD.applyGravity = JD
+               }
```

#### 9. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L812-L816` → after: `L1023-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1023-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/335.js#L1023-L1033) · [Before (L812-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/335.js#L812-L816)

```diff
-             nowMs: jO
-           }, Qy.key)]
-         })]
-       })
-     }
+             metadata: UD
+           }, GD, BD), UD && Object.defineProperty(DD, Symbol.metadata, {
+             enumerable: !0,
+             configurable: !0,
+             writable: !0,
+             value: UD
+           })
+         })(), DD
+       })(),
+       ZD = !1;
+     ZD || (ZD = !0, (0, cD.c)("BABYLON.FreeCamera", CD))
```

#### 10. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L818` → after: `L1035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/335.js#L1035) · [Before (L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/335.js#L818)

```diff
-   43285: (OO, yO, EO) => {
+   43737: (DD, JD, FD) => {
```

#### 11. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L820` → after: `L1037-L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1037-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/335.js#L1037-L1038) · [Before (L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/335.js#L820)

```diff
-       e: () => LO
+       d: () => fD,
+       h: () => ID
```

#### 12. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L822-L904` → after: `L1040-L1266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1040-L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/335.js#L1040-L1266) · [Before (L822-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/335.js#L822-L904)

```diff
-     var kO = EO(58);
- 
-     function LO(OO) {
-       let {
-         pages: yO,
-         bodyRef: EO,
-         innerRef: LO,
-         tabsRef: zO,
-         mountedCount: nO,
-         lastMounted: dO,
-         placeFocused: BO
-       } = OO;
-       const HO = (0, kO.useRef)(new Map),
-         [QO, hO] = (0, kO.useState)(null),
-         VO = (0, kO.useRef)(QO),
-         tO = (0, kO.useRef)(0),
- ... (67 more removed lines; see GitHub link above)
+     var kD = FD(43340),
+       sD = FD(43442),
+       UD = FD(43691),
+       xD = FD(43739),
+       dD = FD(43587),
+       uD = FD(43329),
+       pD = FD(43390),
+       zD = FD(43276),
+       jD = FD(43653),
+       tD = FD(43648),
+       eD = FD(43641),
+       yD = FD(43632),
+       hD = FD(43660);
+     const rD = {
+       effect: null,
+       subMesh: null
+ ... (211 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L906-L909` → after: `L1268-L1425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1268-L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/335.js#L1268-L1425) · [Before (L906-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/335.js#L906-L909)

```diff
-           onFocus: OO => {
-             var yO;
-             const EO = null === VO.current ? null : HO.current.get(VO.current);
-             !EO || EO.contains(OO.target) || null !== (yO = zO.current) && void 0 !== yO && yO.contains(OO.target) || FO()
+           shaderLanguage: this._options.shaderLanguage,
+           extraInitializationsAsync: this._options.extraInitializationsAsync
+         }, xD), kD ? FD.setEffect(ZD, CD, this._materialContext) : qD && qD.setEffect(ZD, CD), this._onEffectCreatedObservable && (rD.effect = ZD, rD.subMesh = FD ?? DD?.eZ[0] ?? null, this._onEffectCreatedObservable.notifyObservers(rD))), qD._wasPreviouslyUsingInstances = !!JD,  … [truncated]
+       }
+       bindOnlyWorldMatrix(DD, JD) {
+         const FD = JD ?? this.getEffect();
+         if (!FD) return;
+         const kD = this._options.uniforms; - 1 !== kD.indexOf("world") && FD.setMatrix("world", DD);
+         const sD = this.pW(); - 1 !== kD.indexOf("worldView") && (DD.multiplyToRef(sD.getViewMatrix(), this._cachedWorldViewMatrix), FD.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== kD.indexOf("worldViewProjection") && (DD.multiplyToRef(sD.getTransformMatrix(), thi … [truncated]
+       }
+       bindForSubMesh(DD, JD, FD) {
+         this.bind(DD, JD, FD._drawWrapperOverride?.effect, FD)
+       }
+       bind(DD, JD, FD, kD) {
+         const sD = kD && this._storeEffectOnSubMeshes,
+           UD = FD ?? (sD ? kD.effect : this.getEffect());
+ ... (142 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/336.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/336.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028)

#### 1. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/336.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/336.js#L4)

```diff
-   43431: (OO, yO, EO) => {
+   43763: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/336.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/336.js#L6)

```diff
-       LobbyManageView: () => oO
+       default: () => NF
```

#### 3. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L8-L28` → after: `L8-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/336.js#L8-L26) · [Before (L8-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/336.js#L8-L28)

```diff
-     var kO = EO(58),
-       LO = EO(1787),
-       zO = EO(41691),
-       nO = EO(4102),
-       dO = EO(4109),
-       BO = EO(43433),
-       HO = EO(1230),
-       QO = EO.n(HO),
-       hO = EO(1358),
-       VO = EO(38151),
-       tO = EO(1674),
-       gO = EO(1772),
-       wO = EO(43438),
-       bO = EO(43447),
-       DO = EO(43464),
-       UO = EO(43470),
- ... (5 more removed lines; see GitHub link above)
+     var kD = FD(66),
+       sD = FD(1319),
+       UD = FD.n(sD);
+     const xD = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
+       dD = 3e3;
+ 
+     function uD(DD) {
+       return DD.down && DD.inPlay && !DD.bound
+     }
+ 
+     function pD(DD, JD) {
+       let FD = 0,
+         kD = DD.length;
+       for (; FD < kD;) {
+         const sD = FD + kD >> 1;
+         DD[sD].atMs <= JD ? FD = sD + 1 : kD = sD
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L32-L35` → after: `L30-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L30-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/336.js#L30-L112) · [Before (L32-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/336.js#L32-L35)

```diff
-         sectionRef: yO,
-         held: EO,
-         heading: kO,
-         children: LO
+         code: JD,
+         unbound: FD
+       } = DD;
+       return `${JD}:${FD}`
+     }
+ 
+     function jD(DD, JD) {
+       return JD[1] - DD[1] || (DD[0] < JD[0] ? -1 : 1)
+     }
+     const tD = {
+       Mouse1: "Left click",
+       Mouse2: "Middle click",
+       Mouse3: "Right click",
+       Mouse4: "Back button",
+       Mouse5: "Forward button",
+       Space: "Space",
+ ... (67 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L37` → after: `L114-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L114-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/336.js#L114-L124) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/336.js#L37)

```diff
-       return (0, fO.jsxs)("section", {
+       const sD = (0, kD.useRef)(null);
+       return (0, kD.useEffect)((() => {
+         const DD = sD.current,
+           FD = DD.getContext("2d");
+         if (null === JD || null === FD) return;
+         const {
+           clientWidth: kD,
+           clientHeight: UD
+         } = DD, xD = window.devicePixelRatio;
+         DD.width = Math.round(kD * xD), DD.height = Math.round(UD * xD), FD.setTransform(xD, 0, 0, xD, 0, 0), JD(FD, kD, UD, DD)
+       }), [JD]), (0, rD.jsx)("canvas", {
```

#### 6. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L39-L48` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/336.js#L126) · [Before (L39-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/336.js#L39-L48)

```diff
-         className: "ScrollSection",
-         "data-pad-initial-area": EO || void 0,
-         children: [kO && (0, fO.jsx)("div", {
-           className: "ScrollSectionHeading",
-           "data-pad-focusable": EO || void 0,
-           "data-pad-unavailable": EO || void 0,
-           children: (0, fO.jsx)(FO.i, {
-             label: kO
-           })
-         }), LO]
+         className: FD
```

#### 7. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L51-L55` → after: `L129-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L129-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/336.js#L129-L254) · [Before (L51-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/336.js#L51-L55)

```diff
-     var ZO = EO(43285);
-     const vO = {
-         players: {
-           icon: "user-group",
-           title: "lobbyManage:players"
+ 
+     function nD(DD) {
+       let {
+         controller: JD,
+         frames: FD,
+         input: sD,
+         markers: UD,
+         inactiveRanges: xD,
+         videoGaps: pD,
+         labels: zD
+       } = DD;
+       const {
+         timeline: tD
+       } = JD, nD = (0, kD.useRef)(null), [qD, ID] = (0, kD.useState)(0), [cD, CD] = (0, kD.useState)(null), ZD = (0, kD.useRef)(null), VD = Math.max(1, tD.durationMs);
+       ! function(DD, JD, FD) {
+         (0, kD.useEffect)((() => {
+ ... (110 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L57-L59` → after: `L256-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L256-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/336.js#L256-L258) · [Before (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/336.js#L57-L59)

```diff
-         joining: {
-           icon: "door-open",
-           title: "lobbyManage:joining"
+         ND = null === cD || 0 === qD ? null : {
+           px: cD,
+           positionMs: Math.max(0, Math.min(qD, cD)) / qD * VD
```

#### 9. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L61-L63` → after: `L260-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L260-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/336.js#L260-L284) · [Before (L61-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/336.js#L61-L63)

```diff
-         rules: {
-           icon: "list",
-           title: "lobbyManage:rules"
+         aD = null === ND || null === bD ? null : function(DD, JD) {
+           const FD = Math.max(0, Math.min(DD.fps.length - 1, Math.floor(JD / DD.bucketMs))),
+             kD = DD.fps[FD];
+           return null === kD ? null : Math.round(kD)
+         }(bD, ND.positionMs),
+         RD = null !== ND && pD.some((DD => ND.px >= YD(DD.startMs) && ND.px < YD(DD.endMs))),
+         HD = null === ND ? void 0 : UD.find((DD => {
+           var JD;
+           return ND.px >= YD(DD.atMs) - GD && ND.px <= YD(null !== (JD = DD.endMs) && void 0 !== JD ? JD : DD.atMs) + GD
+         })),
+         oD = null === ND ? void 0 : KD.find((DD => ND.px >= YD(DD.startMs) - GD && ND.px <= YD(DD.endMs) + GD));
+       return (0, rD.jsxs)("div", {
+         ref: nD,
+         className: sD.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
+         onPointerDown: DD => {
+           DD.currentTarget.setPointerCapture(DD.pointerId);
+ ... (9 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L65-L67` → after: `L286-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L286-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/336.js#L286-L532) · [Before (L65-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/336.js#L65-L67)

```diff
-         leaderboard: {
-           icon: "trophy",
-           title: "lobbyManage:leaderboard"
+         onPointerCancel: () => {
+           ZD.current = null, CD(null)
+         },
+         onPointerLeave: () => {
+           CD(null)
+         },
+         children: [(0, rD.jsxs)("div", {
+           className: "brv-seekbar-track",
+           children: [(0, rD.jsx)(fD, {
+             draw: iD,
+             className: "brv-seekbar-canvas"
+           }), xD.map((DD => {
+             const JD = ED(DD.startMs);
+             return (0, rD.jsx)("div", {
+               className: "brv-seekbar-inactive",
+               style: {
+ ... (231 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L70-L71` → after: `L546-L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L546-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/336.js#L546-L854) · [Before (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/336.js#L70-L71)

```diff
-       JO = 5,
-       pO = (0, kO.memo)((function(OO) {
+       wD = {
+         [KD.f.MouseUp]: "mouse",
+         [KD.f.TouchEnd]: "touch",
+         [KD.f.TouchCancel]: "touch"
+       };
+ 
+     function WD(DD) {
+       var JD, FD;
+       const kD = DD.data;
+       if (DD.type !== KD.b.IncrementalSnapshot || (null === kD || void 0 === kD ? void 0 : kD.source) !== KD.d.MouseInteraction) return null;
+       const sD = XD[null !== (JD = kD.type) && void 0 !== JD ? JD : -1],
+         UD = null !== sD && void 0 !== sD ? sD : wD[null !== (FD = kD.type) && void 0 !== FD ? FD : -1];
+       return void 0 === UD ? null : {
+         kind: 1 === kD.pointerType ? "touch" : UD,
+         change: void 0 === sD ? -1 : 1
+       }
+ ... (293 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L73-L78` → after: `L856-L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L856-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/336.js#L856-L857) · [Before (L73-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/336.js#L73-L78)

```diff
-           page: yO,
-           manage: EO,
-           leaderboard: LO,
-           focusRequest: zO,
-           onFocused: nO,
-           ruleRowsShown: dO
+           sequence: JD,
+           url: FD
```

#### 13. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L80-L94` → after: `L859-L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L859-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/336.js#L859-L959) · [Before (L80-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/336.js#L80-L94)

```diff
-         return "leaderboard" === yO ? (0, fO.jsx)(kO.Suspense, {
-           fallback: (0, fO.jsx)("div", {
-             className: "LobbyManageLoading",
-             children: (0, fO.jsx)(gO.d, {})
-           }),
-           children: LO
-         }) : "joining" === yO ? (0, fO.jsx)(DO.b, {
-           manage: EO
-         }) : "rules" === yO ? (0, fO.jsx)(UO.c, {
-           manage: EO,
-           rowsShown: dO
-         }) : (0, fO.jsx)(bO.c, {
-           manage: EO,
-           focusRequest: zO,
-           onFocused: nO
+         return void 0 === JD || void 0 === FD ? [] : [{
+           sequence: JD,
+           url: FD
+         }]
+       }))
+     }
+ 
+     function zJ(DD, JD) {
+       return DD < JD.startMs ? JD.startMs - DD : DD > JD.endMs ? 2 * (DD - JD.endMs) : 0
+     }
+     class jJ {
+       constructor(DD, JD, FD, kD) {
+         this.data = DD, this.domClock = JD, this.timeline = FD, this.options = kD, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new UJ(DD.telemetryChunks, kD.loadTelemetryChunk, (() => … [truncated]
+           this.rebuild()
+         }), kD.onTelemetryFailed, kD.telemetryUrls), this.rebuild()
+       }
+ ... (85 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L100` → after: `L1906-L1908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1906-L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/336.js#L1906-L1908) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/336.js#L100)

```diff
-         page: yO
+         label: JD,
+         held: FD,
+         wide: kD = !1
```

#### 15. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L102-L108` → after: `L1910-L1912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1910-L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/336.js#L1910-L1912) · [Before (L102-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/336.js#L102-L108)

```diff
-       const {
-         t: EO
-       } = (0, hO.B)(), kO = vO[yO];
-       return (0, fO.jsxs)(fO.Fragment, {
-         children: [(0, fO.jsx)(tO.c, {
-           name: kO.icon
-         }), " ", EO(kO.title)]
+       return (0, rD.jsx)("span", {
+         className: `brv-key${FD?" brv-key-held":""}${kD?" brv-key-wide":""}`,
+         children: JD
```

#### 16. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L113-L144` → after: `L1927-L1973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1927-L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/336.js#L1927-L1973) · [Before (L113-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/336.js#L113-L144)

```diff
-       var yO;
-       const {
-         t: EO
-       } = (0, hO.B)(), {
-         pages: zO,
-         landing: nO
-       } = OO, dO = (0, kO.useRef)(null), BO = (0, kO.useRef)(null), HO = (0, kO.useRef)(null), [tO] = (0, kO.useState)(null !== (yO = null === nO || void 0 === nO ? void 0 : nO.page) && void 0 !== yO ? yO : null), gO = null !== tO && zO.includes(tO) ? [tO, ...zO.filter((OO => OO  … [truncated]
-         const yO = (0, RO.c)((0, RO.g)(OO.manage.state.rules, (OO => OO.value)));
-         return Math.max(1, Math.ceil(yO.length / JO))
-       })), DO = gO.flatMap((OO => "rules" === OO ? Array(bO).fill(OO) : [OO])), UO = (0, wO.e)(1, DO.length), FO = DO.slice(0, UO), jO = new Set(FO), sO = UO < DO.length, oO = sO ? FO.filter((OO => "rules" === OO)).length * JO : 1 / 0, iO = (0, kO.useRef)(OO.focusRequest);
-       iO.current = OO.focusRequest;
-       const lO = (0, ZO.e)({
-           pages: zO,
-           bodyRef: dO,
-           innerRef: BO,
-           tabsRef: HO,
- ... (16 more removed lines; see GitHub link above)
+       const [JD, FD] = (0, kD.useState)({
+         bits: 0,
+         presses: []
+       });
+       return (0, kD.useEffect)((() => {
+         let JD = 0,
+           kD = "";
+         const sD = () => {
+           JD = requestAnimationFrame(sD);
+           const UD = DD.timeline.toTime(DD.getPositionMs()),
+             {
+               actions: xD,
+               keys: dD
+             } = DD.input,
+             tD = function(DD, JD) {
+               const FD = pD(DD, JD);
+ ... (31 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L146-L148` → after: `L1975-L1985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1975-L1985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/336.js#L1975-L1985) · [Before (L146-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/336.js#L146-L148)

```diff
-       (0, kO.useLayoutEffect)((() => {
-         null !== nO && zO.includes(nO.page) && TO(nO.page)
-       }), [null === nO || void 0 === nO ? void 0 : nO.seq]);
+         return sD(), () => {
+           cancelAnimationFrame(JD)
+         }
+       }), [DD]), JD
+     }
+ 
+     function LF(DD) {
+       let {
+         controller: JD,
+         labels: FD
+       } = DD;
```

#### 18. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L150-L182` → after: `L1987-L2009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1987-L2009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/336.js#L1987-L2009) · [Before (L150-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/336.js#L150-L182)

```diff
-         onFocused: uO
-       } = OO, {
-         placeHeld: qO
-       } = lO, xO = (0, kO.useCallback)((OO => {
-         qO(), uO(OO)
-       }), [uO]);
-       return (0, fO.jsx)(cO.c, {
-         children: (0, fO.jsxs)("div", {
-           ref: dO,
-           className: "LobbyManage",
-           ...lO.scrollerProps,
-           children: [zO.length > 1 && (0, fO.jsx)(KO.e, {
-             tabs: zO.map((OO => ({
-               value: OO,
-               icon: vO[OO].icon,
-               label: EO(vO[OO].title)
- ... (17 more removed lines; see GitHub link above)
+         bits: kD,
+         presses: sD
+       } = BF(JD), UD = DD => function(DD, JD) {
+         return 0 !== (DD & 1 << xD.indexOf(JD))
+       }(kD, DD);
+       return (0, rD.jsxs)("div", {
+         className: "brv-input",
+         "aria-hidden": !0,
+         children: [(0, rD.jsx)("div", {
+           className: "brv-input-slot",
+           children: sD.map((DD => {
+             const JD = eD(DD.code);
+             return (0, rD.jsx)("span", {
+               className: DD.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
+               children: DD.unbound ? FD.unboundKey(JD) : JD
+             }, zD(DD))
+ ... (7 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L184-L189` → after: `L2011-L2012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2011-L2012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/336.js#L2011-L2012) · [Before (L184-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/336.js#L184-L189)

```diff
-                 page: yO,
-                 manage: OO.manage,
-                 leaderboard: OO.leaderboard,
-                 focusRequest: OO.focusRequest,
-                 onFocused: xO,
-                 ruleRowsShown: "rules" === yO ? oO : 1 / 0
+                 label: "W",
+                 held: UD("forward")
```

#### 20. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L191` → after: `L2014-L2050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2014-L2050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/336.js#L2014-L2050) · [Before (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/336.js#L191)

```diff
-             }, yO)))
+             }), (0, rD.jsxs)("div", {
+               className: "brv-keys-row",
+               children: [(0, rD.jsx)(rF, {
+                 label: "A",
+                 held: UD("left")
+               }), (0, rD.jsx)(rF, {
+                 label: "S",
+                 held: UD("backward")
+               }), (0, rD.jsx)(rF, {
+                 label: "D",
+                 held: UD("right")
+               })]
+             }), (0, rD.jsxs)("div", {
+               className: "brv-keys-row",
+               children: [(0, rD.jsx)(rF, {
+                 label: "Shift",
+ ... (21 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L193` → after: `L2052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/336.js#L2052) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/336.js#L193)

```diff
-         })
+         })]
```

#### 22. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L198-L201` → after: `L2075-L2084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2075-L2084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/336.js#L2075-L2084) · [Before (L198-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/336.js#L198-L201)

```diff
-       return void 0 === (null === OO || void 0 === OO ? void 0 : OO.page) ? null : {
-         page: OO.page,
-         seq: OO.seq
-       }
+       let {
+         path: JD
+       } = DD;
+       return (0, rD.jsx)("svg", {
+         viewBox: "0 0 24 24",
+         "aria-hidden": !0,
+         children: (0, rD.jsx)("path", {
+           d: JD
+         })
+       })
```

#### 23. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L206` → after: `L2094-L2096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2094-L2096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/336.js#L2094-L2096) · [Before (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/336.js#L206)

```diff
-         leaderboard: yO
+         label: JD,
+         onClick: FD,
+         children: kD
```

#### 24. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L208-L229` → after: `L2098-L2104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2098-L2104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/336.js#L2098-L2104) · [Before (L208-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/336.js#L208-L229)

```diff
-       const EO = (0, BO.d)(),
-         HO = (0, dO.g)((0, zO.e)()),
-         QO = (0, nO.m)(),
-         [hO, VO] = (0, kO.useState)((() => sO(QO))),
-         [tO, gO] = (0, kO.useState)(null);
-       return (0, kO.useEffect)((() => {
-         null === QO && (0, LO.reportAnalyticsClick)({
-           id: "lobby_manage.open",
-           value: "menu_tab"
-         })
-       }), []), (0, kO.useEffect)((() => {
-         null !== QO && (VO((OO => (null === OO || void 0 === OO ? void 0 : OO.seq) === QO.seq ? OO : sO(QO))), void 0 !== QO.focusName && "players" === QO.page ? gO({
-           name: QO.focusName,
-           seq: QO.seq
-         }) : (0, nO.k)(QO.seq))
-       }), [null === QO || void 0 === QO ? void 0 : QO.seq]), null === EO ? null : (0, fO.jsx)(jO, {
- ... (6 more removed lines; see GitHub link above)
+       return (0, rD.jsx)("button", {
+         type: "button",
+         className: "brv-button",
+         title: JD,
+         "aria-label": JD,
+         onClick: FD,
+         children: kD
```

#### 25. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L232-L237` → after: `L2107-L2113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2107-L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/336.js#L2107-L2113) · [Before (L232-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/336.js#L232-L237)

```diff
-   },
-   43285: (OO, yO, EO) => {
-     EO.d(yO, {
-       e: () => LO
-     });
-     var kO = EO(58);
+ 
+     function IF(DD) {
+       if (!document.fullscreenEnabled) return;
+       (document.fullscreenElement === DD ? document.exitFullscreen() : DD.requestFullscreen()).catch((DD => {
+         console.warn("Couldn't toggle fullscreen.", DD)
+       }))
+     }
```

#### 26. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L241-L247` → after: `L2117-L2122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2117-L2122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/336.js#L2117-L2122) · [Before (L241-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/336.js#L241-L247)

```diff
-         pages: yO,
-         bodyRef: EO,
-         innerRef: LO,
-         tabsRef: zO,
-         mountedCount: nO,
-         lastMounted: dO,
-         placeFocused: BO
+         data: JD,
+         className: FD,
+         autoPlay: sD = !1,
+         options: UD,
+         labels: xD = SF,
+         onController: dD
```

#### 27. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L249-L254` → after: `L2124-L2125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2124-L2125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/336.js#L2124-L2125) · [Before (L249-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/336.js#L249-L254)

```diff
-       const HO = (0, kO.useRef)(new Map),
-         [QO, hO] = (0, kO.useState)(null),
-         VO = (0, kO.useRef)(QO),
-         tO = (0, kO.useRef)(0),
-         [gO, wO] = (0, kO.useState)(yO[0]),
-         bO = null !== QO && void 0 !== QO ? QO : yO.includes(gO) ? gO : yO[0],
+       const uD = (0, kD.useRef)(null),
+         pD = (0, kD.useRef)(null),
```

#### 28. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L257-L260` → after: `L2128-L2146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2128-L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/336.js#L2128-L2146) · [Before (L257-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/336.js#L257-L260)

```diff
-       const UO = OO => {
-           VO.current = OO, hO(OO)
-         },
-         RO = OO => {
+       const jD = (0, kD.useRef)(sD);
+       jD.current = sD;
+       const tD = (0, kD.useRef)(dD);
+       tD.current = dD;
+       const [eD, yD] = (0, kD.useState)(null), [hD, GD] = (0, kD.useState)(null), [LD, SD] = (0, kD.useState)(!0), fD = () => {
+         SD((DD => !DD))
+       };
+       (0, kD.useEffect)((() => {
+         var DD;
+         ! function(DD) {
+           if (null !== DD.getElementById(lJ)) return;
+           const JD = DD.createElement("style");
+           JD.id = lJ, JD.textContent = QJ, DD.head.appendChild(JD)
+         }(document);
+         const FD = new eF(uD.current, JD, zD.current),
+           kD = FD.subscribe(GD);
+ ... (3 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L262-L296` → after: `L2148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/336.js#L2148) · [Before (L262-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/336.js#L262-L296)

```diff
-           const kO = EO.current,
-             LO = HO.current.get(OO);
-           void 0 !== LO && (!0 !== (null === (yO = DO.current) || void 0 === yO ? void 0 : yO.call(DO, LO)) && (null === LO.previousElementSibling ? kO.scrollTop = 0 : LO.scrollIntoView({
-             block: "start"
-           })), tO.current = kO.scrollTop)
-         },
-         KO = () => {
-           null !== VO.current && RO(VO.current)
-         },
-         cO = () => {
-           const OO = EO.current,
-             kO = OO.getBoundingClientRect().top,
-             LO = yO.map((OO => {
-               var yO, EO;
-               return (null !== (yO = null === (EO = HO.current.get(OO)) || void 0 === EO ? void 0 : EO.getBoundingClientRect().top) && void 0 !== yO ? yO : 1 / 0) - kO
-             })),
- ... (19 more removed lines; see GitHub link above)
+           kD(), FD.destroy(), null === (DD = tD.current) || void 0 === DD || DD.call(tD, null)
```

#### 30. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L298-L311` → after: `L2150-L2253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2150-L2253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/336.js#L2150-L2253) · [Before (L298-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/336.js#L298-L311)

```diff
-       }), []);
-       const fO = (0, kO.useRef)(new Map);
-       return {
-         lit: bO,
-         held: QO,
-         jumpTo: OO => {
-           UO(OO), RO(OO)
-         },
-         placeHeld: KO,
-         sectionRef: OO => {
-           let yO = fO.current.get(OO);
-           return void 0 === yO && (yO = yO => {
-             yO ? HO.current.set(OO, yO) : HO.current.delete(OO)
-           }, fO.current.set(OO, yO)), yO
+       }), [JD]);
+       const qD = null !== eD && eD.input.inputRecorded,
+         ID = null === eD || null === hD ? void 0 : eD.chapters.findLast((DD => eD.timeline.toPosition(DD.startMs) <= hD.positionMs));
+       return (0, rD.jsxs)("div", {
+         ref: pD,
+         className: void 0 === FD ? "brv-player" : `brv-player ${FD}`,
+         tabIndex: 0,
+         onKeyDown: DD => {
+           if (DD.target instanceof HTMLSelectElement) return;
+           if (" " === DD.key && DD.target !== DD.currentTarget && DD.target instanceof HTMLButtonElement) return;
+           const JD = function(DD) {
+             let {
+               key: JD,
+               shiftKey: FD,
+               ctrlKey: kD,
+               metaKey: sD,
+ ... (88 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L313-L315` → after: `L2255-L2259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2255-L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/336.js#L2255-L2259) · [Before (L313-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/336.js#L313-L315)

```diff
-         scrollerProps: {
-           onScroll: () => {
-             null === VO.current ? cO() : Math.abs(EO.current.scrollTop - tO.current) > 1 && FO()
+         children: [(0, rD.jsxs)("div", {
+           ref: uD,
+           className: "brv-viewport",
+           onClick: () => {
+             null === eD || void 0 === eD || eD.togglePlay()
```

#### 32. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L317-L319` → after: `L2261-L2411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2261-L2411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/336.js#L2261-L2411) · [Before (L317-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/336.js#L317-L319)

```diff
-           onClick: OO => {
-             var yO;
-             null !== (yO = zO.current) && void 0 !== yO && yO.contains(OO.target) || FO()
+           children: [null !== hD && null !== hD.notice && (0, rD.jsx)("div", {
+             className: "brv-overlay",
+             children: xD[hD.notice]
+           }), null !== eD && LD && qD && (0, rD.jsx)(LF, {
+             controller: eD,
+             labels: xD
+           })]
+         }), null !== eD && null !== hD && (0, rD.jsxs)(rD.Fragment, {
+           children: [(0, rD.jsx)(nD, {
+             controller: eD,
+             frames: eD.frames,
+             input: eD.input,
+             markers: eD.markers,
+             inactiveRanges: eD.inactiveRanges,
+             videoGaps: eD.videoGaps,
+             labels: xD
+ ... (135 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L321-L324` → after: `L2413-L2425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2413-L2425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/336.js#L2413-L2425) · [Before (L321-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/336.js#L321-L324)

```diff
-           onFocus: OO => {
-             var yO;
-             const EO = null === VO.current ? null : HO.current.get(VO.current);
-             !EO || EO.contains(OO.target) || null !== (yO = zO.current) && void 0 !== yO && yO.contains(OO.target) || FO()
+           wait: DD => new Promise((JD => {
+             setTimeout(JD, DD)
+           })),
+           isCancelled: () => DD
+         }).then((JD => {
+           if (!DD && null !== JD) {
+             const DD = (0, bD.w)(JD.replay, JD.domEvents, (DD => xD("studio:replayVisit", {
+               number: DD
+             })));
+             uD({
+               status: "loaded",
+               value: DD
+             })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/337.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/337.js` (46 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557)

#### 1. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L4` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/337.js#L5) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/337.js#L4)

```diff
-   43298: (OO, yO, EO) => {
+   43765: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L7-L8` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/337.js#L9-L10) · [Before (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/337.js#L7-L8)

```diff
-       h: () => QO,
-       k: () => HO
+       f: () => mx,
+       j: () => tu
```

#### 3. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L10-L15` → after: `L12-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L12-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/337.js#L12-L40) · [Before (L10-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/337.js#L10-L15)

```diff
-     var kO = EO(58),
-       LO = EO(1358),
-       zO = EO(1768),
-       nO = EO(43289),
-       dO = EO(40957),
-       BO = EO(1265);
+     var kD, sD = Object.defineProperty,
+       UD = (DD, JD, FD) => ((DD, JD, FD) => JD in DD ? sD(DD, JD, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: FD
+       }) : DD[JD] = FD)(DD, "symbol" !== typeof JD ? JD + "" : JD, FD),
+       xD = Object.defineProperty,
+       dD = (DD, JD, FD) => ((DD, JD, FD) => JD in DD ? xD(DD, JD, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: FD
+       }) : DD[JD] = FD)(DD, "symbol" !== typeof JD ? JD + "" : JD, FD),
+       uD = (DD => (DD[DD.Document = 0] = "Document", DD[DD.DocumentType = 1] = "DocumentType", DD[DD.Element = 2] = "Element", DD[DD.Text = 3] = "Text", DD[DD.CDATA = 4] = "CDATA", DD[DD.Comment = 5] = "Comment", DD))(uD || {});
+     const pD = {
+ ... (13 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L18-L28` → after: `L43-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L43-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/337.js#L43-L67) · [Before (L18-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/337.js#L18-L28)

```diff
-       const [yO, EO] = (0, kO.useState)(null), [LO, zO] = (0, kO.useState)(null);
-       return {
-         claiming: yO === OO,
-         failed: LO === OO,
-         send: yO => {
-           EO(OO), zO(null), yO().catch((yO => {
-             console.warn("Couldn't claim achievements", yO), zO(OO)
-           })).finally((() => {
-             EO((yO => yO === OO ? null : yO))
-           }))
-         }
+       if (jD[DD]) return jD[DD];
+       const JD = globalThis[DD],
+         FD = JD.prototype,
+         kD = DD in pD ? pD[DD] : void 0,
+         sD = Boolean(kD && kD.every((DD => {
+           var JD, kD;
+           return Boolean(null == (kD = null == (JD = Object.getOwnPropertyDescriptor(FD, DD)) ? void 0 : JD.get) ? void 0 : kD.toString().includes("[native code]"))
+         }))),
+         UD = DD in zD ? zD[DD] : void 0,
+         xD = Boolean(UD && UD.every((DD => {
+           var JD;
+           return "function" === typeof FD[DD] && (null == (JD = FD[DD]) ? void 0 : JD.toString().includes("[native code]"))
+         })));
+       if (sD && xD && !globalThis.Zone) return jD[DD] = JD.prototype, JD.prototype;
+       try {
+         const kD = document.createElement("iframe");
+ ... (9 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L32-L61` → after: `L72-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L72-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/337.js#L72-L86) · [Before (L32-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/337.js#L32-L61)

```diff
-     function QO(OO) {
-       let {
-         badge: yO,
-         claims: EO,
-         className: kO,
-         failedClassName: QO
-       } = OO;
-       const {
-         t: hO,
-         selectedLanguage: VO
-       } = (0, LO.B)(), tO = HO(yO.key), gO = (0, nO.h)(yO);
-       return gO ? gO.here ? (0, BO.jsxs)(BO.Fragment, {
-         children: [(0, BO.jsx)(zO.j, {
-           className: kO,
-           disabled: tO.claiming,
-           onClick: () => {
- ... (14 more removed lines; see GitHub link above)
+     function hD(DD, JD, FD) {
+       var kD, sD;
+       const UD = null == (kD = yD[DD]) ? void 0 : kD[FD];
+       if (UD) return UD.call(JD);
+       const xD = eD(DD),
+         dD = null == (sD = Object.getOwnPropertyDescriptor(xD, FD)) ? void 0 : sD.get;
+       return dD ? ((yD[DD] || (yD[DD] = {}))[FD] = dD, dD.call(JD)) : JD[FD]
+     }
+     const rD = {};
+ 
+     function GD(DD, JD, FD) {
+       const kD = `${DD}.${String(FD)}`;
+       if (rD[kD]) return rD[kD].bind(JD);
+       const sD = eD(DD)[FD];
+       return "function" !== typeof sD ? JD[FD] : (rD[kD] = sD, sD.bind(JD))
```

#### 6. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L65-L93` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/337.js#L163) · [Before (L65-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/337.js#L65-L93)

```diff
-       let {
-         snapshot: yO,
-         claims: EO,
-         className: kO,
-         failedClassName: nO
-       } = OO;
-       const {
-         t: dO,
-         selectedLanguage: QO
-       } = (0, LO.B)(), hO = HO("all"), VO = yO.claimable.length;
-       return 0 === VO ? null : (0, BO.jsxs)(BO.Fragment, {
-         children: [(0, BO.jsx)(zO.j, {
-           className: kO,
-           disabled: hO.claiming,
-           analyticsClick: {
-             id: "achievements.claim_all",
- ... (13 more removed lines; see GitHub link above)
+       return DD.nodeType === DD.ELEMENT_NODE
```

#### 7. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L113-L121` → after: `L166-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L166-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/337.js#L166-L168) · [Before (L113-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/337.js#L113-L121)

```diff
-     function tO() {
-       const {
-         t: OO
-       } = (0, nO.B)();
-       return (0, VO.jsx)("span", {
-         className: "AchievementUnverifiedBadge",
-         title: OO("achievements:unverifiedHint"),
-         children: OO("achievements:unverified")
-       })
+     function fD(DD) {
+       const JD = DD && "host" in DD && "mode" in DD && LD.host(DD) || null;
+       return Boolean(JD && "shadowRoot" in JD && LD.shadowRoot(JD) === DD)
```

#### 8. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L125-L159` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/337.js#L172) · [Before (L125-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/337.js#L125-L159)

```diff
-       let {
-         snapshot: yO
-       } = OO;
-       const {
-         t: EO,
-         selectedLanguage: kO
-       } = (0, nO.B)(), LO = kO.code, dO = (0, hO.f)(yO);
-       return (0, VO.jsxs)("div", {
-         className: "AchievementCreatorGames",
-         children: [(0, VO.jsx)("p", {
-           className: "AchievementCreatorGamesNotice",
-           children: 0 === dO.length ? EO("achievements:creatorGamesEmpty") : EO("achievements:creatorGamesNotice")
-         }), dO.map((OO => (0, VO.jsxs)("section", {
-           className: zO()("AchievementCreatorGame", {
-             Current: OO.current
-           }),
- ... (19 more removed lines; see GitHub link above)
+       return "[object ShadowRoot]" === Object.prototype.toString.call(DD)
```

#### 9. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L180-L218` → after: `L176-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L176-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/337.js#L176-L186) · [Before (L180-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/337.js#L180-L218)

```diff
-       let {
-         view: yO
-       } = OO;
-       const {
-         t: EO,
-         selectedLanguage: kO
-       } = (0, nO.B)(), LO = null === yO.unlockedAt;
-       return (0, VO.jsxs)(dO.b, {
-         level: 2,
-         surface: LO ? "panel" : "card",
-         className: zO()("AchievementRow", {
-           Locked: LO
-         }),
-         children: [(0, VO.jsx)(BO.d, {
-           className: "AchievementRowIcon",
-           scope: yO.scope,
- ... (23 more removed lines; see GitHub link above)
+       try {
+         const FD = DD.rules || DD.cssRules;
+         if (!FD) return null;
+         let kD = DD.href;
+         !kD && DD.ownerNode && (kD = DD.ownerNode.baseURI);
+         const sD = Array.from(FD, (DD => ID(DD, kD))).join("");
+         return (JD = sD).includes(" background-clip: text;") && !JD.includes(" -webkit-background-clip: text;") && (JD = JD.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), JD
+       } catch (FD) {
+         return null
+       }
+       var JD
```

#### 10. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L235` → after: `L190-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L190-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/337.js#L190-L215) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/337.js#L235)

```diff
-       return null !== yO && OO.achName.toLowerCase() === yO.toLowerCase()
+       if (function(DD) {
+           return "styleSheet" in DD
+         }(DD)) {
+         let JD;
+         try {
+           JD = qD(DD.styleSheet) || function(DD) {
+             const {
+               cssText: JD
+             } = DD;
+             if (JD.split('"').length < 3) return JD;
+             const FD = ["@import", `url(${JSON.stringify(DD.href)})`];
+             return "" === DD.layerName ? FD.push("layer") : DD.layerName && FD.push(`layer(${DD.layerName})`), DD.supportsText && FD.push(`supports(${DD.supportsText})`), DD.media.length && FD.push(DD.media.mediaText), FD.join(" ") + ";"
+           }(DD)
+         } catch (FD) {
+           JD = DD.cssText
+         }
+ ... (10 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L237-L319` → after: `L217-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L217-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/337.js#L217-L259) · [Before (L237-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/337.js#L237-L319)

```diff
-     var VO = EO(5167),
-       tO = EO(4631),
-       gO = EO(1284),
-       wO = EO(1986),
-       bO = EO(43312),
-       DO = EO(1265);
- 
-     function UO(OO) {
-       let {
-         friends: yO,
-         achievementKey: EO,
-         companion: kO
-       } = OO;
-       const {
-         t: nO,
-         selectedLanguage: VO
- ... (67 more removed lines; see GitHub link above)
+     class cD {
+       constructor() {
+         dD(this, "idNodeMap", new Map), dD(this, "nodeMetaMap", new WeakMap)
+       }
+       getId(DD) {
+         var JD;
+         if (!DD) return -1;
+         return (null == (JD = this.getMeta(DD)) ? void 0 : JD.id) ?? -1
+       }
+       vY(DD) {
+         return this.idNodeMap.get(DD) || null
+       }
+       getIds() {
+         return Array.from(this.idNodeMap.keys())
+       }
+       getMeta(DD) {
+ ... (27 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L322-L327` → after: `L262-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L262-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/337.js#L262-L263) · [Before (L322-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/337.js#L322-L327)

```diff
-     function RO(OO, yO, EO, kO) {
-       return kO ? EO ? OO("achievements:otherFriendsHaveOne") : OO("achievements:otherFriendsHaveMany", {
-         count: yO
-       }) : EO ? OO("achievements:friendsHaveOne") : OO("achievements:friendsHaveMany", {
-         count: yO
-       })
+     function CD() {
+       return new cD
```

#### 13. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L332-L352` → after: `L268-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L268-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/337.js#L268-L276) · [Before (L332-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/337.js#L332-L352)

```diff
-         friend: yO
-       } = OO;
-       const EO = (0, zO.useRef)(null);
-       return (0, zO.useEffect)((() => () => {
-         tO.b.release(EO)
-       }), []), (0, DO.jsx)("button", {
-         ref: EO,
-         type: "button",
-         className: "AchievementFriendName",
-         [tO.d]: !0,
-         onClick: () => {
-           const OO = (0, VO.c)(yO.achName);
-           tO.b.toggle(EO, {
-             playerSocialPreview: null !== OO && void 0 !== OO ? OO : cO(yO),
-             isFriend: !0,
-             showLocation: void 0 !== OO,
- ... (5 more removed lines; see GitHub link above)
+         element: JD,
+         maskInputOptions: FD,
+         tagName: kD,
+         type: sD,
+         value: UD,
+         maskInputFn: xD
+       } = DD, dD = UD || "";
+       const uD = sD && VD(sD);
+       return (FD[kD.toLowerCase()] || uD && FD[uD]) && (dD = xD ? xD(dD, JD) : "*".repeat(dD.length)), dD
```

#### 14. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L356-L366` → after: `L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/337.js#L280) · [Before (L356-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/337.js#L356-L366)

```diff
-       return {
-         isError: !1,
-         name: OO.achName,
-         urlId: OO.achUrlId,
-         ranks: [],
-         cosmetics: {},
-         nameColour: nO.e,
-         location: {
-           status: "offline"
-         }
-       }
+       return DD.toLowerCase()
```

#### 15. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L368-L379` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/337.js#L282) · [Before (L368-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/337.js#L368-L379)

```diff
-   },
-   43362: (OO, yO, EO) => {
-     EO.d(yO, {
-       d: () => QO
-     });
-     var kO = EO(1230),
-       LO = EO.n(kO),
-       zO = EO(40977),
-       nO = EO(1358),
-       dO = EO(1674),
-       BO = EO(40957),
-       HO = EO(1265);
+     const bD = "__rrweb_original__";
```

#### 16. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L382-L427` → after: `L285-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L285-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/337.js#L285-L286) · [Before (L382-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/337.js#L382-L427)

```diff
-       let {
-         level: yO,
-         totalXp: EO,
-         wide: kO = !1
-       } = OO;
-       const {
-         t: QO,
-         selectedLanguage: hO
-       } = (0, nO.B)();
-       if (!zO.b) return null;
-       const VO = hO.code,
-         tO = (0, BO.W)(QO, VO, yO);
-       let gO;
-       return kO ? gO = tO : void 0 !== EO && (gO = QO("achievements:xp", {
-         xp: EO.toLocaleString(VO)
-       })), (0, HO.jsxs)("div", {
- ... (30 more removed lines; see GitHub link above)
+       const JD = DD.type;
+       return DD.hasAttribute("data-rr-is-password") ? "password" : JD ? VD(JD) : null
```

#### 17. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L429-L441` → after: `L288-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L288-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/337.js#L288-L290) · [Before (L429-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/337.js#L429-L441)

```diff
-   },
-   43371: (OO, yO, EO) => {
-     EO.d(yO, {
-       c: () => BO
-     });
-     const kO = 64;
-     var LO = EO(1812),
-       zO = EO(1286),
-       nO = EO(4978),
-       dO = EO(40967);
-     async function BO(OO) {
-       const yO = await zO.userContextManager.getCurrentUserContext(),
-         EO = [];
+ 
+     function iD(DD, JD) {
+       let FD;
```

#### 18. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L443-L460` → after: `L292-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L292-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/337.js#L292-L294) · [Before (L443-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/337.js#L443-L460)

```diff
-         for (let zO = 0; zO < OO.length; zO += kO) {
-           const dO = {
-               achKeys: OO.slice(zO, zO + kO)
-             },
-             BO = await LO.d.makeSocialApiRequest("/social/claim-achievements", yO, dO, {
-               retries: 0
-             });
-           if (EO.push(...BO.achClaimed), BO.achPass) {
-             const {
-               achPassSeasonId: OO,
-               achPassXp: EO,
-               achPassGainedXp: kO
-             } = BO.achPass;
-             nO.e.noteClaimedXp(yO, OO, EO, kO)
-           }
-         }
- ... (2 more removed lines; see GitHub link above)
+         FD = new URL(DD, JD ?? window.location.href)
+       } catch (sD) {
+         return null
```

#### 19. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L462` → after: `L296-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/337.js#L296-L297) · [Before (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/337.js#L462)

```diff
-       return EO
+       const kD = FD.pathname.match(/\.([0-9a-z]+)(?:$)/i);
+       return (null == kD ? void 0 : kD[1]) ?? null
```

#### 20. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L464-L475` → after: `L299-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L299-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/337.js#L299-L323) · [Before (L464-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/337.js#L464-L475)

```diff
-   },
-   43328: (OO, yO, EO) => {
-     EO.d(yO, {
-       e: () => hO,
-       f: () => QO
-     });
-     var kO = EO(58),
-       LO = EO(1812),
-       zO = EO(1286),
-       nO = EO(40967);
-     let dO = 0;
-     const BO = new Set;
+     const mD = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
+       KD = /^(?:[a-z+]+:)?\/\//i,
+       ED = /^www\..*/i,
+       YD = /^(data:)([^,]*),(.*)/i;
+ 
+     function MD(DD, JD) {
+       return (DD || "").replace(mD, ((DD, FD, kD, sD, UD, xD) => {
+         const dD = kD || UD || xD,
+           uD = FD || sD || "";
+         if (!dD) return DD;
+         if (KD.test(dD) || ED.test(dD)) return `url(${uD}${dD}${uD})`;
+         if (YD.test(dD)) return `url(${uD}${dD}${uD})`;
+         if ("/" === dD[0]) return `url(${uD}${function(DD){let JD="";return JD=DD.indexOf("//")>-1?DD.split("/").slice(0,3).join("/"):DD.split("/")[0],JD=JD.split("?")[0],JD}(JD)+dD}${uD})`;
+         const pD = dD.split("#")[0],
+           zD = dD.substring(pD.length),
+           jD = JD.split("#")[0].split("/"),
+ ... (9 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L478-L479` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/337.js#L326) · [Before (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/337.js#L478-L479)

```diff
-       dO = OO;
-       for (const yO of BO) yO()
+       return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? DD.replace(RD, "") : DD.replace(aD, "$1")
```

#### 22. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L482-L489` → after: `L329-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L329-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/337.js#L329-L375) · [Before (L482-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/337.js#L482-L489)

```diff
-     function QO() {
-       const [OO, yO] = (0, kO.useState)(dO > 0);
-       return (0, kO.useEffect)((() => {
-         const OO = () => {
-           yO(dO > 0)
-         };
-         return OO(), BO.add(OO), () => {
-           BO.delete(OO)
+     function oD(DD, JD) {
+       return function(DD, JD) {
+         let FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         const kD = Array.from(JD.childNodes),
+           sD = [];
+         let UD = 0;
+         if (kD.length > 1 && DD && "string" === typeof DD) {
+           let JD = HD(DD, FD);
+           const xD = JD.length / DD.length;
+           for (let dD = 1; dD < kD.length; dD++)
+             if (kD[dD].textContent && "string" === typeof kD[dD].textContent) {
+               const uD = HD(kD[dD].textContent, FD),
+                 pD = 100;
+               let zD = 3;
+               for (; zD < uD.length && (uD[zD].match(/[a-zA-Z0-9]/) || -1 !== uD.indexOf(uD.substring(0, zD), 1)); zD++);
+               for (; zD < uD.length; zD++) {
+ ... (31 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L491` → after: `L377-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L377-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/337.js#L377-L378) · [Before (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/337.js#L491)

```diff
-       }), []), OO
+         return sD.push(DD), sD
+       }(DD, JD).join("/* rr_split */")
```

#### 24. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L493-L505` → after: `L380-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L380-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/337.js#L380-L384) · [Before (L493-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/337.js#L493-L505)

```diff
-     async function hO(OO) {
-       HO(dO + 1);
-       try {
-         const yO = {
-             achKeys: [...OO]
-           },
-           EO = await LO.d.makeSocialApiRequest("/social/set-achievement-showcase", await zO.userContextManager.getCurrentUserContext(), yO, {
-             retries: 0
-           });
-         return (0, nO.d)(), EO.achShowcase
-       } finally {
-         HO(dO - 1)
-       }
+     let gD = 1;
+     const vD = new RegExp("[^a-z0-9-_:]");
+ 
+     function PD() {
+       return gD++
```

#### 25. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L507-L513` → after: `L386-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L386-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/337.js#L386-L389) · [Before (L507-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/337.js#L507-L513)

```diff
-   },
-   43355: (OO, yO, EO) => {
-     EO.d(yO, {
-       d: () => nO,
-       f: () => zO
-     });
-     var kO = EO(4226);
+     let lD, OD;
+     const QD = /^[^ \t\n\r\u000c]+/,
+       XD = /^[, \t\n\r\u000c]+/;
+     const wD = new WeakMap;
```

#### 26. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L516-L521` → after: `L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/337.js#L392) · [Before (L516-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/337.js#L516-L521)

```diff
-       let EO = 0;
-       for (const zO in OO.unlocks) {
-         var LO;
-         (null === (LO = (0, kO.e)(zO)) || void 0 === LO ? void 0 : LO.scope) === yO && EO++
-       }
-       return EO
+       return JD && "" !== JD.trim() ? DJ(DD, JD) : JD
```

#### 27. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L525-L566` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/337.js#L396) · [Before (L525-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/337.js#L525-L566)

```diff
-       const {
-         creatorSet: yO
-       } = OO, EO = [];
-       if (yO) {
-         const {
-           scope: zO,
-           name: nO
-         } = yO.game, dO = yO.achievements.map((yO => {
-           const EO = (0, kO.c)(zO, yO.id),
-             LO = Object.hasOwn(OO.unlocks, EO) ? OO.unlocks[EO] : null,
-             nO = Object.hasOwn(OO.counters, EO) ? OO.counters[EO] : 0;
-           return {
-             key: EO,
-             scope: zO,
-             id: yO.id,
-             title: yO.title,
- ... (26 more removed lines; see GitHub link above)
+       return Boolean("svg" === DD.tagName || DD.ownerSVGElement)
```

#### 28. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L570-L618` → after: `L400-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L400-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/337.js#L400-L404) · [Before (L570-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/337.js#L570-L618)

```diff
-       const EO = (0, kO.e)(yO);
-       if (!EO || !(0, kO.d)(EO.scope)) return null;
-       const [LO] = zO(OO), nO = null !== LO && void 0 !== LO && LO.current && LO.scope === EO.scope ? LO.achievements.find((OO => OO.key === yO)) : void 0;
-       return nO ? {
-         ...nO,
-         gameName: LO.name
-       } : null
-     }
-   },
-   43312: (OO, yO, EO) => {
-     EO.d(yO, {
-       d: () => QO,
-       f: () => BO
-     });
-     var kO = EO(58),
-       LO = EO(1812),
- ... (33 more removed lines; see GitHub link above)
+       let FD = wD.get(DD);
+       if (FD || (FD = DD.createElement("a"), wD.set(DD, FD)), JD) {
+         if (JD.startsWith("blob:") || JD.startsWith("data:")) return JD
+       } else JD = "";
+       return FD.setAttribute("href", JD), FD.href
```

#### 29. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L622-L648` → after: `L407-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L407-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/337.js#L407-L410) · [Before (L622-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/337.js#L622-L648)

```diff
-     function QO(OO, yO) {
-       if (HO) return HO(yO);
-       const EO = {
-         achKey: yO
-       };
-       return LO.d.makeSocialApiRequest("/social/get-achievement-friends", OO, EO).then((OO => OO.achFriends))
-     }
-   },
-   43368: (OO, yO, EO) => {
-     EO.d(yO, {
-       b: () => HO,
-       d: () => QO,
-       g: () => hO
-     });
-     var kO = EO(58),
-       LO = EO(40942),
- ... (11 more removed lines; see GitHub link above)
+     function JJ(DD, JD, FD, kD) {
+       return kD ? "src" === FD || "href" === FD && ("use" !== JD || "#" !== kD[0]) || "xlink:href" === FD && "#" !== kD[0] || "background" === FD && ["table", "td", "th"].includes(JD) ? WD(DD, kD) : "srcset" === FD ? function(DD, JD) {
+         if ("" === JD.trim()) return JD;
+         let FD = 0;
```

#### 30. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L650-L738` → after: `L412-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L412-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/337.js#L412-L440) · [Before (L650-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/337.js#L650-L738)

```diff
-     function hO(OO, yO) {
-       const [EO, nO] = (0, kO.useState)(null), dO = (0, kO.useRef)(OO);
-       (0, kO.useEffect)((() => {
-         dO.current = OO
-       }), [OO]);
-       const HO = (0, kO.useMemo)((() => {
-         var yO;
-         if (null === OO || void 0 === OO || !OO.achView || !OO.achAll) return null;
-         const kO = (null === EO || void 0 === EO ? void 0 : EO.over) === OO ? EO : null,
-           nO = null === (yO = OO.achOwnClaimable) || void 0 === yO ? void 0 : yO.filter((OO => !(null !== kO && void 0 !== kO && kO.claimed.includes(OO))));
-         let dO;
-         if (nO && OO.achOwnAll) dO = function(OO, yO, EO) {
-           var kO;
-           const LO = {
-             ...yO.achClaims
-           };
- ... (73 more removed lines; see GitHub link above)
+         function kD(DD) {
+           let kD;
+           const sD = DD.exec(JD.substring(FD));
+           return sD ? (kD = sD[0], FD += kD.length, kD) : ""
+         }
+         const sD = [];
+         for (; kD(XD), !(FD >= JD.length);) {
+           let UD = kD(QD);
+           if ("," === UD.slice(-1)) UD = WD(DD, UD.substring(0, UD.length - 1)), sD.push(UD);
+           else {
+             let kD = "";
+             UD = WD(DD, UD);
+             let xD = !1;
+             for (;;) {
+               const DD = JD.charAt(FD);
+               if ("" === DD) {
+ ... (13 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L741` → after: `L443-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/337.js#L443-L444) · [Before (L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/337.js#L741)

```diff
-       }
+         return sD.join(", ")
+       }(DD, kD) : "style" === FD ? MD(kD, DJ(DD)) : "object" === JD && "data" === FD ? WD(DD, kD) : kD : kD
```

#### 32. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L753-L754` → after: `L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/337.js#L448) · [Before (L753-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/337.js#L753-L754)

```diff
-       const kO = [...OO];
-       return EO < kO.length ? [kO[yO], kO[EO]] = [kO[EO], kO[yO]] : kO.push(...kO.splice(yO, 1)), kO
+       return ["video", "audio"].includes(DD) && "autoplay" === VD(JD)
```

#### 33. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L759-L765` → after: `L463-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L463-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/337.js#L463-L464) · [Before (L759-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/337.js#L759-L765)

```diff
-       if ("shelf" === yO.from) {
-         if (null === yO.badge.face.unlockedAt || "off" === EO) return null;
-         kO = function(OO, yO, EO) {
-           const kO = OO.findIndex((OO => (0, zO.e)(yO, OO))),
-             LO = [...OO];
-           return -1 !== kO ? (LO[kO] = yO.face.key, nO(LO, kO, EO)) : (EO < LO.length ? LO[EO] = yO.face.key : LO.push(yO.face.key), LO)
-         }(OO, yO.badge, EO)
+       if (SD(DD)) {
+         if (sD = DD, !LD.childNodes(sD).length) return !1
```

#### 34. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L767-L771` → after: `L466-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L466-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/337.js#L466-L467) · [Before (L767-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/337.js#L767-L771)

```diff
-         if (yO.index < 0 || yO.index >= OO.length) return null;
-         const {
-           index: LO
-         } = yO;
-         kO = "off" === EO ? OO.filter(((OO, yO) => yO !== LO)) : nO(OO, LO, EO)
+         if (null === LD.parentElement(DD)) return !1;
+         sD = LD.parentElement(DD)
```

#### 35. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L773` → after: `L469-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L469-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/337.js#L469-L480) · [Before (L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/337.js#L773)

```diff
-       return kO.length === OO.length && kO.every(((yO, EO) => yO === OO[EO])) || kO.length > LO.d ? null : kO
+       try {
+         if ("string" === typeof JD) {
+           if (kD) {
+             if (sD.closest(`.${JD}`)) return !0
+           } else if (sD.classList.contains(JD)) return !0
+         } else if (kJ(sD, JD, kD)) return !0;
+         if (FD)
+           if (kD) {
+             if (sD.closest(FD)) return !0
+           } else if (sD.matches(FD)) return !0
+       } catch (UD) {}
+       return !1
```

#### 36. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L790-L792` → after: `L484-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L484-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/337.js#L484-L694) · [Before (L790-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/337.js#L790-L792)

```diff
-       return {
-         state: OO,
-         effect: yO
+       const {
+         doc: FD,
+         mirror: kD,
+         blockClass: sD,
+         blockSelector: UD,
+         needsMask: xD,
+         inlineStylesheet: dD,
+         maskInputOptions: pD = {},
+         maskTextFn: zD,
+         maskInputFn: jD,
+         dataURLOptions: tD = {},
+         inlineImages: eD,
+         recordCanvas: yD,
+         keepIframeSrcFn: hD,
+         newlyAddedElement: rD = !1,
+         cssCaptured: GD = !1
+ ... (195 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L797-L805` → after: `L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/337.js#L699) · [Before (L797-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/337.js#L797-L805)

```diff
-       return DO(wO, "dragging" === OO.phase ? {
-         type: "cancel"
-       } : "pending" === OO.phase ? {
-         type: "release"
-       } : bO)
-     }
- 
-     function RO(OO, yO, EO) {
-       return Math.hypot(yO - OO.startX, EO - OO.startY) > HO
+       return void 0 === DD || null === DD ? "" : DD.toLowerCase()
```

#### 38. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L809` → after: `L703-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L703-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/337.js#L703-L715) · [Before (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/337.js#L809)

```diff
-       return String(OO)
+       return !0 === DD || "all" === DD ? {
+         script: !0,
+         comment: !0,
+         headFavicon: !0,
+         headWhitespace: !0,
+         headMetaSocial: !0,
+         headMetaRobots: !0,
+         headMetaHttpEquiv: !0,
+         headMetaVerification: !0,
+         headMetaAuthorship: "all" === DD,
+         headMetaDescKeywords: "all" === DD,
+         headTitleMutations: "all" === DD
+       } : DD || {}
```

#### 39. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L816-L817` → after: `L719-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L719-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/337.js#L719-L935) · [Before (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/337.js#L816-L817)

```diff
-       var EO, kO, LO;
-       return "off" === (LO = null === (EO = document.elementFromPoint(OO, yO)) || void 0 === EO || null === (kO = EO.closest(`[${gO}]`)) || void 0 === kO ? void 0 : kO.getAttribute(gO)) || "row" === LO ? LO : null !== LO && void 0 !== LO && /^\d+$/.test(LO) ? Number(LO) : null
+       const {
+         doc: FD,
+         mirror: kD,
+         blockClass: sD,
+         blockSelector: UD,
+         maskTextClass: xD,
+         maskTextSelector: dD,
+         skipChild: pD = !1,
+         inlineStylesheet: zD = !0,
+         maskInputOptions: jD = {},
+         maskTextFn: tD,
+         maskInputFn: eD,
+         slimDOMOptions: yD,
+         dataURLOptions: hD = {},
+         inlineImages: rD = !1,
+         recordCanvas: GD = !1,
+ ... (201 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L821-L829` → after: `L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/337.js#L962) · [Before (L821-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/337.js#L821-L829)

```diff
-       const yO = new AbortController;
-       window.addEventListener("click", (EO => {
-         EO.target instanceof Node && OO.contains(EO.target) && (EO.preventDefault(), EO.stopPropagation()), yO.abort()
-       }), {
-         capture: !0,
-         signal: yO.signal
-       }), setTimeout((() => {
-         yO.abort()
-       }), FO)
+       return DD && DD.__esModule && Object.prototype.hasOwnProperty.call(DD, "default") ? DD.default : DD
```

#### 41. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L832-L928` → after: `L965-L981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L965-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/337.js#L965-L981) · [Before (L832-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/337.js#L832-L928)

```diff
-     function vO(OO, yO, EO, kO, LO, zO, nO) {
-       let dO, HO = wO,
-         gO = 0,
-         KO = 0,
-         FO = null,
-         fO = {
-           x: OO.clientX,
-           y: OO.clientY
-         },
-         vO = !1,
-         JO = !1;
-       const pO = new AbortController,
-         mO = OO.target instanceof Node && OO.target !== yO ? OO.target : null;
-       null === mO || void 0 === mO || mO.addEventListener("touchmove", LO, {
-         passive: !1,
-         signal: pO.signal
- ... (81 more removed lines; see GitHub link above)
+     function eJ(DD) {
+       if (DD.__esModule) return DD;
+       var JD = DD.default;
+       if ("function" == typeof JD) {
+         var FD = function DD() {
+           return this instanceof DD ? Reflect.construct(JD, arguments, this.constructor) : JD.apply(this, arguments)
+         };
+         FD.prototype = JD.prototype
+       } else FD = {};
+       return Object.defineProperty(FD, "__esModule", {
+         value: !0
+       }), Object.keys(DD).forEach((function(JD) {
+         var kD = Object.getOwnPropertyDescriptor(DD, JD);
+         Object.defineProperty(FD, JD, kD.get ? kD : {
+           enumerable: !0,
+           get: function() {
+ ... (1 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L1055-L1064` → after: `L984-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L984-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/337.js#L984-L1075) · [Before (L1055-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/337.js#L1055-L1064)

```diff
-       }), {
-         signal: uO
-       }), TO({
-         type: "press",
-         pointerId: OO.pointerId,
-         x: OO.clientX,
-         y: OO.clientY
-       }), {
-         dispatch: TO,
-         dragging: () => "dragging" === HO.phase
+       })), FD
+     }
+     var yJ, hJ = {
+       exports: {}
+     };
+ 
+     function rJ() {
+       if (yJ) return hJ.exports;
+       yJ = 1;
+       var DD = String,
+         JD = function() {
+           return {
+             isColorSupported: !1,
+             reset: DD,
+             bold: DD,
+             dim: DD,
+ ... (76 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L1068-L1107` → after: `L1081-L1112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1081-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/337.js#L1081-L1112) · [Before (L1068-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/337.js#L1068-L1107)

```diff
-     function JO(OO, yO, EO) {
-       const [LO, zO] = (0, kO.useState)(null), [nO, BO] = (0, kO.useState)(null), [HO, QO] = (0, kO.useState)((() => window.matchMedia("(pointer: fine)").matches)), hO = (0, kO.useRef)(void 0), VO = (0, kO.useCallback)((() => {
-         clearTimeout(hO.current), zO(null), BO(null)
-       }), []), tO = function(OO, yO) {
-         const EO = (0, kO.useRef)(yO);
-         EO.current = yO;
-         const LO = (0, kO.useRef)(null),
-           zO = (0, kO.useCallback)((() => {
-             var OO;
-             null === (OO = LO.current) || void 0 === OO || OO.dispatch({
-               type: "cancel"
-             })
-           }), []);
-         (0, kO.useEffect)((() => zO), [zO]);
-         const nO = (0, kO.useRef)({
-           swiped: !1,
- ... (24 more removed lines; see GitHub link above)
+     function qF() {
+       return fJ || (fJ = 1, nF.isClean = Symbol("isClean"), nF.my = Symbol("my")), nF
+     }
+ 
+     function IF() {
+       if (qJ) return nJ;
+       qJ = 1;
+       const DD = {
+         after: "\n",
+         beforeClose: "\n",
+         beforeComment: "\n",
+         beforeDecl: "\n",
+         beforeOpen: " ",
+         beforeRule: "\n",
+         colon: ": ",
+         commentLeft: " ",
+ ... (16 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L1131-L1169` → after: `L1115-L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1115-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/337.js#L1115-L1124) · [Before (L1131-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/337.js#L1131-L1169)

```diff
-       }(EO, {
-         pickUp: zO,
-         over: (yO, EO) => {
-           BO(null !== EO && null !== dO(OO, yO, EO) ? EO : null)
-         },
-         drop: (EO, kO) => {
-           const LO = null === kO ? null : dO(OO, EO, kO);
-           VO(), null !== LO && (null === yO || void 0 === yO || yO(LO))
-         },
-         cancel: VO
-       }), wO = OO.join("\n"), {
-         cancel: bO
-       } = tO;
-       (0, kO.useEffect)((() => {
-         bO(), clearTimeout(hO.current), zO(null), BO(null)
-       }), [wO, bO]);
- ... (23 more removed lines; see GitHub link above)
+         beforeAfter(DD, JD) {
+           let FD;
+           FD = "decl" === DD.type ? this.raw(DD, null, "beforeDecl") : "comment" === DD.type ? this.raw(DD, null, "beforeComment") : "before" === JD ? this.raw(DD, null, "beforeRule") : this.raw(DD, null, "beforeClose");
+           let kD = DD.parent,
+             sD = 0;
+           for (; kD && "root" !== kD.type;) sD += 1, kD = kD.parent;
+           if (FD.includes("\n")) {
+             let JD = this.raw(DD, null, "indent");
+             if (JD.length)
+               for (let DD = 0; DD < sD; DD++) FD += JD
```

#### 45. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L1171-L1186` → after: `L1126-L1170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1126-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/337.js#L1126-L1170) · [Before (L1171-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/337.js#L1171-L1186)

```diff
-         }),
-         {
-           press: RO,
-           scrollBlocker: cO
-         } = tO,
-         FO = (0, kO.useCallback)((OO => ({
-           ref: cO,
-           draggable: HO,
-           onPointerDown: yO => {
-             QO("mouse" === yO.pointerType), "mouse" !== yO.pointerType && RO(yO.nativeEvent, yO.currentTarget, OO)
-           },
-           onDragStart: yO => {
-             ! function(OO) {
-               OO.dataTransfer.effectAllowed = "move", OO.dataTransfer.setData("text/plain", "")
-             }(yO), clearTimeout(hO.current), hO.current = setTimeout((() => {
-               zO(OO)
+           return FD
+         }
+         block(DD, JD) {
+           let FD, kD = this.raw(DD, "between", "beforeOpen");
+           this.builder(JD + kD + "{", DD, "start"), DD.nodes && DD.nodes.length ? (this.body(DD), FD = this.raw(DD, "after")) : FD = this.raw(DD, "after", "emptyBody"), FD && this.builder(FD), this.builder("}", DD, "end")
+         }
+         body(DD) {
+           let JD = DD.nodes.length - 1;
+           for (; JD > 0 && "comment" === DD.nodes[JD].type;) JD -= 1;
+           let FD = this.raw(DD, "semicolon");
+           for (let kD = 0; kD < DD.nodes.length; kD++) {
+             let sD = DD.nodes[kD],
+               UD = this.raw(sD, "before");
+             UD && this.builder(UD), this.stringify(sD, JD !== kD || FD)
+           }
+         }
+ ... (29 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L1223-L1224` → after: `L1173-L11240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1173-L11240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/337.js#L1173-L11240) · [Before (L1223-L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/337.js#L1223-L1224)

```diff
-         },
-         off: () => null === yO ? {} : UO("off")
+           var dD;
+           return "undefined" === typeof sD && (sD = DD[kD]), xD.rawCache[kD] = sD, sD
+         }
+         rawBeforeClose(DD) {
+           let JD;
+           return DD.walk((DD => {
+             if (DD.nodes && DD.nodes.length > 0 && "undefined" !== typeof DD.raws.after) return JD = DD.raws.after, JD.includes("\n") && (JD = JD.replace(/[^\n]+$/, "")), !1
+           })), JD && (JD = JD.replace(/\S/g, "")), JD
+         }
+         rawBeforeComment(DD, JD) {
+           let FD;
+           return DD.walkComments((DD => {
+             if ("undefined" !== typeof DD.raws.before) return FD = DD.raws.before, FD.includes("\n") && (FD = FD.replace(/[^\n]+$/, "")), !1
+           })), "undefined" === typeof FD ? FD = this.raw(JD, null, "beforeDecl") : FD && (FD = FD.replace(/\S/g, "")), FD
+         }
+         rawBeforeDecl(DD, JD) {
+ ... (10052 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/338.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/338.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07)

#### 1. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4-L8` → after: `L5-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/338.js#L5-L24) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/338.js#L4-L8)

```diff
-   43380: (OO, yO, EO) => {
-     EO.d(yO, {
-       d: () => dO,
-       f: () => nO,
-       i: () => zO
+   43775: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       FirebaseError: () => kD.b,
+       SDK_VERSION: () => kD.e,
+       _DEFAULT_ENTRY_NAME: () => kD.h,
+       oN: () => kD.l,
+       _addOrOverwriteComponent: () => kD.m,
+       _apps: () => kD.q,
+       _clearComponents: () => kD.u,
+       _components: () => kD.v,
+       _getProvider: () => kD.y,
+       _registerComponent: () => kD.z,
+       _removeServiceInstance: () => kD.D,
+       deleteApp: () => kD.H,
+       getApp: () => kD.O,
+       getApps: () => kD.L,
+ ... (4 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10-L192` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/338.js#L26-L27) · [Before (L10-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/338.js#L10-L192)

```diff
-     const kO = 5e3;
-     let LO = null;
- 
-     function zO(OO) {
-       LO = {
-         key: OO,
-         atMs: performance.now()
-       }
-     }
- 
-     function nO() {
-       return LO && performance.now() - LO.atMs < kO ? LO.key : null
-     }
- 
-     function dO() {
-       LO = null
- ... (167 more removed lines; see GitHub link above)
+     var kD = FD(43784);
+     (0, kD.W)("firebase", "9.23.0", "app")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/339.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/339.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2)

#### 1. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4-L6` → after: `L5-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L5-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/339.js#L5-L30) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/339.js#L4-L6)

```diff
-   43385: (OO, yO, EO) => {
-     EO.r(yO), EO.d(yO, {
-       BloxdInformation: () => tO
+   43793: (DD, JD, FD) => {
+     FD.d(JD, {
+       A: () => jD,
+       C: () => zD,
+       F: () => tD,
+       I: () => RD,
+       J: () => yD,
+       N: () => rD,
+       Q: () => cD,
+       T: () => BD,
+       X: () => LD,
+       Y: () => hD,
+       _: () => GD,
+       cb: () => bD,
+       d: () => eD,
+       db: () => VD,
+ ... (10 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L8-L16` → after: `L32-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L32-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/339.js#L32-L196) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/339.js#L8-L16)

```diff
-     var kO = EO(1358),
-       LO = EO(58),
-       zO = EO(92),
-       nO = EO(1768),
-       dO = EO(741),
-       BO = EO(1674),
-       HO = EO(1265);
-     const QO = (0, LO.lazy)((() => Promise.all([EO.e(164), EO.e(709)]).then((() => EO(9076))))),
-       hO = (0, LO.lazy)((() => EO.e(167).then((() => EO(9091)))));
+     const kD = function(DD) {
+         const JD = [];
+         let FD = 0;
+         for (let kD = 0; kD < DD.length; kD++) {
+           let sD = DD.charCodeAt(kD);
+           sD < 128 ? JD[FD++] = sD : sD < 2048 ? (JD[FD++] = sD >> 6 | 192, JD[FD++] = 63 & sD | 128) : 55296 === (64512 & sD) && kD + 1 < DD.length && 56320 === (64512 & DD.charCodeAt(kD + 1)) ? (sD = 65536 + ((1023 & sD) << 10) + (1023 & DD.charCodeAt(++kD)), JD[FD++] = sD >> 1 … [truncated]
+         }
+         return JD
+       },
+       sD = {
+         byteToCharMap_: null,
+         charToByteMap_: null,
+         byteToCharMapWebSafe_: null,
+         charToByteMapWebSafe_: null,
+         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
+         get ENCODED_VALS() {
+ ... (149 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L19-L80` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/339.js#L199) · [Before (L19-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/339.js#L19-L80)

```diff
-       return (0, HO.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, HO.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: "Security Exploit Bounty Program"
-         }), (0, HO.jsx)("p", {
-           children: "We have a program for reporting security exploits. Find an important security flaw in Bloxd? Report it through the process below. Please include steps to reproduce the exploit, including any relevant code if the exploit requires it. You will receive the rewar … [truncated]
-         }), (0, HO.jsx)("h3", {
-           children: "1. How to Report"
-         }), (0, HO.jsxs)("p", {
-           children: ["Please follow the instructions on", " ", (0, HO.jsx)("a", {
-             href: "https://forms.gle/wUL8WiH3LbGiJBzF7",
-             target: "_blank",
-             rel: "noreferrer",
-             children: "this form"
-           }), " ", "to report the exploit."]
- ... (46 more removed lines; see GitHub link above)
+       return "undefined" !== typeof navigator && "string" === typeof navigator.userAgent ? navigator.userAgent : ""
```

#### 4. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L84-L102` → after: `L203-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L203-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/339.js#L203-L914) · [Before (L84-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/339.js#L84-L102)

```diff
-       const {
-         t: OO
-       } = (0, kO.B)(), [yO, EO] = (0, LO.useState)("partnersAndCredits"), tO = {
-         partnersAndCredits: {
-           title: zO.featureFlags.usePartnerLinks ? OO("homePage:partnersAndCredits") : OO("homePage:credits"),
-           content: (0, HO.jsxs)(HO.Fragment, {
-             children: [(0, HO.jsx)("div", {
-               className: "BloxdInformationHeader FullyFancyText",
-               children: zO.featureFlags.usePartnerLinks ? OO("homePage:partnersAndCredits") : OO("homePage:credits")
-             }), zO.featureFlags.usePartnerLinks && "\n\t\t\t\t\tPartners:\n\n\t\t\t\t\tcrazygames.com - https://www.crazygames.com/c/io\n\t\t\t\t\tnow.gg - https://now.gg/\n\t\t\t\t\tminijuegos.com - https://www.minijuegos.com/\n\t\t\t\t\tkevin.games - https://kevin.games/\n\t\t\ … [truncated]
-           })
-         },
-         bloxdIngameRules: {
-           title: OO("homePage:bloxdIngameRules"),
-           content: (0, HO.jsxs)(HO.Fragment, {
-             children: [(0, HO.jsx)("div", {
- ... (3 more removed lines; see GitHub link above)
+       return "undefined" !== typeof window && !!(window.cordova || window.phonegap || window.PhoneGap) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(yD())
+     }
+ 
+     function rD() {
+       const DD = "object" === typeof chrome ? chrome.runtime : "object" === typeof browser ? browser.runtime : void 0;
+       return "object" === typeof DD && void 0 !== DD.id
+     }
+ 
+     function GD() {
+       return "object" === typeof navigator && "ReactNative" === navigator.product
+     }
+ 
+     function BD() {
+       const DD = yD();
+       return DD.indexOf("MSIE ") >= 0 || DD.indexOf("Trident/") >= 0
+     }
+ ... (696 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L104-L109` → after: `L916-L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L916-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/339.js#L916-L924) · [Before (L104-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/339.js#L104-L109)

```diff
-         },
-         privacyPolicy: {
-           title: OO("homePage:privacyPolicy"),
-           content: (0, HO.jsx)(LO.Suspense, {
-             fallback: null,
-             children: (0, HO.jsx)(QO, {})
+         }
+       }
+       async add(DD) {
+         var JD;
+         if (await this._canUseIndexedDBPromise) {
+           const FD = await this.read();
+           return nJ(this.app, {
+             lastSentHeartbeatDate: null !== (JD = DD.lastSentHeartbeatDate) && void 0 !== JD ? JD : FD.lastSentHeartbeatDate,
+             heartbeats: [...FD.heartbeats, ...DD.heartbeats]
```

#### 6. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L111-L116` → after: `L926-L990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L926-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/339.js#L926-L990) · [Before (L111-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/339.js#L111-L116)

```diff
-         },
-         termsOfService: {
-           title: OO("homePage:termsOfService"),
-           content: (0, HO.jsx)(LO.Suspense, {
-             fallback: null,
-             children: (0, HO.jsx)(hO, {})
+         }
+       }
+     }
+ 
+     function ZJ(DD) {
+       return (0, UD.m)(JSON.stringify({
+         version: 2,
+         heartbeats: DD
+       })).length
+     }
+     var VJ;
+     VJ = "", sJ(new kD.e("platform-logger", (DD => new nD(DD)), "PRIVATE")), sJ(new kD.e("heartbeat", (DD => new IJ(DD)), "PRIVATE")), rJ(qD, ID, VJ), rJ(qD, ID, "esm2017"), rJ("fire-js", "")
+   },
+   43788: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => dD,
+ ... (49 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L118-L121` → after: `L992-L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L992-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/339.js#L992-L994) · [Before (L118-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/339.js#L118-L121)

```diff
-         },
-         securityExploitBounties: {
-           title: OO("homePage:securityExploitBounties"),
-           content: (0, HO.jsx)(VO, {})
+         } catch (sD) {
+           if (kD) return null;
+           throw sD
```

#### 8. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L123-L141` → after: `L996-L1008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L996-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/339.js#L996-L1008) · [Before (L123-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/339.js#L123-L141)

```diff
-       };
-       return (0, HO.jsxs)("div", {
-         className: "BloxdInformation",
-         children: [(0, HO.jsxs)("div", {
-           className: "BloxdInformationSectionList",
-           children: [Object.keys(tO).map((kO => (0, HO.jsx)(nO.X, {
-             active: yO === kO,
-             onClick: () => {
-               EO(kO)
-             },
-             children: OO(tO[kO].title)
-           }, kO))), zO.featureFlags.usePartnerLinks && (0, HO.jsx)(HO.Fragment, {
-             children: (0, HO.jsxs)(nO.X, {
-               onClick: () => {
-                 window.open("https://www.crazygames.com/c/io")
-               },
- ... (3 more removed lines; see GitHub link above)
+       }
+       getComponent() {
+         return this.component
+       }
+       setComponent(DD) {
+         if (DD.name !== this.name) throw Error(`Mismatching Component ${DD.name} for Provider ${this.name}.`);
+         if (this.component) throw Error(`Component for ${this.name} has already been provided`);
+         if (this.component = DD, this.shouldAutoInitialize()) {
+           if (function(DD) {
+               return "EAGER" === DD.instantiationMode
+             }(DD)) try {
+             this.getOrInitializeService({
+               instanceIdentifier: UD
```

#### 9. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L143-L151` → after: `L1010-L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1010-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/339.js#L1010-L1232) · [Before (L143-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/339.js#L143-L151)

```diff
-           })]
-         }), (0, HO.jsx)("div", {
-           className: "BloxdInformationContentWrapper",
-           children: tO[yO].content
-         }), (0, HO.jsxs)("div", {
-           className: "BloxdInformationText",
-           children: ["SiteUsed: ", dO.siteUsed, " | SubSiteUsed: ", dO.subsiteUsed]
-         })]
-       })
+           } catch (JD) {}
+           for (const [DD, FD] of this.instancesDeferred.entries()) {
+             const kD = this.normalizeInstanceIdentifier(DD);
+             try {
+               const DD = this.getOrInitializeService({
+                 instanceIdentifier: kD
+               });
+               FD.resolve(DD)
+             } catch (JD) {}
+           }
+         }
+       }
+       clearInstance() {
+         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : UD;
+         this.instancesDeferred.delete(DD), this.instancesOptions.delete(DD), this.instances.delete(DD)
+       }
+ ... (207 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/340.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/340.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f)

#### 1. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/340.js#L5) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/340.js#L4)

```diff
-   43393: (OO, yO, EO) => {
+   43800: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6-L7` → after: `L7-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L7-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/340.js#L7-L18) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/340.js#L6-L7)

```diff
-       blankPhotoCode: () => BO,
-       reportBlankPhoto: () => HO
+       getAnalytics: () => lJ,
+       getGoogleAnalyticsClientId: () => wJ,
+       initializeAnalytics: () => OJ,
+       isSupported: () => QJ,
+       logEvent: () => FF,
+       setAnalyticsCollectionEnabled: () => DF,
+       setConsent: () => kF,
+       setCurrentScreen: () => XJ,
+       setDefaultEventParameters: () => JF,
+       setUserId: () => WJ,
+       setUserProperties: () => AJ,
+       settings: () => vJ
```

#### 3. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9-L16` → after: `L20-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L20-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/340.js#L20-L617) · [Before (L9-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/340.js#L9-L16)

```diff
-     var kO = EO(2195),
-       LO = EO(1478),
-       zO = EO(92),
-       nO = EO(874),
-       dO = EO(6370);
- 
-     function BO(OO, yO, EO, kO, LO) {
-       return `${OO}-${yO}-${null===EO?"noloss":EO>=kO?"loss_photo":`loss_${(0,dO.j)(kO-EO)}`}-${LO}`
+     var kD = FD(43784),
+       sD = FD(43798),
+       UD = FD(43793),
+       xD = FD(43788);
+     let dD, uD;
+     const pD = new WeakMap,
+       zD = new WeakMap,
+       jD = new WeakMap,
+       tD = new WeakMap,
+       eD = new WeakMap;
+     let yD = {
+       get(DD, JD, FD) {
+         if (DD instanceof IDBTransaction) {
+           if ("done" === JD) return zD.get(DD);
+           if ("objectStoreNames" === JD) return DD.objectStoreNames || jD.get(DD);
+           if ("store" === JD) return FD.objectStoreNames[1] ? void 0 : FD.objectStore(FD.objectStoreNames[0])
+ ... (582 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L20-L25` → after: `L621-L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L621-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/340.js#L621-L1039) · [Before (L20-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/340.js#L20-L25)

```diff
-       var HO, QO;
-       const hO = (0, zO.getOperatingSystem)(),
-         VO = "ios" === hO ? `ios_${(0,nO.b)()}` : hO,
-         tO = BO(null !== (HO = null === (QO = (0, LO.T)().gameRender()) || void 0 === QO ? void 0 : QO.renderer) && void 0 !== HO ? HO : "unknown", VO, dO, EO, yO);
-       (0, kO.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${OO} times on ${(0,zO.getBrowserName)()}, then ${yO}`), tO)
-     }
+       return async function(sD) {
+         try {
+           for (var UD = arguments.length, xD = new Array(UD > 1 ? UD - 1 : 0), dD = 1; dD < UD; dD++) xD[dD - 1] = arguments[dD];
+           if ("event" === sD) {
+             const [kD, sD] = xD;
+             await async function(DD, JD, FD, kD, sD) {
+               try {
+                 let UD = [];
+                 if (sD && sD.send_to) {
+                   let DD = sD.send_to;
+                   Array.isArray(DD) || (DD = [DD]);
+                   const kD = await fJ(FD);
+                   for (const FD of DD) {
+                     const DD = kD.find((DD => DD.measurementId === FD)),
+                       sD = DD && JD[DD.appId];
+                     if (!sD) {
+ ... (403 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/341.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/341.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450)

#### 1. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4-L133` → after: `L5-L1228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L5-L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/341.js#L5-L1228) · [Before (L4-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/341.js#L4-L133)

```diff
-   43402: (OO, yO, EO) => {
-     EO.r(yO), EO.d(yO, {
-       ShaderPackCategory: () => mO
-     });
-     var kO = EO(58),
-       LO = EO(1768),
-       zO = EO(1358),
-       nO = EO(92),
-       dO = EO(9164),
-       BO = EO(922),
-       HO = EO(5386),
-       QO = EO(9204),
-       hO = EO(9186),
-       VO = EO(5411),
-       tO = EO(9195),
-       gO = EO(5416),
- ... (114 more removed lines; see GitHub link above)
+     43802: (DD, JD, FD) => {
+         FD.r(JD), FD.d(JD, {
+           ActionCodeOperation: () => tD,
+           ActionCodeURL: () => wJ,
+           AuthCredential: () => NJ,
+           AuthErrorCodes: () => GD,
+           EmailAuthCredential: () => PJ,
+           EmailAuthProvider: () => AJ,
+           FacebookAuthProvider: () => kF,
+           FactorId: () => uD,
+           GithubAuthProvider: () => UF,
+           GoogleAuthProvider: () => sF,
+           OAuthCredential: () => OJ,
+           OAuthProvider: () => FF,
+           OperationType: () => jD,
+           PhoneAuthCredential: () => XJ,
+ ... (1208 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L135-L138` → after: `L1230-L1231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1230-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/341.js#L1230-L1231) · [Before (L135-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/341.js#L135-L138)

```diff
-                 if (!await (0, QO.switchShaderPack)(EO, yO)) return void MO(mO("shaderPack:saveFailed"));
-                 "low" === OO && (0, gO.noteLowPresetChosen)();
-                 const kO = pO(sO);
-                 null !== kO && lO(kO), oO(EO), yy(rO ? null : sO, EO, yO)
+               })).catch((DD => {
+                 kD(DD)
```

#### 3. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L140-L151` → after: `L1233-L1672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1233-L1672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/341.js#L1233-L1672) · [Before (L140-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/341.js#L140-L151)

```diff
-             }(OO) : null !== iO ? Ey("custom", (async () => {
-               const OO = null !== TO && void 0 !== TO ? TO : await (0, dO.loadPageShaderPackCompiler)();
-               uO(OO);
-               const yO = await (0, QO.restoreOwnShaderPack)(OO);
-               if (null !== yO) {
-                 if (lO(null), oO(yO), yy(sO, yO, OO), qO && null !== OO && (0, QO.shaderPackNeedsCheck)(yO, OO)) {
-                   PO(!0);
-                   try {
-                     const EO = await (0, hO.f)(yO, OO);
-                     oO((OO => OO === yO ? EO : OO))
-                   } finally {
-                     PO(!1)
+             }))
+           }
+         }
+         async function VJ(DD, JD, FD) {
+           let kD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+           const sD = new ZJ(DD);
+           let UD;
+           try {
+             UD = await sD.verify(FD)
+           } catch (dD) {
+             UD = await sD.verify(FD, !0)
+           }
+           const xD = Object.assign({}, JD);
+           return kD ? Object.assign(xD, {
+             captchaResp: UD
+           }) : Object.assign(xD, {
+ ... (424 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L154-L178` → after: `L1869-L2381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1869-L2381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/341.js#L1869-L2381) · [Before (L154-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/341.js#L154-L178)

```diff
-               } else MO(mO("shaderPack:saveFailed"))
-             })) : jO(wO.V))
-           },
-           busy: XO || eO,
-           presetsDisabled: CO || !0 !== qO,
-           onlyNone: rO,
-           ownPackName: null !== (yO = null === zy || void 0 === zy ? void 0 : zy.manifest.name) && void 0 !== yO ? yO : null,
-           t: mO
-         }), rO ? (0, vO.jsx)("div", {
-           className: "SettingsBoxWarning",
-           children: mO(null !== sO ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
-         }) : !1 === qO && (0, vO.jsx)("div", {
-           className: "SettingsBoxWarning",
-           children: mO(NO ? "shaderPack:needsWebGpuDisabledUntilRestart" : IO ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
-         }), null !== SO && (0, vO.jsxs)("div", {
-           className: "ShaderPackCategoryError",
- ... (9 more removed lines; see GitHub link above)
+               }(null !== (sD = uD.mode) && void 0 !== sD ? sD : null);
+             cD(pD && zD && jD, "argument-error"), this.apiKey = pD, this.operation = jD, this.code = zD, this.continueUrl = null !== (UD = uD.continueUrl) && void 0 !== UD ? UD : null, this.languageCode = null !== (xD = uD.languageCode) && void 0 !== xD ? xD : null, this.tenantId … [truncated]
+           }
+           static parseLink(DD) {
+             const JD = function(DD) {
+               const JD = (0, kD.cb)((0, kD.w)(DD)).link,
+                 FD = JD ? (0, kD.cb)((0, kD.w)(JD)).deep_link_id : null,
+                 sD = (0, kD.cb)((0, kD.w)(DD)).deep_link_id;
+               return (sD ? (0, kD.cb)((0, kD.w)(sD)).link : null) || sD || FD || JD || DD
+             }(DD);
+             try {
+               return new wJ(JD)
+             } catch (FD) {
+               return null
+             }
+           }
+ ... (497 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L180-L185` → after: `L2383-L2388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2383-L2388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/341.js#L2383-L2388) · [Before (L180-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/341.js#L180-L185)

```diff
-         }), (0, vO.jsx)(RO.d, {
-           to: wO.V,
-           className: "ShaderPackBrowseLink",
-           children: (0, vO.jsx)(LO.j, {
-             className: "ShaderPackBrowseButton",
-             children: mO("shaderPackListing:browse")
+         }
+         async function iF(DD, JD) {
+           await async function(DD, JD) {
+             return ND(DD, "POST", "/v1/accounts:update", MD(DD, JD))
+           }((0, kD.I)(DD), {
+             oobCode: JD
```

#### 6. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L187-L194` → after: `L2390-L3575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2390-L3575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/341.js#L2390-L3575) · [Before (L187-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/341.js#L187-L194)

```diff
-         }), zy && (0, vO.jsx)(GO.d, {
-           pack: zy,
-           keptAside: null === Ly,
-           removeDisabled: XO || eO,
-           pT: function() {
-             return Ey(null, (async () => {
-               if (null === pO(sO)) return await (0, QO.forgetOwnShaderPack)(), void lO(null);
-               await (0, QO.removeShaderPack)(), oO(null), yy(rO ? null : sO, null, TO)
+         }
+         async function mF(DD, JD) {
+           const FD = (0, kD.I)(DD),
+             sD = await aJ(FD, {
+               oobCode: JD
+             }),
+             UD = sD.requestType;
+           switch (cD(UD, FD, "internal-error"), UD) {
+             case "EMAIL_SIGNIN":
+               break;
+             case "VERIFY_AND_CHANGE_EMAIL":
+               cD(sD.newEmail, FD, "internal-error");
+               break;
+             case "REVERT_SECOND_FACTOR_ADDITION":
+               cD(sD.mfaInfo, FD, "internal-error");
+             default:
+ ... (1170 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L197-L209` → after: `L3928-L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R3928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L3928-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/341.js#L3928-L4026) · [Before (L197-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/341.js#L197-L209)

```diff
-           paused: rO,
-           ...ny
-         }), (0, vO.jsx)(UO.d, {
-           busy: XO || eO || CO,
-           disabled: XO || eO || CO || !0 !== qO || rO,
-           onFiles: Oy
-         })]
-       })
-     }
-   }
- };
- Object.freeze(modules);
- for (const OO in modules) Object.freeze(modules[OO]);
+           gs = new Map([
+             ["identitytoolkit.googleapis.com", "p"],
+             ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
+             ["test-identitytoolkit.sandbox.googleapis.com", "t"]
+           ]);
+ 
+         function vs(DD) {
+           const JD = DD.config;
+           cD(JD.authDomain, DD, "auth-domain-config-required");
+           const FD = JD.emulator ? mD(JD, "emulator/auth/iframe") : `https://${DD.config.authDomain}/__/auth/iframe`,
+             UD = {
+               apiKey: JD.apiKey,
+               appName: DD.name,
+               v: sD.e
+             },
+             xD = gs.get(DD.config.apiHost);
+ ... (83 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/342.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/342.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2)

#### 1. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L4-L6` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/342.js#L4-L9) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/342.js#L4-L6)

```diff
-   43464: (OO, yO, EO) => {
-     EO.d(yO, {
-       b: () => oO
+   43811: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       VenatusHashedEmailId: () => jD,
+       hashEmailForVenatus: () => zD,
+       normaliseEmailForVenatus: () => pD,
+       startVenatusHashedEmailId: () => tD
```

#### 2. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8-L28` → after: `L11-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L11-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/342.js#L11-L16) · [Before (L8-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/342.js#L8-L28)

```diff
-     var kO = EO(58),
-       LO = EO(6594),
-       zO = EO(1358),
-       nO = EO(2498),
-       dO = EO(1973),
-       BO = EO(1787),
-       HO = EO(5161),
-       QO = EO(1768),
-       hO = EO(1772),
-       VO = EO(2391),
-       tO = EO(41440),
-       gO = EO(41452),
-       wO = EO(41447),
-       bO = EO(41443),
-       DO = EO(2833),
-       UO = EO(43433),
- ... (5 more removed lines; see GitHub link above)
+     var kD = FD(1055),
+       sD = FD(1158),
+       UD = FD(1710),
+       xD = FD(5965),
+       dD = FD(22),
+       uD = FD(1393);
```

#### 3. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L31-L33` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/342.js#L19-L21) · [Before (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/342.js#L31-L33)

```diff
-       const yO = new Set;
-       for (const EO of OO) yO.add(EO.toLowerCase());
-       return yO
+       const JD = DD.trim().toLowerCase(),
+         FD = JD.lastIndexOf("@");
+       return "gmail.com" !== JD.slice(FD + 1) ? JD : `${JD.slice(0,FD).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
```

#### 4. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L35-L854` → after: `L23-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/342.js#L23-L25) · [Before (L35-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/342.js#L35-L854)

```diff
-     var ZO = EO(43455),
-       vO = EO(43460),
-       JO = EO(5245),
-       pO = EO(1265);
- 
-     function mO(OO) {
-       var yO, EO;
-       let {
-         state: LO,
-         lobbyName: BO,
-         listed: QO,
-         isListed: hO,
-         pR: VO,
-         lG: tO,
-         statusOf: gO
-       } = OO;
- ... (804 more removed lines; see GitHub link above)
+     async function zD(DD) {
+       const JD = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(pD(DD)));
+       return (0, xD.g)(new Uint8Array(JD))
```

#### 5. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L856-L873` → after: `L27-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L27-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/342.js#L27-L37) · [Before (L856-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/342.js#L856-L873)

```diff
-     var FO = EO(5245);
-     const fO = 5,
-       GO = 20,
-       ZO = 20;
- 
-     function vO(OO) {
-       var yO, EO, QO, hO;
-       let {
-         manage: VO,
-         focusRequest: tO,
-         onFocused: gO
-       } = OO;
-       const {
-         t: wO
-       } = (0, LO.B)(), bO = (0, zO.k)("players"), RO = (0, zO.k)("hiddenPlayerNames"), KO = (0, kO.useRef)(null), {
-         state: vO
- ... (2 more removed lines; see GitHub link above)
+     class jD {
+       constructor(DD, JD, FD) {
+         this.firebaseSdk = DD, this.setHashedEmail = JD, this.clearHashedEmail = FD, this.sentHash = null, this.latestUpdate = 0
+       }
+       async onLogin(DD) {
+         const JD = ++this.latestUpdate,
+           FD = (0, kD.g)(sD.i, DD) ? await this.emailOf(DD) : null,
+           UD = null === FD ? null : await zD(FD);
+         JD === this.latestUpdate && UD !== this.sentHash && (this.sentHash = UD, null === UD ? this.clearHashedEmail() : this.setHashedEmail(UD))
+       }
+       async emailOf(DD) {
```

#### 6. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L875-L1359` → after: `L39-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L39-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/342.js#L39-L41) · [Before (L875-L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/342.js#L875-L1359)

```diff
-         if (null === tO) return;
-         const EO = null === (OO = KO.current) || void 0 === OO ? void 0 : OO.querySelector(`[data-lobby-manage-row="${CSS.escape(tO.name)}"]`);
-         null === EO || void 0 === EO || EO.scrollIntoView({
-           block: "center"
-         }), null === EO || void 0 === EO || null === (yO = EO.querySelector(".ProfilePreview")) || void 0 === yO || yO.focus({
-           preventScroll: !0
-         }), gO(tO.seq)
-       }), [null === tO || void 0 === tO ? void 0 : tO.seq]);
-       const lO = OO => (yO, EO) => (0, UO.jsx)(cO, {
-         name: yO,
-         place: (0, HO.c)(vO, yO),
-         openedIn: OO,
-         isYou: yO === JO,
-         manage: VO,
-         hiddenNames: RO,
-         zIndex: EO
- ... (469 more removed lines; see GitHub link above)
+         const kD = null !== (JD = await (null === (FD = await this.firebaseSdk()) || void 0 === FD ? void 0 : FD.getCurrentUserEmail(DD))) && void 0 !== JD ? JD : null;
+         return null === kD && console.warn(`AD: The ${DD} login has no email to hash for Venatus`), kD
+       }
```

#### 7. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1363-L1371` → after: `L45-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L45-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/342.js#L45-L47) · [Before (L1363-L1371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/342.js#L1363-L1371)

```diff
-       const [OO, yO] = (0, kO.useState)(new Map);
-       return {
-         get: yO => OO.get(yO),
-         hold: (0, kO.useCallback)(((OO, EO, kO) => {
-           yO((yO => new Map(yO).set(OO, EO))), kO.then((() => {
-             yO((yO => {
-               const EO = new Map(yO);
-               return EO.delete(OO), EO
-             }))
+       const DD = new jD((() => UD.bloxdSdkManager.firebase()), (DD => {
+           window.__VM.push(((JD, FD) => {
+             FD.Instances.userIdentityManager.setUserHashedUserEmail(DD), console.log("AD: Gave Venatus the hashed email ID", DD)
```

#### 8. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1373-L1394` → after: `L49-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L49-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/342.js#L49-L60) · [Before (L1373-L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/342.js#L1373-L1394)

```diff
-         }), [])
-       }
-     }
-   },
-   43438: (OO, yO, EO) => {
-     EO.d(yO, {
-       e: () => zO
-     });
-     var kO = EO(58),
-       LO = EO(5947);
- 
-     function zO(OO, yO) {
-       const [EO, zO] = (0, kO.useState)(OO), nO = EO >= yO;
-       return nO && EO !== 1 / 0 && zO(1 / 0), (0, kO.useLayoutEffect)((() => {
-         if (nO) return;
-         let OO = !0;
- ... (6 more removed lines; see GitHub link above)
+         }), (() => {
+           window.__VM.push(((DD, JD) => {
+             JD.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
+           }))
+         })),
+         JD = JD => {
+           DD.onLogin(JD.type).catch((DD => {
+             console.error("AD: Failed to give Venatus the hashed email ID:", DD)
+           }))
+         },
+         FD = uD.userContextManager.peekCurrentUserContext();
+       null !== FD && JD(FD), dD.h.subscribe("userContextUpdated", JD)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/343.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/343.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2)

#### 1. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L4-L41` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/343.js#L4) · [Before (L4-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/343.js#L4-L41)

```diff
-   44311: (OO, yO, EO) => {
-     EO.d(yO, {
-       c: () => hO,
-       f: () => kO,
-       j: () => HO,
-       m: () => LO,
-       p: () => nO,
-       t: () => dO,
-       x: () => BO
-     });
-     const kO = 1.001,
-       LO = .501,
-       zO = .025,
-       nO = .75,
-       dO = .375,
-       BO = 1 - (1 - nO) / (1 - dO);
- ... (22 more removed lines; see GitHub link above)
+   43822: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L45-L47` → after: `L20-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L20-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/343.js#L20-L32) · [Before (L45-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/343.js#L45-L47)

```diff
-       G: () => VO,
-       I: () => wO,
-       J: () => DO,
+       Fc: () => pD,
+       Fe: () => GF,
+       Gd: () => nD,
+       Gf: () => CF,
+       H: () => lJ,
+       Hb: () => FF,
+       Hf: () => xk,
+       Ib: () => JF,
+       Ie: () => fF,
+       Jc: () => vJ,
+       Kd: () => KD,
+       Ke: () => gF,
+       Kf: () => Jk,
```

#### 3. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L49-L51` → after: `L34-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L34-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/343.js#L34-L96) · [Before (L49-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/343.js#L49-L51)

```diff
-       c: () => QO,
-       f: () => BO,
-       h: () => RO,
+       Lb: () => eJ,
+       M: () => sJ,
+       Mc: () => HD,
+       Md: () => mD,
+       Me: () => eF,
+       Nd: () => YD,
+       Nf: () => kk,
+       O: () => ZD,
+       Ob: () => dJ,
+       Of: () => Dk,
+       Pb: () => sD,
+       Pe: () => QF,
+       Pf: () => Fk,
+       Qc: () => PD,
+       Qd: () => ED,
+       Qf: () => sk,
+ ... (47 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L53-L58` → after: `L98-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L98-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/343.js#L98-L144) · [Before (L53-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/343.js#L53-L58)

```diff
-       l: () => dO,
-       m: () => nO,
-       o: () => zO,
-       p: () => tO,
-       t: () => FO,
-       x: () => fO
+       jb: () => QD,
+       jc: () => hJ,
+       jd: () => FJ,
+       jg: () => YF,
+       kf: () => TF,
+       ld: () => cD,
+       le: () => DJ,
+       lf: () => oF,
+       mb: () => wJ,
+       md: () => SD,
+       mg: () => qF,
+       n: () => pF,
+       nb: () => WJ,
+       nc: () => lD,
+       oe: () => AD,
+       of: () => HF,
+ ... (31 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L60` → after: `L146-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L146-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/343.js#L146-L802) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/343.js#L60)

```diff
-     var kO = EO(12391);
+     const kD = -2147483648,
+       sD = 12,
+       UD = 12,
+       xD = 4095,
+       dD = {
+         Lifeform: 1,
+         Throwable: 2,
+         Mesh: 3,
+         Audio: 4,
+         Item: 5
+       },
+       uD = {
+         Alive: 1,
+         Crouching: 2,
+         OnGround: 4,
+         InFluid: 8,
+ ... (641 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L62-L63` → after: `L804-L859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L804-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/343.js#L804-L859) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/343.js#L62-L63)

```diff
-     function LO(OO) {
-       return Math.floor(OO).toLocaleString("en-US")
+     function uF(DD, JD, FD, kD, sD) {
+       var UD, xD, dD, uD, pD, zD, jD, tD, eD, yD, hD, rD, GD, BD, LD, SD, fD, nD, qD, ID, cD, CD, ZD, VD, bD;
+       switch (DD) {
+         case 32:
+           return 4 === kD && (null === (UD = sD.tickEnd) || void 0 === UD || UD.call(sD, GJ.Yj(JD, FD)), !0);
+         case 33:
+           return 12 === kD && (null === (xD = sD.entitySpawned) || void 0 === xD || xD.call(sD, BJ.serverId(JD, FD), BJ.index(JD, FD), BJ.kind(JD, FD)), !0);
+         case 34:
+           return 12 === kD && (null === (dD = sD.entityDespawned) || void 0 === dD || dD.call(sD, BJ.serverId(JD, FD), BJ.index(JD, FD), BJ.kind(JD, FD)), !0);
+         case 39:
+           return !(kD < 20) && (null === (uD = sD.changeBlockFail) || void 0 === uD || uD.call(sD, LJ.pos(JD, FD, 0), LJ.pos(JD, FD, 1), LJ.pos(JD, FD, 2), LJ.actual(JD, FD), LJ.dataLen(JD, FD), FD + 20, kD - 20), !0);
+         case 46:
+           return 0 === kD && (null === (pD = sD.changeBlockFailEnd) || void 0 === pD || pD.call(sD), !0);
+         case 48:
+           return 20 === kD && (null === (zD = sD.inventoryEvent) || void 0 === zD || zD.call(sD, SJ.what(JD, FD), SJ.value(JD, FD), SJ.pos(JD, FD, 0), SJ.pos(JD, FD, 1), SJ.pos(JD, FD, 2), SJ.block(JD, FD)), !0);
+         case 49:
+ ... (40 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L65-L71` → after: `L861-L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L861-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/343.js#L861-L916) · [Before (L65-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/343.js#L65-L71)

```diff
-     const zO = 2e3,
-       nO = .005,
-       dO = .001,
-       BO = 2,
-       HO = "Fluid Tank",
-       QO = "Coolant Mixer",
-       hO = 144;
+     const pF = {
+       SetChunkAddDistance: 2,
+       WatchEntityInfo: 66,
+       EventResync: 67,
+       WatchPromptPick: 68,
+       SetLocalDbId: 69,
+       SetAltVeto: 128,
+       EnchantOfferRequest: 130,
+       ClearPickupDelay: 131,
+       SyncOpMarker: 132,
+       SetHooks: 133,
+       SetPublicLobby: 144,
+       ClickCodeBlock: 145,
+       Send: 256,
+       Leave: 257,
+       SetPaused: 258,
+ ... (40 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L74-L85` → after: `L919-L920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L919-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/343.js#L919-L920) · [Before (L74-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/343.js#L74-L85)

```diff
-       const yO = OO.split("|")[0];
-       return (0, kO.m)(yO) ? yO === kO.e ? "cryo" : "water" : null
-     }
-     const tO = [
-         [1, 0, 0],
-         [-1, 0, 0],
-         [0, 1, 0],
-         [0, -1, 0],
-         [0, 0, 1],
-         [0, 0, -1]
-       ],
-       gO = 63;
+       return zF.buffer !== DD.buffer && (zF = new Uint8Array(DD.buffer)), zF
+     }
```

#### 9. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L87-L105` → after: `L922-L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L922-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/343.js#L922-L925) · [Before (L87-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/343.js#L87-L105)

```diff
-     function wO(OO) {
-       let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       const EO = yO ? function(OO, yO, EO) {
-         const kO = tO.findIndex((kO => {
-           let [LO, zO, nO] = kO;
-           return LO === OO && zO === yO && nO === EO
-         }));
-         return kO < 0 ? 0 : 1 << kO
-       }(yO[0], yO[1], yO[2]) : 0;
-       return "maker" === OO ? {
-         kind: OO,
-         faces: EO
-       } : "user" === OO ? {
-         kind: OO,
-         faces: gO & ~EO
-       } : {
- ... (3 more removed lines; see GitHub link above)
+     function tF(DD, JD, FD) {
+       const kD = DD.Zj(66, JD, 4);
+       if (kD < 0) return !1;
+       return DD.view.setUint8(kD + 0, FD), !0
```

#### 10. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L108-L109` → after: `L928-L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L928-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/343.js#L928-L931) · [Before (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/343.js#L108-L109)

```diff
-     function bO(OO) {
-       return "pipe" === OO || "tank" === OO || "maker" === OO
+     function eF(DD, JD, FD) {
+       const kD = DD.Zj(67, JD, 4);
+       if (kD < 0) return !1;
+       return DD.view.setUint32(kD + 0, FD, !0), !0
```

#### 11. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L113-L168` → after: `L935-L938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L935-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/343.js#L935-L938) · [Before (L113-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/343.js#L113-L168)

```diff
-       return 0 !== (OO.faces & 1 << EO) && 0 !== (yO.faces & 1 << (1 ^ EO)) && (bO(OO.kind) || bO(yO.kind))
-     }
-     const UO = (OO, yO, EO, kO) => ({
-         input: OO,
-         inputAmount: kO,
-         output: yO,
-         outputAmount: EO
-       }),
-       RO = {
-         Condenser: {
-           kind: "Condenser",
-           opMs: 2e3,
-           inputSlot: null,
-           fuelSlot: null,
-           outputSlots: [],
-           recipes: [],
- ... (40 more removed lines; see GitHub link above)
+       const kD = DD.Zj(68, JD, 4);
+       if (kD < 0) return !1;
+       return DD.view.setUint8(kD + 0, FD), !0
+     }
```

#### 12. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L170-L171` → after: `L940-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L940-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/343.js#L940-L944) · [Before (L170-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/343.js#L170-L171)

```diff
-     function KO(OO, yO) {
-       return 1e3 * (null !== yO && void 0 !== yO ? yO : 0) / OO.opMs
+     function hF(DD, JD, FD, kD) {
+       const sD = DD.Zj(69, JD, 4 + kD.length);
+       if (sD < 0) return !1;
+       const UD = DD.view;
+       return UD.setUint8(sD + 0, FD), jF(UD).set(kD, UD.byteOffset + sD + 4), !0
```

#### 13. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L174-L205` → after: `L947-L952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L947-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/343.js#L947-L952) · [Before (L174-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/343.js#L174-L205)

```diff
-     function cO(OO) {
-       let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-       const EO = KO(RO["Coolant Mixer"], hO) * yO;
-       return OO <= 0 ? 0 : Math.ceil(OO / EO - 1e-9)
-     }
-     const FO = "baf2Water",
-       fO = "baf2WaterRequest"
-   },
-   44338: (OO, yO, EO) => {
-     EO.d(yO, {
-       e: () => qO,
-       g: () => xO
-     });
-     var kO = EO(12305),
-       LO = EO(12325);
-     const zO = [
- ... (16 more removed lines; see GitHub link above)
+     function rF(DD, JD, FD, kD, sD) {
+       const UD = DD.Zj(128, JD, 4 + sD.length);
+       if (UD < 0) return !1;
+       const xD = DD.view;
+       return xD.setUint8(UD + 0, FD), xD.setUint16(UD + 2, kD, !0), jF(xD).set(sD, xD.byteOffset + UD + 4), !0
+     }
```

#### 14. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L207-L209` → after: `L954-L957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L954-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/343.js#L954-L957) · [Before (L207-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/343.js#L207-L209)

```diff
-     function QO(OO) {
-       let [yO, EO] = OO;
-       return [-EO, yO]
+     function GF(DD, JD, FD) {
+       const kD = DD.Zj(131, JD, 4);
+       if (kD < 0) return !1;
+       return DD.view.setInt32(kD + 0, FD, !0), !0
```

#### 15. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L212-L213` → after: `L960-L963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L960-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/343.js#L960-L963) · [Before (L212-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/343.js#L212-L213)

```diff
-     function hO(OO, yO) {
-       return OO[0] === yO[0] && OO[1] === yO[1]
+     function BF(DD, JD, FD) {
+       const kD = DD.Zj(132, JD, 4);
+       if (kD < 0) return !1;
+       return DD.view.setUint32(kD + 0, FD, !0), !0
```

#### 16. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L216-L217` → after: `L966-L975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L966-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/343.js#L966-L975) · [Before (L216-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/343.js#L216-L217)

```diff
-     function VO(OO, yO) {
-       return OO[0] * yO[0] + OO[1] * yO[1] === 0
+     function LF(DD, JD, FD) {
+       const kD = DD.Zj(133, JD, 4);
+       if (kD < 0) return !1;
+       return DD.view.setUint32(kD + 0, FD, !0), !0
+     }
+ 
+     function SF(DD, JD, FD) {
+       const kD = DD.Zj(144, JD, 4);
+       if (kD < 0) return !1;
+       return DD.view.setUint8(kD + 0, FD), !0
```

#### 17. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L228-L242` → after: `L979-L983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L979-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/343.js#L979-L983) · [Before (L228-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/343.js#L228-L242)

```diff
-       return yO < gO.k || yO >= gO.k + gO.o || Math.floor(OO / gO.v) === Math.floor(kO / gO.v) && Math.floor(EO / gO.v) === Math.floor(LO / gO.v)
-     }
-     const bO = "Splitter",
-       DO = "Sorting Gate",
-       UO = new Set(gO.M),
-       RO = new Set([...gO.M, "Belt Loader", "Fast Loader", DO]),
-       KO = new Set(gO.r),
-       cO = [
-         [1, 0, 0],
-         [-1, 0, 0],
-         [0, 0, 1],
-         [0, 0, -1],
-         [0, 1, 0],
-         [0, -1, 0]
-       ];
+       const UD = DD.Zj(145, JD, 12);
+       if (UD < 0) return !1;
+       const xD = DD.view;
+       return xD.setInt32(UD + 0, FD, !0), xD.setInt32(UD + 4, kD, !0), xD.setInt32(UD + 8, sD, !0), !0
+     }
```

#### 18. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L244-L246` → after: `L985-L989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L985-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/343.js#L985-L989) · [Before (L244-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/343.js#L244-L246)

```diff
-     function FO(OO) {
-       var yO, EO;
-       return null !== (yO = null === (EO = kO.h[OO]) || void 0 === EO ? void 0 : EO.meta.rootName) && void 0 !== yO ? yO : ""
+     function nF(DD, JD, FD, kD) {
+       const sD = DD.Zj(256, JD, 4 + kD.length);
+       if (sD < 0) return !1;
+       const UD = DD.view;
+       return UD.setUint16(sD + 0, FD, !0), jF(UD).set(kD, UD.byteOffset + sD + 4), !0
```

#### 19. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L249-L250` → after: `L992-L995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L992-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/343.js#L992-L995) · [Before (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/343.js#L249-L250)

```diff
-     function fO(OO) {
-       return FO(OO) === gO.g && (0, gO.V)(kO.h[OO].name)
+     function qF(DD, JD, FD) {
+       const kD = DD.Zj(258, JD, 4);
+       if (kD < 0) return !1;
+       return DD.view.setUint8(kD + 0, FD), !0
```

#### 20. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L261-L267` → after: `L998-L1005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L998-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/343.js#L998-L1005) · [Before (L261-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/343.js#L261-L267)

```diff
-     function JO(OO) {
-       var yO, EO;
-       const LO = null === (yO = kO.h[OO]) || void 0 === yO ? void 0 : yO.meta;
-       return (null === LO || void 0 === LO ? void 0 : LO.rootName) !== ZO.k ? null : {
-         rot: null !== (EO = LO.rot) && void 0 !== EO ? EO : 1,
-         half: (0, ZO.f)(LO.rootName, LO.metaStr)
-       }
+     function IF(DD, JD, FD, kD, sD, UD, xD, dD, uD) {
+       const pD = DD.Zj(320, JD, 48 + uD.length);
+       if (pD < 0) return !1;
+       const zD = DD.view;
+       zD.setUint32(pD + 0, FD, !0), zD.setUint16(pD + 4, kD, !0), zD.setUint16(pD + 6, sD, !0), zD.setUint32(pD + 8, UD, !0);
+       for (let jD = 0; jD < 3; jD++) zD.setFloat64(pD + 12 + 8 * jD, xD[jD], !0);
+       for (let jD = 0; jD < 3; jD++) zD.setFloat32(pD + 36 + 4 * jD, dD[jD], !0);
+       return jF(zD).set(uD, zD.byteOffset + pD + 48), !0
```

#### 21. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L270-L271` → after: `L1008-L1040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1008-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/343.js#L1008-L1040) · [Before (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/343.js#L270-L271)

```diff
-     function pO(OO, yO, EO, kO) {
-       return JO(OO(yO, EO, kO))
+     function cF(DD, JD, FD, kD, sD, UD, xD, dD, uD) {
+       const pD = DD.Zj(321, JD, 48 + uD.length);
+       if (pD < 0) return !1;
+       const zD = DD.view;
+       zD.setUint32(pD + 0, FD, !0), zD.setInt32(pD + 4, kD, !0), zD.setUint16(pD + 8, sD, !0), zD.setUint16(pD + 10, UD, !0);
+       for (let jD = 0; jD < 3; jD++) zD.setFloat64(pD + 12 + 8 * jD, xD[jD], !0);
+       for (let jD = 0; jD < 3; jD++) zD.setFloat32(pD + 36 + 4 * jD, dD[jD], !0);
+       return jF(zD).set(uD, zD.byteOffset + pD + 48), !0
+     }
+ 
+     function CF(DD, JD, FD, kD, sD, UD, xD) {
+       const dD = DD.Zj(322, JD, 44 + xD.length);
+       if (dD < 0) return !1;
+       const uD = DD.view;
+       uD.setUint32(dD + 0, FD, !0), uD.setUint32(dD + 4, kD, !0);
+       for (let pD = 0; pD < 3; pD++) uD.setFloat64(dD + 8 + 8 * pD, sD[pD], !0);
+ ... (17 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L275` → after: `L1044-L1115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1044-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/343.js#L1044-L1115) · [Before (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/343.js#L275)

```diff
-       return null !== yO ? (0, ZO.e)(ZO.k, OO, yO) : 1 === OO ? ZO.k : `${ZO.k}|meta|rot${OO}`
+       return !(DD.Zj(325, JD, 0) < 0)
+     }
+ 
+     function TF(DD, JD, FD, kD, sD, UD) {
+       const xD = DD.Zj(384, JD, 16);
+       if (xD < 0) return !1;
+       const dD = DD.view;
+       return dD.setUint32(xD + 0, FD, !0), dD.setUint32(xD + 4, kD, !0), dD.setFloat32(xD + 8, sD, !0), dD.setFloat32(xD + 12, UD, !0), !0
+     }
+ 
+     function iF(DD, JD, FD, kD, sD, UD, xD) {
+       const dD = DD.Zj(385, JD, 36 + xD.length);
+       if (dD < 0) return !1;
+       const uD = DD.view;
+       uD.setUint32(dD + 0, FD, !0), uD.setUint32(dD + 4, kD, !0);
+       for (let pD = 0; pD < 3; pD++) uD.setFloat64(dD + 8 + 8 * pD, sD[pD], !0);
+ ... (56 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L279-L284` → after: `L1119-L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1119-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/343.js#L1119-L1122) · [Before (L279-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/343.js#L279-L284)

```diff
-       let {
-         rot: zO,
-         half: nO
-       } = LO;
-       const [dO, BO] = (0, ZO.j)(zO, nO), HO = pO(OO, yO + dO, EO, kO + BO);
-       return null !== HO && HO.rot === zO && HO.half === ZO.n[nO]
+       const UD = DD.Zj(393, JD, 12);
+       if (UD < 0) return !1;
+       const xD = DD.view;
+       return xD.setUint32(UD + 0, FD, !0), xD.setUint16(UD + 4, kD, !0), xD.setFloat32(UD + 8, sD, !0), !0
```

#### 24. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L290-L304` → after: `L1125-L1133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1125-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/343.js#L1125-L1133) · [Before (L290-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/343.js#L290-L304)

```diff
-     function lO(OO) {
-       const yO = kO.h[OO];
-       if (void 0 === yO || 0 === OO) return null;
-       const {
-         rootName: EO,
-         rot: LO,
-         open: zO,
-         metaStr: nO
-       } = yO.meta;
-       return "door" !== kO.h[EO].model || EO.startsWith("_") || null === LO || null === zO ? null : {
-         root: EO,
-         rot: LO,
-         open: zO,
-         hingeRight: (0, iO.f)(nO)
-       }
+     function HF(DD, JD, FD, kD, sD, UD, xD, dD, uD, pD, zD, jD) {
+       const tD = DD.Zj(394, JD, 56 + jD.length);
+       if (tD < 0) return !1;
+       const eD = DD.view;
+       eD.setUint32(tD + 0, FD, !0), eD.setUint16(tD + 4, kD, !0), eD.setUint8(tD + 6, sD), eD.setUint8(tD + 7, UD);
+       for (let yD = 0; yD < 3; yD++) eD.setFloat64(tD + 8 + 8 * yD, xD[yD], !0);
+       eD.setFloat32(tD + 32, dD, !0), eD.setInt32(tD + 36, uD, !0);
+       for (let yD = 0; yD < 3; yD++) eD.setFloat32(tD + 40 + 4 * yD, pD[yD], !0);
+       return eD.setFloat32(tD + 52, zD, !0), jF(eD).set(jD, eD.byteOffset + tD + 56), !0
```

#### 25. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L307-L522` → after: `L1136-L1140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1136-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/343.js#L1136-L1140) · [Before (L307-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/343.js#L307-L522)

```diff
-     function TO(OO) {
-       let {
-         root: yO,
-         rot: EO,
-         open: LO,
-         hingeRight: zO
-       } = OO;
-       return zO ? (0, kO.j)((0, iO.g)(yO, EO, LO)) : 1 !== EO || LO ? (0, kO.j)(`${yO}|meta|rot${EO}|${LO?"open":"closed"}`) : (0, kO.j)(yO)
-     }
-     const uO = [new class {
-       constructor() {
-         this.reshapeOffsets = tO
-       }
-       handles(OO) {
-         var yO;
-         return "Stairs" === (null === (yO = kO.h[OO]) || void 0 === yO ? void 0 : yO.model)
- ... (200 more removed lines; see GitHub link above)
+     function oF(DD, JD, FD) {
+       const kD = DD.Zj(398, JD, 4);
+       if (kD < 0) return !1;
+       return DD.view.setUint32(kD + 0, FD, !0), !0
+     }
```

#### 26. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L525-L529` → after: `L1143-L1146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1143-L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/343.js#L1143-L1146) · [Before (L525-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/343.js#L525-L529)

```diff
-       let zO = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         nO = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
-       for (const dO of uO)
-         if (dO.handles(LO)) return dO.shape(OO, yO, EO, kO, LO, zO, nO);
-       return LO
+       const UD = DD.Zj(399, JD, 12);
+       if (UD < 0) return !1;
+       const xD = DD.view;
+       return xD.setUint32(UD + 0, FD, !0), xD.setUint32(UD + 4, kD, !0), xD.setFloat32(UD + 8, sD, !0), !0
```

#### 27. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L532-L537` → after: `L1149-L1154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1149-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/343.js#L1149-L1154) · [Before (L532-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/343.js#L532-L537)

```diff
-     function xO(OO) {
-       for (const kO of uO) {
-         var yO, EO;
-         if (kO.handles(OO)) return null !== (yO = null === (EO = kO.placedBy) || void 0 === EO ? void 0 : EO.call(kO, OO)) && void 0 !== yO ? yO : null
-       }
-       return null
+     function vF(DD, JD, FD) {
+       const kD = DD.Zj(400, JD, 128);
+       if (kD < 0) return !1;
+       const sD = DD.view;
+       for (let UD = 0; UD < 32; UD++) sD.setFloat32(kD + 0 + 4 * UD, FD[UD], !0);
+       return !0
```

#### 28. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L557-L561` → after: `L1158-L1160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1158-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/343.js#L1158-L1160) · [Before (L557-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/343.js#L557-L561)

```diff
-       const kO = new Set([zO.i, zO.e, hO, ...yO, ...EO, ...OO ? [nO.j] : []]);
-       return {
-         makers: new Set(yO),
-         roots: kO
-       }
+       const kD = DD.Zj(448, JD, 4);
+       if (kD < 0) return !1;
+       return DD.view.setFloat32(kD + 0, FD, !0), !0
```

#### 29. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L585-L595` → after: `L1163-L1168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1163-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/343.js#L1163-L1168) · [Before (L585-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/343.js#L585-L595)

```diff
-     function UO(OO) {
-       let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
-       const EO = kO.h[OO],
-         LO = null === EO || void 0 === EO ? void 0 : EO.meta.rootName,
-         VO = tO[yO];
-       if (!LO || !VO.roots.has(LO)) return null;
-       if ((0, zO.m)(LO)) return (0, nO.G)(EO.name) === yO ? BO : null;
-       if (LO === nO.j) return HO;
-       if (LO === hO) return EO.name.endsWith("|Water") ? QO : null;
-       const [gO, wO] = dO.e[(EO.meta.rot || 1) - 1];
-       return (0, nO.I)(VO.makers.has(LO) ? "maker" : "user", [-gO, 0, -wO])
+     function lF(DD, JD, FD, kD) {
+       const sD = DD.Zj(450, JD, 12);
+       if (sD < 0) return !1;
+       const UD = DD.view;
+       for (let xD = 0; xD < 2; xD++) UD.setFloat32(sD + 0 + 4 * xD, FD[xD], !0);
+       return UD.setUint8(sD + 8, kD), !0
```

#### 30. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L599-L609` → after: `L1172-L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1172-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/343.js#L1172-L1175) · [Before (L599-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/343.js#L599-L609)

```diff
-       let zO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
-       const {
-         makers: dO
-       } = tO[zO];
-       return bO.some(((HO, QO) => {
-         var hO, VO;
-         let [tO, gO, wO] = HO;
-         const bO = OO(yO + tO, EO + gO, LO + wO),
-           RO = UO(bO, zO);
-         return null !== RO && dO.has(null !== (hO = null === (VO = kO.h[bO]) || void 0 === VO ? void 0 : VO.meta.rootName) && void 0 !== hO ? hO : "") && !(0, nO.J)(BO, RO, DO[QO])
-       }))
+       const sD = DD.Zj(452, JD, 8);
+       if (sD < 0) return !1;
+       const UD = DD.view;
+       return UD.setFloat32(sD + 0, FD, !0), UD.setUint8(sD + 4, kD), !0
```

#### 31. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L612-L614` → after: `L1178-L1182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1178-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/343.js#L1178-L1182) · [Before (L612-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/343.js#L612-L614)

```diff
-     function KO(OO) {
-       const yO = kO.h[OO];
-       return yO ? (0, nO.G)(yO.name) : null
+     function QF(DD, JD, FD, kD, sD) {
+       const UD = DD.Zj(454, JD, 4);
+       if (UD < 0) return !1;
+       const xD = DD.view;
+       return xD.setUint8(UD + 0, FD), xD.setUint8(UD + 1, kD), xD.setUint8(UD + 2, sD), !0
```

#### 32. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L618-L633` → after: `L1185-L1222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1185-L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/343.js#L1185-L1222) · [Before (L618-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/343.js#L618-L633)

```diff
-     function FO(OO) {
-       if (!cO) {
-         cO = new Map;
-         for (const OO of ["water", "cryo"])
-           for (let yO = 0; yO < 64; yO++)
-             for (const EO of [!1, !0]) cO.set((0, zO.o)(OO, yO, EO), {
-               kV: OO,
-               mask: yO,
-               full: EO
-             })
-       }
-       return cO.get(OO)
-     }
-     const fO = new Map(Array.from({
-       length: zO.j + 1
-     }, ((OO, yO) => [(0, zO.r)(yO), yO])));
+     function XF(DD, JD, FD, kD) {
+       const sD = DD.Zj(455, JD, 40);
+       if (sD < 0) return !1;
+       const UD = DD.view;
+       for (let xD = 0; xD < 9; xD++) UD.setInt32(sD + 0 + 4 * xD, FD[xD], !0);
+       return UD.setUint32(sD + 36, kD, !0), !0
+     }
+ 
+     function wF(DD, JD, FD, kD) {
+       const sD = DD.Zj(456, JD, 8);
+       if (sD < 0) return !1;
+       const UD = DD.view;
+       return UD.setFloat32(sD + 0, FD, !0), UD.setUint8(sD + 4, kD), !0
+     }
+ 
+     function WF(DD, JD, FD, kD, sD) {
+ ... (22 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L636-L646` → after: `L1225-L1228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1225-L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/343.js#L1225-L1228) · [Before (L636-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/343.js#L636-L646)

```diff
-       return bO.some(((dO, BO) => {
-         var HO, QO, hO;
-         let [VO, tO, gO] = dO;
-         if (0 === (nO >> BO & 1)) return !1;
-         const wO = null !== (HO = null === (QO = kO.h[OO(yO + VO, EO + tO, LO + gO)]) || void 0 === QO ? void 0 : QO.name) && void 0 !== HO ? HO : "",
-           bO = FO(wO);
-         return bO ? bO.kV === zO && bO.full : (null !== (hO = function(OO) {
-           var yO;
-           return null !== (yO = fO.get(OO)) && void 0 !== yO ? yO : null
-         }(wO)) && void 0 !== hO ? hO : 0) > 0
-       }))
+       const xD = DD.Zj(531, JD, 12 + UD.length);
+       if (xD < 0) return !1;
+       const dD = DD.view;
+       return dD.setFloat32(xD + 0, FD, !0), dD.setFloat32(xD + 4, kD, !0), dD.setUint32(xD + 8, sD, !0), jF(dD).set(UD, dD.byteOffset + xD + 12), !0
```

#### 34. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L716-L717` → after: `L1231-L1419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1231-L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/343.js#L1231-L1419) · [Before (L716-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/343.js#L716-L717)

```diff
-     function zO(OO) {
-       return LO.find((yO => yO.exactMatch ? OO === yO.name : OO.includes(yO.name)))
+     function Fk(DD, JD, FD, kD, sD, UD) {
+       const xD = DD.Zj(532, JD, 12 + UD.length);
+       if (xD < 0) return !1;
+       const dD = DD.view;
+       return dD.setInt32(xD + 0, FD, !0), dD.setInt32(xD + 4, kD, !0), dD.setUint32(xD + 8, sD, !0), jF(dD).set(UD, dD.byteOffset + xD + 12), !0
+     }
+ 
+     function kk(DD, JD, FD, kD, sD) {
+       const UD = DD.Zj(533, JD, 8 + sD.length);
+       if (UD < 0) return !1;
+       const xD = DD.view;
+       return xD.setInt32(UD + 0, FD, !0), xD.setInt32(UD + 4, kD, !0), jF(xD).set(sD, xD.byteOffset + UD + 8), !0
+     }
+ 
+     function sk(DD, JD) {
+       return !(DD.Zj(576, JD, 0) < 0)
+ ... (173 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/344.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/344.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5)

#### 1. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L4` → after: `L4-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L4-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/344.js#L4-L26) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/344.js#L4)

```diff
-   44404: (OO, yO, EO) => {
+   43855: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => uD,
+       d: () => dD,
+       e: () => xD
+     });
+     var kD = FD(43861),
+       sD = FD(7543),
+       UD = FD(43868);
+ 
+     function xD(DD) {
+       return DD.payloadKind === sD.xc.Msgpack ? (0, kD.e)(DD.payload) : void 0
+     }
+ 
+     function dD(DD, JD) {
+       if (JD.payloadKind === sD.xc.Bytes || JD.payloadKind === sD.xc.MsgpackBin) return (0, UD.c)(DD, JD.payload)
+ ... (7 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L7` → after: `L29-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L29-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/344.js#L29-L32) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/344.js#L7)

```diff
-       g: () => RO
+       f: () => tD,
+       i: () => eD,
+       l: () => zD,
+       p: () => rD
```

#### 3. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L9-L19` → after: `L34-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L34-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/344.js#L34-L40) · [Before (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/344.js#L9-L19)

```diff
-     var kO = EO(42254),
-       LO = EO(42259),
-       zO = EO(42057),
-       nO = EO(42213),
-       dO = EO(42249),
-       BO = EO(42246),
-       HO = EO(42109),
-       QO = EO(42117),
-       hO = EO(42372),
-       VO = EO(42462),
-       tO = EO(42318);
+     var kD = FD(7543),
+       sD = FD(41507);
+     const UD = new Map,
+       xD = new Set,
+       dD = new Set;
+     let uD = 0,
+       pD = 0;
```

#### 4. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L22-L30` → after: `L43-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L43-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/344.js#L43-L79) · [Before (L22-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/344.js#L22-L30)

```diff
-       let EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const kO = yO.width,
-         LO = yO.height;
-       if (OO instanceof Float32Array) {
-         let yO = OO.byteLength / OO.BYTES_PER_ELEMENT;
-         const EO = new Uint8Array(yO);
-         for (; --yO >= 0;) {
-           let kO = OO[yO];
-           kO < 0 ? kO = 0 : kO > 1 && (kO = 1), EO[yO] = 255 * kO
+       let FD = UD.get(DD);
+       return FD || (FD = new Set, UD.set(DD, FD)), FD.add(JD), () => {
+         FD.delete(JD)
+       }
+     }
+ 
+     function jD() {
+       return 0 !== uD
+     }
+ 
+     function tD(DD) {
+       return xD.add(DD), () => {
+         xD.delete(DD)
+       }
+     }
+ 
+ ... (21 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L32-L97` → after: `L81-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L81-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/344.js#L81-L86) · [Before (L32-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/344.js#L32-L97)

```diff
-         OO = EO
-       }
-       const zO = document.createElement("canvas");
-       zO.width = kO, zO.height = LO;
-       const nO = zO.getContext("2d");
-       if (!nO) return null;
-       const dO = nO.createImageData(kO, LO);
-       if (dO.data.set(OO), nO.putImageData(dO, 0, 0), EO) {
-         const OO = document.createElement("canvas");
-         OO.width = kO, OO.height = LO;
-         const yO = OO.getContext("2d");
-         return yO ? (yO.translate(0, LO), yO.scale(1, -1), yO.drawImage(zO, 0, 0), OO.toDataURL("image/png")) : null
-       }
-       return zO.toDataURL("image/png")
-     }
- 
- ... (50 more removed lines; see GitHub link above)
+         const JD = UD.get(DD.au);
+         if (JD && DD.conn === uD && 0 !== uD)
+           for (const kD of JD) try {
+             kD(DD)
+           } catch (FD) {
+             (0, sD.n)(FD, yD)
```

#### 6. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L99-L109` → after: `L88-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L88-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/344.js#L88-L211) · [Before (L99-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/344.js#L99-L109)

```diff
-           get noMipmap() {
-             return this._noMipmap
-           }
-           get mimeType() {
-             return this._mimeType
-           }
-           set isBlocking(OO) {
-             this._isBlocking = OO
-           }
-           get isBlocking() {
-             return this._isBlocking
+       },
+       close: function(DD) {
+         pD = Math.max(pD, DD, uD), 0 !== uD && (uD = 0, hD(!1))
+       }
+     }
+   },
+   43861: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => sD,
+       f: () => zD
+     });
+     const kD = new TextDecoder;
+ 
+     function sD(DD) {
+       const JD = new UD(DD),
+         FD = JD.value();
+ ... (108 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L111-L112` → after: `L213-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L213-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/344.js#L213-L257) · [Before (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/344.js#L111-L112)

```diff
-           get invertY() {
-             return this._invertY
+           return sD
+         }
+         return kD.decode(FD.subarray(JD, JD + DD))
+       }
+       bin(DD) {
+         const JD = this.take(DD);
+         return this.bytes.subarray(JD, JD + DD)
+       }
+       enter() {
+         if (++this.depth > 512) throw new Error("msgpack: nested too deep")
+       }
+       array(DD) {
+         this.enter();
+         const JD = [];
+         for (let FD = 0; FD < DD; FD++) JD.push(this.value());
+         return this.depth--, JD
+ ... (29 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L114-L157` → after: `L259-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L259-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/344.js#L259-L304) · [Before (L114-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/344.js#L114-L157)

```diff
-           constructor(yO, EO, LO, nO) {
-             let dO, BO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : OO.TRILINEAR_SAMPLINGMODE,
-               HO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-               hO = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
-               VO = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
-               tO = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
-               gO = arguments.length > 9 ? arguments[9] : void 0,
-               wO = arguments.length > 10 ? arguments[10] : void 0,
-               bO = arguments.length > 11 ? arguments[11] : void 0,
-               UO = arguments.length > 12 ? arguments[12] : void 0,
-               RO = arguments.length > 13 ? arguments[13] : void 0;
-             super(EO), this.url = ((0, kO.p)(this, jO), (0, kO.p)(this, sO, null)), this.uOffset = ((0, kO.p)(this, oO), (0, kO.p)(this, iO, 0)), this.vOffset = ((0, kO.p)(this, lO), (0, kO.p)(this, TO, 0)), this.uScale = ((0, kO.p)(this, uO), (0, kO.p)(this, qO, 1)), this.vScale … [truncated]
-             let KO = !1,
-               cO = null,
-               FO = !0;
-             "object" === typeof LO && null !== LO ? (dO = LO.noMipmap ?? !1, nO = LO.invertY ?? !DO.e, BO = LO.samplingMode ?? OO.TRILINEAR_SAMPLINGMODE, HO = LO.onLoad ?? null, hO = LO.onError ?? null, VO = LO.buffer ?? null, tO = LO.deleteBuffer ?? !1, gO = LO.format, wO = LO.m … [truncated]
- ... (28 more removed lines; see GitHub link above)
+           throw new Error(`msgpack: ext type ${JD} of ${DD} bytes`)
+         }
+       }
+     }
+     const xD = new TextEncoder,
+       dD = -(2n ** 63n),
+       uD = 2n ** 63n - 1n,
+       pD = 2n ** 64n - 1n;
+ 
+     function zD(DD) {
+       const JD = new jD;
+       return JD.value(DD, 0), JD.bytes()
+     }
+     class jD {
+       constructor() {
+         this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
+ ... (30 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L162-L189` → after: `L389-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L389-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/344.js#L389-L418) · [Before (L162-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/344.js#L162-L189)

```diff
-           updateURL(OO) {
-             let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-               EO = arguments.length > 2 ? arguments[2] : void 0,
-               kO = arguments.length > 3 ? arguments[3] : void 0;
-             this.url && (this.releaseInternalTexture(), this.p_().markAllMaterialsAsDirty(1, (OO => OO.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = OO), this.url = OO, this._buffer = yO, this._forcedExtension = kO, this.delayLoadState = 4;
-             const LO = this._delayedOnLoad;
-             this._delayedOnLoad = () => {
-               LO ? LO() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), EO && EO()
-             }, this.delayLoad()
-           }
-           delayLoad() {
-             if (4 !== this.delayLoadState) return;
-             const OO = this.p_();
-             if (!OO) return;
-             let yO = this.url;
-             !yO && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (yO = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(yO, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delay … [truncated]
- ... (12 more removed lines; see GitHub link above)
+           return DD
+         }
+         return sD.decode(this.buf.subarray(JD, FD))
+       }
+       bytes() {
+         return this.fixed(this.size())
+       }
+       fixed(DD) {
+         const JD = this.take(DD);
+         return this.buf.slice(JD, JD + DD)
+       }
+       index(DD) {
+         const JD = this.long();
+         if (!(JD >= 0 && JD < DD)) throw new RangeError(`avro: index ${JD} of ${DD}`);
+         return JD
+       }
+ ... (14 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L191-L196` → after: `L420-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L420-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/344.js#L420-L519) · [Before (L191-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/344.js#L191-L196)

```diff
-           getReflectionTextureMatrix() {
-             const yO = this.p_();
-             if (!yO) return this._cachedReflectionTextureMatrix;
-             if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
-               if (this.coordinatesMode !== OO.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
-               if (this._cachedReflectionProjectionMatrixId === yO.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
+         }
+         return JD
+       }
+       end() {
+         if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
+       }
+       block(DD) {
+         let JD = DD;
+         if (JD < 0 && (JD = -JD, this.long()), JD > this.buf.length - this.at) throw new RangeError(`avro: block of ${JD} items in ${this.buf.length-this.at} bytes`);
+         return JD
+       }
+       floats() {
+         return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
+       }
+       size() {
+         const DD = this.long();
+ ... (84 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L198-L211` → after: `L521-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L521-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/344.js#L521-L526) · [Before (L198-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/344.js#L198-L211)

```diff
-             this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = nO.d.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = nO.d.Zero());
-             const EO = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
-             switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMo … [truncated]
-               case OO.PLANAR_MODE:
-                 nO.d.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = t … [truncated]
-                 break;
-               case OO.PROJECTION_MODE: {
-                 nO.d.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
-                 const OO = yO.getProjectionMatrix();
-                 this._cachedReflectionProjectionMatrixId = OO.updateFlag, OO.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
-                 break
-               }
-               default:
-                 nO.d.IdentityToRef(this._cachedReflectionTextureMatrix)
+           }(JD);
+         case sD:
+           return function(DD) {
+             return {
+               qF: KD(DD),
+               IF: KD(DD)
```

#### 12. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L213-L254` → after: `L528-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L528-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/344.js#L528-L533) · [Before (L213-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/344.js#L213-L254)

```diff
-             return EO && yO.markAllMaterialsAsDirty(1, (OO => OO.hasTexture(this))), this._cachedReflectionTextureMatrix
-           }
-           clone() {
-             const yO = {
-               noMipmap: this._noMipmap,
-               invertY: this._invertY,
-               samplingMode: this.samplingMode,
-               onLoad: void 0,
-               onError: void 0,
-               buffer: this._texture ? this._texture._buffer : void 0,
-               deleteBuffer: this._deleteBuffer,
-               format: this.textureFormat,
-               mimeType: this.mimeType,
-               loaderOptions: this._loaderOptions,
-               creationFlags: this._creationFlags,
-               useSRGBBuffer: this._useSRGBBuffer
- ... (26 more removed lines; see GitHub link above)
+           }(JD);
+         case UD:
+           return function(DD) {
+             return {
+               pF: DD.bool(),
+               zF: KD(DD)
```

#### 13. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L256-L266` → after: `L535-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L535-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/344.js#L535-L542) · [Before (L256-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/344.js#L256-L266)

```diff
-             if (yO.isCube && !yO.isRenderTarget) return OO._CubeTextureParser(yO, EO, kO);
-             const LO = void 0 !== yO.internalTextureUniqueId;
-             if (!yO.name && !yO.isRenderTarget && !LO) return null;
-             let zO;
-             if (LO) {
-               const OO = EO.IU().getLoadedTexturesCache();
-               for (const EO of OO)
-                 if (EO.uniqueId === yO.internalTextureUniqueId) {
-                   zO = EO;
-                   break
-                 }
+           }(JD);
+         case xD:
+           return JD.str();
+         case dD:
+           return function(DD) {
+             return {
+               id: DD.long(),
+               dU: xJ(DD)
```

#### 14. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L268-L536` → after: `L544-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L544-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/344.js#L544-L683) · [Before (L268-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/344.js#L268-L536)

```diff
-             const nO = OO => {
-               if (OO && OO._texture && (OO._texture._cachedWrapU = null, OO._texture._cachedWrapV = null, OO._texture._cachedWrapR = null), yO.samplingMode) {
-                 const EO = yO.samplingMode;
-                 OO && OO.samplingMode !== EO && OO.updateSamplingMode(EO)
-               }
-               if (OO && yO.animations)
-                 for (let EO = 0; EO < yO.animations.length; EO++) {
-                   const kO = yO.animations[EO],
-                     LO = (0, BO.c)("BABYLON.Animation");
-                   LO && OO.animations.push(LO.Parse(kO))
-                 }
-               OO && OO._texture && (LO && !zO && OO._texture._setUniqueId(yO.internalTextureUniqueId), OO._texture.label = yO.internalTextureLabel)
-             };
-             return UO.c.Parse((() => {
-               let LO = !0;
-               if (yO.noMipmap && (LO = !1), yO.mirrorPlane) {
- ... (253 more removed lines; see GitHub link above)
+           }(JD);
+         case uD:
+           return function(DD) {
+             return {
+               QJ: KD(DD),
+               XJ: uJ(DD)
+             }
+           }(JD);
+         case pD:
+           return JD.str();
+         case zD:
+         case jD:
+           return JD.long();
+         case tD:
+           return function(DD) {
+             return {
+ ... (124 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L538-L539` → after: `L685-L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L685-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/344.js#L685-L1122) · [Before (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/344.js#L538-L539)

```diff
-     function cO() {
-       KO || (KO = !0, (0, BO.d)("BABYLON.Texture", RO), UO.c._TextureParser = RO.Parse)
+     function bD(DD) {
+       return {
+         entityName: DD.str()
+       }
+     }
+ 
+     function TD(DD) {
+       const JD = DD.index(4);
+       return 0 === JD ? DD.str() : 1 === JD ? DD.long() : 2 === JD ? DD.bool() : bD(DD)
+     }
+ 
+     function iD(DD) {
+       return 0 === DD.index(2) ? null : function(DD) {
+         return DD.map(TD)
+       }(DD)
+     }
+ ... (422 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/345.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/345.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89)

#### 1. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L4` → after: `L4-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L4-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/345.js#L4-L116) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/345.js#L4)

```diff
-   44487: (OO, yO, EO) => {
+   44033: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => sD,
+       d: () => UD
+     });
+     let kD = Number.NEGATIVE_INFINITY;
+ 
+     function sD() {
+       kD = performance.now()
+     }
+ 
+     function UD(DD, JD) {
+       return JD - kD <= DD
+     }
+   },
+   44009: (DD, JD, FD) => {
+ ... (97 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L8-L98` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/345.js#L120) · [Before (L8-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/345.js#L8-L98)

```diff
-     var kO = EO(58),
-       LO = EO(1230),
-       zO = EO.n(LO),
-       nO = EO(40964),
-       dO = EO(1358),
-       BO = EO(1674),
-       HO = EO(6556),
-       QO = EO(43289),
-       hO = EO(404),
-       VO = EO(40940),
-       tO = EO(40957),
-       gO = EO(1265);
-     const wO = (0, kO.memo)((function(OO) {
-       let {
-         badge: yO,
-         rarities: EO,
- ... (75 more removed lines; see GitHub link above)
+     var kD = 0;
```

#### 3. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L101-L785` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/345.js#L123) · [Before (L101-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/345.js#L101-L785)

```diff
-       let {
-         badge: yO,
-         snapshot: EO,
-         context: LO,
-         shownKey: nO,
-         onShowTier: hO,
-         onClose: wO,
-         nowMs: bO
-       } = OO;
-       const {
-         t: UO,
-         selectedLanguage: fO
-       } = (0, dO.B)(), GO = (0, QO.z)(yO, nO), JO = (0, QO.r)(yO, GO), oO = null === GO.unlockedAt, iO = (0, tO.l)(UO, GO), lO = oO ? GO : yO.next, TO = null === lO || null === lO.countsIn || lO.hidden ? null : (0, tO.i)(UO, lO.countsIn, lO.scope, lO.countsInMaxPerMinute), uO = L … [truncated]
-         after: YO
-       } = (0, HO.f)(NO, "y", GO.key), XO = (0, kO.useRef)(!0);
-       return (0, kO.useEffect)((() => {
- ... (669 more removed lines; see GitHub link above)
+       return "__private_" + kD++ + "_" + DD
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/346.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/346.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a)

#### 1. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L4` → after: `L4-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L4-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/346.js#L4-L146) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/346.js#L4)

```diff
-   44490: (OO, yO, EO) => {
+   44158: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => tD,
+       h: () => uD,
+       l: () => zD
+     });
+     var kD = FD(2719),
+       sD = FD(1573),
+       UD = FD(43852),
+       xD = FD(43855),
+       dD = FD(43873);
+     const uD = new class {
+       constructor() {
+         this.members = new Map
+       }
+       apply(DD) {
+ ... (127 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L6` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/346.js#L148) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/346.js#L6)

```diff
-       LegacyShaderPackCategory: () => mO
+       packetTapSource: () => tD
```

#### 3. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L8-L204` → after: `L150-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L150-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/346.js#L150-L274) · [Before (L8-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/346.js#L8-L204)

```diff
-     var kO = EO(58),
-       LO = EO(1768),
-       zO = EO(1358),
-       nO = EO(92),
-       dO = EO(9164),
-       BO = EO(922),
-       HO = EO(5386),
-       QO = EO(9204),
-       hO = EO(9186),
-       VO = EO(5411),
-       tO = EO(9195),
-       gO = EO(5416),
-       wO = EO(9098),
-       bO = EO(9224),
-       DO = EO(43405),
-       UO = EO(9151),
- ... (181 more removed lines; see GitHub link above)
+     var kD = FD(2742),
+       sD = FD(43822),
+       UD = FD(7532),
+       xD = FD(44158),
+       dD = FD(41551),
+       uD = FD(18),
+       pD = (FD(1725), FD(42108), FD(7543));
+ 
+     function zD(DD) {
+       const JD = DD.host(),
+         FD = [],
+         kD = [NaN, NaN, NaN];
+       let UD = Number.MAX_SAFE_INTEGER,
+         xD = !1;
+       if (null !== JD && void 0 !== JD && JD.isCoreRunning)
+         if (JD.api.readPosition(JD.api.localId, kD)) {
+ ... (109 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/347.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/347.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373)

#### 1. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/347.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/347.js#L4)

```diff
-   44499: (OO, yO, EO) => {
+   44217: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/347.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/347.js#L6)

```diff
-       LegacyLobbyManageView: () => pO
+       iconPackKib: () => tD,
+       loadIconPack: () => uD,
+       packedBlockTexture: () => zD,
+       packedItemSprite: () => jD
```

#### 3. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L8-L71` → after: `L11-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L11-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/347.js#L11-L15) · [Before (L8-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/347.js#L8-L71)

```diff
-     var kO = EO(58),
-       LO = EO(1787),
-       zO = EO(41691),
-       nO = EO(4102),
-       dO = EO(4109),
-       BO = EO(43433),
-       HO = EO(1230),
-       QO = EO.n(HO),
-       hO = EO(1358),
-       VO = EO(1674),
-       tO = EO(1772),
-       gO = EO(5161),
-       wO = EO(4740),
-       bO = EO(43438);
-     var DO = EO(43447),
-       UO = EO(43464),
- ... (48 more removed lines; see GitHub link above)
+     let kD = null,
+       sD = null,
+       UD = null;
+     const xD = new Map,
+       dD = new Set;
```

#### 4. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L73-L87` → after: `L17-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L17-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/347.js#L17-L43) · [Before (L73-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/347.js#L73-L87)

```diff
-     function ZO(OO) {
-       let {
-         page: yO
-       } = OO;
-       const {
-         t: EO
-       } = (0, hO.B)(), kO = FO[yO];
-       return (0, cO.jsxs)(cO.Fragment, {
-         children: [(0, cO.jsx)(VO.c, {
-           name: kO.icon
-         }), " ", (0, cO.jsx)("span", {
-           className: "LobbyManagePageTitle",
-           children: EO(kO.title)
-         })]
-       })
+     function uD() {
+       const DD = "static/media/iconpack.d2e34e1b24e7103e.bin";
+       return UD ??= (async () => {
+         const JD = await fetch(`${FD.p}${DD}`, {
+           priority: "low"
+         });
+         if (!JD.ok) throw new Error(`HTTP ${JD.status}`);
+         const UD = await JD.blob(),
+           xD = new DataView(await UD.slice(0, 4).arrayBuffer()).getUint32(0, !0),
+           dD = JSON.parse(await UD.slice(4, 4 + xD).text());
+         let uD = 4 + xD;
+         const pD = DD => {
+             const JD = new Map;
+             for (const [FD, kD] of DD) JD.set(FD, {
+               start: uD,
+               end: uD + kD
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L90-L236` → after: `L46-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L46-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/347.js#L46-L55) · [Before (L90-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/347.js#L90-L236)

```diff
-     function vO(OO) {
-       var yO;
-       const {
-         t: EO
-       } = (0, hO.B)(), {
-         pages: zO,
-         landing: nO
-       } = OO, dO = (0, kO.useRef)(null), BO = (0, kO.useRef)(null), HO = (0, kO.useRef)(null), VO = (0, kO.useRef)(new Map), [tO, DO] = (0, kO.useState)(null), UO = (0, kO.useRef)(tO), RO = (0, kO.useRef)(0), [vO, JO] = (0, kO.useState)(zO[0]), pO = null !== tO && void 0 !== tO ? … [truncated]
-         const yO = (0, KO.c)((0, KO.g)(OO.manage.state.rules, (OO => OO.value)));
-         return Math.max(1, Math.ceil(yO.length / fO))
-       })), oO = jO.flatMap((OO => "rules" === OO ? Array(sO).fill(OO) : [OO])), iO = (0, bO.e)(1, oO.length), lO = oO.slice(0, iO), TO = new Set(lO), uO = iO < oO.length, qO = uO ? lO.filter((OO => "rules" === OO)).length * fO : 1 / 0, xO = (0, kO.useRef)(OO.focusRequest);
-       xO.current = OO.focusRequest;
-       const NO = OO => {
-           UO.current = OO, DO(OO)
-         },
-         IO = () => {
- ... (131 more removed lines; see GitHub link above)
+     function pD(DD, JD, FD) {
+       if (null === FD) return null;
+       const UD = `${DD}/${JD}`;
+       if (null === kD || null === sD) return dD.add(UD), FD;
+       const uD = xD.get(UD);
+       if (void 0 !== uD) return uD;
+       const pD = sD[DD].get(JD);
+       if (void 0 === pD || dD.has(UD)) return FD;
+       const zD = URL.createObjectURL(kD.slice(pD.start, pD.end, "image/png"));
+       return xD.set(UD, zD), zD
```

#### 6. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L239-L243` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/347.js#L58-L59) · [Before (L239-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/347.js#L239-L243)

```diff
-     function JO(OO) {
-       return void 0 === (null === OO || void 0 === OO ? void 0 : OO.page) ? null : {
-         page: OO.page,
-         seq: OO.seq
-       }
+     function zD(DD, JD) {
+       return pD("blocks", DD, JD)
```
