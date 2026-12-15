# Changed — Bundle Modifications Report (Part 016 / 080)

- **Updated at**: `2026-12-16T01:15 JST`
- **Part**: `16 / 80` (**310** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 015](part-015.md) · [Part 017 →](part-017.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/326.js` (wzxp2c.0107583b → f5x29.8b65fa83 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/326.js` (61 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea)

#### 31. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L516-L529` → after: `L346-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L346-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L346-L374) · [Before (L516-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L516-L529)

```diff
-     function Io(pp) {
-       return void 0 !== pp && 2 === pp.registrationStatus
-     }
-     async function bo(pp) {
-       let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       const gp = pp;
-       await async function(pp) {
-         const {
-           registrationPromise: op
-         } = await Zo(pp);
-         op && await op
-       }(gp);
-       return (await ao(gp, op)).token
-     }
+     function eD() {
+       const DD = (0, kD.useContext)(tD),
+         {
+           gameState: JD
+         } = (0, uD.p)(["gameState"]),
+         {
+           hasRecord: FD
+         } = pD();
+       return null !== DD && void 0 !== DD ? DD : "inGame" === JD && FD
+     }
+   },
+   44647: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => jD,
+       e: () => hD,
+       i: () => SD,
+ ... (13 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L531-L534` → after: `L376-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L376-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L376-L387) · [Before (L531-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L531-L534)

```diff
-     function jo(pp) {
-       return kp.create("missing-app-config-values", {
-         valueName: pp
-       })
+     function jD(DD, JD) {
+       const FD = DD - JD;
+       return FD <= 0 ? null : FD >= zD ? {
+         unit: "days",
+         count: Math.floor(FD / zD)
+       } : FD >= pD ? {
+         unit: "hours",
+         count: Math.floor(FD / pD)
+       } : {
+         unit: "minutes",
+         count: Math.max(1, Math.floor(FD / uD))
+       }
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L595-L601` → after: `L391-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L391-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L391-L394) · [Before (L595-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L595-L601)

```diff
-       if (!pp.startsWith(ro)) {
-         const op = So.create("invalid-gtag-resource", {
-           gtagURL: pp
-         });
-         return Vo.warn(op.message), ""
-       }
-       return pp
+       let {
+         retiresAt: JD
+       } = DD;
+       return void 0 === JD ? null : Date.parse(JD)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L605` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L398) · [Before (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L605)

```diff
-       return Promise.all(pp.map((pp => pp.catch((pp => pp)))))
+       return DD.hidesCountdown ? null : tD(DD)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L609-L617` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L402) · [Before (L609-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L609-L617)

```diff
-       const gp = function(pp, op) {
-           let gp;
-           return window.trustedTypes && (gp = window.trustedTypes.createPolicy(pp, op)), gp
-         }("firebase-js-sdk-policy", {
-           createScriptURL: Ro
-         }),
-         Zp = document.createElement("script"),
-         Tp = `${ro}?l=${pp}&id=${op}`;
-       Zp.src = gp ? null === gp || void 0 === gp ? void 0 : gp.createScriptURL(Tp) : Tp, Zp.async = !0, document.head.appendChild(Zp)
+       return (0, sD.Z)(DD, JD) ? null : eD(DD)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L620-L675` → after: `L405-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L405-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L405-L409) · [Before (L620-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L620-L675)

```diff
-     function yo(pp, op, gp, Zp) {
-       return async function(Tp) {
-         try {
-           for (var zp = arguments.length, Op = new Array(zp > 1 ? zp - 1 : 0), Dp = 1; Dp < zp; Dp++) Op[Dp - 1] = arguments[Dp];
-           if ("event" === Tp) {
-             const [Zp, Tp] = Op;
-             await async function(pp, op, gp, Zp, Tp) {
-               try {
-                 let zp = [];
-                 if (Tp && Tp.send_to) {
-                   let pp = Tp.send_to;
-                   Array.isArray(pp) || (pp = [pp]);
-                   const Zp = await Fo(gp);
-                   for (const gp of pp) {
-                     const pp = Zp.find((pp => pp.measurementId === gp)),
-                       Tp = pp && op[pp.appId];
- ... (40 more removed lines; see GitHub link above)
+     function hD(DD, JD) {
+       let FD = null;
+       for (const kD of DD.tiers) {
+         const DD = null === kD.unlockedAt ? yD(kD.definition, JD) : null;
+         null !== DD && (null === FD || DD < FD) && (FD = DD)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L696-L699` → after: `L415-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L415-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L415-L419) · [Before (L696-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L696-L699)

```diff
-       return new Headers({
-         Accept: "application/json",
-         "x-goog-api-key": pp
-       })
+       const JD = Object.values(DD.achievements).map((DD => {
+         var JD;
+         return null !== (JD = eD(DD)) && void 0 !== JD ? JD : Number.NaN
+       }));
+       return JD.length > 0 && !Number.isNaN(JD[0]) && JD.every((DD => DD === JD[0])) ? JD[0] : null
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L701-L728` → after: `L421-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L421-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L421-L425) · [Before (L701-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L701-L728)

```diff
-     async function Lo(pp) {
-       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : so,
-         gp = arguments.length > 2 ? arguments[2] : void 0;
-       const {
-         appId: Zp,
-         apiKey: Tp,
-         measurementId: zp
-       } = pp.options;
-       if (!Zp) throw So.create("no-app-id");
-       if (!Tp) {
-         if (zp) return {
-           measurementId: zp,
-           appId: Zp
-         };
-         throw So.create("no-api-key")
-       }
- ... (12 more removed lines; see GitHub link above)
+ 
+     function GD(DD) {
+       if (void 0 === DD.retiresAt) return null;
+       const JD = void 0 === DD.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(DD.addedAt);
+       return Math.max(JD, Date.parse(DD.retiresAt) - zD)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L730` → after: `L427-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L427-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L427-L428) · [Before (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L730)

```diff
-     async function ko(pp, op, gp) {
+ 
+     function BD(DD, JD, FD, kD) {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L732-L738` → after: `L430-L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L430-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L430-L431) · [Before (L732-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L732-L738)

```diff
-         throttleEndTimeMillis: Zp,
-         backoffCount: Tp
-       } = op, Op = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : so;
-       var Dp;
-       const {
-         appId: ap,
-         measurementId: Bp
+         definition: UD,
+         unlockedAt: dD
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L740-L803` → after: `L433-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L433-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L433-L440) · [Before (L740-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L740-L803)

```diff
-       try {
-         await
-         function(pp, op) {
-           return new Promise(((gp, Zp) => {
-             const Tp = Math.max(op - Date.now(), 0),
-               zp = setTimeout(gp, Tp);
-             pp.addEventListener((() => {
-               clearTimeout(zp), Zp(So.create("fetch-throttle", {
-                 throttleEndTimeMillis: op
-               }))
-             }))
-           }))
-         }(gp, Zp)
-       } catch (Ip) {
-         if (Bp) return Vo.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${Bp} provided in the "measurementId" field in the local Firebase config. [${null===Ip||void 0===Ip?void 0:Ip.message}]`), {
-           appId: ap,
- ... (48 more removed lines; see GitHub link above)
+       const uD = null === dD ? yD(UD, kD) : null,
+         pD = null === uD ? null : jD(uD, kD);
+       if (null !== pD) return (0, xD.n)(DD, JD, pD);
+       if (!(0, sD.Z)(UD, kD)) return null;
+       const zD = GD(UD);
+       return null === zD ? DD("achievements:limitedTime") : DD("achievements:limitedTimeOn", {
+         date: (0, xD.f)(JD, zD)
+       })
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L805-L813` → after: `L442-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L442-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L442-L460) · [Before (L805-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L805-L813)

```diff
-     class Mo {
-       constructor() {
-         this.listeners = []
-       }
-       addEventListener(pp) {
-         this.listeners.push(pp)
-       }
-       abort() {
-         this.listeners.forEach((pp => pp()))
+ 
+     function LD(DD, JD, FD) {
+       const kD = Object.keys(JD.achievements).filter((DD => (0, sD.Z)(JD.achievements[DD], FD))).map((FD => (0, dD.k)(DD, JD, FD))).filter((DD => null !== DD.unlockedAt)),
+         xD = Object.keys(JD.counters).map((DD => ({
+           counter: DD,
+           ids: (0, sD.J)(JD, DD)
+         })));
+       return (0, UD.g)(kD, xD)
+     }
+ 
+     function SD(DD, JD) {
+       const FD = [],
+         kD = [];
+       for (const sD of DD.shown.sets) {
+         const xD = LD(DD, sD, JD);
+         0 !== xD.length && ((0, UD.E)(sD, JD) ? FD.push(...xD) : kD.push({
+ ... (3 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L819-L820` → after: `L469-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L469-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L469-L507) · [Before (L819-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L819-L820)

```diff
-       Xo = pp
-     }
+       const [JD, FD] = (0, kD.useState)(Date.now);
+       let UD = Number.POSITIVE_INFINITY;
+       for (const kD of DD)
+         for (const DD of Object.values(kD.achievements)) {
+           const FD = (0, sD.Z)(DD, JD) ? null : tD(DD);
+           UD = Math.min(UD, null !== FD && void 0 !== FD ? FD : Number.POSITIVE_INFINITY)
+         }
+       return (0, kD.useEffect)((() => {
+         if (UD === Number.POSITIVE_INFINITY) return;
+         const DD = setTimeout((() => {
+           FD(Date.now())
+         }), Math.min(uD, UD - JD));
+         return () => {
+           clearTimeout(DD)
+         }
+       }), [JD, UD]), JD
+ ... (23 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L823` → after: `L510-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L510-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L510-L521) · [Before (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L823)

```diff
-       no = pp
+       let JD = zD.get(DD);
+       if (!JD) {
+         JD = new Map;
+         for (const FD of (0, sD.P)(DD)) FD.ids.forEach(((DD, kD) => {
+           JD.set(DD, {
+             index: kD + 1,
+             count: FD.ids.length
+           })
+         }));
+         zD.set(DD, JD)
+       }
+       return JD
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L825` → after: `L523-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L523-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L523-L524) · [Before (L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L825)

```diff
-     async function co(pp, op, gp, Zp, Tp, Op, Dp) {
+ 
+     function tD(DD, JD) {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L827-L859` → after: `L526-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L526-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L526-L527) · [Before (L827-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L827-L859)

```diff
-       const Bp = Lo(pp);
-       Bp.then((op => {
-         gp[op.measurementId] = op.appId, pp.options.measurementId && op.measurementId !== pp.options.measurementId && Vo.warn(`The measurement ID in the local Firebase config (${pp.options.measurementId}) does not match the measurement ID fetched from the server (${op.measurement … [truncated]
-       })).catch((pp => Vo.error(pp))), op.push(Bp);
-       const Ip = async function() {
-         if (!(0, zp.V)()) return Vo.warn(So.create("indexeddb-unavailable", {
-           errorInfo: "IndexedDB is not available in this environment."
-         }).message), !1;
-         try {
-           await (0, zp.ib)()
-         } catch (pp) {
-           return Vo.warn(So.create("indexeddb-unavailable", {
-             errorInfo: null === pp || void 0 === pp ? void 0 : pp.toString()
-           }).message), !1
-         }
-         return !0
- ... (17 more removed lines; see GitHub link above)
+       const kD = null === (FD = JD.progress) || void 0 === FD ? void 0 : FD.counter;
+       return DD.scope === sD.W && void 0 !== kD && sD.A.includes(kD)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L868-L870` → after: `L530-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L530-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L530-L564) · [Before (L868-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L868-L870)

```diff
-     function ho(pp) {
-       if (Eo) throw So.create("already-initialized");
-       pp.dataLayerName && (xo = pp.dataLayerName), pp.gtagName && (Qo = pp.gtagName)
+     function eD(DD, JD, FD) {
+       var dD, uD, pD, zD;
+       const eD = JD.achievements[FD],
+         yD = (0, UD.f)(JD.scope, FD),
+         hD = Object.hasOwn(DD.unlocks, yD) ? DD.unlocks[yD] : null,
+         rD = null !== hD && !Object.hasOwn(DD.claims, yD),
+         GD = null !== (dD = null === (uD = eD.progress) || void 0 === uD ? void 0 : uD.target) && void 0 !== dD ? dD : 0,
+         BD = eD.progress && (0, UD.f)(JD.scope, eD.progress.counter),
+         LD = BD && Object.hasOwn(DD.counters, BD) ? DD.counters[BD] : 0,
+         SD = void 0 !== DD.otherPlayer,
+         fD = !SD && null === hD && void 0 !== eD.progress && GD > 1;
+       return {
+         key: yD,
+         scope: JD.scope,
+         id: FD,
+         definition: eD,
+ ... (19 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L874-L881` → after: `L568-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L568-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L568-L589) · [Before (L874-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L874-L881)

```diff
-       ! function() {
-         const pp = [];
-         if ((0, zp.M)() && pp.push("This is a browser extension environment."), (0, zp.j)() || pp.push("Cookies are not available."), pp.length > 0) {
-           const op = pp.map(((pp, op) => `(${op+1}) ${pp}`)).join(" "),
-             gp = So.create("invalid-analytics-context", {
-               errorInfo: op
-             });
-           Vo.warn(gp.message)
+       var sD, UD;
+       const pD = (0, kD.e)();
+       for (const kD of JD.achUnlocked) pD[kD] = 0;
+       return {
+         hasRecord: !0,
+         releasedScopes: FD,
+         shown: (0, dD.d)(xD.f, FD).shown,
+         scopes: [],
+         rewardScopes: [],
+         unlocks: pD,
+         claims: pD,
+         counters: (0, kD.e)(),
+         xp: null !== (sD = DD.achXp) && void 0 !== sD ? sD : 0,
+         level: (0, uD.j)(null !== (UD = DD.achXp) && void 0 !== UD ? UD : 0),
+         unclaimed: [],
+         claimable: [],
+ ... (6 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L917-L921` → after: `L594-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L594-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L594-L596) · [Before (L917-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L917-L921)

```diff
-     function eo() {
-       let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Zp.K)();
-       pp = (0, zp.G)(pp);
-       const op = (0, Zp.y)(pp, Uo);
-       return op.isInitialized() ? op.getImmediate() : fo(pp)
+     function hD(DD, JD) {
+       var FD, sD, UD;
+       return null !== (FD = (0, kD.b)(null !== (sD = null === (UD = DD.otherPlayer) || void 0 === UD ? void 0 : UD.secrets) && void 0 !== sD ? sD : {}, JD)) && void 0 !== FD ? FD : 0
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L925-L930` → after: `L600-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L600-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L600-L606) · [Before (L925-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L925-L930)

```diff
-       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const gp = (0, Zp.y)(pp, Uo);
-       if (gp.isInitialized()) {
-         const pp = gp.getImmediate();
-         if ((0, zp.v)(op, gp.getOptions())) return pp;
-         throw So.create("already-initialized")
+       const JD = new Map;
+       for (const {
+           definition: kD
+         }
+         of DD) {
+         var FD;
+         if (kD.hint) JD.set(kD.hint, (null !== (FD = JD.get(kD.hint)) && void 0 !== FD ? FD : 0) + 1)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L932-L934` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L608) · [Before (L932-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L932-L934)

```diff
-       return gp.initialize({
-         options: op
-       })
+       return [...JD]
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L936-L944` → after: `L610-L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L610-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L610-L614) · [Before (L936-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L936-L944)

```diff
-     async function Ko() {
-       if ((0, zp.M)()) return !1;
-       if (!(0, zp.j)()) return !1;
-       if (!(0, zp.V)()) return !1;
-       try {
-         return await (0, zp.ib)()
-       } catch (pp) {
-         return !1
-       }
+ 
+     function GD(DD, JD) {
+       const FD = (0, UD.j)(JD),
+         kD = FD && DD.shown.getAchievementSet(FD.scope);
+       return kD && Object.hasOwn(kD.achievements, FD.name) ? eD(DD, kD, FD.name) : null
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L947-L956` → after: `L617-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L617-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L617-L618) · [Before (L947-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L947-L956)

```diff
-     function No(pp, op, gp) {
-       pp = (0, zp.G)(pp), async function(pp, op, gp, Zp) {
-         if (Zp && Zp.global) return pp("set", {
-           screen_name: gp
-         }), Promise.resolve();
-         pp("config", await op, {
-           update: !0,
-           screen_name: gp
-         })
-       }(Yo, wo[pp.app.options.appId], op, gp).catch((pp => Vo.error(pp)))
+     function BD(DD, JD) {
+       return (0, pD.e)(JD) || Object.hasOwn(DD.unlocks, JD)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L958-L966` → after: `L620-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L620-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L620-L623) · [Before (L958-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L958-L966)

```diff
-     async function pg(pp) {
-       return pp = (0, zp.G)(pp), async function(pp, op) {
-         const gp = await op;
-         return new Promise(((op, Zp) => {
-           pp("get", gp, "client_id", (pp => {
-             pp || Zp(So.create("no-client-id")), op(pp)
-           }))
-         }))
-       }(Yo, wo[pp.app.options.appId])
+ 
+     function LD(DD, JD) {
+       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
+       return Object.keys(JD.achievements).map((FD => eD(DD, JD, FD))).filter((JD => BD(DD, JD.key) && (!(0, sD.Z)(JD.definition, FD) || null !== JD.unlockedAt)))
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L969-L978` → after: `L626-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L626-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L626-L651) · [Before (L969-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L969-L978)

```diff
-     function og(pp, op, gp) {
-       pp = (0, zp.G)(pp), async function(pp, op, gp, Zp) {
-         if (Zp && Zp.global) return pp("set", {
-           user_id: gp
-         }), Promise.resolve();
-         pp("config", await op, {
-           update: !0,
-           user_id: gp
-         })
-       }(Yo, wo[pp.app.options.appId], op, gp).catch((pp => Vo.error(pp)))
+     function SD(DD, JD) {
+       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
+         kD = 0,
+         xD = 0,
+         dD = 0;
+       const uD = [];
+       for (const pD of (0, sD.S)(JD, FD)) {
+         const FD = (0, UD.f)(JD.scope, pD);
+         if (!BD(DD, FD)) continue;
+         uD.push(pD);
+         const zD = (0, sD.Q)(JD.achievements[pD]);
+         dD += zD, Object.hasOwn(DD.unlocks, FD) && (kD++, xD += Object.hasOwn(DD.claims, FD) ? zD : 0)
+       }
+       return kD = Math.min(uD.length, kD + hD(DD, JD.scope)), {
+         scope: JD.scope,
+         unlocked: kD,
+ ... (10 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L981-L992` → after: `L654-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L654-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L654-L659) · [Before (L981-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L981-L992)

```diff
-     function gg(pp, op, gp) {
-       pp = (0, zp.G)(pp), async function(pp, op, gp, Zp) {
-         if (Zp && Zp.global) {
-           const op = {};
-           for (const pp of Object.keys(gp)) op[`user_properties.${pp}`] = gp[pp];
-           return pp("set", op), Promise.resolve()
-         }
-         pp("config", await op, {
-           update: !0,
-           user_properties: gp
-         })
-       }(Yo, wo[pp.app.options.appId], op, gp).catch((pp => Vo.error(pp)))
+     function fD(DD) {
+       return null === DD.progress ? 0 : DD.progress.value / DD.progress.target
+     }
+ 
+     function nD(DD) {
+       return null === DD.unlockedAt && !DD.hidden && !(0, sD.Z)(DD.definition) && null !== DD.progress && DD.progress.value > 0
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L996-L999` → after: `L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L663) · [Before (L996-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L996-L999)

```diff
-       pp = (0, zp.G)(pp), async function(pp, op) {
-         const gp = await pp;
-         window[`ga-disable-${gp}`] = !op
-       }(wo[pp.app.options.appId], op).catch((pp => Vo.error(pp)))
+       return fD(JD) - fD(DD) || DD.xp - JD.xp
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1003` → after: `L674-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L674-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L674-L678) · [Before (L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L1003)

```diff
-       Yo ? Yo("set", pp) : Wo(pp)
+       let JD = DD,
+         FD = "";
+       for (const [kD, sD] of ID)
+         for (; JD >= kD;) FD += sD, JD -= kD;
+       return FD
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1006-L1015` → after: `L691-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L691-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L691-L692) · [Before (L1006-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L1006-L1015)

```diff
-     function zg(pp, op, gp, Zp) {
-       pp = (0, zp.G)(pp), async function(pp, op, gp, Zp, Tp) {
-         if (Tp && Tp.global) pp("event", gp, Zp);
-         else {
-           const Tp = await op;
-           pp("event", gp, Object.assign(Object.assign({}, Zp), {
-             send_to: Tp
-           }))
-         }
-       }(Yo, wo[pp.app.options.appId], op, gp, Zp).catch((pp => Vo.error(pp)))
+     function xD(DD) {
+       return "object" === typeof DD && null !== DD && !Array.isArray(DD)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1019` → after: `L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L696) · [Before (L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L1019)

```diff
-       Yo ? Yo("consent", "update", pp) : mo(pp)
+       return xD(DD) && UD.includes(DD.achKind) ? DD : (console.warn("Ignored a malformed achievements message"), null)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1021-L1040` → after: `L698-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L698-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L698-L699) · [Before (L1021-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L1021-L1040)

```diff
-     const Dg = "@firebase/analytics",
-       ag = "0.10.0";
-     (0, Zp.B)(new Op.g(Uo, ((pp, op) => {
-       let {
-         options: gp
-       } = op;
-       return to(pp.getProvider("app").getImmediate(), pp.getProvider("installations-internal").getImmediate(), gp)
-     }), "PUBLIC")), (0, Zp.B)(new Op.g("analytics-internal", (function(pp) {
-       try {
-         const op = pp.getProvider(Uo).getImmediate();
-         return {
-           logEvent: (pp, gp, Zp) => zg(op, pp, gp, Zp)
-         }
-       } catch (op) {
-         throw So.create("interop-component-reg-failed", {
-           reason: op
- ... (4 more removed lines; see GitHub link above)
+   },
+   44679: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/327.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/327.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L5-L4026` → after: `L4-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L4-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/327.js#L4-L62) · [Before (L5-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/327.js#L5-L4026)

```diff
-     42859: (pp, op, gp) => {
-         gp.r(op), gp.d(op, {
-           ActionCodeOperation: () => bp,
-           ActionCodeURL: () => pg,
-           AuthCredential: () => Ho,
-           AuthErrorCodes: () => Up,
-           EmailAuthCredential: () => to,
-           EmailAuthProvider: () => gg,
-           FacebookAuthProvider: () => Og,
-           FactorId: () => ap,
-           GithubAuthProvider: () => ag,
-           GoogleAuthProvider: () => Dg,
-           OAuthCredential: () => fo,
-           OAuthProvider: () => zg,
-           OperationType: () => lp,
-           PhoneAuthCredential: () => No,
- ... (4006 more removed lines; see GitHub link above)
+   42478: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       default: () => rD
+     });
+     FD(42475);
+     var kD = FD(66),
+       sD = FD(1976),
+       UD = FD(1447),
+       xD = FD(1748),
+       dD = FD(1442),
+       uD = FD(7034),
+       pD = FD(1942),
+       zD = FD(1530);
+     let jD;
+ 
+     function tD() {
+ ... (43 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/328.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/328.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L4-L21` → after: `L4-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L4-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/328.js#L4-L374) · [Before (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/328.js#L4-L21)

```diff
-   42866: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       VenatusHashedEmailId: () => lp,
-       hashEmailForVenatus: () => Ip,
-       normaliseEmailForVenatus: () => Bp,
-       startVenatusHashedEmailId: () => bp
-     });
-     var Zp = gp(1135),
-       Tp = gp(1235),
-       zp = gp(1803),
-       Op = gp(5979),
-       Dp = gp(20),
-       ap = gp(1446);
- 
-     function Bp(pp) {
-       const op = pp.trim().toLowerCase(),
- ... (2 more removed lines; see GitHub link above)
+   42601: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => pD
+     });
+     var kD = FD(7014);
+     const sD = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];
+ 
+     function UD(DD) {
+       return new Promise(((JD, FD) => {
+         DD.onsuccess = () => {
+           JD(DD.result)
+         }, DD.onerror = () => {
+           FD(DD.error)
+         }
+       }))
+     }
+ ... (355 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L24-L25` → after: `L377-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L377-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/328.js#L377-L385) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/328.js#L24-L25)

```diff
-       const op = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(Bp(pp)));
-       return (0, Op.d)(new Uint8Array(op))
+       var JD, FD;
+       if (DD.ok) return null;
+       let kD;
+       try {
+         kD = await DD.text()
+       } catch (sD) {
+         return console.warn("Session replay couldn't read storage's error answer", sD), null
+       }
+       return null !== (JD = null === (FD = /<Code>([^<]+)<\/Code>/.exec(kD)) || void 0 === FD ? void 0 : FD[1]) && void 0 !== JD ? JD : null
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L28-L42` → after: `L388-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L388-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/328.js#L388-L488) · [Before (L28-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/328.js#L28-L42)

```diff
-       constructor(pp, op, gp) {
-         this.firebaseSdk = pp, this.setHashedEmail = op, this.clearHashedEmail = gp, this.sentHash = null, this.latestUpdate = 0
-       }
-       async onLogin(pp) {
-         const op = ++this.latestUpdate,
-           gp = (0, Zp.e)(Tp.n, pp) ? await this.emailOf(pp) : null,
-           zp = null === gp ? null : await Ip(gp);
-         op === this.latestUpdate && zp !== this.sentHash && (this.sentHash = zp, null === zp ? this.clearHashedEmail() : this.setHashedEmail(zp))
-       }
-       async emailOf(pp) {
-         var op, gp;
-         const Zp = null !== (op = await (null === (gp = await this.firebaseSdk()) || void 0 === gp ? void 0 : gp.getCurrentUserEmail(pp))) && void 0 !== op ? op : null;
-         return null === Zp && console.warn(`AD: The ${pp} login has no email to hash for Venatus`), Zp
-       }
-     }
+       constructor(DD) {
+         var JD;
+         let FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         this.segmentUploadUrl = DD, this.deadline = void 0, this.relay = void 0, this.deadline = FD.deadline, this.relay = null !== (JD = FD.relay) && void 0 !== JD ? JD : null
+       }
+       requestPutUrl(DD) {
+         return this.presign(DD)
+       }
+       requestPostTargets(DD) {
+         return this.presign(DD)
+       }
+       async presign(DD) {
+         const JD = await fetch(this.segmentUploadUrl, {
+           method: "POST",
+           headers: {
+             "Content-Type": "application/json"
+ ... (85 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L45-L57` → after: `L491-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L491-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/328.js#L491-L723) · [Before (L45-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/328.js#L45-L57)

```diff
-       const pp = new lp((() => zp.bloxdSdkManager.firebase()), (pp => {
-           window.__VM.push(((op, gp) => {
-             gp.Instances.userIdentityManager.setUserHashedUserEmail(pp), console.log("AD: Gave Venatus the hashed email ID", pp)
-           }))
-         }), (() => {
-           window.__VM.push(((pp, op) => {
-             op.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
-           }))
-         })),
-         op = op => {
-           pp.onLogin(op.type).catch((pp => {
-             console.error("AD: Failed to give Venatus the hashed email ID:", pp)
-           }))
+       return sD()('(()=>{var DD={13:(DD,JD,FD)=>{function kD(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function sD(DD){return DD instanceof Uint8Array&&(!kD()||!Buffer.isBuffer(DD))}function UD(DD){return DD  … [truncated]
+     }
+     class xD {
+       constructor() {
+         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
+         this.quietMs = DD, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
+       }
+       pack(DD) {
+         return new Promise(((JD, FD) => {
+           var kD;
+           const sD = null !== (kD = this.worker) && void 0 !== kD ? kD : this.start();
+           if (null === sD) return void FD(this.failure);
+           const UD = this.nextId++;
+           this.waiting.set(UD, {
+             resolve: JD,
+             reject: FD
+ ... (217 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L59-L61` → after: `L725-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L725-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/328.js#L725-L821) · [Before (L59-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/328.js#L59-L61)

```diff
-         gp = ap.userContextManager.peekCurrentUserContext();
-       null !== gp && op(gp), Dp.e.subscribe("userContextUpdated", op)
-     }
+         creatorGrants: []
+       }), zD = (0, kD.f)(JSON.stringify(pD())), jD = [];
+       let tD = {
+           request: pD(),
+           items: []
+         },
+         eD = zD;
+       const yD = (DD, JD) => {
+           var FD;
+           return "domSegments" === JD ? null !== (FD = DD.manifest.domSegments) && void 0 !== FD ? FD : [] : "creatorGrants" === JD ? DD.creatorGrants : DD.manifest[JD]
+         },
+         hD = (DD, JD, FD) => FD + (DD.length > 0 ? 1 : "domSegments" === JD.list ? xD : 0);
+       for (const sD of JD) {
+         const DD = (0, kD.f)(JSON.stringify(sD.value));
+         let JD = yD(tD.request, sD.list);
+         tD.items.length > 0 && (eD + hD(JD, sD, DD) > FD || JD.length >= UD) && (jD.push(tD), tD = {
+ ... (81 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/329.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/329.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe)

#### 1. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L4)

```diff
-   42882: (pp, op, gp) => {
+   43995: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L16-L25` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L8) · [Before (L16-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L16-L25)

```diff
-       Db: () => Tp,
-       Dc: () => To,
-       Dd: () => to,
-       Eb: () => Up,
-       Ec: () => jo,
-       Fd: () => Pp,
-       Fe: () => pZ,
-       G: () => zo,
-       Gf: () => Ag,
-       Hc: () => yp,
+       F: () => ED,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L42-L51` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L12) · [Before (L42-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L42-L51)

```diff
-       Nc: () => Ap,
-       Od: () => oo,
-       Oe: () => Xg,
-       Pb: () => kp,
-       Pd: () => po,
-       Q: () => Qo,
-       Qc: () => Vp,
-       Qf: () => Pg,
-       Rd: () => Yp,
-       Re: () => Qg,
+       P: () => ND,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L53-L90` → after: `L14-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L14-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L14-L18) · [Before (L53-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L53-L90)

```diff
-       Sc: () => Zp,
-       Tb: () => Np,
-       Tc: () => Fp,
-       Td: () => vp,
-       Uf: () => Hg,
-       Vb: () => Kp,
-       Ve: () => xg,
-       W: () => xp,
-       We: () => Yg,
-       Wf: () => Sg,
-       Xb: () => go,
-       Xc: () => Do,
-       Xd: () => lp,
-       Y: () => IZ,
-       Ye: () => BZ,
-       Yf: () => rg,
- ... (22 more removed lines; see GitHub link above)
+       T: () => TD,
+       X: () => OD,
+       _: () => lD,
+       ab: () => KD,
+       e: () => QD,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L116-L143` → after: `L23-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L23-L25) · [Before (L116-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L116-L143)

```diff
-       pc: () => dp,
-       pd: () => np,
-       qb: () => wp,
-       qc: () => bo,
-       qd: () => Wp,
-       qg: () => Ug,
-       rc: () => Bp,
-       rd: () => mp,
-       rf: () => gZ,
-       sc: () => ho,
-       sd: () => io,
-       se: () => fg,
-       t: () => Dp,
-       td: () => ap,
-       u: () => xo,
-       ub: () => zg,
- ... (12 more removed lines; see GitHub link above)
+       r: () => aD,
+       v: () => ZD,
+       w: () => HD
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L145-L801` → after: `L27-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L27-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L27-L65) · [Before (L145-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L145-L801)

```diff
-     const Zp = -2147483648,
-       Tp = 12,
-       zp = 12,
-       Op = 4095,
-       Dp = {
-         Lifeform: 1,
-         Throwable: 2,
-         Mesh: 3,
-         Audio: 4,
-         Item: 5
-       },
-       ap = {
-         Alive: 1,
-         Crouching: 2,
-         OnGround: 4,
-         InFluid: 8,
- ... (641 more removed lines; see GitHub link above)
+     var kD = FD(1812),
+       sD = FD(22),
+       UD = FD(1564),
+       xD = FD(4121),
+       dD = FD(7563),
+       uD = FD(7532),
+       pD = FD(6197);
+     let zD, jD = !1,
+       tD = !1,
+       eD = !1,
+       yD = !1;
+     const hD = 1300,
+       rD = 3e3;
+     let GD = 0,
+       BD = !1,
+       LD = !1,
+ ... (23 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L803-L857` → after: `L67-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L67-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L67-L72) · [Before (L803-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L803-L857)

```diff
-     function lg(pp, op, gp, Zp, Tp) {
-       var zp, Op, Dp, ap, Bp, Ip, lp, bp, jp, qp, Cp, ip, Up, rp, dp, Vp, vp, Sp, Rp, Fp, Ap, yp, sp, Jp, Lp;
-       switch (pp) {
-         case 32:
-           return 4 === Zp && (null === (zp = Tp.tickEnd) || void 0 === zp || zp.call(Tp, Vo.Ll(op, gp)), !0);
-         case 33:
-           return 12 === Zp && (null === (Op = Tp.entitySpawned) || void 0 === Op || Op.call(Tp, vo.serverId(op, gp), vo.index(op, gp), vo.kind(op, gp)), !0);
-         case 34:
-           return 12 === Zp && (null === (Dp = Tp.entityDespawned) || void 0 === Dp || Dp.call(Tp, vo.serverId(op, gp), vo.index(op, gp), vo.kind(op, gp)), !0);
-         case 39:
-           return !(Zp < 20) && (null === (ap = Tp.changeBlockFail) || void 0 === ap || ap.call(Tp, So.pos(op, gp, 0), So.pos(op, gp, 1), So.pos(op, gp, 2), So.actual(op, gp), So.dataLen(op, gp), gp + 20, Zp - 20), !0);
-         case 46:
-           return 0 === Zp && (null === (Bp = Tp.changeBlockFailEnd) || void 0 === Bp || Bp.call(Tp), !0);
-         case 48:
-           return 20 === Zp && (null === (Ip = Tp.inventoryEvent) || void 0 === Ip || Ip.call(Tp, Ro.what(op, gp), Ro.value(op, gp), Ro.pos(op, gp, 0), Ro.pos(op, gp, 1), Ro.pos(op, gp, 2), Ro.block(op, gp)), !0);
-         case 49:
- ... (39 more removed lines; see GitHub link above)
+     function iD(DD) {
+       let JD = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+       if (DD !== ID) {
+         ID = DD;
+         for (const DD of [...CD]) DD(ID);
+         JD && lD()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L917` → after: `L77-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L77-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L77-L79) · [Before (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L917)

```diff
-       return jg.buffer !== pp.buffer && (jg = new Uint8Array(pp.buffer)), jg
+       return CD.add(DD), () => {
+         CD.delete(DD)
+       }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L920-L923` → after: `L82-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L82-L83) · [Before (L920-L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L920-L923)

```diff
-     function Cg(pp, op, gp) {
-       const Zp = pp.vl(66, op, 4);
-       if (Zp < 0) return !1;
-       return pp.view.setUint8(Zp + 0, gp), !0
+     function KD() {
+       (0, dD.h)(xD.w.Menu, (0, UD.B)() ? 0 : xD.w.Menu)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L926-L929` → after: `L86-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L86-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L86-L87) · [Before (L926-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L926-L929)

```diff
-     function ig(pp, op, gp) {
-       const Zp = pp.vl(67, op, 4);
-       if (Zp < 0) return !1;
-       return pp.view.setUint32(Zp + 0, gp, !0), !0
+     function ED() {
+       LD = !1, SD = 0, KD(), lD()
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L932-L935` → after: `L90-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L90-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L90-L93) · [Before (L932-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L932-L935)

```diff
-     function Ug(pp, op, gp) {
-       const Zp = pp.vl(68, op, 4);
-       if (Zp < 0) return !1;
-       return pp.view.setUint8(Zp + 0, gp), !0
+     function YD(DD) {
+       return cD.add(DD), () => {
+         cD.delete(DD)
+       }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L938-L942` → after: `L96-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L96-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L96-L98) · [Before (L938-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L938-L942)

```diff
-     function rg(pp, op, gp, Zp) {
-       const Tp = pp.vl(69, op, 4 + Zp.length);
-       if (Tp < 0) return !1;
-       const zp = pp.view;
-       return zp.setUint8(Tp + 0, gp), qg(zp).set(Zp, zp.byteOffset + Tp + 4), !0
+     function MD(DD) {
+       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
+       tD = !1, DD !== jD && (jD = DD, yD = !1, clearTimeout(zD), eD = !jD && nD, jD ? (BD = !1, LD = !1, SD = 0) : TD() && !nD && (LD = !0), nD = !1, jD && !TD() && WD(), DJ(JD), eD && lD())
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L945-L949` → after: `L101-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L101-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L101-L102) · [Before (L945-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L945-L949)

```diff
-     function dg(pp, op, gp, Zp, Tp) {
-       const zp = pp.vl(128, op, 4 + Tp.length);
-       if (zp < 0) return !1;
-       const Op = pp.view;
-       return Op.setUint8(zp + 0, gp), Op.setUint16(zp + 2, Zp, !0), qg(Op).set(Tp, Op.byteOffset + zp + 4), !0
+     function ND(DD) {
+       qD = DD
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L952-L955` → after: `L105-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L105-L106) · [Before (L952-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L952-L955)

```diff
-     function Vg(pp, op, gp) {
-       const Zp = pp.vl(131, op, 4);
-       if (Zp < 0) return !1;
-       return pp.view.setInt32(Zp + 0, gp, !0), !0
+     function aD() {
+       return qD
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L958-L961` → after: `L109-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L109-L110) · [Before (L958-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L958-L961)

```diff
-     function vg(pp, op, gp) {
-       const Zp = pp.vl(132, op, 4);
-       if (Zp < 0) return !1;
-       return pp.view.setUint32(Zp + 0, gp, !0), !0
+     function RD(DD) {
+       DD !== BD && (BD = DD, DD || lD())
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L964-L967` → after: `L113-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L113-L114) · [Before (L964-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L964-L967)

```diff
-     function Sg(pp, op, gp) {
-       const Zp = pp.vl(133, op, 4);
-       if (Zp < 0) return !1;
-       return pp.view.setUint32(Zp + 0, gp, !0), !0
+     function HD() {
+       tD = !1, yD || !0 !== (0, pD.j)() || (yD = !0, clearTimeout(zD), zD = setTimeout(gD, hD))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L970-L973` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L117-L118) · [Before (L970-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L970-L973)

```diff
-     function Rg(pp, op, gp) {
-       const Zp = pp.vl(144, op, 4);
-       if (Zp < 0) return !1;
-       return pp.view.setUint8(Zp + 0, gp), !0
+     function oD() {
+       return (!tD || performance.now() - GD > rD) && (tD = (0, uD.I)().lockPointer(), GD = performance.now()), tD
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L976-L980` → after: `L121-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L121-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L121-L122) · [Before (L976-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L976-L980)

```diff
-     function Fg(pp, op, gp, Zp, Tp) {
-       const zp = pp.vl(145, op, 12);
-       if (zp < 0) return !1;
-       const Op = pp.view;
-       return Op.setInt32(zp + 0, gp, !0), Op.setInt32(zp + 4, Zp, !0), Op.setInt32(zp + 8, Tp, !0), !0
+     function gD() {
+       vD() && PD() && oD()
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L983-L987` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L125-L126) · [Before (L983-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L983-L987)

```diff
-     function Ag(pp, op, gp, Zp) {
-       const Tp = pp.vl(256, op, 4 + Zp.length);
-       if (Tp < 0) return !1;
-       const zp = pp.view;
-       return zp.setUint16(Tp + 0, gp, !0), qg(zp).set(Zp, zp.byteOffset + Tp + 4), !0
+     function vD() {
+       return TD() && !jD && !BD && !qD && !(0, kD.j)()
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L990-L993` → after: `L129-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L129-L130) · [Before (L990-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L990-L993)

```diff
-     function yg(pp, op, gp) {
-       const Zp = pp.vl(258, op, 4);
-       if (Zp < 0) return !1;
-       return pp.view.setUint8(Zp + 0, gp), !0
+     function PD() {
+       return eD && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, pD.e)()
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L996-L1003` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L133-L134) · [Before (L996-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L996-L1003)

```diff
-     function sg(pp, op, gp, Zp, Tp, zp, Op, Dp, ap) {
-       const Bp = pp.vl(320, op, 48 + ap.length);
-       if (Bp < 0) return !1;
-       const Ip = pp.view;
-       Ip.setUint32(Bp + 0, gp, !0), Ip.setUint16(Bp + 4, Zp, !0), Ip.setUint16(Bp + 6, Tp, !0), Ip.setUint32(Bp + 8, zp, !0);
-       for (let lp = 0; lp < 3; lp++) Ip.setFloat64(Bp + 12 + 8 * lp, Op[lp], !0);
-       for (let lp = 0; lp < 3; lp++) Ip.setFloat32(Bp + 36 + 4 * lp, Dp[lp], !0);
-       return qg(Ip).set(ap, Ip.byteOffset + Bp + 48), !0
+     function lD() {
+       TD() ? vD() && !LD && PD() && oD() : jD && !nD && WD()
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L1006-L1013` → after: `L137-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L137-L138) · [Before (L1006-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L1006-L1013)

```diff
-     function Jg(pp, op, gp, Zp, Tp, zp, Op, Dp, ap) {
-       const Bp = pp.vl(321, op, 48 + ap.length);
-       if (Bp < 0) return !1;
-       const Ip = pp.view;
-       Ip.setUint32(Bp + 0, gp, !0), Ip.setInt32(Bp + 4, Zp, !0), Ip.setUint16(Bp + 8, Tp, !0), Ip.setUint16(Bp + 10, zp, !0);
-       for (let lp = 0; lp < 3; lp++) Ip.setFloat64(Bp + 12 + 8 * lp, Op[lp], !0);
-       for (let lp = 0; lp < 3; lp++) Ip.setFloat32(Bp + 36 + 4 * lp, Dp[lp], !0);
-       return qg(Ip).set(ap, Ip.byteOffset + Bp + 48), !0
+     function OD() {
+       LD ? (0, pD.h)() ? wD() : SD = fD : lD()
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L1016-L1023` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L141-L142) · [Before (L1016-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L1016-L1023)

```diff
-     function Lg(pp, op, gp, Zp, Tp, zp, Op) {
-       const Dp = pp.vl(322, op, 44 + Op.length);
-       if (Dp < 0) return !1;
-       const ap = pp.view;
-       ap.setUint32(Dp + 0, gp, !0), ap.setUint32(Dp + 4, Zp, !0);
-       for (let Bp = 0; Bp < 3; Bp++) ap.setFloat64(Dp + 8 + 8 * Bp, Tp[Bp], !0);
-       for (let Bp = 0; Bp < 3; Bp++) ap.setFloat32(Dp + 32 + 4 * Bp, zp[Bp], !0);
-       return qg(ap).set(Op, ap.byteOffset + Dp + 44), !0
+     function QD() {
+       SD > 0 && 0 === --SD && wD()
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L1026-L1029` → after: `L145-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L145-L146) · [Before (L1026-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L1026-L1029)

```diff
-     function kg(pp, op, gp) {
-       const Zp = pp.vl(323, op, 4);
-       if (Zp < 0) return !1;
-       return pp.view.setUint32(Zp + 0, gp, !0), !0
+     function XD() {
+       SD = 0
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L1032-L1038` → after: `L149-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L149-L150) · [Before (L1032-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L1032-L1038)

```diff
-     function Mg(pp, op, gp, Zp, Tp, zp) {
-       const Op = pp.vl(324, op, 32 + zp.length);
-       if (Op < 0) return !1;
-       const Dp = pp.view;
-       Dp.setUint32(Op + 0, gp, !0), Dp.setUint32(Op + 4, Zp, !0);
-       for (let ap = 0; ap < 3; ap++) Dp.setFloat64(Op + 8 + 8 * ap, Tp[ap], !0);
-       return qg(Dp).set(zp, Dp.byteOffset + Op + 32), !0
+     function wD() {
+       vD() && !0 === (0, pD.j)() && oD()
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L1041-L1042` → after: `L153-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L153-L154) · [Before (L1041-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L1041-L1042)

```diff
-     function ng(pp, op) {
-       return !(pp.vl(325, op, 0) < 0)
+     function WD() {
+       nD = !0, (0, uD.I)().unlockPointer()
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L1045-L1049` → after: `L157-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L157-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L157-L160) · [Before (L1045-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L1045-L1049)

```diff
-     function Xg(pp, op, gp, Zp, Tp, zp) {
-       const Op = pp.vl(384, op, 16);
-       if (Op < 0) return !1;
-       const Dp = pp.view;
-       return Dp.setUint32(Op + 0, gp, !0), Dp.setUint32(Op + 4, Zp, !0), Dp.setFloat32(Op + 8, Tp, !0), Dp.setFloat32(Op + 12, zp, !0), !0
+     function AD() {
+       tD = !1, eD = !1, yD = !1, clearTimeout(zD), BD = !1, qD = !1, LD = !1, SD = 0, nD = !1;
+       const DD = jD;
+       jD = !1, DD && DJ(performance.now())
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L1052-L1058` → after: `L163-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L163-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L163-L165) · [Before (L1052-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L1052-L1058)

```diff
-     function mg(pp, op, gp, Zp, Tp, zp, Op) {
-       const Dp = pp.vl(385, op, 36 + Op.length);
-       if (Dp < 0) return !1;
-       const ap = pp.view;
-       ap.setUint32(Dp + 0, gp, !0), ap.setUint32(Dp + 4, Zp, !0);
-       for (let Bp = 0; Bp < 3; Bp++) ap.setFloat64(Dp + 8 + 8 * Bp, Tp[Bp], !0);
-       return ap.setUint32(Dp + 32, zp, !0), qg(ap).set(Op, ap.byteOffset + Dp + 36), !0
+     function DJ(DD) {
+       for (const JD of [...cD]) JD(jD, DD);
+       sD.h.zj("pointerLockUpdate", jD)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L1061-L1068` → after: `L182-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L182-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L182-L183) · [Before (L1061-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L1061-L1068)

```diff
-     function Wg(pp, op, gp, Zp, Tp, zp, Op, Dp, ap) {
-       const Bp = pp.vl(386, op, 56 + ap.length);
-       if (Bp < 0) return !1;
-       const Ip = pp.view;
-       Ip.setUint32(Bp + 0, gp, !0), Ip.setUint8(Bp + 4, Zp);
-       for (let lp = 0; lp < 4; lp++) Ip.setFloat32(Bp + 8 + 4 * lp, Tp[lp], !0);
-       for (let lp = 0; lp < 3; lp++) Ip.setFloat64(Bp + 24 + 8 * lp, zp[lp], !0);
-       return Ip.setUint32(Bp + 48, Op, !0), Ip.setUint32(Bp + 52, Dp, !0), qg(Ip).set(ap, Ip.byteOffset + Bp + 56), !0
+     function xD(DD) {
+       kD = DD
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L1071-L1080` → after: `L186-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L186-L187) · [Before (L1071-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L1071-L1080)

```diff
-     function cg(pp, op, gp, Zp, Tp, zp, Op, Dp, ap) {
-       const Bp = pp.vl(387, op, 56);
-       if (Bp < 0) return !1;
-       const Ip = pp.view;
-       Ip.setUint32(Bp + 0, gp, !0), Ip.setUint16(Bp + 4, Zp, !0), Ip.setUint8(Bp + 6, Tp);
-       for (let lp = 0; lp < 3; lp++) Ip.setFloat64(Bp + 8 + 8 * lp, zp[lp], !0);
-       for (let lp = 0; lp < 2; lp++) Ip.setFloat32(Bp + 32 + 4 * lp, Op[lp], !0);
-       Ip.setFloat32(Bp + 40, Dp, !0);
-       for (let lp = 0; lp < 3; lp++) Ip.setFloat32(Bp + 44 + 4 * lp, ap[lp], !0);
-       return !0
+     function dD() {
+       return kD
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L1083-L1086` → after: `L190-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L190-L191) · [Before (L1083-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L1083-L1086)

```diff
-     function Gg(pp, op, gp) {
-       const Zp = pp.vl(388, op, 4);
-       if (Zp < 0) return !1;
-       return pp.view.setUint32(Zp + 0, gp, !0), !0
+     function uD(DD) {
+       sD = DD
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L1089-L1093` → after: `L194-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L194-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L194-L195) · [Before (L1089-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L1089-L1093)

```diff
-     function wg(pp, op, gp, Zp) {
-       const Tp = pp.vl(389, op, 8);
-       if (Tp < 0) return !1;
-       const zp = pp.view;
-       return zp.setInt32(Tp + 0, gp, !0), zp.setFloat32(Tp + 4, Zp, !0), !0
+     function pD() {
+       return sD
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L1096-L1100` → after: `L198-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L198-L199) · [Before (L1096-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L1096-L1100)

```diff
-     function Pg(pp, op, gp, Zp) {
-       const Tp = pp.vl(390, op, 8);
-       if (Tp < 0) return !1;
-       const zp = pp.view;
-       return zp.setInt32(Tp + 0, gp, !0), zp.setFloat32(Tp + 4, Zp, !0), !0
+     function zD(DD) {
+       UD = DD
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L1103-L1107` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L202-L203) · [Before (L1103-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L1103-L1107)

```diff
-     function Hg(pp, op, gp, Zp, Tp, zp) {
-       const Op = pp.vl(391, op, 12);
-       if (Op < 0) return !1;
-       const Dp = pp.view;
-       return Dp.setFloat32(Op + 0, gp, !0), Dp.setFloat32(Op + 4, Zp, !0), Dp.setUint8(Op + 8, Tp), Dp.setUint8(Op + 9, zp), !0
+     function jD() {
+       return UD
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L1110-L1113` → after: `L206-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L206-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L206-L208) · [Before (L1110-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L1110-L1113)

```diff
-     function ug(pp, op, gp) {
-       const Zp = pp.vl(392, op, 4);
-       if (Zp < 0) return !1;
-       return pp.view.setUint32(Zp + 0, gp, !0), !0
+     function tD() {
+       var DD, JD;
+       return !0 === (null === (DD = sD) || void 0 === DD || null === (JD = DD.currentViewer) || void 0 === JD ? void 0 : JD.inPlayback)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L1116-L1120` → after: `L270-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L270-L271) · [Before (L1116-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L1116-L1120)

```diff
-     function Yg(pp, op, gp, Zp, Tp) {
-       const zp = pp.vl(393, op, 12);
-       if (zp < 0) return !1;
-       const Op = pp.view;
-       return Op.setUint32(zp + 0, gp, !0), Op.setUint16(zp + 4, Zp, !0), Op.setFloat32(zp + 8, Tp, !0), !0
+     function UD(DD, JD) {
+       return !ArrayBuffer.isView(DD) || DD instanceof DataView ? Array.isArray(DD) ? DD.map((DD => JD(DD))) : DD : Array.from(DD, (DD => JD(DD)))
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L1123-L1131` → after: `L274-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L274-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L274-L280) · [Before (L1123-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L1123-L1131)

```diff
-     function xg(pp, op, gp, Zp, Tp, zp, Op, Dp, ap, Bp, Ip, lp) {
-       const bp = pp.vl(394, op, 56 + lp.length);
-       if (bp < 0) return !1;
-       const jp = pp.view;
-       jp.setUint32(bp + 0, gp, !0), jp.setUint16(bp + 4, Zp, !0), jp.setUint8(bp + 6, Tp), jp.setUint8(bp + 7, zp);
-       for (let qp = 0; qp < 3; qp++) jp.setFloat64(bp + 8 + 8 * qp, Op[qp], !0);
-       jp.setFloat32(bp + 32, Dp, !0), jp.setInt32(bp + 36, ap, !0);
-       for (let qp = 0; qp < 3; qp++) jp.setFloat32(bp + 40 + 4 * qp, Bp[qp], !0);
-       return jp.setFloat32(bp + 52, Ip, !0), qg(jp).set(lp, jp.byteOffset + bp + 56), !0
+     function xD(DD) {
+       if ("string" !== typeof DD) return DD;
+       for (let JD = 0; JD < DD.length; JD++) {
+         const FD = DD.charCodeAt(JD);
+         if (FD >= 55296 && FD <= 57343) return uD.decode(dD.encode(DD))
+       }
+       return DD
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L1134-L1137` → after: `L285-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L285-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L285-L286) · [Before (L1134-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L1134-L1137)

```diff
-     function Qg(pp, op, gp) {
-       const Zp = pp.vl(398, op, 4);
-       if (Zp < 0) return !1;
-       return pp.view.setUint32(Zp + 0, gp, !0), !0
+     function pD(DD) {
+       return DD
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L1140-L1144` → after: `L290-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L290-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L290-L291) · [Before (L1140-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L1140-L1144)

```diff
-     function Eg(pp, op, gp, Zp, Tp) {
-       const zp = pp.vl(399, op, 12);
-       if (zp < 0) return !1;
-       const Op = pp.view;
-       return Op.setUint32(zp + 0, gp, !0), Op.setUint32(zp + 4, Zp, !0), Op.setFloat32(zp + 8, Tp, !0), !0
+     function jD(DD) {
+       return null === DD || "object" !== typeof DD ? DD : [xD(DD.policy), xD(DD.Vz)]
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L1147-L1150` → after: `L294-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L294-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L294-L295) · [Before (L1147-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L1147-L1150)

```diff
-     function hg(pp, op, gp) {
-       const Zp = pp.vl(448, op, 4);
-       if (Zp < 0) return !1;
-       return pp.view.setFloat32(Zp + 0, gp, !0), !0
+     function tD(DD) {
+       return null === DD || "object" !== typeof DD ? DD : [UD(DD.Ys, pD), UD(DD.mu, pD)]
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L1153-L1158` → after: `L298-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L298-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L298-L300) · [Before (L1153-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L1153-L1158)

```diff
-     function tg(pp, op, gp, Zp) {
-       const Tp = pp.vl(450, op, 12);
-       if (Tp < 0) return !1;
-       const zp = pp.view;
-       for (let Op = 0; Op < 2; Op++) zp.setFloat32(Tp + 0 + 4 * Op, gp[Op], !0);
-       return zp.setUint8(Tp + 8, Zp), !0
+     function eD(DD) {
+       return null === (JD = DD) || "object" !== typeof JD ? JD : [xD(JD.au), xD(JD.Ru)];
+       var JD
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L1161-L1165` → after: `L303-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L303-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L303-L305) · [Before (L1161-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L1161-L1165)

```diff
-     function eg(pp, op, gp, Zp) {
-       const Tp = pp.vl(452, op, 8);
-       if (Tp < 0) return !1;
-       const zp = pp.view;
-       return zp.setFloat32(Tp + 0, gp, !0), zp.setUint8(Tp + 4, Zp), !0
+     function yD(DD) {
+       return null === (JD = DD) || "object" !== typeof JD ? JD : [JD.id, JD.Ix];
+       var JD
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L1168-L1172` → after: `L308-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L308-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L308-L310) · [Before (L1168-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L1168-L1172)

```diff
-     function fg(pp, op, gp, Zp, Tp) {
-       const zp = pp.vl(454, op, 4);
-       if (zp < 0) return !1;
-       const Op = pp.view;
-       return Op.setUint8(zp + 0, gp), Op.setUint8(zp + 1, Zp), Op.setUint8(zp + 2, Tp), !0
+     function hD(DD) {
+       return null === (JD = DD) || "object" !== typeof JD ? JD : [JD.Ps, xD(JD.ls), JD.Os, xD(JD.ws), JD.FU, JD.kU, JD.Hu, xD(JD.ou), xD(JD.gu)];
+       var JD
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L1175-L1180` → after: `L313-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L313-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L313-L315) · [Before (L1175-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L1175-L1180)

```diff
-     function Kg(pp, op, gp, Zp) {
-       const Tp = pp.vl(455, op, 40);
-       if (Tp < 0) return !1;
-       const zp = pp.view;
-       for (let Op = 0; Op < 9; Op++) zp.setInt32(Tp + 0 + 4 * Op, gp[Op], !0);
-       return zp.setUint32(Tp + 36, Zp, !0), !0
+     function rD(DD) {
+       return null === (JD = DD) || "object" !== typeof JD ? JD : [UD(JD.Nz, pD), JD.az];
+       var JD
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L1183-L1187` → after: `L318-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L318-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L318-L320) · [Before (L1183-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L1183-L1187)

```diff
-     function Ng(pp, op, gp, Zp) {
-       const Tp = pp.vl(456, op, 8);
-       if (Tp < 0) return !1;
-       const zp = pp.view;
-       return zp.setFloat32(Tp + 0, gp, !0), zp.setUint8(Tp + 4, Zp), !0
+     function GD(DD) {
+       return null === (JD = DD) || "object" !== typeof JD ? JD : [UD(JD.Xp, (DD => xD(DD))), xD(JD.wp), JD.Wp];
+       var JD
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L1190-L1196` → after: `L323-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L323-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L323-L325) · [Before (L1190-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L1190-L1196)

```diff
-     function pZ(pp, op, gp, Zp, Tp) {
-       const zp = pp.vl(457, op, 16);
-       if (zp < 0) return !1;
-       const Op = pp.view;
-       for (let Dp = 0; Dp < 3; Dp++) Op.setInt32(zp + 0 + 4 * Dp, gp[Dp], !0);
-       for (let Dp = 0; Dp < 3; Dp++) Op.setInt8(zp + 12 + 1 * Dp, Zp[Dp]);
-       return Op.setUint8(zp + 15, Tp), !0
+     function BD(DD) {
+       return null === (JD = DD) || "object" !== typeof JD ? JD : [UD(JD.dz, pD), xD(JD.uz), xD(JD.pz), JD.zz];
+       var JD
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L1199-L1204` → after: `L328-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L328-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L328-L330) · [Before (L1199-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L1199-L1204)

```diff
-     function oZ(pp, op, gp, Zp) {
-       const Tp = pp.vl(458, op, 16);
-       if (Tp < 0) return !1;
-       const zp = pp.view;
-       for (let Op = 0; Op < 3; Op++) zp.setFloat32(Tp + 0 + 4 * Op, gp[Op], !0);
-       return zp.setFloat32(Tp + 12, Zp, !0), !0
+     function LD(DD) {
+       return null === (JD = DD) || "object" !== typeof JD ? JD : [xD(JD.BD), xD(JD.LD)];
+       var JD
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L1207-L1211` → after: `L333-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L333-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L333-L335) · [Before (L1207-L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L1207-L1211)

```diff
-     function gZ(pp, op, gp, Zp) {
-       const Tp = pp.vl(530, op, 4 + Zp.length);
-       if (Tp < 0) return !1;
-       const zp = pp.view;
-       return zp.setUint8(Tp + 0, gp), qg(zp).set(Zp, zp.byteOffset + Tp + 4), !0
+     function SD(DD) {
+       return null === (JD = DD) || "object" !== typeof JD ? JD : [xD(JD.Qp)];
+       var JD
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L1214-L1218` → after: `L338-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L338-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L338-L339) · [Before (L1214-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L1214-L1218)

```diff
-     function ZZ(pp, op, gp, Zp, Tp, zp) {
-       const Op = pp.vl(531, op, 12 + zp.length);
-       if (Op < 0) return !1;
-       const Dp = pp.view;
-       return Dp.setFloat32(Op + 0, gp, !0), Dp.setFloat32(Op + 4, Zp, !0), Dp.setUint32(Op + 8, Tp, !0), qg(Dp).set(zp, Dp.byteOffset + Op + 12), !0
+     function fD(DD) {
+       return xD(DD)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L1221-L1225` → after: `L342-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L342-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L342-L344) · [Before (L1221-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L1221-L1225)

```diff
-     function TZ(pp, op, gp, Zp, Tp, zp) {
-       const Op = pp.vl(532, op, 12 + zp.length);
-       if (Op < 0) return !1;
-       const Dp = pp.view;
-       return Dp.setInt32(Op + 0, gp, !0), Dp.setInt32(Op + 4, Zp, !0), Dp.setUint32(Op + 8, Tp, !0), qg(Dp).set(zp, Dp.byteOffset + Op + 12), !0
+     function nD(DD) {
+       return null === (JD = DD) || "object" !== typeof JD ? JD : [xD(JD.oz), xD(JD.gz), xD(JD.policy), xD(JD.Vz), UD(JD.vz, (DD => xD(DD)))];
+       var JD
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L1228-L1232` → after: `L347-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L347-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L347-L348) · [Before (L1228-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L1228-L1232)

```diff
-     function zZ(pp, op, gp, Zp, Tp) {
-       const zp = pp.vl(533, op, 8 + Tp.length);
-       if (zp < 0) return !1;
-       const Op = pp.view;
-       return Op.setInt32(zp + 0, gp, !0), Op.setInt32(zp + 4, Zp, !0), qg(Op).set(Tp, Op.byteOffset + zp + 8), !0
+     function qD(DD) {
+       return jD(DD)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L1235-L1236` → after: `L351-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L351-L352) · [Before (L1235-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L1235-L1236)

```diff
-     function OZ(pp, op) {
-       return !(pp.vl(576, op, 0) < 0)
+     function ID(DD) {
+       return jD(DD)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L1239-L1246` → after: `L355-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L355-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L355-L357) · [Before (L1239-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L1239-L1246)

```diff
-     function DZ(pp, op, gp, Zp, Tp, zp) {
-       const Op = pp.vl(577, op, 36 + zp.length);
-       if (Op < 0) return !1;
-       const Dp = pp.view;
-       Dp.setUint8(Op + 0, gp);
-       for (let ap = 0; ap < 16; ap++) Dp.setUint8(Op + 4 + 1 * ap, Zp[ap]);
-       for (let ap = 0; ap < 16; ap++) Dp.setUint8(Op + 20 + 1 * ap, Tp[ap]);
-       return qg(Dp).set(zp, Dp.byteOffset + Op + 36), !0
+     function cD(DD) {
+       return null === (JD = DD) || "object" !== typeof JD ? JD : [xD(JD.Ap)];
+       var JD
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L1249-L1253` → after: `L360-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L360-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L360-L361) · [Before (L1249-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L1249-L1253)

```diff
-     function aZ(pp, op, gp, Zp) {
-       const Tp = pp.vl(578, op, 4 + Zp.length);
-       if (Tp < 0) return !1;
-       const zp = pp.view;
-       return zp.setUint8(Tp + 0, gp), qg(zp).set(Zp, zp.byteOffset + Tp + 4), !0
+     function CD(DD) {
+       return DD
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L1256-L1260` → after: `L364-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L364-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L364-L366) · [Before (L1256-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L1256-L1260)

```diff
-     function BZ(pp, op, gp, Zp, Tp, zp, Op, Dp) {
-       const ap = pp.vl(579, op, 36);
-       if (ap < 0) return !1;
-       const Bp = pp.view;
-       return Bp.setFloat64(ap + 0, gp, !0), Bp.setFloat64(ap + 8, Zp, !0), Bp.setFloat64(ap + 16, Tp, !0), Bp.setFloat64(ap + 24, zp, !0), Bp.setUint16(ap + 32, Op, !0), Bp.setUint8(ap + 34, Dp), !0
+     function ZD(DD) {
+       return null === (JD = DD) || "object" !== typeof JD ? JD : [xD(JD.Yz), xD(JD.Mz)];
+       var JD
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L1262-L1409` → after: `L368-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L368-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/329.js#L368-L404) · [Before (L1262-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/329.js#L1262-L1409)

```diff
-     class IZ {
-       constructor(pp, op) {
-         this.core = pp, this.afterCall = op
-       }
-       canModify(pp, op, gp) {
-         const Zp = this.core.r_(pp, op, gp);
-         return this.afterCall(), Zp
-       }
-       terrainBlocked(pp, op, gp, Zp, Tp) {
-         const zp = this.core.Wpp(pp, op, gp, Zp, Tp);
-         return this.afterCall(), zp
-       }
-       Nl(pp, op, gp, Zp) {
-         const Tp = this.core.Pq(pp, op, gp, Zp);
-         return this.afterCall(), Tp
-       }
- ... (132 more removed lines; see GitHub link above)
+ 
+     function VD(DD) {
+       return xD(DD)
+     }
+ 
+     function bD(DD) {
+       return tD(DD)
+     }
+ 
+     function TD(DD) {
+       return tD(DD)
+     }
+ 
+     function iD(DD) {
+       return null === (JD = DD) || "object" !== typeof JD ? JD : [xD(JD.bz)];
+       var JD
+ ... (21 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/330.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/330.js` (103 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L4)

```diff
-   42921: (pp, op, gp) => {
+   42615: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L6-L8` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L6-L7) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L6-L8)

```diff
-       e: () => ap,
-       f: () => Dp,
-       i: () => Op
+       c: () => fp,
+       e: () => Qe
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L10-L16` → after: `L9-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L9-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L9-L131) · [Before (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L10-L16)

```diff
-     var Zp = gp(42929),
-       Tp = gp(7417),
-       zp = gp(42932);
- 
-     function Op(pp) {
-       return pp.payloadKind === Tp.Cc.Msgpack ? (0, Zp.e)(pp.payload) : void 0
-     }
+     const kD = "0.9.4",
+       sD = {
+         DEBUG: !1,
+         LIB_VERSION: "1.438.7",
+         LIB_NAME: "web",
+         JS_SDK_VERSION: kD
+       };
+     var UD = sD;
+     const xD = "$early_access_features",
+       dD = "$active_feature_flags",
+       uD = "$feature_flag_details",
+       pD = "$feature_flag_errors",
+       zD = "$feature_flag_evaluated_at",
+       jD = "$feature_flag_request_id",
+       tD = "$minimal_flag_called_events",
+       eD = "$enabled_feature_flags",
+ ... (107 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L19` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L134) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L19)

```diff
-       if (op.payloadKind === Tp.Cc.Bytes || op.payloadKind === Tp.Cc.MsgpackBin) return (0, zp.c)(pp, op.payload)
+       return -1 !== DD.indexOf(JD)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L23` → after: `L144-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L144-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L144-L161) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L23)

```diff
-       return null !== pp && "object" === typeof pp
+       var JD;
+       const FD = [];
+       return null !== (JD = JSON.stringify(DD, (function(DD, JD) {
+         if ("bigint" == typeof JD) return JD.toString();
+         if ("function" != typeof JD && "symbol" != typeof JD) {
+           if (JD instanceof Error) return {
+             name: JD.name,
+             message: JD.message,
+             stack: JD.stack
+           };
+           if (JD && "object" == typeof JD) {
+             for (; FD.length > 0 && FD[FD.length - 1] !== this;) FD.pop();
+             if (FD.includes(JD)) return "[Circular]";
+             FD.push(JD)
+           }
+           return JD
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L25-L40` → after: `L163-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L163-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L163-L188) · [Before (L25-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L25-L40)

```diff
-   },
-   42936: (pp, op, gp) => {
-     gp.d(op, {
-       b: () => lp,
-       f: () => bp,
-       h: () => jp,
-       l: () => Ip,
-       m: () => ip
-     });
-     var Zp = gp(7417),
-       Tp = gp(40894);
-     const zp = new Map,
-       Op = new Set,
-       Dp = new Set;
-     let ap = 0,
-       Bp = 0;
+     const rF = Object.prototype,
+       GF = rF.hasOwnProperty,
+       BF = rF.toString,
+       LF = Array.isArray || function(DD) {
+         return "[object Array]" === BF.call(DD)
+       },
+       SF = DD => "function" == typeof DD,
+       fF = DD => DD === Object(DD) && !LF(DD),
+       nF = DD => {
+         if (fF(DD)) {
+           for (const JD in DD)
+             if (GF.call(DD, JD)) return !1;
+           return !0
+         }
+         return !1
+       },
+ ... (10 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L42-L46` → after: `L190-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L190-L191) · [Before (L42-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L42-L46)

```diff
-     function Ip(pp, op) {
-       let gp = zp.get(pp);
-       return gp || (gp = new Set, zp.set(pp, gp)), gp.add(op), () => {
-         gp.delete(op)
-       }
+     function KF(DD) {
+       return null === DD || "object" != typeof DD
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L49-L50` → after: `L194-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L194-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L194-L195) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L49-L50)

```diff
-     function lp() {
-       return 0 !== ap
+     function EF(DD, JD) {
+       return {}.toString.call(DD) === `[object ${JD}]`
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L54-L55` → after: `L199-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L199-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L199-L207) · [Before (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L54-L55)

```diff
-       return Op.add(pp), () => {
-         Op.delete(pp)
+       switch ({}.toString.call(DD)) {
+         case "[object Error]":
+         case "[object Exception]":
+         case "[object DOMException]":
+         case "[object DOMError]":
+         case "[object WebAssembly.Exception]":
+           return !0;
+         default:
+           return NF(DD, Error)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L60-L61` → after: `L212-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L212-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L212-L219) · [Before (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L60-L61)

```diff
-       return Dp.add(pp), () => {
-         Dp.delete(pp)
+       return "u" > typeof Event && NF(DD, Event)
+     }
+ 
+     function NF(DD, JD) {
+       try {
+         return DD instanceof JD
+       } catch (DD) {
+         return !1
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L64` → after: `L222-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L222-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L222-L224) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L64)

```diff
-     const qp = "A raw message listener threw";
+     const aF = [!0, "true", 1, "1", "yes"],
+       RF = DD => tF(aF, DD),
+       HF = [!1, "false", 0, "0", "no"];
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L66-L69` → after: `L226-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L226-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L226-L229) · [Before (L66-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L66-L69)

```diff
-     function Cp(pp) {
-       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Op;
-       for (const Zp of op) try {
-         Zp()
+     function oF(DD, JD, FD, kD, sD, UD, xD) {
+       try {
+         var dD = DD[UD](xD),
+           uD = dD.value
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L71` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L231) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L71)

```diff
-         pp ? (0, Tp.n)(gp, qp) : console.error(qp, gp)
+         return void FD(DD)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L74-L86` → after: `L235-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L235-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L235-L244) · [Before (L74-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L74-L86)

```diff
-     const ip = {
-       fire: function(pp) {
-         if ("connection" === pp.type) {
-           const op = pp.phase === Zp.G.Activated && pp.conn !== ap && pp.conn > Bp,
-             gp = (pp.phase === Zp.G.Left || pp.phase === Zp.G.Closed) && pp.conn === ap;
-           return void(op || gp ? (ap = op ? pp.conn : 0, Cp(!0)) : pp.phase === Zp.G.Resumed && 0 !== ap && pp.conn > Bp && (ap = pp.conn, Cp(!0, Dp)))
-         }
-         const op = zp.get(pp.dD);
-         if (op && pp.conn === ap && 0 !== ap)
-           for (const Zp of op) try {
-             Zp(pp)
-           } catch (gp) {
-             (0, Tp.n)(gp, qp)
+ 
+     function gF(DD) {
+       return function() {
+         var JD = this,
+           FD = arguments;
+         return new Promise((function(kD, sD) {
+           var UD = DD.apply(JD, FD);
+ 
+           function xD(DD) {
+             oF(UD, kD, sD, xD, dD, "next", DD)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L88-L90` → after: `L246-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L246-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L246-L251) · [Before (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L88-L90)

```diff
-       },
-       close: function(pp) {
-         Bp = Math.max(Bp, pp, ap), 0 !== ap && (ap = 0, Cp(!1))
+ 
+           function dD(DD) {
+             oF(UD, kD, sD, xD, dD, "throw", DD)
+           }
+           xD(void 0)
+         }))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L93-L99` → after: `L254-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L254-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L254-L272) · [Before (L93-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L93-L99)

```diff
-   },
-   42929: (pp, op, gp) => {
-     gp.d(op, {
-       e: () => Tp,
-       i: () => Ip
-     });
-     const Zp = new TextDecoder;
+     const vF = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatal … [truncated]
+       PF = new Map,
+       lF = function(DD) {
+         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+         if (!DD) return !1;
+         const FD = function(DD, JD) {
+             let FD = "";
+             for (let kD = 0; JD.length > kD; kD++) {
+               const DD = JD[kD];
+               FD += DD.length + ":" + DD
+             }
+             return DD.length + ":" + DD + "|" + JD.length + ":" + FD
+           }(DD, JD),
+           kD = PF.get(FD);
+         if (void 0 !== kD) return kD;
+         const sD = DD.toLowerCase(),
+ ... (3 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L101-L105` → after: `L274-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L274-L275) · [Before (L101-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L101-L105)

```diff
-     function Tp(pp) {
-       const op = new zp(pp),
-         gp = op.value();
-       if (op.at !== pp.length) throw new Error(`msgpack: ${pp.length-op.at} bytes after the value`);
-       return gp
+     function OF(DD, JD, FD, kD, sD) {
+       return JD > FD && (kD.warn("min cannot be greater than max."), JD = FD), VF(DD) ? DD > FD ? (kD.warn(" cannot be  greater than max: " + FD + ". Using max value instead."), FD) : JD > DD ? (kD.warn(" cannot be less than min: " + JD + ". Using min value instead."), JD) : DD : … [truncated]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L107` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L277) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L107)

```diff
-     class zp {
+     var QF = class {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L109-L215` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L279) · [Before (L109-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L109-L215)

```diff
-         this.bytes = pp, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(pp.buffer, pp.byteOffset, pp.byteLength)
-       }
-       value() {
-         const pp = this.u8();
-         if (pp <= 127) return pp;
-         if (pp >= 224) return pp - 256;
-         if (pp >= 128 && pp <= 143) return this.map(15 & pp);
-         if (pp >= 144 && pp <= 159) return this.array(15 & pp);
-         if (pp >= 160 && pp <= 191) return this.str(31 & pp);
-         switch (pp) {
-           case 192:
-             return null;
-           case 194:
-             return !1;
-           case 195:
-             return !0;
- ... (91 more removed lines; see GitHub link above)
+         this._buckets = {}, this._onBucketRateLimited = DD._onBucketRateLimited, this._bucketSize = OF(DD.bucketSize, 0, 100, DD._logger), this._refillRate = OF(DD.refillRate, 0, this._bucketSize, DD._logger), this._refillInterval = OF(DD.refillInterval, 0, 864e5, DD._logger)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L217-L219` → after: `L281-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L281-L283) · [Before (L217-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L217-L219)

```diff
-       bin(pp) {
-         const op = this.take(pp);
-         return this.bytes.subarray(op, op + pp)
+       _applyRefill(DD, JD) {
+         const FD = Math.floor((JD - DD.lastAccess) / this._refillInterval);
+         FD > 0 && (DD.tokens = Math.min(DD.tokens + FD * this._refillRate, this._bucketSize), DD.lastAccess = DD.lastAccess + FD * this._refillInterval)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L221-L222` → after: `L285-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L285-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L285-L293) · [Before (L221-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L221-L222)

```diff
-       enter() {
-         if (++this.depth > 512) throw new Error("msgpack: nested too deep")
+       consumeRateLimit(DD) {
+         var JD;
+         const FD = Date.now(),
+           kD = String(DD);
+         let sD = this._buckets[kD];
+         return sD ? this._applyRefill(sD, FD) : (sD = {
+           tokens: this._bucketSize,
+           lastAccess: FD
+         }, this._buckets[kD] = sD), 0 === sD.tokens || (sD.tokens--, 0 === sD.tokens && (null === (JD = this._onBucketRateLimited) || void 0 === JD || JD.call(this, DD)), 0 === sD.tokens)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L224-L228` → after: `L295-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L295-L296) · [Before (L224-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L224-L228)

```diff
-       array(pp) {
-         this.enter();
-         const op = [];
-         for (let gp = 0; gp < pp; gp++) op.push(this.value());
-         return this.depth--, op
+       stop() {
+         this._buckets = {}
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L230-L236` → after: `L298-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L298-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L298-L404) · [Before (L230-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L230-L236)

```diff
-       map(pp) {
-         this.enter();
-         const op = {};
-         for (let gp = 0; gp < pp; gp++) {
-           const pp = this.value(),
-             gp = this.value();
-           op["__proto__" === pp ? "__proto_" : String(pp)] = gp
+     };
+     const XF = "Mobile",
+       wF = "Android",
+       WF = "Tablet",
+       AF = "Android Tablet",
+       Dk = "iPad",
+       Jk = "Apple Watch",
+       Fk = "Safari",
+       kk = "BlackBerry",
+       sk = "Samsung Internet",
+       Uk = "Chrome",
+       xk = "Chrome iOS",
+       dk = "Internet Explorer",
+       uk = "Internet Explorer Mobile",
+       pk = "Opera",
+       zk = "Microsoft Edge",
+ ... (91 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L238-L257` → after: `L406-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L406-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L406-L419) · [Before (L238-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L238-L257)

```diff
-         return this.depth--, op
-       }
-       ext(pp) {
-         const op = this.view.getInt8(this.take(1)),
-           gp = this.take(pp);
-         if (0 !== op) {
-           if (-1 === op) {
-             if (1 === pp) return new Date(NaN);
-             if (4 === pp) return new Date(1e3 * this.view.getUint32(gp, !1));
-             if (8 === pp) {
-               const pp = this.view.getUint32(gp, !1),
-                 op = pp >>> 2,
-                 Zp = 4294967296 * (3 & pp) + this.view.getUint32(gp + 4, !1);
-               return new Date(1e3 * Zp + op / 1e6)
-             }
-             if (12 === pp) {
- ... (4 more removed lines; see GitHub link above)
+         return null
+       },
+       Xk = [
+         [new RegExp("Xbox; Xbox (.*?)[);]", "i"), DD => [hk, DD && DD[1] || ""]],
+         [new RegExp(ek, "i"), [ek, ""]],
+         [new RegExp(yk, "i"), [yk, ""]],
+         [vk, [kk, ""]],
+         [new RegExp(Bk, "i"), (DD, JD) => {
+           if (/Phone/.test(JD) || /WPDesktop/.test(JD)) return [Lk, ""];
+           if (new RegExp(XF).test(JD) && !/IEMobile\b/.test(JD)) return ["Windows Mobile", ""];
+           const FD = /Windows NT ([0-9.]+)/i.exec(JD);
+           if (FD && FD[1]) {
+             let DD = Pk[FD[1]] || "";
+             return /arm/i.test(JD) && (DD = "RT"), [Bk, DD]
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L259` → after: `L421-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L421-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L421-L440) · [Before (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L259)

```diff
-           throw new Error(`msgpack: ext type ${op} of ${pp} bytes`)
+           return [Bk, ""]
+         }],
+         [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, DD => DD && DD[3] ? ["iOS", [DD[3], DD[4], DD[5] || "0"].join(".")] : ["iOS", ""]],
+         [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, DD => {
+           let JD = "";
+           return DD && DD.length >= 3 && (JD = qF(DD[2]) ? DD[3] : DD[2]), ["watchOS", JD]
+         }],
+         [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), DD => DD && DD[2] ? [wF, [DD[2], DD[3], DD[4] || "0"].join(".")] : [wF, ""]],
+         [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, DD => {
+           const JD = ["Mac OS X", ""];
+           return DD && DD[1] && (JD[1] = [DD[1], DD[2], DD[3] || "0"].join(".")), JD
+         }],
+         [/Mac/i, ["Mac OS X", ""]],
+         [/CrOS/, ["Chrome OS", ""]],
+         [/Linux|debian/i, ["Linux", ""]]
+       ],
+ ... (4 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L261-L266` → after: `L442-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L442-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L442-L474) · [Before (L261-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L261-L266)

```diff
-       }
-     }
-     const Op = new TextEncoder,
-       Dp = -(2n ** 63n),
-       ap = 2n ** 63n - 1n,
-       Bp = 2n ** 64n - 1n;
+         return ["", ""]
+       },
+       Wk = function(DD) {
+         return gk.test(DD) ? ek : Hk.test(DD) ? yk : Rk.test(DD) ? hk : new RegExp(fk, "i").test(DD) ? fk : new RegExp("(Windows Phone|WPDesktop)", "i").test(DD) ? Lk : /iPad/.test(DD) ? Dk : /iPod/.test(DD) ? "iPod Touch" : /iPhone/.test(DD) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\ … [truncated]
+       },
+       Ak = function(DD, JD) {
+         var FD;
+         const kD = Wk(DD);
+         return kD === Dk || kD === AF || "Kobo" === kD || "Kindle Fire" === kD || kD === qk ? WF : kD === ek || kD === hk || kD === yk || kD === fk ? "Console" : kD === Jk ? "Wearable" : kD ? XF : "Android" === (null == JD ? void 0 : JD.userAgentDataPlatform) && (null !== (FD = n … [truncated]
+         var sD, UD, xD
+       },
+       Ds = /\bFBAV\/(\d+(?:\.\d+)*)/i,
+       Fs = [
+         [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
+         [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
+         [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", Ds],
+ ... (17 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L269-L309` → after: `L477-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L477-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L477-L483) · [Before (L269-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L269-L309)

```diff
-       const op = new lp;
-       return op.value(pp, 0), op.bytes()
-     }
-     class lp {
-       constructor() {
-         this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
-       }
-       bytes() {
-         return this.buf.subarray(0, this.at)
-       }
-       value(pp, op) {
-         if (op > 512) throw new Error("msgpack: nested too deep");
-         switch (typeof pp) {
-           case "undefined":
-             return this.u8(212), this.u8(0), void this.u8(0);
-           case "boolean":
- ... (25 more removed lines; see GitHub link above)
+       let JD = "";
+       for (let FD = 0; DD.length > FD; FD++) {
+         const kD = DD.charCodeAt(FD);
+         if (55296 > kD || kD > 56319) JD += 56320 > kD || kD > 57343 ? DD[FD] : "\ufffd";
+         else {
+           const kD = DD.charCodeAt(FD + 1);
+           56320 > kD || kD > 57343 ? JD += "\ufffd" : (JD += DD[FD] + DD[FD + 1], FD++)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L312-L342` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L486) · [Before (L312-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L312-L342)

```diff
-       number(pp) {
-         Number.isInteger(pp) && pp >= -2147483648 && pp <= 4294967295 ? pp >= 0 ? pp < 128 ? this.u8(pp) : pp < 256 ? (this.u8(204), this.u8(pp)) : pp < 65536 ? (this.u8(205), this.u16(pp)) : (this.u8(206), this.u32(pp)) : pp >= -32 ? this.u8(pp + 256) : pp >= -128 ? (this.u8(208 … [truncated]
-       }
-       bigint(pp) {
-         const op = pp >= Dp && pp <= ap;
-         if (!op && (pp < 0n || pp > Bp)) throw new Error("msgpack: a BigInt past 64 bits");
-         this.u8(op ? 211 : 207), this.room(8), op ? this.view.setBigInt64(this.at, pp, !1) : this.view.setBigUint64(this.at, pp, !1), this.at += 8
-       }
-       string(pp) {
-         const op = Op.encode(pp);
-         this.head(op.length, 217, 160, 218, 219), this.room(op.length), this.buf.set(op, this.at), this.at += op.length
-       }
-       head(pp, op, gp, Zp, Tp) {
-         gp >= 0 && pp < (160 === gp ? 32 : 16) ? this.u8(gp | pp) : op !== Zp && pp < 256 ? (this.u8(op), this.u8(pp)) : pp < 65536 ? (this.u8(Zp), this.u16(pp)) : (this.u8(Tp), this.u32(pp))
-       }
-       room(pp) {
- ... (15 more removed lines; see GitHub link above)
+       return JD
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L344-L411` → after: `L488-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L488-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L488-L495) · [Before (L344-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L344-L411)

```diff
-   },
-   42932: (pp, op, gp) => {
-     gp.d(op, {
-       c: () => Op
-     });
-     var Zp = gp(42912);
-     const Tp = new TextDecoder("utf-8", {
-       ignoreBOM: !0
-     });
-     class zp {
-       constructor(pp) {
-         this.buf = pp, this.at = 0, this.view = null
-       }
-       bool() {
-         return 0 !== this.u8()
-       }
- ... (52 more removed lines; see GitHub link above)
+ 
+     function xs(DD, JD) {
+       if (!JD) return DD;
+       let FD = [];
+       try {
+         FD = Object.keys(JD)
+       } catch (DD) {
+         FD = []
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L413-L419` → after: `L497-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L497-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L497-L502) · [Before (L413-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L413-L419)

```diff
-       map(pp) {
-         const op = {};
-         for (let gp = this.long(); 0 !== gp; gp = this.long()) {
-           gp = this.block(gp);
-           for (let Zp = 0; Zp < gp; Zp++) {
-             op[this.str()] = pp(this)
-           }
+       for (const kD of FD) {
+         let FD;
+         try {
+           FD = JD[kD]
+         } catch (DD) {
+           FD = ss
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L421-L424` → after: `L504-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L504-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L504-L509) · [Before (L421-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L421-L424)

```diff
-         return op
-       }
-       end() {
-         if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
+         Object.defineProperty(DD, kD, {
+           value: FD,
+           enumerable: !0,
+           writable: !0,
+           configurable: !0
+         })
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L426-L429` → after: `L511-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L511-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L511-L524) · [Before (L426-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L426-L429)

```diff
-       block(pp) {
-         let op = pp;
-         if (op < 0 && (op = -op, this.long()), op > this.buf.length - this.at) throw new RangeError(`avro: block of ${op} items in ${this.buf.length-this.at} bytes`);
-         return op
+       return DD
+     }
+     Date, Date;
+     const ds = 3e5;
+     var us = class {
+       record(DD) {
+         if ("too-large" === DD.kind) return;
+         if ("retry-later" !== DD.kind) return void this.reset();
+         if (!DD.retryAfterMs) return;
+         const JD = this.isOpen(),
+           FD = Date.now(),
+           kD = Math.min(DD.retryAfterMs, ds);
+         if (!JD) return this._installedAt = FD, void(this._until = FD + kD);
+         this._until = Math.max(this._until, Math.min(FD + kD, this._installedAt + ds))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L431-L432` → after: `L526-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L526-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L526-L530) · [Before (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L431-L432)

```diff
-       floats() {
-         return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
+       remainingMs() {
+         const DD = Date.now();
+         if (this._installedAt - 5e3 > DD) return this.reset(), 0;
+         const JD = Math.min(ds, Math.max(0, this._until - DD));
+         return 0 === JD && this.reset(), JD
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L434-L437` → after: `L532-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L532-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L532-L533) · [Before (L434-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L434-L437)

```diff
-       size() {
-         const pp = this.long();
-         if (pp < 0) throw new RangeError(`avro: length ${pp}`);
-         return pp
+       isOpen() {
+         return this.remainingMs() > 0
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L439-L442` → after: `L535-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L535-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L535-L536) · [Before (L439-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L439-L442)

```diff
-       u8() {
-         const pp = this.buf[this.at];
-         if (void 0 === pp) throw new RangeError("avro: truncated");
-         return this.at++, pp
+       reset() {
+         this._until = 0, this._installedAt = 0
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L444-L447` → after: `L538-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L538-L539) · [Before (L444-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L444-L447)

```diff
-       take(pp) {
-         const op = this.at;
-         if (pp > this.buf.length - op) throw new RangeError("avro: truncated");
-         return this.at = op + pp, op
+       constructor() {
+         this._until = 0, this._installedAt = 0
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L449` → after: `L541-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L541-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L541-L542) · [Before (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L449)

```diff
-     }
+     };
+     const ps = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L452-L454` → after: `L545-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L545-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L545-L546) · [Before (L452-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L452-L454)

```diff
-       const gp = new zp(op),
-         Tp = (0, Zp.db)(pp, gp);
-       return gp.end(), Tp
+       return "string" == typeof(FD = DD) && ps.test(FD) ? DD : JD();
+       var FD
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L513-L681` → after: `L550-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L550-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L550-L559) · [Before (L513-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L513-L681)

```diff
-       switch (pp) {
-         case Zp:
-           return function(pp) {
-             return {
-               Mp: ep(pp),
-               np: pp.float(),
-               Xp: pp.long()
-             }
-           }(op);
-         case Tp:
-           return function(pp) {
-             return {
-               Op: Xp(pp),
-               Dp: Xp(pp)
-             }
-           }(op);
- ... (153 more removed lines; see GitHub link above)
+       const FD = new Error(JD);
+       try {
+         Object.defineProperty(FD, "name", {
+           value: DD,
+           writable: !0,
+           enumerable: !0,
+           configurable: !0
+         })
+       } catch (DD) {}
+       return FD
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L685-L687` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L563) · [Before (L685-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L685-L687)

```diff
-       return {
-         entityName: pp.str()
-       }
+       return DD ? DD.split("#")[0] : DD
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L691-L692` → after: `L567-L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L567-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L567-L571) · [Before (L691-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L691-L692)

```diff
-       const op = pp.index(4);
-       return 0 === op ? pp.str() : 1 === op ? pp.long() : 2 === op ? pp.bool() : Lp(pp)
+       try {
+         return DD()
+       } catch (DD) {
+         return
+       }
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L695-L698` → after: `L574-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L574-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L574-L576) · [Before (L695-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L695-L698)

```diff
-     function Mp(pp) {
-       return 0 === pp.index(2) ? null : function(pp) {
-         return pp.map(kp)
-       }(pp)
+     function hs(DD, JD) {
+       const FD = setTimeout(DD, JD);
+       return null != FD && FD.unref && (null == FD || FD.unref()), FD
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L701-L705` → after: `L579-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L579-L580) · [Before (L701-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L701-L705)

```diff
-     function np(pp) {
-       return {
-         translationKey: pp.str(),
-         params: Mp(pp)
-       }
+     function rs(DD, JD, FD) {
+       return Gs.apply(this, arguments)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L708-L709` → after: `L583-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L583-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L583-L599) · [Before (L708-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L708-L709)

```diff
-     function Xp(pp) {
-       return 0 === pp.index(2) ? null : pp.str()
+     function Gs() {
+       return (Gs = gF((function*(DD, JD, FD) {
+         let kD;
+         try {
+           return yield Promise.race([DD, new Promise(((DD, sD) => {
+             kD = hs((() => {
+               try {
+                 null == FD || FD(), DD()
+               } catch (DD) {
+                 sD(DD)
+               }
+             }), JD)
+           }))])
+         } finally {
+           clearTimeout(kD)
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L713-L719` → after: `L603-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L603-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L603-L607) · [Before (L713-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L713-L719)

```diff
-       return 0 === pp.index(2) ? null : function(pp) {
-         return {
-           color: Xp(pp),
-           colour: Xp(pp),
-           fontSize: Xp(pp)
-         }
-       }(pp)
+       return Bs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
+         return typeof DD
+       } : function(DD) {
+         return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
+       }, Bs(DD)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L722-L726` → after: `L610-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L610-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L610-L628) · [Before (L722-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L722-L726)

```diff
-     function Wp(pp) {
-       return {
-         icon: pp.str(),
-         style: mp(pp)
-       }
+     function Ls(DD, JD, FD) {
+       return (JD = function(DD) {
+         var JD = function(DD) {
+           if ("object" != Bs(DD) || !DD) return DD;
+           var JD = DD[Symbol.toPrimitive];
+           if (void 0 !== JD) {
+             var FD = JD.call(DD, "string");
+             if ("object" != Bs(FD)) return FD;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
+           }
+           return String(DD)
+         }(DD);
+         return "symbol" == Bs(JD) ? JD : JD + ""
+       }(JD)) in DD ? Object.defineProperty(DD, JD, {
+         value: FD,
+         enumerable: !0,
+ ... (3 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L729-L736` → after: `L631-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L631-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L631-L637) · [Before (L729-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L729-L736)

```diff
-     function cp(pp) {
-       const op = pp.index(3);
-       return 0 === op ? {
-         string: pp.str()
-       } : 1 === op ? {
-         styledEntityName: Lp(pp)
-       } : {
-         styledTranslatedText: np(pp)
+     function Ss(DD, JD) {
+       var FD = Object.keys(DD);
+       if (Object.getOwnPropertySymbols) {
+         var kD = Object.getOwnPropertySymbols(DD);
+         JD && (kD = kD.filter((function(JD) {
+           return Object.getOwnPropertyDescriptor(DD, JD).enumerable
+         }))), FD.push.apply(FD, kD)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L741-L742` → after: `L643-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L643-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L643-L651) · [Before (L741-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L741-L742)

```diff
-       const op = pp.index(3);
-       return 0 === op ? null : 1 === op ? pp.str() : pp.long()
+       for (var JD = 1; arguments.length > JD; JD++) {
+         var FD = null != arguments[JD] ? arguments[JD] : {};
+         JD % 2 ? Ss(Object(FD), !0).forEach((function(JD) {
+           Ls(DD, JD, FD[JD])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : Ss(Object(FD)).forEach((function(JD) {
+           Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
+         }))
+       }
+       return DD
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L746` → after: `L656-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L656-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L656-L684) · [Before (L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L746)

```diff
-       return 0 === pp.index(2) ? null : pp.float()
+       var JD;
+       const FD = globalThis._posthogChunkIds,
+         kD = globalThis._debugIds;
+       if (!FD && !kD) return;
+       const sD = FD ? Object.keys(FD) : [],
+         UD = kD ? Object.keys(kD) : [];
+       if (cs && Zs(FD, sD, qs) && Zs(kD, UD, Is)) return cs;
+       qs = FD ? fs({}, FD) : void 0, Is = kD ? fs({}, kD) : void 0, cs = {}, null !== (JD = ns) && void 0 !== JD || (ns = {});
+       const xD = (JD, FD) => {
+         for (const sD of JD) {
+           const JD = FD[sD];
+           if (!JD) continue;
+           const UD = null == ns ? void 0 : ns[sD];
+           if (UD) {
+             cs[UD] = JD;
+             continue
+ ... (13 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L749-L750` → after: `L687-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L687-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L687-L703) · [Before (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L749-L750)

```diff
-     function Pp(pp) {
-       return 0 === pp.index(2) ? null : function(pp) {
+     function Zs(DD, JD, FD) {
+       return DD && FD ? JD.length === Object.keys(FD).length && JD.every((JD => DD[JD] === FD[JD])) : DD === FD
+     }
+     var Vs = class {
+       constructor(DD, JD) {
+         let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
+         this.coercers = DD, this.stackParser = JD, this.modifiers = FD
+       }
+       buildFromUnknown(DD) {
+         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const FD = JD && JD.mechanism || {
+             handled: !0,
+             type: "generic"
+           },
+           kD = this.buildCoercingContext(FD, JD, 0).apply(DD),
+           sD = this.buildParsingContext(JD),
+ ... (1 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L752-L757` → after: `L705-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L705-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L705-L706) · [Before (L752-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L752-L757)

```diff
-           color: Xp(pp),
-           colour: Xp(pp),
-           fontWeight: Gp(pp),
-           fontStyle: Xp(pp),
-           fontSize: Xp(pp),
-           opacity: wp(pp)
+           $exception_list: this.convertToExceptionList(UD, FD),
+           $exception_level: "error"
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L768-L789` → after: `L709-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L709-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L709-L714) · [Before (L768-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L768-L789)

```diff
-     }
- 
-     function Yp(pp) {
-       return pp.str()
-     }
- 
-     function xp(pp) {
-       return pp.Bl(Yp)
-     }
- 
-     function Qp(pp) {
-       return 0 === pp.index(2) ? null : xp(pp)
-     }
- 
-     function Ep(pp) {
-       return {
- ... (6 more removed lines; see GitHub link above)
+       modifyFrames(DD) {
+         var JD = this;
+         return gF((function*() {
+           for (const FD of DD) FD.stacktrace && FD.stacktrace.frames && LF(FD.stacktrace.frames) && (FD.stacktrace.frames = yield JD.applyModifiers(FD.stacktrace.frames));
+           return DD
+         }))()
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L791-L797` → after: `L716-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L716-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L716-L723) · [Before (L791-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L791-L797)

```diff
-     }
- 
-     function hp(pp) {
-       return {
-         type: pp.str(),
-         action: pp.str(),
-         style: Pp(pp)
+       coerceFallback(DD) {
+         var JD;
+         return {
+           type: "Error",
+           value: "Unknown error",
+           stack: null === (JD = DD.syntheticException) || void 0 === JD ? void 0 : JD.stack,
+           synthetic: !0
+         }
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L799-L816` → after: `L725-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L725-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L725-L735) · [Before (L799-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L799-L816)

```diff
-     }
- 
-     function tp(pp) {
-       const op = pp.index(7);
-       return 0 === op ? {
-         string: pp.str()
-       } : 1 === op ? {
-         entityName: Lp(pp)
-       } : 2 === op ? {
-         translatedText: np(pp)
-       } : 3 === op ? {
-         styledIcon: Wp(pp)
-       } : 4 === op ? {
-         lp: Hp(pp)
-       } : 5 === op ? {
-         styledProgressBar: Ep(pp)
- ... (2 more removed lines; see GitHub link above)
+       parseStacktrace(DD, JD) {
+         var FD;
+         let kD, sD;
+         if (null != DD.cause && (kD = this.parseStacktrace(DD.cause, JD)), "" != DD.stack && null != DD.stack) try {
+           sD = this.applyChunkIds(this.stackParser(DD.stack, DD.synthetic ? JD.skipFirstLines : 0), JD.chunkIdMap)
+         } catch (DD) {}
+         return fs(fs({}, DD), {}, {
+           cause: kD,
+           stack: sD,
+           errors: null === (FD = DD.errors) || void 0 === FD ? void 0 : FD.map((DD => this.parseStacktrace(DD, JD)))
+         })
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L818-L823` → after: `L737-L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L737-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L737-L889) · [Before (L818-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L818-L823)

```diff
-     }
- 
-     function ep(pp) {
-       return pp.Bl(tp)
-     }
-     const fp = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];
+       applyChunkIds(DD, JD) {
+         return DD.map((DD => (DD.filename && JD && (DD.chunk_id = JD[DD.filename]), DD)))
+       }
+       applyCoercers(DD, JD) {
+         for (const FD of this.coercers)
+           if (FD.match(DD)) return FD.coerce(DD, JD);
+         return this.coerceFallback(JD)
+       }
+       applyModifiers(DD) {
+         var JD = this;
+         return gF((function*() {
+           let FD = DD;
+           for (const DD of JD.modifiers) FD = yield DD(FD);
+           return FD
+         }))()
+       }
+ ... (137 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L826` → after: `L892-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L892-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L892-L894) · [Before (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L826)

```diff
-       return fp[pp.index(5)]
+       if (!DD || "<anonymous>" === DD) return !1;
+       const JD = bs.exec(DD);
+       return !JD || Ts.includes(JD[1].toLowerCase())
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L829-L830` → after: `L897-L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L897-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L897-L904) · [Before (L829-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L829-L830)

```diff
-     function Np(pp) {
-       return 0 === pp.index(2) ? null : pp.double()
+     function ms(DD, JD, FD, kD, sD) {
+       const UD = {
+         platform: DD,
+         filename: JD,
+         function: "<anonymous>" === FD ? "?" : FD,
+         in_app: is(JD)
+       };
+       return qF(kD) || (UD.lineno = kD), qF(sD) || (UD.colno = sD), UD
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L832-L843` → after: `L906-L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L906-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L906-L918) · [Before (L832-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L832-L843)

```diff
- 
-     function po(pp) {
-       return 0 === pp.index(2) ? null : function(pp) {
-         return {
-           Pg: Np(pp),
-           Hg: pp.double(),
-           ug: pp.double(),
-           Yg: pp.bool(),
-           description: ep(pp),
-           xg: pp.str(),
-           scale: Np(pp),
-           rotation: Np(pp)
+     const Ks = (DD, JD) => {
+         const FD = -1 !== DD.indexOf("safari-extension"),
+           kD = -1 !== DD.indexOf("safari-web-extension");
+         return FD || kD ? [-1 !== DD.indexOf("@") ? DD.split("@")[0] : "?", FD ? `safari-extension:${JD}` : `safari-web-extension:${JD}`] : [DD, JD]
+       },
+       Es = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
+       Ys = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
+       Ms = /\((\S*)(?::(\d+))(?::(\d+))\)/,
+       Ns = (DD, JD) => {
+         const FD = Es.exec(DD);
+         if (FD) {
+           const [, DD, kD, sD] = FD;
+           return ms(JD, DD, "?", +kD, +sD)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L845-L846` → after: `L920-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L920-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L920-L944) · [Before (L845-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L845-L846)

```diff
-       }(pp)
-     }
+         const kD = Ys.exec(DD);
+         if (kD) {
+           if (kD[2] && 0 === kD[2].indexOf("eval")) {
+             const DD = Ms.exec(kD[2]);
+             DD && (kD[2] = DD[1], kD[3] = DD[2], kD[4] = DD[3])
+           }
+           const [DD, FD] = Ks(kD[1] || "?", kD[2]);
+           return ms(JD, FD, DD, kD[3] ? +kD[3] : void 0, kD[4] ? +kD[4] : void 0)
+         }
+       },
+       as = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
+       Rs = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
+       Hs = (DD, JD) => {
+         const FD = as.exec(DD);
+         if (FD) {
+           if (FD[3] && FD[3].indexOf(" > eval") > -1) {
+ ... (9 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L848-L849` → after: `L946-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L946-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L946-L947) · [Before (L848-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L848-L849)

```diff
-     function oo(pp) {
-       return 0 === pp.index(2) ? null : pp.bool()
+     function gs(DD, JD) {
+       return DD.filename === JD.filename && DD.function === JD.function && DD.module === JD.module && DD.lineno === JD.lineno && DD.colno === JD.colno
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L853-L861` → after: `L951-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L951-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L951-L964) · [Before (L853-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L853-L861)

```diff
-       return 0 === pp.index(2) ? null : function(pp) {
-         return {
-           Eg: pp.double(),
-           icon: pp.str(),
-           label: ep(pp),
-           hg: pp.bool(),
-           scale: Np(pp),
-           rotation: Np(pp),
-           tg: oo(pp)
+       for (let JD = 1; 10 >= JD; JD++) {
+         const FD = DD.length - 2 * JD;
+         if (0 > FD) break;
+         let kD = !0;
+         for (let sD = 0; JD > sD; sD++)
+           if (!gs(DD[FD + sD], DD[FD + JD + sD])) {
+             kD = !1;
+             break
+           } if (kD) {
+           for (let kD = 0; JD > kD; kD++) DD[FD + kD] = DD[FD + JD + kD];
+           return DD.length = FD + JD, {
+             start: FD,
+             length: JD
+           }
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L863` → after: `L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L966) · [Before (L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L863)

```diff
-       }(pp)
+       }
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L866-L881` → after: `L969-L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L969-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L969-L972) · [Before (L866-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L866-L881)

```diff
-     function Zo(pp) {
-       return 0 === pp.index(2) ? null : function(pp) {
-         return {
-           Pg: Np(pp),
-           Kg: pp.double(),
-           Ng: pp.double(),
-           pZ: pp.double(),
-           gravity: pp.double(),
-           oZ: pp.double(),
-           gZ: pp.double(),
-           ZZ: pp.double(),
-           Yg: pp.bool(),
-           description: ep(pp),
-           icon: Xp(pp)
-         }
-       }(pp)
+     function Ps(DD, JD) {
+       const FD = JD.start + JD.length,
+         kD = Os(DD, JD);
+       kD && DD.splice(FD + kD === DD.length ? FD : JD.start, kD)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L884-L894` → after: `L975-L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L975-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L975-L978) · [Before (L884-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L884-L894)

```diff
-     function To(pp) {
-       return 0 === pp.index(2) ? null : function(pp) {
-         return {
-           speed: pp.double(),
-           zZ: pp.double(),
-           label: ep(pp),
-           icon: Xp(pp),
-           scale: Np(pp),
-           rotation: Np(pp)
-         }
-       }(pp)
+     function ls(DD, JD) {
+       let FD = JD.start;
+       for (; FD > 0 && gs(DD[FD - 1], DD[FD - 1 + JD.length]);) FD--;
+       return JD.start - FD
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L897-L898` → after: `L981-L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L981-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L981-L985) · [Before (L897-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L897-L898)

```diff
-     function zo(pp) {
-       return 0 === pp.index(2) ? null : pp.long()
+     function Os(DD, JD) {
+       const FD = JD.start + JD.length;
+       let kD = FD;
+       for (; DD.length > kD && gs(DD[kD], DD[kD - JD.length]);) kD++;
+       return kD - FD
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L901-L911` → after: `L988-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L988-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L988-L992) · [Before (L901-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L901-L911)

```diff
-     function Oo(pp) {
-       return 0 === pp.index(2) ? null : function(pp) {
-         return {
-           DZ: pp.long(),
-           aZ: pp.double(),
-           BZ: pp.double(),
-           IZ: zo(pp),
-           label: ep(pp),
-           icon: Xp(pp)
-         }
-       }(pp)
+     function Qs(DD, JD) {
+       const FD = JD[0];
+       let kD = DD.length - (FD ? ls(DD, FD) : 0);
+       for (const sD of JD) kD -= Os(DD, sD);
+       return kD
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L914-L921` → after: `L995-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L995-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L995-L999) · [Before (L914-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L914-L921)

```diff
-     function Do(pp) {
-       return {
-         type: Kp(pp),
-         progressBar: po(pp),
-         timedClick: go(pp),
-         gravityBar: Zo(pp),
-         precisionBar: To(pp),
-         rhythmClick: Oo(pp)
+     function Xs(DD, JD, FD) {
+       for (let kD = 0; DD.length > kD; kD++) {
+         const sD = DD[(JD + kD) % DD.length],
+           UD = DD[(FD + kD) % DD.length];
+         if (sD !== UD) return UD > sD
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L924` → after: `L1003-L1112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1003-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L1003-L1112) · [Before (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L924)

```diff
-     const ao = ["playerGone", "rateLimited"];
+     var ws = class {
+         match(DD) {
+           return this.isDOMException(DD) || this.isDOMError(DD)
+         }
+         coerce(DD, JD) {
+           const FD = IF(DD.stack);
+           return {
+             type: this.getType(DD),
+             value: this.getValue(DD),
+             stack: FD ? DD.stack : void 0,
+             cause: DD.cause ? JD.next(DD.cause) : void 0,
+             synthetic: !1
+           }
+         }
+         getType(DD) {
+           return this.isDOMError(DD) ? "DOMError" : "DOMException"
+ ... (94 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L927-L929` → after: `L1115-L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1115-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L1115-L1122) · [Before (L927-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L927-L929)

```diff
-       return 0 === pp.index(2) ? null : function(pp) {
-         return ao[pp.index(2)]
-       }(pp)
+       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
+       const FD = Object.keys(DD);
+       if (FD.sort(), !FD.length) return "[object has no keys]";
+       for (let kD = FD.length; kD > 0; kD--) {
+         const DD = FD.slice(0, kD).join(", ");
+         if (JD >= DD.length) return kD === FD.length ? DD : DD.length > JD ? `${DD.slice(0,JD)}...` : DD
+       }
+       return ""
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L933` → after: `L1248-L1318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1248-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L1248-L1318) · [Before (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L933)

```diff
-       return pp.float()
+       var JD;
+       return DD ? {
+         enabled: null !== (JD = DD.enabled) && void 0 !== JD ? JD : jU.enabled,
+         max_bytes: yU(DD.max_bytes, jU.max_bytes)
+       } : fs({}, jU)
+     }
+     var eU = class {
+       constructor(DD) {
+         this._entries = [], this._totalBytes = 0, this._config = tU(DD)
+       }
+       setConfig(DD) {
+         this._config = tU(DD), this._trimToMaxBytes()
+       }
+       add(DD) {
+         const JD = function(DD) {
+           let JD;
+ ... (55 more added lines; see GitHub link above)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L937` → after: `L1330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L1330) · [Before (L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L937)

```diff
-       return pp.Bl(Io)
+       return "string" == typeof DD || DD
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L941` → after: `L1334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L1334) · [Before (L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L941)

```diff
-       return 0 === pp.index(2) ? null : bo(pp)
+       return "string" == typeof DD ? DD : void 0
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L944-L945` → after: `L1372-L1396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1372-L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L1372-L1396) · [Before (L944-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L944-L945)

```diff
-     function qo(pp) {
-       return 0 === pp.index(2) ? null : ep(pp)
+     function ZU() {
+       return ZU = gF((function*(DD) {
+         let JD = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           FD = arguments.length > 2 ? arguments[2] : void 0;
+         try {
+           const JD = (new TextEncoder).encode(DD),
+             FD = new globalThis.CompressionStream("gzip"),
+             sD = FD.writable.getWriter(),
+             UD = sD.write(JD).then((() => sD.close())).catch((kD = gF((function*(DD) {
+               try {
+                 yield sD.abort(DD)
+               } catch (DD) {}
+               throw DD
+             })), function(DD) {
+               return kD.apply(this, arguments)
+             })),
+ ... (9 more added lines; see GitHub link above)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L948-L949` → after: `L1399-L1414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1399-L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L1399-L1414) · [Before (L948-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L948-L949)

```diff
-     function Co(pp) {
-       return pp.long()
+     function VU(DD, JD) {
+       if (null == DD) return {};
+       var FD, kD, sD = function(DD, JD) {
+         if (null == DD) return {};
+         var FD = {};
+         for (var kD in DD)
+           if ({}.hasOwnProperty.call(DD, kD)) {
+             if (JD.includes(kD)) continue;
+             FD[kD] = DD[kD]
+           } return FD
+       }(DD, JD);
+       if (Object.getOwnPropertySymbols) {
+         var UD = Object.getOwnPropertySymbols(DD);
+         for (kD = 0; UD.length > kD; kD++) JD.includes(FD = UD[kD]) || {}.propertyIsEnumerable.call(DD, FD) && (sD[FD] = DD[FD])
+       }
+       return sD
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L953-L955` → after: `L1443-L1445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1443-L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L1443-L1445) · [Before (L953-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L953-L955)

```diff
-       return 0 === pp.index(2) ? null : function(pp) {
-         return pp.Bl(Co)
-       }(pp)
+       return function(DD) {
+         return MU.test(DD)
+       }(DD) || vU.test(DD) || PU.test(DD)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L959-L964` → after: `L1449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L1449) · [Before (L959-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L959-L964)

```diff
-       return 0 === pp.index(2) ? null : function(pp) {
-         return {
-           fp: pp.str(),
-           zo: pp.long()
-         }
-       }(pp)
+       return DD.split("&", 129).length > 128
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L967-L969` → after: `L1452-L1458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1452-L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L1452-L1458) · [Before (L967-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L967-L969)

```diff
-     function ro(pp) {
-       const op = pp.index(3);
-       return 0 === op ? null : 1 === op ? pp.str() : np(pp)
+     function sx(DD, JD, FD) {
+       return Fx(DD) || JD.includes(";") && function(DD) {
+         return DD.split(";").some((DD => Fx(DD.split("=", 1)[0])))
+       }(JD) ? bU : RU.test(JD) ? FD ? zx(JD, {
+         allowNestedUrls: !1,
+         stripPunctuation: !0
+       }) : bU : JD
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L972` → after: `L1461-L1471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1461-L1471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L1461-L1471) · [Before (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L972)

```diff
-     function Vo(pp) {
+     function Ux(DD, JD) {
+       const FD = new URLSearchParams;
+       let kD = !1,
+         sD = !1;
+       for (const [UD, xD] of new URLSearchParams(DD)) {
+         const DD = jx(UD),
+           dD = jx(xD);
+         kD || (kD = DD !== UD || dD !== xD);
+         const uD = sx(DD, dD, JD);
+         kD || (kD = uD !== dD), sD = Fx(DD) || uD !== dD, FD.append(DD, uD)
+       }
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L974-L976` → after: `L1473-L1475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1473-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L1473-L1475) · [Before (L974-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L974-L976)

```diff
-         lZ: pp.str(),
-         bZ: pp.str(),
-         jZ: pp.str()
+         changed: kD,
+         lastFieldSensitive: sD,
+         serialized: FD.toString()
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L980` → after: `L1479-L1484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1479-L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L1479-L1484) · [Before (L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L980)

```diff
-     function vo(pp) {
+     function xx(DD, JD) {
+       if (!DD.includes("=")) return {
+         value: dx(DD, JD),
+         lastFieldSensitive: !1
+       };
+       const FD = Ux(DD, JD);
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L982-L985` → after: `L1486-L1487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1486-L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L1486-L1487) · [Before (L982-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L982-L985)

```diff
-         vp: pp.str(),
-         Sp: Xp(pp),
-         Rp: Xp(pp),
-         Fp: xp(pp)
+         value: FD.changed ? FD.serialized : DD,
+         lastFieldSensitive: FD.lastFieldSensitive
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L989-L990` → after: `L1491-L1495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1491-L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L1491-L1495) · [Before (L989-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L989-L990)

```diff
-     function So(pp) {
-       return pp.Bl(vo)
+     function dx(DD, JD) {
+       return JD ? zx(DD, {
+         allowNestedUrls: !1,
+         stripPunctuation: !0
+       }) : RU.test(DD) ? bU : DD
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L993-L998` → after: `L1498-L1523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1498-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L1498-L1523) · [Before (L993-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L993-L998)

```diff
-     function Ro(pp) {
-       return {
-         sZ: pp.str(),
-         x: pp.long(),
-         y: pp.long(),
-         z: pp.long()
+     function ux(DD, JD, FD) {
+       return "#" === DD ? !JD.fragment && (JD.fragment = !0) : "?" === DD && (JD.fragment ? "=" !== FD && !JD.fragmentQuery && (JD.fragmentQuery = !0) : !JD.query && (JD.query = !0))
+     }
+ 
+     function px(DD, JD) {
+       var FD;
+       if (DD.length > 8192 && oU.test(DD)) return bU;
+       const {
+         address: kD,
+         suffix: sD
+       } = JD.stripPunctuation ? function(DD) {
+         let JD = DD.length;
+         for (; JD > 0 && ".,;:!?)]}'".includes(DD[JD - 1]);) JD--;
+         return {
+           address: DD.slice(0, JD),
+           suffix: DD.slice(JD)
+ ... (10 more added lines; see GitHub link above)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1002-L1003` → after: `L1555-L1585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1555-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L1555-L1585) · [Before (L1002-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L1002-L1003)

```diff
-     function Fo(pp) {
-       return pp.Bl(Ro)
+     function zx(DD, JD) {
+       return DD.replace(NU, (FD => function(DD, JD) {
+         const FD = function(DD) {
+           if (!DD.includes("://")) return [];
+           const JD = [...DD.matchAll(gU)].map((DD => DD.index)),
+             FD = [],
+             kD = {
+               query: !1,
+               fragment: !1,
+               fragmentQuery: !1
+             };
+           let sD = 0,
+             UD = !1,
+             xD = "";
+           for (let dD = 0; DD.length > dD && JD.length > sD; dD++) {
+             JD[sD] === dD && (dD > 0 && "=" !== xD && FD.push(dD), sD++);
+ ... (15 more added lines; see GitHub link above)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1007-L1013` → after: `L1589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L1589) · [Before (L1007-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L1007-L1013)

```diff
-       return 0 === pp.index(2) ? null : function(pp) {
-         return {
-           eZ: pp.float(),
-           fZ: pp.long(),
-           KZ: pp.long()
-         }
-       }(pp)
+       return DD.replace(YU, bU)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1017-L1025` → after: `L1593-L1598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1593-L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L1593-L1598) · [Before (L1017-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L1017-L1025)

```diff
-       return {
-         blockName: pp.str(),
-         HZ: pp.bool(),
-         uZ: pp.bool(),
-         YZ: pp.bool(),
-         xZ: pp.float(),
-         QZ: pp.float(),
-         EZ: pp.long(),
-         hZ: Ao(pp)
+       let JD = 0,
+         FD = !1;
+       for (let kD = DD.length - 1; kD >= 0; kD--) {
+         let sD = DD.charCodeAt(kD) - 48;
+         if (0 > sD || sD > 9) return !1;
+         FD && (sD *= 2, sD > 9 && (sD -= 9)), JD += sD, FD = !FD
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1030-L1032` → after: `L1604-L1619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1604-L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L1604-L1619) · [Before (L1030-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L1030-L1032)

```diff
-       return 0 === pp.index(2) ? null : function(pp) {
-         return pp.Bl(yo)
-       }(pp)
+       const JD = [];
+       for (let UD = AU.exec(DD); null !== UD; UD = AU.exec(DD)) JD.push({
+         digits: UD[0],
+         start: UD.index,
+         end: UD.index + UD[0].length
+       });
+       let FD = "",
+         kD = 0,
+         sD = 0;
+       for (; JD.length > sD;) {
+         let UD = "",
+           xD = -1;
+         for (let DD = sD; JD.length > DD && (UD += JD[DD].digits, 19 >= UD.length); DD++) UD.length >= 13 && tx(UD) && (xD = DD);
+         0 > xD ? sD++ : (FD += DD.slice(kD, JD[sD].start) + bU, kD = JD[xD].end, sD = xD + 1)
+       }
+       return FD + DD.slice(kD)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1035-L1038` → after: `L1623-L1630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1623-L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L1623-L1630) · [Before (L1035-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L1035-L1038)

```diff
-     function Jo(pp) {
-       return {
-         GZ: pp.str(),
-         wZ: so(pp)
+     function hx(DD, JD) {
+       try {
+         return Bx(DD, JD, {
+           ancestors: new WeakSet,
+           remainingNodes: 1e4
+         }, 0)
+       } catch (DD) {
+         return []
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1042` → after: `L1634-L1713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1634-L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L1634-L1713) · [Before (L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L1042)

```diff
-     function Lo(pp) {
+     function rx(DD, JD, FD, kD) {
+       if (0 >= FD.remainingNodes) return {
+         stringValue: ks
+       };
+       if (FD.remainingNodes--, TF(DD)) return {
+         boolValue: DD
+       };
+       if ("bigint" == typeof DD) return function(DD, JD) {
+         const FD = DD.toString(),
+           kD = BigInt("9223372036854775808");
+         return DD >= kD || -kD > DD ? (null == JD || JD.debug(`Attribute ${FD} is outside the int64 range; encoding it as a string`), {
+           stringValue: FD
+         }) : {
+           intValue: FD
+         }
+       }(DD, JD);
+ ... (64 more added lines; see GitHub link above)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1044-L1045` → after: `L1715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L1715) · [Before (L1044-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L1044-L1045)

```diff
-         blockName: pp.str(),
-         frequency: pp.float()
+         stringValue: Us(String(DD))
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1049-L1050` → after: `L1719-L1734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1719-L1734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L1719-L1734) · [Before (L1049-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L1049-L1050)

```diff
-     function ko(pp) {
-       return pp.Bl(Lo)
+     function Gx(DD, JD, FD, kD) {
+       const sD = [],
+         UD = Math.min(DD.length, 1e3);
+       let xD = 0;
+       for (; UD > xD && FD.remainingNodes > 0; xD++) try {
+         const UD = xD in DD ? DD[xD] : void 0;
+         if (ZF(UD)) continue;
+         sD.push(rx(UD, JD, FD, kD))
+       } catch (DD) {
+         sD.push({
+           stringValue: ss
+         })
+       }
+       return DD.length > xD && sD.push({
+         stringValue: ks
+       }), sD
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1053-L1059` → after: `L1737-L1764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1737-L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L1737-L1764) · [Before (L1053-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L1053-L1059)

```diff
-     function Mo(pp) {
-       return {
-         oT: pp.str(),
-         gT: pp.str(),
-         frequency: pp.float(),
-         ZT: ko(pp)
-       }
+     function Bx(DD, JD, FD, kD) {
+       const sD = [];
+       for (const UD in DD)
+         if (yx.call(DD, UD)) {
+           if (!UD) {
+             null == JD || JD.debug("Dropping an attribute with an empty key");
+             continue
+           }
+           if (sD.length >= 1e3 || 0 >= FD.remainingNodes) {
+             null == JD || JD.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
+             break
+           }
+           try {
+             const xD = DD[UD];
+             if (CF(xD) || qF(xD)) continue;
+             sD.push({
+ ... (12 more added lines; see GitHub link above)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1062-L1063` → after: `L1767-L1785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1767-L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L1767-L1785) · [Before (L1062-L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L1062-L1063)

```diff
-     function no(pp) {
-       return pp.Bl(Mo)
+     function Lx(DD, JD, FD) {
+       return fs(fs(fs(fs({}, xs({}, DD.resourceAttributes)), {}, {
+         "service.name": DD.serviceName || "unknown_service"
+       }, DD.environment && {
+         "deployment.environment": DD.environment
+       }), DD.serviceVersion && {
+         "service.version": DD.serviceVersion
+       }), {}, {
+         "telemetry.sdk.name": JD,
+         "telemetry.sdk.version": FD
+       })
+     }
+     const Sx = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];
+ 
+     function fx(DD, JD) {
+       const FD = xs({}, DD),
+ ... (3 more added lines; see GitHub link above)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1067-L1073` → after: `L1830-L1833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1830-L1833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L1830-L1833) · [Before (L1067-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L1067-L1073)

```diff
-       return {
-         blockName: pp.str(),
-         radius: pp.long(),
-         DT: pp.long(),
-         MZ: pp.long(),
-         nZ: pp.long(),
-         aT: pp.float()
+       try {
+         return Us(String(DD))
+       } catch (DD) {
+         return ss
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1077-L1078` → after: `L1837-L1883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1837-L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L1837-L1883) · [Before (L1077-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L1077-L1078)

```diff
-     function mo(pp) {
-       return pp.Bl(Xo)
+     function Cx(DD, JD, FD, kD) {
+       const sD = DD.level || "info",
+         {
+           text: UD,
+           number: xD
+         } = qx[sD] || Ix,
+         dD = function() {
+           let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
+           return String(DD) + "000000"
+         }(VF(kD) ? kD : void 0),
+         uD = {};
+       JD.distinctId && (uD.posthogDistinctId = JD.distinctId), JD.sessionId && (uD.sessionId = JD.sessionId), JD.windowId && (uD["window.id"] = JD.windowId), ZF(JD.sessionStartTimestamp) || (uD.sessionStartTimestamp = String(JD.sessionStartTimestamp)), ZF(JD.lastActivityTimestamp … [truncated]
+       const pD = fs({}, uD),
+         zD = DD.attributes;
+       if (zD) {
+         let DD = [];
+ ... (31 more added lines; see GitHub link above)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1081` → after: `L1886-L1890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1886-L1890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L1886-L1890) · [Before (L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L1081)

```diff
-     function Wo(pp) {
+     function Zx(DD, JD, FD) {
+       return Lx(DD, JD, FD)
+     }
+ 
+     function Vx(DD, JD, FD, kD) {
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1083-L1089` → after: `L1892-L1903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1892-L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L1892-L1903) · [Before (L1083-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L1083-L1089)

```diff
-         MZ: pp.long(),
-         nZ: pp.long(),
-         XZ: pp.long(),
-         mZ: pp.bool(),
-         WZ: Jo(pp),
-         NZ: no(pp),
-         zT: mo(pp)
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
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1093-L1094` → after: `L1926-L1927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1926-L1927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L1926-L1927) · [Before (L1093-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L1093-L1094)

```diff
-     function co(pp) {
-       return pp.Bl(Wo)
+     function Tx() {
+       return .75 + .5 * Math.random()
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1098-L1101` → after: `L2077-L2328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2077-L2328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L2077-L2328) · [Before (L1098-L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L1098-L1101)

```diff
-       return 0 === pp.index(2) ? null : function(pp) {
-         return {
-           name: pp.str(),
-           jT: Xp(pp)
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
+ ... (236 more added lines; see GitHub link above)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1103` → after: `L2330-L2386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2330-L2386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L2330-L2386) · [Before (L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L1103)

```diff
-       }(pp)
+       }
+     };
+     const Nx = function(DD) {
+         let {
+           debugEnabled: JD
+         } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const FD = {
+           _log(FD) {
+             let kD;
+             try {
+               kD = typeof window > "u" ? void 0 : window
+             } catch (DD) {
+               return
+             }
+             for (var UD = arguments.length, xD = new Array(UD > 1 ? UD - 1 : 0), dD = 1; dD < UD; dD++) xD[dD - 1] = arguments[dD];
+             kD && (sD.DEBUG || kD.POSTHOG_DEBUG || JD) && !qF(kD.console) && kD.console && ("__rrweb_original__" in kD.console[FD] ? kD.console[FD].__rrweb_original__ : kD.console[FD])(DD, ...xD)
+ ... (41 more added lines; see GitHub link above)
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1107-L1110` → after: `L2396-L2409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2396-L2409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L2396-L2409) · [Before (L1107-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L1107-L1110)

```diff
-       return 0 === pp.index(2) ? null : function(pp) {
-         return {
-           terrain: Go(pp),
-           qT: mo(pp)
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

#### 102. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1112` → after: `L2411-L2424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2411-L2424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L2411-L2424) · [Before (L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L1112)

```diff
-       }(pp)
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

#### 103. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1116-L1121` → after: `L2429-L2445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2429-L2445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/330.js#L2429-L2445) · [Before (L1116-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/330.js#L1116-L1121)

```diff
-       return 0 === pp.index(2) ? null : function(pp) {
-         return {
-           layers: co(pp),
-           IT: wo(pp)
-         }
-       }(pp)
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/331.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/331.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824)

#### 1. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L4-L7` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/331.js#L4-L11) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/331.js#L4-L7)

```diff
-   43097: (pp, op, gp) => {
-     gp.d(op, {
-       b: () => Tp,
-       f: () => zp
+   42732: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       getBlockFaces: () => tD,
+       getBlockTextureUrl: () => eD,
+       getIngameIconUrl: () => rD,
+       getItemIconUrl: () => hD,
+       getItemTextureUrl: () => yD,
+       getParticleTextureUrl: () => GD
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L9-L12` → after: `L13-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L13-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/331.js#L13-L24) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/331.js#L9-L12)

```diff
-     let Zp = Number.NEGATIVE_INFINITY;
- 
-     function Tp() {
-       Zp = performance.now()
+     var kD = FD(12758),
+       sD = FD(42738),
+       UD = FD(12677),
+       xD = FD(5916);
+     const dD = new Set,
+       uD = new Set;
+     let pD = null;
+ 
+     function zD(DD) {
+       dD.has(DD) || (dD.add(DD), uD.add(DD), pD ??= setTimeout((() => {
+         console.warn(`Docs gallery: no default texture for ${uD.size} names`, [...uD]), uD.clear(), pD = null
+       }), 1e3))
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L16` → after: `L28-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L28-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/331.js#L28-L77) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/331.js#L16)

```diff
-       return op - Zp <= pp
+       try {
+         return (0, UD.getDefaultTexture)(DD, JD).url
+       } catch {
+         return zD(DD), null
+       }
+     }
+ 
+     function tD(DD) {
+       var JD, FD;
+       const UD = sD.l[DD];
+       if (!UD || UD.itemTexture || !UD.textureInfo) return null;
+       const {
+         textureInfo: dD,
+         texturePerSide: uD
+       } = UD, pD = DD => {
+         return "string" === typeof(JD = uD && Array.isArray(dD) ? dD[uD[DD]] : dD) ? jD(JD, xD.f.BLOCK) : JD && "object" === typeof JD && "animTextures" in JD ? jD((0, kD.j)(JD), xD.f.BLOCK) : null;
+ ... (34 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L19` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/331.js#L80) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/331.js#L19)

```diff
-   43077: (pp, op, gp) => {
+   42765: (DD, JD, FD) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L24-L52` → after: `L85-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L85-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/331.js#L85-L240) · [Before (L24-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/331.js#L24-L52)

```diff
-       stop: () => Zp,
-       fade: () => Zp,
-       rate: () => Zp,
-       getVolume: () => 0,
-       getRelativeVolume: () => 0,
-       setRelativeVolume: () => Zp,
-       setPannerAttr: () => Zp,
-       setPosition: () => Zp,
-       setMuffle: () => Zp
-     }
-   },
-   43105: (pp, op, gp) => {
-     gp.d(op, {
-       e: () => Ip,
-       h: () => Bp,
-       k: () => ap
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/332.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/332.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782)

#### 1. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/332.js#L4-L6) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/332.js#L4-L8)

```diff
-   43219: (pp, op, gp) => {
-     gp.d(op, {
-       d: () => bp,
-       h: () => ap,
-       k: () => Ip
+   42781: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       playDocsSound: () => uD
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L10-L17` → after: `L8-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/332.js#L8-L26) · [Before (L10-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/332.js#L10-L17)

```diff
-     var Zp = gp(2616),
-       Tp = gp(1670),
-       zp = gp(42912),
-       Op = gp(42921),
-       Dp = gp(42936);
-     const ap = new class {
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

#### 3. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L19-L23` → after: `L28-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L28-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/332.js#L28-L48) · [Before (L19-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/332.js#L19-L23)

```diff
-       apply(pp) {
-         const op = {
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

#### 4. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L25-L38` → after: `L50-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L50-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/332.js#L50-L71) · [Before (L25-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/332.js#L25-L38)

```diff
-         for (const Zp of pp.Vp) {
-           let pp = this.members.get(Zp.vp);
-           if (pp || (pp = {
-               name: null,
-               settings: {}
-             }, this.members.set(Zp.vp, pp), op.added.push(Zp.vp)), null !== Zp.Sp && (pp.name = Zp.Sp), null !== Zp.Rp || Zp.Fp.length > 0) {
-             const gp = null === Zp.Rp ? {} : JSON.parse(Zp.Rp);
-             Object.assign(pp.settings, gp);
-             for (const op of Zp.Fp) delete pp.settings[op], gp[op] = void 0;
-             op.settingChanges.push({
-               playerId: Zp.vp,
-               settings: gp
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/333.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/333.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L4-L9` → after: `L5-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L5-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/333.js#L5-L25) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/333.js#L4-L9)

```diff
-   43281: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       AchievementsMenuBody: () => yp,
-       AchievementsTabLabel: () => Vp,
-       AchievementsTabShown: () => Fp,
-       default: () => Sp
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

#### 2. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L11-L28` → after: `L27-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/333.js#L27-L31) · [Before (L11-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/333.js#L11-L28)

```diff
-     gp(41039);
-     var Zp = gp(64),
-       Tp = gp(432),
-       zp = gp(1401),
-       Op = gp(1521),
-       Dp = gp(1981),
-       ap = gp(43290),
-       Bp = gp(43322),
-       Ip = gp(43326),
-       lp = gp(43348),
-       bp = gp(43423),
-       jp = gp(43372),
-       qp = gp(43430),
-       Cp = gp(41085),
-       ip = gp(43438),
-       Up = gp(37850),
- ... (2 more removed lines; see GitHub link above)
+     var xD = "undefined" !== typeof Uint8ClampedArray,
+       dD = FD.g.__TYPEDARRAY_POOL;
+     dD.UINT8C || (dD.UINT8C = sD([32, 0])), dD.BUFFER || (dD.BUFFER = sD([32, 0]));
+     var uD = dD.DATA,
+       pD = dD.BUFFER;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L30` → after: `L33-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L33-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/333.js#L33-L151) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/333.js#L30)

```diff
-     function Vp() {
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
+       var JD = kD.log2(DD),
+         FD = uD[JD];
+       return FD.length > 0 ? FD.pop() : new ArrayBuffer(DD)
+     }
+ 
+     function tD(DD) {
+ ... (103 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L32-L55` → after: `L153-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L153-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/333.js#L153-L606) · [Before (L32-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/333.js#L32-L55)

```diff
-       const {
-         t: gp,
-         selectedLanguage: Zp
-       } = (0, Op.D)(), {
-         claimable: Tp
-       } = (0, Bp.f)(), zp = (0, Bp.j)(), Dp = (0, Cp.i)(zp ? null : qp.f), ap = (0, qp.g)("loaded" === Dp.status ? Dp.response : null, null), Ip = zp ? Tp.length : null !== (pp = null === (op = ap.snapshot) || void 0 === op ? void 0 : op.claimable.length) && void 0 !== pp ? pp :  … [truncated]
-       return (0, rp.jsxs)(rp.Fragment, {
-         children: [(0, rp.jsx)("span", {
-           className: "VisuallyHidden",
-           children: gp("achievements:tab")
-         }), Ip > 0 && (0, rp.jsx)("span", {
-           className: "AchievementsTabCount",
-           role: "img",
-           "aria-label": gp("achievements:toClaim", {
-             count: Ip.toLocaleString(lp)
-           }),
- ... (8 more removed lines; see GitHub link above)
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
+ ... (438 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L57-L59` → after: `L608-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L608-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/333.js#L608-L770) · [Before (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/333.js#L57-L59)

```diff
-       claimAll: async () => {
-         if (!ap.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
-         (0, Cp.e)()
+       sweepBipartite: function(DD, JD, FD, kD, sD, dD, tD, eD, GD, BD) {
+         for (var LD = 0, SD = 2 * DD, fD = DD - 1, nD = SD - 1, qD = FD; qD < kD; ++qD) {
+           var ID = dD[qD],
+             cD = SD * qD;
+           yD[LD++] = sD[cD + fD], yD[LD++] = -(ID + 1), yD[LD++] = sD[cD + nD], yD[LD++] = ID
+         }
+         for (qD = tD; qD < eD; ++qD) {
+           ID = BD[qD] + xD;
+           var CD = SD * qD;
+           yD[LD++] = GD[CD + fD], yD[LD++] = -ID, yD[LD++] = GD[CD + nD], yD[LD++] = ID
+         }
+         var ZD = LD >>> 1;
+         UD(yD, ZD);
+         var VD = 0,
+           bD = 0;
+         for (qD = 0; qD < ZD; ++qD) {
+ ... (147 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L64-L107` → after: `L1522-L2884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1522-L2884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/333.js#L1522-L2884) · [Before (L64-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/333.js#L64-L107)

```diff
-       const pp = (0, Bp.f)(),
-         op = !0 === pp.hidden;
-       (0, Zp.useEffect)((() => {
-         op && zp.b.openPage(Tp.t.SETTINGS)
-       }), [op]);
-       const gp = (0, Bp.j)(),
-         Op = (0, jp.d)(),
-         [ap] = (0, Zp.useState)(ip.g);
-       (0, Zp.useEffect)((() => {
-         (0, Dp.reportAnalyticsClick)({
-           id: "achievements.open_menu"
-         }), (0, ip.c)()
-       }), []);
-       const Ip = (0, Cp.i)(gp ? null : qp.f),
-         lp = (0, qp.g)("loaded" === Ip.status ? Ip.response : null, qp.c);
-       return gp || null !== lp.snapshot ? (0, rp.jsx)(yp, {
- ... (28 more removed lines; see GitHub link above)
+       var DD, JD = this.stride,
+         FD = new Array(JD.length);
+       for (DD = 0; DD < FD.length; ++DD) FD[DD] = [Math.abs(JD[DD]), DD];
+       FD.sort(xD);
+       var kD = new Array(FD.length);
+       for (DD = 0; DD < kD.length; ++DD) kD[DD] = FD[DD][1];
+       return kD
+     }
+ 
+     function uD(DD, JD) {
+       var FD = ["View", JD, "d", DD].join("");
+       JD < 0 && (FD = "View_Nil" + DD);
+       var sD = "generic" === DD;
+       if (-1 === JD) {
+         var UD = "function " + FD + "(a){this.data=a;};var proto=" + FD + ".prototype;proto.dtype='" + DD + "';proto.index=function(){return -1};proto.size=0;proto.dimension=-1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function(){return  … [truncated]
+         return new Function(UD)()
+ ... (1347 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L110-L172` → after: `L3140-L3281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR3140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L3140-L3281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/333.js#L3140-L3281) · [Before (L110-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/333.js#L110-L172)

```diff
-       })
-     }
- 
-     function Fp(pp) {
-       let {
-         children: op
-       } = pp;
-       const {
-         hidden: gp
-       } = (0, Bp.f)();
-       return !0 === gp ? null : (0, rp.jsx)(rp.Fragment, {
-         children: op
-       })
-     }
-     async function Ap(pp) {
-       if (!ap.achievementClientState.setShowcase(pp)) throw new Error("The showcase request wasn't sent")
- ... (47 more removed lines; see GitHub link above)
+       })(), DD
+     })();
+     fD.e.ArcRotateCameraKeyboardMoveInput = ZD;
+     var VD = FD(43494),
+       bD = FD(43476);
+     let TD = (() => {
+       var DD;
+       let JD, FD, kD, xD = [],
+         pD = [],
+         zD = [],
+         tD = [],
+         yD = [],
+         hD = [];
+       return DD = class {
+         constructor() {
+           this.wheelPrecision = (0, sD.l)(this, xD, 3), this.zoomToMouseLocation = ((0, sD.l)(this, pD), (0, sD.l)(this, zD, !1)), this.wheelDeltaPercentage = ((0, sD.l)(this, tD), (0, sD.l)(this, yD, 0)), this.customComputeDeltaFromMouseWheel = ((0, sD.l)(this, hD), null), this. … [truncated]
+ ... (126 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L174` → after: `L3283-L3361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR3283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L3283-L3361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/333.js#L3283-L3361) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/333.js#L174)

```diff
-       })
+       })(), DD
+     })();
+     fD.e.ArcRotateCameraMouseWheelInput = TD;
+     var iD, mD, KD = FD(43163);
+     class ED extends fD.g {
+       constructor(DD) {
+         super(DD)
+       }
+       addMouseWheel() {
+         return this.add(new TD), this
+       }
+       addPointers() {
+         return this.add(new cD), this
+       }
+       addKeyboard() {
+         return this.add(new ZD), this
+ ... (63 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L177` → after: `L4273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR4273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L4273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/333.js#L4273) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/333.js#L177)

```diff
-   43438: (pp, op, gp) => {
+   45694: (DD, JD, FD) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L179-L181` → after: `L4275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR4275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L4275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/333.js#L4275) · [Before (L179-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/333.js#L179-L181)

```diff
-       c: () => Dp,
-       g: () => Op,
-       h: () => zp
+       c: () => LD
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L183-L184` → after: `L4277-L4613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR4277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L4277-L4613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/333.js#L4277-L4613) · [Before (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/333.js#L183-L184)

```diff
-     const Zp = 5e3;
-     let Tp = null;
+     var kD = FD(43307),
+       sD = FD(43310),
+       UD = FD(43177),
+       xD = FD(43276),
+       dD = FD(43305),
+       uD = FD(45703),
+       pD = FD(43300),
+       zD = FD(43112),
+       jD = FD(43329),
+       tD = FD(43105),
+       eD = FD(43127),
+       yD = FD(43347),
+       hD = FD(43318),
+       rD = FD(43379);
+     var GD = FD(43182);
+     let BD = !1;
+ ... (321 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L186-L190` → after: `L4615-L4618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR4615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L4615-L4618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/333.js#L4615-L4618) · [Before (L186-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/333.js#L186-L190)

```diff
-     function zp(pp) {
-       Tp = {
-         key: pp,
-         atMs: performance.now()
-       }
+     function fD(DD, JD, FD) {
+       let kD = "";
+       for (const sD of DD) kD += sD;
+       return new LD(kD, JD, null, FD, DD)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L193-L194` → after: `L4621-L4627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR4621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L4621-L4627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/333.js#L4621-L4627) · [Before (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/333.js#L193-L194)

```diff
-     function Op() {
-       return Tp && performance.now() - Tp.atMs < Zp ? Tp.key : null
+     function nD(DD, JD) {
+       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+         kD = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+       const sD = JD.useDelayedTextureLoading;
+       JD.useDelayedTextureLoading = !1;
+       const UD = new LD(DD, JD, null, !1, null, null, null, void 0, !0, FD, kD);
+       return JD.useDelayedTextureLoading = sD, UD
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L197-L198` → after: `L4630-L4782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR4630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L4630-L4782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/333.js#L4630-L4782) · [Before (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/333.js#L197-L198)

```diff
-     function Dp() {
-       Tp = null
+     function qD(DD, JD, FD) {
+       const kD = jD.b.Parse((() => {
+         let kD = !1;
+         return DD.prefiltered && (kD = DD.prefiltered), new LD(FD + (DD.url ?? DD.name), JD, DD.extensions, !1, DD.files || null, null, null, void 0, kD, DD.forcedExtension)
+       }), DD, JD);
+       if (DD.boundingBoxPosition && (kD.boundingBoxPosition = xD.l.FromArray(DD.boundingBoxPosition)), DD.boundingBoxSize && (kD.boundingBoxSize = xD.l.FromArray(DD.boundingBoxSize)), DD.animations)
+         for (let sD = 0; sD < DD.animations.length; sD++) {
+           const JD = DD.animations[sD],
+             FD = (0, pD.b)("BABYLON.Animation");
+           FD && kD.animations.push(FD.Parse(JD))
+         }
+       return kD
+     }
+     SD || (SD = !0, LD.CreateFromImages = fD, LD.CreateFromPrefilteredData = nD, LD.Parse = qD, uD.g._CubeTextureParser = qD, (0, pD.c)("BABYLON.CubeTexture", LD))
+   },
+   45748: (DD, JD, FD) => {
+ ... (137 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/334.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/334.js` (81 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae)

#### 1. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L4)

```diff
-   43295: (pp, op, gp) => {
+   43442: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L8` → after: `L7-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L7-L9) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L8)

```diff
-       f: () => Tp
+       f: () => hD,
+       h: () => pD,
+       k: () => uD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L10` → after: `L11-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L11-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L11-L181) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L10)

```diff
-     var Zp = gp(41099);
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

#### 4. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L13-L16` → after: `L184-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L184-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L184-L204) · [Before (L13-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L13-L16)

```diff
-       const op = new Map;
-       for (const Zp of pp) {
-         var gp;
-         if (Zp) op.set(Zp.currency, (null !== (gp = op.get(Zp.currency)) && void 0 !== gp ? gp : 0) + Zp.amount)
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

#### 5. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L18-L22` → after: `L206-L29676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L206-L29676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L206-L29676) · [Before (L18-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L18-L22)

```diff
-       return [...op].map((pp => {
-         let [op, gp] = pp;
-         return {
-           currency: op,
-           amount: gp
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

#### 6. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L24-L44` → after: `L29678-L29709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR29678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L29678-L29709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L29678-L29709) · [Before (L24-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L24-L44)

```diff
-       }))
-     }
- 
-     function zp(pp) {
-       let op = 0;
-       for (const gp of pp.achClaims) op += gp.achXp;
-       return {
-         keys: pp.achClaims.map((pp => {
-           let {
-             achKey: op
-           } = pp;
-           return op
-         })),
-         xp: op,
-         rewards: Tp(pp.achClaims.map((pp => {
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

#### 7. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L46-L47` → after: `L29711-L29712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR29711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L29711-L29712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L29711-L29712) · [Before (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L46-L47)

```diff
-         }))),
-         newLevel: Zp.c ? pp.achNewLevel : null
+           this.onAfterParticlesRenderingObservable.notifyObservers(this)
+         }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L49-L57` → after: `L29714-L29715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR29714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L29714-L29715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L29714-L29715) · [Before (L49-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L49-L57)

```diff
-     }
- 
-     function Op(pp, op) {
-       const gp = [pp.newLevel, op.newLevel].filter((pp => null !== pp));
-       return {
-         keys: [...pp.keys, ...op.keys],
-         xp: pp.xp + op.xp,
-         rewards: Tp([...pp.rewards, ...op.rewards]),
-         newLevel: 0 === gp.length ? null : Math.max(...gp)
+       _prepareSkeleton(DD) {
+         this._skeletonsEnabled && DD.skeleton && (this._activeSkeletons.pushNoDuplicate(DD.skeleton) && (DD.skeleton.prepare(), this._activeBones.addCount(DD.skeleton.bones.length, !1)), DD.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(DD) && this.frameG … [truncated]
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L59-L78` → after: `L29717-L29728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR29717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L29717-L29728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L29717-L29728) · [Before (L59-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L59-L78)

```diff
-     }
-   },
-   43301: (pp, op, gp) => {
-     gp.d(op, {
-       c: () => qp
-     });
-     var Zp = gp(4400),
-       Tp = gp(4406),
-       zp = gp(41060),
-       Op = gp(41080),
-       Dp = gp(43309),
-       ap = gp(38460),
-       Bp = gp(41099),
-       Ip = gp(43317),
-       lp = gp(4396);
-     class bp {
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

#### 10. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L80-L81` → after: `L29730-L29737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR29730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L29730-L29737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L29730-L29737) · [Before (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L80-L81)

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

#### 11. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L83-L84` → after: `L29739-L29741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR29739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L29739-L29741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L29739-L29741) · [Before (L83-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L83-L84)

```diff
-       isUnlocked(pp) {
-         return Object.hasOwn(this.record.unlocks, pp)
+       _bindFrameBuffer(DD) {
+         let JD = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         this._useCurrentFrameBuffer || (DD && DD._multiviewTexture ? DD._multiviewTexture._bindFrameBuffer() : DD && DD.outputRenderTarget ? DD.outputRenderTarget._bindFrameBuffer() : this._engine._currentFrameBufferIsDefaultFrameBuffer() || this._engine.restoreDefaultFramebuffer … [truncated]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L86-L87` → after: `L29743-L29748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR29743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L29743-L29748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L29743-L29748) · [Before (L86-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L86-L87)

```diff
-       isClaimed(pp) {
-         return Object.hasOwn(this.record.claims, pp)
+       _clearFrameBuffer(DD) {
+         if (DD && DD._multiviewTexture);
+         else if (DD && DD.outputRenderTarget && !DD._renderingMultiview) {
+           const JD = DD.outputRenderTarget;
+           JD.onClearObservable.hasObservers() ? JD.onClearObservable.notifyObservers(this._engine) : JD.skipInitialClear || DD.isRightCamera || (this.autoClear && this._engine.clear(JD.clearColor || this._clearColor, !JD._cleared, !0, !0), JD._cleared = !0)
+         } else this._defaultFrameBufferCleared ? this._engine.clear(null, !1, !0, !0) : (this._defaultFrameBufferCleared = !0, this._clear())
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L89-L90` → after: `L29750-L29811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR29750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L29750-L29811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L29750-L29811) · [Before (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L89-L90)

```diff
-       isClaimable(pp) {
-         return this.isUnlocked(pp) && !this.isClaimed(pp) && null !== this.ql.getDefinition(pp) && this.release.isKeyShown(pp)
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

#### 14. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L92-L97` → after: `L29813-L29821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR29813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L29813-L29821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L29813-L29821) · [Before (L92-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L92-L97)

```diff
-       getClaimableKeys() {
-         let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-         return Object.keys(this.record.unlocks).filter((op => {
-           var gp;
-           return this.isClaimable(op) && (null === pp || (null === (gp = (0, Zp.o)(op)) || void 0 === gp ? void 0 : gp.scope) === pp)
-         })).sort(((pp, op) => this.record.unlocks[pp] - this.record.unlocks[op]))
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

#### 15. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L99-L101` → after: `L29823-L29840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR29823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L29823-L29840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L29823-L29840) · [Before (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L99-L101)

```diff
-       getCounter(pp, op) {
-         var gp;
-         return pp === Tp.kb && Tp.E.includes(op) ? this.getDerivedCounters()[op] : null !== (gp = this.record.counters[(0, Zp.h)(pp, op)]) && void 0 !== gp ? gp : 0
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

#### 16. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L103-L114` → after: `L29842-L29856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR29842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L29842-L29856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L29842-L29856) · [Before (L103-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L103-L114)

```diff
-       getDerivedCounters() {
-         const {
-           shown: pp
-         } = this.release;
-         let op = 0;
-         for (const Zp in this.record.unlocks) !Zp.startsWith(`${Tp.kb}/`) && pp.getDefinition(Zp) && op++;
-         const gp = pp.sets.filter((op => op !== pp.globalSet && this.isSetMastered(op))).length;
-         return {
-           modes_played: this.record.modesPlayed.length,
-           achievements_unlocked: op,
-           achievement_xp: this.getAchievementXp(),
-           games_mastered: gp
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

#### 17. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L117-L122` → after: `L29859-L29884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR29859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L29859-L29884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L29859-L29884) · [Before (L117-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L117-L122)

```diff
-       getShownDerivedCounters() {
-         const pp = this.getDerivedCounters(),
-           op = {};
-         for (const gp of Tp.E) {
-           const zp = (0, Zp.h)(Tp.kb, gp);
-           this.release.isCounterShown(zp) && (op[zp] = pp[gp])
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

#### 18. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L126-L130` → after: `L29887-L29897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR29887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L29887-L29897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L29887-L29897) · [Before (L126-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L126-L130)

```diff
-       getAchievementXp() {
-         let pp = 0;
-         for (const op in this.record.claims) {
-           const gp = this.ql.getDefinition(op);
-           gp && this.isUnlocked(op) && (pp += (0, Tp.fb)(gp))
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

#### 19. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L132` → after: `L29899-L29932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR29899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L29899-L29932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L29899-L29932) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L132)

```diff
-         return pp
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

#### 20. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L134-L136` → after: `L29934-L30008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR29934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L29934-L30008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L29934-L30008) · [Before (L134-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L134-L136)

```diff
-       getPlayXp() {
-         var pp;
-         return Math.floor(null !== (pp = this.record.counters[Zp.d]) && void 0 !== pp ? pp : 0) * ap.c
+       _renderRenderTarget(DD, JD) {
+         let FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           kD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         if (this._intermediateRendering = !0, DD._shouldRender()) {
+           if (this._renderId++, this.activeCamera = JD, !this.activeCamera) throw new Error("Active camera not set");
+           this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), DD.render(FD, kD)
+         }
+         this._intermediateRendering = !1
+       }
+       render() {
+         let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (this.qP) return;
+         const FD = this._renderingMeshEvaluationDepth;
+         try {
+           this._renderFrame(DD, JD)
+ ... (59 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L138-L139` → after: `L30010-L30011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30010-L30011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30010-L30011) · [Before (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L138-L139)

```diff
-       getXp() {
-         return this.getPlayXp() + this.getAchievementXp()
+       freezeMaterials() {
+         for (let DD = 0; DD < this.materials.length; DD++) this.materials[DD].freeze()
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L141-L142` → after: `L30013-L30014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30013-L30014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30013-L30014) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L141-L142)

```diff
-       getLevel() {
-         return (0, Bp.g)(this.getXp())
+       unfreezeMaterials() {
+         for (let DD = 0; DD < this.materials.length; DD++) this.materials[DD].unfreeze()
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L144-L146` → after: `L30016-L30051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30016-L30051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30016-L30051) · [Before (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L144-L146)

```diff
-       isSetMastered(pp) {
-         const op = (0, Tp.ib)(pp);
-         return (0, Tp.ib)(pp, Number.POSITIVE_INFINITY).length > 0 && op.length > 0 && op.every((op => this.isUnlocked((0, Zp.h)(pp.scope, op))))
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

#### 24. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L148-L150` → after: `L30053-L30057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30053-L30057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30053-L30057) · [Before (L148-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L148-L150)

```diff
-       applyIncrement(pp, op, gp, Zp) {
-         const Tp = this.addToSum(pp, op, gp);
-         return Tp ? this.unlockReachedTargets(Tp, op, Zp) : []
+       _disposeList(DD, JD) {
+         const FD = DD.slice(0);
+         JD = JD ?? (DD => DD.dispose());
+         for (const kD of FD) JD(kD);
+         DD.length = 0
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L152-L154` → after: `L30059-L30060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30059-L30060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30059-L30060) · [Before (L152-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L152-L154)

```diff
-       unlockCounterTargets(pp, op, gp) {
-         const Zp = this.getStoredCounterSet(pp, op, "sum");
-         return Zp ? this.unlockReachedTargets(Zp, op, gp) : []
+       get qP() {
+         return this._isDisposed
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L156-L157` → after: `L30062-L30066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30062-L30066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30062-L30066) · [Before (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L156-L157)

```diff
-       applyMax(pp, op, gp, Zp) {
-         return this.raiseCounter(this.getStoredCounterSet(pp, op, "max"), pp, op, gp, Zp)
+       clearCachedVertexData() {
+         for (let DD = 0; DD < this.meshes.length; DD++) {
+           const JD = this.meshes[DD].geometry;
+           JD && JD.clearCachedData()
+         }
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L159-L161` → after: `L30068-L30071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30068-L30071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30068-L30071) · [Before (L159-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L159-L161)

```diff
-       seedCounter(pp, op, gp, Zp) {
-         var Tp;
-         return this.raiseCounter(null !== (Tp = this.getStoredCounterSet(pp, op, "sum")) && void 0 !== Tp ? Tp : this.getStoredCounterSet(pp, op, "max"), pp, op, gp, Zp)
+       cleanCachedTextureBuffer() {
+         for (const DD of this.textures) {
+           DD._buffer && (DD._buffer = null)
+         }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L163-L167` → after: `L30073-L30091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30073-L30091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30073-L30091) · [Before (L163-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L163-L167)

```diff
-       raiseCounter(pp, op, gp, Tp, zp) {
-         var Op;
-         if (!pp || !(Number.isSafeInteger(Tp) && Tp >= 0)) return console.warn(`Ignored achievement counter ${op}/${gp} raised to ${Tp}`), [];
-         const Dp = (0, Zp.h)(op, gp);
-         return Tp <= (null !== (Op = this.record.counters[Dp]) && void 0 !== Op ? Op : 0) ? [] : (this.record.counters[Dp] = Tp, this.unlockReachedTargets(pp, gp, zp))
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

#### 29. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L169-L170` → after: `L30093-L30094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30093-L30094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30093-L30094) · [Before (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L169-L170)

```diff
-       unlock(pp, op, gp) {
-         return this.unlockWithoutMeta(pp, op, gp) ? [(0, Zp.h)(pp, op), ...this.evaluateDerivedUnlocks(gp)] : []
+       createPickingRay(DD, JD, FD, kD) {
+         throw (0, fD.h)("Ray")
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L172-L175` → after: `L30096-L30097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30096-L30097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30096-L30097) · [Before (L172-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L172-L175)

```diff
-       unlockWithoutMeta(pp, op, gp) {
-         const zp = (0, Zp.h)(pp, op),
-           Op = this.ql.getDefinition(zp);
-         return !Op || Op.progress || (0, Tp.mb)(Op, 1e3 * gp) ? (console.warn(`Ignored direct unlock of achievement ${zp}`), !1) : !(this.isUnlocked(zp) || !this.isScopeUnlockable(pp)) && (this.record.unlocks[zp] = gp, !0)
+       createPickingRayToRef(DD, JD, FD, kD, sD) {
+         throw (0, fD.h)("Ray")
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L177-L181` → after: `L30099-L30100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30099-L30100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30099-L30100) · [Before (L177-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L177-L181)

```diff
-       takeUnannouncedOutOfGame() {
-         const {
-           announcedOutOfGame: pp
-         } = this.record, op = lp.g.filter((op => this.isUnlocked(op) && !pp.includes(op)));
-         return this.record.announcedOutOfGame = (0, Op.m)([...pp, ...op]), op
+       createPickingRayInCameraSpace(DD, JD, FD) {
+         throw (0, fD.h)("Ray")
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L183-L185` → after: `L30102-L30103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30102-L30103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30102-L30103) · [Before (L183-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L183-L185)

```diff
-       markModePlayed(pp, op) {
-         const gp = this.ql.getModeKey(pp);
-         return !this.record.modesPlayed.includes(gp) && this.record.modesPlayed.length < Op.e && this.record.modesPlayed.push(gp), this.evaluateDerivedUnlocks(op)
+       createPickingRayInCameraSpaceToRef(DD, JD, FD, kD) {
+         throw (0, fD.h)("Ray")
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L187-L196` → after: `L30105-L30107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30105-L30107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30105-L30107) · [Before (L187-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L187-L196)

```diff
-       evaluateDerivedUnlocks(pp) {
-         const op = this.release.shown.globalSet,
-           gp = [];
-         let Zp;
-         do {
-           Zp = gp.length;
-           const zp = this.getDerivedCounters();
-           for (const Zp of Tp.E) Object.hasOwn(op.counters, Zp) && gp.push(...this.unlockTargetsAt(op, Zp, zp[Zp], pp))
-         } while (gp.length > Zp);
-         return gp
+       pe(DD, JD, FD, kD, sD, UD) {
+         const xD = (0, fD.h)("Ray", !0);
+         return xD && DF.b.Warn(xD), new eD.e
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L198-L206` → after: `L30109-L30111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30109-L30111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30109-L30111) · [Before (L198-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L198-L206)

```diff
-       getUnlockSteps(pp) {
-         return pp.map((pp => {
-           const op = this.ql.getDefinition(pp);
-           return {
-             key: pp,
-             unlockedAt: this.record.unlocks[pp],
-             xp: op ? (0, Tp.fb)(op) : 0
-           }
-         }))
+       pickWithBoundingInfo(DD, JD, FD, kD, sD) {
+         const UD = (0, fD.h)("Ray", !0);
+         return UD && DF.b.Warn(UD), new eD.e
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L208-L210` → after: `L30113-L30114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30113-L30114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30113-L30114) · [Before (L208-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L208-L210)

```diff
-       claimWithoutMeta(pp, op) {
-         const gp = (0, Zp.o)(pp);
-         return !!(gp && this.isClaimable(pp) && this.isScopeUnlockable(gp.scope)) && (this.record.claims[pp] = op, !0)
+       pickWithRay(DD, JD, FD, kD) {
+         throw (0, fD.h)("Ray")
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L212-L229` → after: `L30116-L30117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30116-L30117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30116-L30117) · [Before (L212-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L212-L229)

```diff
-       getClaimSteps(pp) {
-         const op = pp.map((pp => {
-           const op = this.ql.getDefinition(pp);
-           return op ? (0, Tp.fb)(op) : 0
-         }));
-         let gp = this.getXp();
-         for (const Tp of op) gp -= Tp;
-         let Zp = (0, Bp.g)(gp).level;
-         return pp.map(((pp, Tp) => {
-           gp += op[Tp];
-           const zp = (0, Bp.g)(gp).level,
-             Op = {
-               key: pp,
-               xp: op[Tp],
-               newLevel: zp > Zp ? zp : null
-             };
- ... (2 more removed lines; see GitHub link above)
+       multiPick(DD, JD, FD, kD, sD) {
+         throw (0, fD.h)("Ray")
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L231-L234` → after: `L30119-L30120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30119-L30120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30119-L30120) · [Before (L231-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L231-L234)

```diff
-       setShowcase(pp) {
-         let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-         const gp = pp.length <= Op.h && new Set(pp).size === pp.length && pp.every((pp => this.isUnlocked(pp) && null !== this.ql.getDefinition(pp) && this.release.isKeyShown(pp)));
-         return gp && (this.record.showcase = [...pp], this.record.showcaseChosenAt = Math.max(op, this.record.showcaseChosenAt + 1)), gp
+       multiPickWithRay(DD, JD, FD) {
+         throw (0, fD.h)("Ray")
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L236-L238` → after: `L30122-L30123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30122-L30123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30122-L30123) · [Before (L236-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L236-L238)

```diff
-       unlockStoredTargets(pp, op) {
-         const gp = this.ql.getAchievementSet(pp);
-         return gp ? Object.keys(gp.counters).flatMap((pp => "derived" === (0, Tp.I)(gp, pp) ? [] : this.unlockReachedTargets(gp, pp, op))) : []
+       setPointerOverMesh(DD, JD, FD) {
+         this._inputManager.setPointerOverMesh(DD, JD, FD)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L240-L242` → after: `L30125-L30126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30125-L30126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30125-L30126) · [Before (L240-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L240-L242)

```diff
-       getStoredCounterSet(pp, op, gp) {
-         const Zp = this.ql.getAchievementSet(pp);
-         return Zp && Object.hasOwn(Zp.counters, op) && (0, Tp.I)(Zp, op) === gp ? Zp : null
+       getPointerOverMesh() {
+         return this._inputManager.getPointerOverMesh()
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L244-L249` → after: `L30128-L30135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30128-L30135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30128-L30135) · [Before (L244-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L244-L249)

```diff
-       addToSum(pp, op, gp) {
-         var Tp;
-         const zp = this.getStoredCounterSet(pp, op, "sum");
-         if (!zp || !(Number.isSafeInteger(gp) && gp > 0)) return console.warn(`Ignored achievement increment of ${pp}/${op} by ${gp}`), null;
-         const Op = (0, Zp.h)(pp, op);
-         return this.record.counters[Op] = (null !== (Tp = this.record.counters[Op]) && void 0 !== Tp ? Tp : 0) + gp, zp
+       _rebuildGeometries() {
+         for (const DD of this.geometries) DD._rebuild();
+         for (const DD of this.meshes) DD._rebuild();
+         this.postProcessManager && this.postProcessManager._rebuild();
+         for (const DD of this._components) DD.rebuild();
+         for (const DD of this.VZ) DD.rebuild();
+         if (this.spriteManagers)
+           for (const DD of this.spriteManagers) DD.rebuild()
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L251-L253` → after: `L30137-L30139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30137-L30139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30137-L30139) · [Before (L251-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L251-L253)

```diff
-       unlockReachedTargets(pp, op, gp) {
-         const Tp = this.unlockTargetsAt(pp, op, this.record.counters[(0, Zp.h)(pp.scope, op)], gp);
-         return Tp.length > 0 ? [...Tp, ...this.evaluateDerivedUnlocks(gp)] : []
+       _rebuildTextures() {
+         for (const DD of this.textures) DD._rebuild(!0);
+         this.markAllMaterialsAsDirty(1)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L255` → after: `L30141-L30142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30141-L30142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30141-L30142) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L255)

```diff
-       unlockTargetsAt(pp, op, gp, zp) {
+       _getByTags(DD, JD, FD) {
+         if (void 0 === JD) return DD;
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L257-L261` → after: `L30144-L30146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30144-L30146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30144-L30146) · [Before (L257-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L257-L261)

```diff
-         if (!this.isScopeUnlockable(pp.scope)) return Op;
-         for (const Dp of (0, Tp.P)(pp, op)) {
-           const op = (0, Zp.h)(pp.scope, Dp),
-             ap = pp.achievements[Dp];
-           !(0, Tp.mb)(ap, 1e3 * zp) && !this.isUnlocked(op) && gp >= ap.progress.target && (this.record.unlocks[op] = zp, this.record.showcase = (0, Ip.c)(this.ql, op, this.record.showcase), Op.push(op))
+         for (const sD in DD) {
+           const UD = DD[sD];
+           pD.b && pD.b.MatchesQuery(UD, JD) && (!FD || FD(UD)) && kD.push(UD)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L265-L350` → after: `L30150-L30151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30150-L30151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30150-L30151) · [Before (L265-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L265-L350)

```diff
-     }
-     const jp = (0, Zp.h)(Tp.kb, "modes_played");
- 
-     function qp(pp) {
-       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zp.f;
-       const gp = {
-           ...(0, Op.i)(),
-           unlocks: {
-             ...pp.unlocks
-           },
-           claims: {
-             ...pp.claims
-           },
-           counters: {
-             ...pp.counters
-           }
- ... (70 more removed lines; see GitHub link above)
+       getMeshesByTags(DD, JD) {
+         return this._getByTags(this.meshes, DD, JD)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L352-L356` → after: `L30153-L30154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30153-L30154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30153-L30154) · [Before (L352-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L352-L356)

```diff
-     }
-     class Up {
-       constructor(pp) {
-         let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zp.f;
-         this.sender = pp, this.ql = op, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new ip, this.backfills = new ip, this.claimed = new ip, this.announced = new Set, this.snapshot = this.buildSnapshot(rp())
+       getCamerasByTags(DD, JD) {
+         return this._getByTags(this.cameras, DD, JD)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L358-L359` → after: `L30156-L30157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30156-L30157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30156-L30157) · [Before (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L358-L359)

```diff
-       getSnapshot() {
-         return this.snapshot
+       getLightsByTags(DD, JD) {
+         return this._getByTags(this.lights, DD, JD)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L361-L364` → after: `L30159-L30160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30159-L30160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30159-L30160) · [Before (L361-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L361-L364)

```diff
-       subscribe(pp) {
-         return this.listeners.add(pp), () => {
-           this.listeners.delete(pp)
-         }
+       getMaterialByTags(DD, JD) {
+         return this._getByTags(this.materials, DD, JD).concat(this._getByTags(this.multiMaterials, DD, JD))
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L366-L367` → after: `L30162-L30163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30162-L30163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30162-L30163) · [Before (L366-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L366-L367)

```diff
-       onUnlock(pp) {
-         return this.unlocks.subscribe(pp)
+       getTransformNodesByTags(DD, JD) {
+         return this._getByTags(this.transformNodes, DD, JD)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L369-L370` → after: `L30165-L30169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30165-L30169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30165-L30169) · [Before (L369-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L369-L370)

```diff
-       onBackfill(pp) {
-         return this.backfills.subscribe(pp)
+       setRenderingOrder(DD) {
+         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         this._renderingManager.setRenderingOrder(DD, JD, FD, kD)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L372-L373` → after: `L30171-L30174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30171-L30174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30171-L30174) · [Before (L372-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L372-L373)

```diff
-       onClaimed(pp) {
-         return this.claimed.subscribe(pp)
+       setRenderingAutoClearDepthStencil(DD, JD) {
+         let FD = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           kD = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         this._renderingManager.setRenderingAutoClearDepthStencil(DD, JD, FD, kD)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L375-L377` → after: `L30176-L30177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30176-L30177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30176-L30177) · [Before (L375-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L375-L377)

```diff
-       setRequestSender(pp) {
-         const op = this.sender;
-         return this.sender = pp, op
+       getAutoClearDepthStencilSetup(DD) {
+         return this._renderingManager.getAutoClearDepthStencilSetup(DD)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L379-L381` → after: `L30179-L30180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30179-L30180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30179-L30180) · [Before (L379-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L379-L381)

```diff
-       applyServerMessage(pp) {
-         const op = (0, Op.i)(pp);
-         op && this.apply(op)
+       _forceBlockMaterialDirtyMechanism(DD) {
+         this._blockMaterialDirtyMechanism = DD
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L383-L390` → after: `L30182-L30183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30182-L30183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30182-L30183) · [Before (L383-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L383-L390)

```diff
-       setShowcase(pp) {
-         return pp.length <= Dp.h && new Set(pp).size === pp.length && pp.every((pp => Object.hasOwn(this.snapshot.unlocks, pp) && null !== this.snapshot.shown.getDefinition(pp))) && this.sendShown({
-           achKind: "setShowcase",
-           achKeys: [...pp]
-         }, {
-           ...this.snapshot,
-           showcase: [...pp]
-         })
+       get blockMaterialDirtyMechanism() {
+         return this._blockMaterialDirtyMechanism
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L392-L403` → after: `L30185-L30186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30185-L30186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30185-L30186) · [Before (L392-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L392-L403)

```diff
-       claim(pp) {
-         const op = [...new Set(pp)].filter((pp => this.snapshot.claimable.includes(pp)));
-         let gp = !1;
-         for (let Zp = 0; Zp < op.length; Zp += Op.e) {
-           const pp = op.slice(Zp, Zp + Op.e);
-           if (!this.sendShown({
-               achKind: "claim",
-               achKeys: pp
-             }, this.withClaimed(pp))) break;
-           gp = !0
-         }
-         return gp
+       set blockMaterialDirtyMechanism(DD) {
+         this._blockMaterialDirtyMechanism !== DD && (this._blockMaterialDirtyMechanism = DD, DD || this.markAllMaterialsAsDirty(127))
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L405-L413` → after: `L30188-L30190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30188-L30190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30188-L30190) · [Before (L405-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L405-L413)

```diff
-       claimAll(pp) {
-         const op = this.snapshot.claimable.filter((op => {
-           var gp;
-           return null === pp || (null === (gp = (0, ap.o)(op)) || void 0 === gp ? void 0 : gp.scope) === pp
-         }));
-         return op.length > 0 && this.sendShown({
-           achKind: "claimAll",
-           achScope: pp
-         }, this.withClaimed(op))
+       markAllMaterialsAsDirty(DD, JD) {
+         if (!this._blockMaterialDirtyMechanism)
+           for (const FD of this.materials) JD && !JD(FD) || FD.MkD(DD)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L415-L417` → after: `L30192-L30196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30192-L30196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30192-L30196) · [Before (L415-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L415-L417)

```diff
-       sendShown(pp, op) {
-         const gp = this.snapshot;
-         return this.snapshot = op, this.notify(), !!this.sender.send(pp) || (this.snapshot === op && (this.snapshot = gp, this.notify()), !1)
+       _loadFile(DD, JD, FD, kD, sD, UD, xD) {
+         const dD = (0, QD.m)(DD, JD, FD, kD ? this.offlineProvider : void 0, sD, UD, xD);
+         return this._activeRequests.push(dD), dD.onCompleteObservable.add((DD => {
+           this._activeRequests.splice(this._activeRequests.indexOf(DD), 1)
+         })), dD
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L419-L448` → after: `L30198-L30205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30198-L30205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30198-L30205) · [Before (L419-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L419-L448)

```diff
-       apply(pp) {
-         switch (pp.achKind) {
-           case "snapshot":
-             return void this.applySnapshot(pp);
-           case "unlock":
-             return void this.applyUnlock(pp);
-           case "claimed": {
-             const op = (0, lp.d)(pp);
-             return this.markClaimed(op.keys), this.claimed.emit(op), void Tp.e.Zl("achievementsClaimed")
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

#### 58. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L450-L460` → after: `L30207-L30219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30207-L30219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30207-L30219) · [Before (L450-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L450-L460)

```diff
-       applyShown(pp) {
-         const op = !pp;
-         if (op !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
-           if (this.announced.clear(), op)
-             for (const pp of [this.unlocks, this.backfills, this.claimed]) pp.dropHeld();
-           this.snapshot = this.buildSnapshot({
-             ...rp(),
-             ...op ? {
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

#### 59. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L463-L511` → after: `L30223-L30227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30223-L30227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30223-L30227) · [Before (L463-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L463-L511)

```diff
-       applySnapshot(pp) {
-         var op;
-         const gp = pp.achCreatorSet;
-         for (const Zp of this.announced) Object.hasOwn(pp.achUnlocks, Zp) || this.announced.delete(Zp);
-         this.snapshot = this.buildSnapshot({
-           hasRecord: !0,
-           releasedScopes: null !== (op = pp.achReleasedScopes) && void 0 !== op ? op : [],
-           scopes: pp.achScopes,
-           rewardScopes: pp.achRewardScopes,
-           unlocks: dp(pp.achUnlocks),
-           claims: dp(pp.achClaims),
-           counters: dp(pp.achCounters),
-           companions: dp(pp.achCompanions),
-           showcase: pp.achShowcase,
-           creatorGames: pp.achCreatorGames.map((pp => {
-             let {
- ... (33 more removed lines; see GitHub link above)
+       _requestFile(DD, JD, FD, kD, sD, UD, xD) {
+         const dD = (0, QD.x)(DD, JD, FD, kD ? this.offlineProvider : void 0, sD, UD, xD);
+         return this._activeRequests.push(dD), dD.onCompleteObservable.add((DD => {
+           this._activeRequests.splice(this._activeRequests.indexOf(DD), 1)
+         })), dD
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L513-L541` → after: `L30229-L30236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30229-L30236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30229-L30236) · [Before (L513-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L513-L541)

```diff
-       applyUnlock(pp) {
-         const {
-           achKey: op
-         } = pp;
-         if (this.announced.has(op)) return;
-         this.announced.add(op);
-         const gp = {
-             ...this.snapshot.unlocks,
-             [op]: pp.achUnlockedAt
-           },
-           Zp = (0, Bp.c)(this.ql, op, this.snapshot.showcase),
-           Tp = this.withCreatorGameFirst(op, pp.achUnlockedAt),
-           zp = pp.achWith,
-           Op = null === zp ? this.snapshot.companions : {
-             ...this.snapshot.companions,
-             [op]: zp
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

#### 61. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L543-L556` → after: `L30238-L30242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30238-L30242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30238-L30242) · [Before (L543-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L543-L556)

```diff
-       markClaimed(pp) {
-         const op = this.withClaimed(pp);
-         op !== this.snapshot && (this.snapshot = op, this.notify())
-       }
-       withClaimed(pp) {
-         const op = pp.filter((pp => !Object.hasOwn(this.snapshot.claims, pp)));
-         if (0 === op.length) return this.snapshot;
-         const gp = Math.floor(Date.now() / 1e3),
-           Zp = dp(this.snapshot.claims);
-         for (const Tp of op) Zp[Tp] = gp;
-         return this.buildSnapshot({
-           ...this.snapshot,
-           claims: Zp
-         })
+       _readFile(DD, JD, FD, kD, sD) {
+         const UD = (0, QD.t)(DD, JD, FD, kD, sD);
+         return this._activeRequests.push(UD), UD.onCompleteObservable.add((DD => {
+           this._activeRequests.splice(this._activeRequests.indexOf(DD), 1)
+         })), UD
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L558-L570` → after: `L30244-L30251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30244-L30251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30244-L30251) · [Before (L558-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L558-L570)

```diff
-       withCreatorGameFirst(pp, op) {
-         var gp;
-         const {
-           creatorGames: Zp,
-           creatorSet: Tp
-         } = this.snapshot, zp = null === (gp = (0, ap.o)(pp)) || void 0 === gp ? void 0 : gp.scope;
-         if (!Tp || zp !== Tp.game.scope) return Zp;
-         const Op = Zp.filter((pp => pp.scope !== zp));
-         return [{
-           scope: zp,
-           name: Tp.game.name,
-           playedAt: op
-         }, ...Op].slice(0, Dp.j)
+       async _readFileAsync(DD, JD, FD) {
+         return await new Promise(((kD, sD) => {
+           this._readFile(DD, (DD => {
+             kD(DD)
+           }), JD, FD, (DD => {
+             sD(DD)
+           }))
+         }))
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L572-L573` → after: `L30253-L30254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30253-L30254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30253-L30254) · [Before (L572-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L572-L573)

```diff
-       buildSnapshot(pp) {
-         return (0, bp.c)(pp, this.ql)
+       getPerfCollector() {
+         throw (0, fD.h)("performanceViewerSceneExtension")
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L575-L576` → after: `L30256-L30257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30256-L30257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30256-L30257) · [Before (L575-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L575-L576)

```diff
-       notify() {
-         for (const pp of this.listeners) pp()
+       setActiveCameraByID(DD) {
+         return this.setActiveCameraById(DD)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L578-L592` → after: `L30259-L30260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30259-L30260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30259-L30260) · [Before (L578-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L578-L592)

```diff
-     }
- 
-     function rp() {
-       return {
-         hasRecord: !1,
-         releasedScopes: Ip.e.releasedSets,
-         scopes: [],
-         rewardScopes: [],
-         unlocks: (0, Zp.i)(),
-         claims: (0, Zp.i)(),
-         counters: (0, Zp.i)(),
-         showcase: [],
-         creatorGames: [],
-         creatorSet: null,
-         companions: (0, Zp.i)()
+       getMaterialByID(DD) {
+         return this.getMaterialById(DD)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L594-L605` → after: `L30262-L30263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30262-L30263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30262-L30263) · [Before (L594-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L594-L605)

```diff
-     }
- 
-     function dp(pp) {
-       const op = (0, Zp.i)();
-       for (const gp in pp) op[gp] = pp[gp];
-       return op
-     }
-     const Vp = new Up(new class {
-       constructor() {
-         this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, Cp.c.subscribe("connectedGameChanged", (() => {
-           (0, qp.b)().websocketUrl !== this.queuedFor && this.dropQueued()
-         }))
+       getLastMaterialByID(DD) {
+         return this.getLastMaterialById(DD)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L607-L615` → after: `L30265-L30266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30265-L30266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30265-L30266) · [Before (L607-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L607-L615)

```diff
-       send(pp) {
-         if (null === (0, qp.b)().websocketUrl) return !1;
-         0 === this.queued.length && (this.queuedFor = (0, qp.b)().websocketUrl), this.queued.push(pp);
-         try {
-           this.flush()
-         } catch (op) {
-           return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", op), !1
-         }
-         return !0
+       getTextureByUniqueID(DD) {
+         return this.getTextureByUniqueId(DD)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L617-L618` → after: `L30268-L30269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30268-L30269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30268-L30269) · [Before (L617-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L617-L618)

```diff
-       dropQueued() {
-         this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
+       getCameraByID(DD) {
+         return this.getCameraById(DD)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L620-L634` → after: `L30271-L30272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30271-L30272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30271-L30272) · [Before (L620-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L620-L634)

```diff
-       flush() {
-         const pp = Date.now();
-         for (; this.sentAtMs.length > 0 && pp - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
-         for (; this.queued.length > 0 && this.sentAtMs.length < 9;) {
-           const op = this.queued.shift();
-           jp.gameBridge.send("achievementRequest", op), this.sentAtMs.push(pp)
-         }
-         this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
-           this.timer = null;
-           try {
-             this.flush()
-           } catch (pp) {
-             this.dropQueued(), console.warn("Dropped achievement requests", pp)
-           }
-         }), this.sentAtMs[0] + 1e4 - pp))
+       getCameraByUniqueID(DD) {
+         return this.getCameraByUniqueId(DD)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L636` → after: `L30274-L30325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30274-L30325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30274-L30325) · [Before (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L636)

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

#### 71. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L638` → after: `L30327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30327) · [Before (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L638)

```diff
-   43315: (pp, op, gp) => {
+   43459: (DD, JD, FD) => {
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L641-L642` → after: `L30330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30330) · [Before (L641-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L641-L642)

```diff
-       f: () => ap,
-       h: () => Bp
+       g: () => sD
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L644-L659` → after: `L30332-L30354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30332-L30354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30332-L30354) · [Before (L644-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L644-L659)

```diff
-     var Zp = gp(41069),
-       Tp = gp(4415),
-       zp = gp(4400),
-       Op = gp(4406);
- 
-     function Dp(pp) {
-       return (0, Tp.f)() || Zp.i.includes(pp)
-     }
- 
-     function ap(pp, op) {
-       let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
-       return (0, Tp.f)() || (0, Zp.f)(pp, op, gp)
-     }
- 
-     function Bp(pp, op) {
-       return op === Op.kb || (0, zp.k)(op) || ("all" === pp || pp.includes(op)) && Dp(op)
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

#### 74. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L672` → after: `L30357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30357) · [Before (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L672)

```diff
-   43309: (pp, op, gp) => {
+   43307: (DD, JD, FD) => {
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L674` → after: `L30359-L30362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30359-L30362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30359-L30362) · [Before (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L674)

```diff
-       c: () => Cp
+       b: () => UD,
+       f: () => xD,
+       h: () => kD,
+       l: () => sD
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L690-L703` → after: `L30365-L30368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30365-L30368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30365-L30368) · [Before (L690-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L690-L703)

```diff
-     function Ip(pp, op, gp) {
-       return ap(pp).filter((Zp => {
-         const Tp = pp.achievements[Zp].progress;
-         return (null === Tp || void 0 === Tp ? void 0 : Tp.counter) === op && Tp.target > gp
-       }))
-     }
- 
-     function lp(pp) {
-       const op = op => (0, Tp.f)(pp.scope, op),
-         gp = op => (0, Tp.f)(pp.scope, op, "counter");
-       return Object.keys(pp.achievements).every(op) && Object.keys(pp.counters).every(gp) ? pp : {
-         ...pp,
-         achievements: (0, Zp.j)(pp.achievements, op),
-         counters: (0, Zp.j)(pp.counters, gp)
+     function kD(DD, JD, FD, kD, sD, UD) {
+       function xD(DD) {
+         if (void 0 !== DD && "function" !== typeof DD) throw new TypeError("Function expected");
+         return DD
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L705-L717` → after: `L30370-L30376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30370-L30376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30370-L30376) · [Before (L705-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L705-L717)

```diff
-     }
-     class bp {
-       constructor(pp, op) {
-         this.shown = void 0, this.scopes = void 0, this.isScopeShown = pp => (0, zp.k)(pp) || null !== this.shown.getAchievementSet(pp), this.isKeyShown = pp => {
-           var op;
-           const gp = null === (op = (0, zp.o)(pp)) || void 0 === op ? void 0 : op.scope;
-           return void 0 !== gp && ((0, zp.k)(gp) || null !== this.shown.getDefinition(pp))
-         }, this.isCounterShown = pp => {
-           const op = (0, zp.o)(pp);
-           if (!op) return !1;
-           if ((0, zp.k)(op.scope)) return !0;
-           const gp = this.shown.getAchievementSet(op.scope);
-           return null !== gp && Object.hasOwn(gp.counters, op.name)
+       for (var dD, uD = kD.kind, pD = "getter" === uD ? "get" : "setter" === uD ? "set" : "value", zD = !JD && DD ? kD.static ? DD : DD.prototype : null, jD = JD || (zD ? Object.getOwnPropertyDescriptor(zD, kD.name) : {}), tD = !1, eD = FD.length - 1; eD >= 0; eD--) {
+         var yD = {};
+         for (var hD in kD) yD[hD] = "access" === hD ? {} : kD[hD];
+         for (var hD in kD.access) yD.access[hD] = kD.access[hD];
+         yD.addInitializer = function(DD) {
+           if (tD) throw new TypeError("Cannot add initializers after decoration has completed");
+           UD.push(xD(DD || null))
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L719-L752` → after: `L30378-L30386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30378-L30386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30378-L30386) · [Before (L719-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L719-L752)

```diff
-         const gp = pp.sets.filter((gp => gp !== pp.globalSet && (0, Tp.h)(op, gp.scope))).map(lp),
-           Zp = function(pp, op) {
-             const gp = op.reduce(((pp, op) => pp + ap(op).length), 0),
-               Zp = op.filter((pp => ap(pp).length > 0)).length,
-               Tp = [...Ip(pp, "achievements_unlocked", gp), ...Ip(pp, "games_mastered", Zp)],
-               zp = ap(pp).flatMap((op => {
-                 const gp = pp.achievements[op].progress;
-                 return "achievement_xp" === (null === gp || void 0 === gp ? void 0 : gp.counter) ? [{
-                   id: op,
-                   target: gp.target
-                 }] : []
-               })).sort(((pp, op) => pp.target - op.target)),
-               Op = ap(pp).filter((pp => !Tp.includes(pp) && !zp.some((op => op.id === pp))));
-             let lp = Bp(pp, Op) + op.reduce(((pp, op) => pp + Bp(op)), 0),
-               bp = 0;
-             for (; bp < zp.length && zp[bp].target <= lp;) lp += (0, Dp.fb)(pp.achievements[zp[bp].id]), bp++;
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

#### 79. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L773-L778` → after: `L30391-L30393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30391-L30393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30391-L30393) · [Before (L773-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L773-L778)

```diff
-     function zp(pp, op) {
-       var gp, zp;
-       const Op = (0, Zp.o)(op),
-         Dp = Op && pp.getAchievementSet(Op.scope),
-         ap = null === (gp = pp.getDefinition(op)) || void 0 === gp || null === (zp = gp.progress) || void 0 === zp ? void 0 : zp.counter;
-       return Dp && void 0 !== ap ? (0, Tp.ab)(Dp, ap).map((pp => (0, Zp.h)(Dp.scope, pp))) : []
+     function sD(DD, JD, FD) {
+       for (var kD = arguments.length > 2, sD = 0; sD < JD.length; sD++) FD = kD ? JD[sD].call(DD, FD) : JD[sD].call(DD);
+       return kD ? FD : void 0
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L781-L783` → after: `L30398-L30401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30398-L30401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30398-L30401) · [Before (L781-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L781-L783)

```diff
-     function Op(pp, op, gp) {
-       const Zp = pp.indexOf(op);
-       return Zp >= 0 && Zp < pp.indexOf(gp) ? gp : op
+     function UD(DD, JD, FD, kD) {
+       if ("a" === FD && !kD) throw new TypeError("Private accessor was defined without a getter");
+       if ("function" === typeof JD ? DD !== JD || !kD : !JD.has(DD)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
+       return "m" === FD ? kD : "a" === FD ? kD.call(DD) : kD ? kD.value : JD.get(DD)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L786-L789` → after: `L30404-L30408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR30404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L30404-L30408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/334.js#L30404-L30408) · [Before (L786-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/334.js#L786-L789)

```diff
-     function Dp(pp, op, gp) {
-       const Zp = zp(pp, op),
-         Tp = gp.map((pp => Op(Zp, pp, op)));
-       return [...new Set(Tp)]
+     function xD(DD, JD, FD, kD, sD) {
+       if ("m" === kD) throw new TypeError("Private method is not writable");
+       if ("a" === kD && !sD) throw new TypeError("Private accessor was defined without a setter");
+       if ("function" === typeof JD ? DD !== JD || !sD : !JD.has(DD)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
+       return "a" === kD ? sD.call(DD, FD) : sD ? sD.value = FD : JD.set(DD, FD), FD
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/335.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/335.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/335.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/335.js#L4)

```diff
-   43326: (pp, op, gp) => {
+   43510: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/335.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/335.js#L6)

```diff
-       b: () => Np
+       e: () => CD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8-L162` → after: `L8-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L8-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/335.js#L8-L241) · [Before (L8-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/335.js#L8-L162)

```diff
-     var Zp = gp(64),
-       Tp = gp(79),
-       zp = gp(1396),
-       Op = gp.n(zp),
-       Dp = gp(4406),
-       ap = gp(41080),
-       Bp = gp(1521),
-       Ip = gp(37855),
-       lp = gp(6706),
-       bp = gp(43332),
-       jp = gp(43339),
-       qp = gp(1954),
-       Cp = gp(1847),
-       ip = gp(1875),
-       Up = gp(43348),
-       rp = gp(43356),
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

#### 4. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L164-L243` → after: `L243-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L243-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/335.js#L243-L363) · [Before (L164-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/335.js#L164-L243)

```diff
-       }) : op.hidden ? (0, sp.jsx)("span", {
-         className: "AchievementCabinetDetailSecret",
-         children: gp("achievements:secretProgress")
-       }) : op.progress && (0, sp.jsx)(Rp.c, {
-         value: op.progress.value,
-         target: op.progress.target
-       })
-     }
- 
-     function kp(pp) {
-       let {
-         view: op,
-         next: gp,
-         onPick: Zp
-       } = pp;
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

#### 5. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L245-L271` → after: `L365-L982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L365-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/335.js#L365-L982) · [Before (L245-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/335.js#L245-L271)

```diff
-       })
-     }
- 
-     function np(pp) {
-       let {
-         badge: op,
-         snapshot: gp,
-         save: Tp
-       } = pp;
-       const {
-         t: zp
-       } = (0, Bp.D)(), [Op, Dp] = (0, Zp.useState)(!1), Ip = (0, Sp.f)(), [lp, bp] = (0, Zp.useState)(null), Up = pp => (0, jp.b)(op, pp), rp = gp.showcase.some(Up), dp = !rp && gp.showcase.length >= ap.h;
-       return (0, sp.jsxs)(sp.Fragment, {
-         children: [(0, sp.jsx)(Cp.d, {
-           tooltipInner: zp("achievements:showcaseFull"),
-           hideTooltip: !dp,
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

#### 6. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L273-L517` → after: `L984-L995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L984-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/335.js#L984-L995) · [Before (L273-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/335.js#L273-L517)

```diff
-             children: [(0, sp.jsx)(ip.e, {
-               name: "star"
-             }), zp(rp ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
-           })
-         }), lp === op.face.key && (0, sp.jsx)("span", {
-           className: "AchievementCabinetDetailActionFailed",
-           children: zp("achievements:showcaseFailed")
-         })]
-       })
-     }
-     var Xp = gp(441);
-     const mp = (0, Zp.memo)((function(pp) {
-       let {
-         badge: op,
-         rarities: gp,
-         picked: Zp,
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

#### 7. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L519-L807` → after: `L997-L1008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L997-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/335.js#L997-L1008) · [Before (L519-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/335.js#L519-L807)

```diff
-             children: [(0, sp.jsx)(Hp.c, {
-               icon: pp.icon
-             }), pp.label]
-           }, pp.value)))
-         }), ap && (0, sp.jsx)(xp, {
-           direction: 1,
-           onClick: Bp
-         })]
-       })
-     }
- 
-     function xp(pp) {
-       let {
-         direction: op,
-         onClick: gp
-       } = pp;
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

#### 8. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L809-L810` → after: `L1010-L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1010-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/335.js#L1010-L1021) · [Before (L809-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/335.js#L809-L810)

```diff
-             onClose: () => {
-               Do(!1)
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

#### 9. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L812-L816` → after: `L1023-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1023-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/335.js#L1023-L1033) · [Before (L812-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/335.js#L812-L816)

```diff
-             nowMs: kp
-           }, bo.key)]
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

#### 10. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L818` → after: `L1035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/335.js#L1035) · [Before (L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/335.js#L818)

```diff
-   43332: (pp, op, gp) => {
+   43737: (DD, JD, FD) => {
```
