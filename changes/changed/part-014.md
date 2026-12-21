# Changed — Bundle Modifications Report (Part 014 / 073)

- **Updated at**: `2026-12-22T01:01 JST`
- **Part**: `14 / 73` (**308** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 013](part-013.md) · [Part 015 →](part-015.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/289.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a · continued)

- **File**: `bundles/bloxd.io/chunks/js/289.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848)

#### 2. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/289.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/289.js#L4)

```diff
-   38923: (kk, Rk, jk) => {
+   43940: (EE, mE, XE) => {
```

#### 3. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/289.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/289.js#L6-L7)

```diff
-       coreDevTools: () => Yk,
-       devTools: () => Qk
+       GameAchievementsPanel: () => sE,
+       default: () => iE
```

#### 4. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L9-L50` → after: `L9-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L9-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/289.js#L9-L266) · [Before (L9-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/289.js#L9-L50)

```diff
-     var rk = jk(1663);
-     const Yk = {
-       tools: jk(38925).c,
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
-     };
- ... (26 more removed lines; see GitHub link above)
+     XE(41524);
+     var uE = XE(86),
+       OE = XE(1392),
+       pE = XE.n(OE),
+       lE = XE(1362),
+       UE = XE(41542),
+       DE = XE(43962),
+       qE = XE(1530),
+       CE = XE(43949),
+       IE = XE(1607),
+       cE = XE(1991),
+       LE = XE(1897),
+       ME = XE(43976),
+       eE = XE(44002),
+       AE = (XE(44007), XE(4444)),
+       PE = XE(41536),
+ ... (242 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/290.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/290.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b)

#### 1. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/290.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/290.js#L2)

```diff
- export const ids = [289, 290];
+ export const ids = [287, 290];
```

#### 2. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/290.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/290.js#L4)

```diff
-   38925: (kk, Rk, jk) => {
+   44085: (EE, mE, XE) => {
```

#### 3. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L6-L8` → after: `L6-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L6-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/290.js#L6-L127) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/290.js#L6-L8)

```diff
-       c: () => rk
-     });
-     const rk = new Set(["chunkBorders"])
+       b: () => eE,
+       d: () => LE
+     });
+     XE(44007);
+     var uE = XE(86),
+       OE = XE(1392),
+       pE = XE.n(OE),
+       lE = XE(1530),
+       UE = XE(1607),
+       DE = XE(41536),
+       qE = XE(44002),
+       CE = XE(41565),
+       IE = XE(44088),
+       cE = XE(1412);
+ 
+     function LE() {
+ ... (106 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L10` → after: `L129-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L129-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/290.js#L129-L212) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/290.js#L10)

```diff
-   38923: (kk, Rk, jk) => {
+   44011: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => DE,
+       g: () => UE
+     });
+     var uE = XE(4444),
+       OE = XE(1530),
+       pE = XE(41565),
+       lE = XE(1412);
+ 
+     function UE(EE) {
+       return `AchievementDifficulty-${EE}`
+     }
+ 
+     function DE(EE) {
+       let {
+ ... (68 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L12-L19` → after: `L214-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L214-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/290.js#L214-L482) · [Before (L12-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/290.js#L12-L19)

```diff
-       coreDevTools: () => Yk,
-       devTools: () => Qk
-     });
-     var rk = jk(1663);
-     const Yk = {
-       tools: jk(38925).c,
-       downloadScene: async () => {
-         throw new Error("This client can't download the scene")
+       default: () => wE
+     });
+     var uE = XE(86),
+       OE = XE(452),
+       pE = XE(25),
+       lE = XE(1394),
+       UE = XE(1401),
+       DE = XE(43983),
+       qE = XE(2219),
+       CE = XE(43988);
+ 
+     function IE(EE) {
+       switch (EE.kind) {
+         case "unlock":
+           return [EE.event.key];
+         case "moreUnlocks":
+ ... (253 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L21-L30` → after: `L484-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L484-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/290.js#L484-L486) · [Before (L21-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/290.js#L21-L30)

```diff
-       setAmbientLightIntensity: async () => {
-         throw new Error("This client can't set the ambient light")
-       },
-       capturePhoto: async () => {
-         throw new Error("No game is drawing yet")
-       },
-       snapshotNextFrame: async () => {
-         throw new Error("No game is drawing yet")
-       }
-     };
+       isClaimable: EE => WE(EE, DE.achievementClientState.getSnapshot()),
+       show: xE
+     });
```

#### 7. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L32-L57` → after: `L488-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L488-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/290.js#L488-L785) · [Before (L32-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/290.js#L32-L57)

```diff
-       constructor() {
-         this.host = Yk
-       }
-       setHost(kk) {
-         this.host = null !== kk && void 0 !== kk ? kk : Yk
-       }
-       supports(kk) {
-         return this.host.tools.has(kk)
-       }
-       downloadScene(kk, Rk) {
-         return this.host.downloadScene(kk, Rk)
-       }
-       setAmbientLightIntensity(kk) {
-         return this.host.setAmbientLightIntensity(kk)
-       }
-       capturePhoto(kk, Rk, jk) {
- ... (10 more removed lines; see GitHub link above)
+       constructor(EE) {
+         this.options = EE, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.isFeedScheduled = !1
+       }
+       attach(EE) {
+         const mE = [EE.onUnlock((EE => {
+           this.push(EE)
+         })), EE.onBackfill((EE => {
+           this.pushBackfill(EE)
+         })), EE.onClaimed((EE => {
+           this.pushClaimed(EE)
+         })), EE.subscribe((() => {
+           !0 === EE.getSnapshot().hidden && this.clear()
+         })), qE.g.addListener((() => {
+           this.scheduleFeed()
+         }))];
+         return () => {
+ ... (282 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/291.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/291.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4)

#### 1. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L4-L685` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/291.js#L4) · [Before (L4-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/291.js#L4-L685)

```diff
-   41865: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       isMoreOptionsInFooter: () => mk,
-       isOnboardingShort: () => hk,
-       showOnboardingPopup: () => gk
-     });
-     var rk = jk(76),
-       Yk = jk(1383),
-       Qk = jk.n(Yk),
-       wk = jk(1528),
-       Tk = jk(1627),
-       ck = jk(1828),
-       yk = jk(2956),
-       Uk = jk(1970),
-       Ak = jk(1642),
-       Ck = jk(1178),
- ... (666 more removed lines; see GitHub link above)
+   39099: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L688-L690` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/291.js#L7) · [Before (L688-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/291.js#L688-L690)

```diff
-       i: () => yk,
-       l: () => Lk,
-       m: () => Gk
+       h: () => pE
```

#### 3. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L692-L696` → after: `L9-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L9-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/291.js#L9-L178) · [Before (L692-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/291.js#L692-L696)

```diff
-     var rk = jk(761),
-       Yk = jk(1593),
-       Qk = jk(1543),
-       wk = jk(1463),
-       Tk = jk(2368);
+     var uE = XE(6316);
+ 
+     function OE() {
+       if ("undefined" === typeof BroadcastChannel) return null;
+       const EE = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
+       try {
+         const mE = new BroadcastChannel(uE.h);
+         mE.postMessage({
+           stored: EE
+         }), mE.close()
+       } catch {
+         return null
+       }
+       return EE
+     }
+ 
+ ... (154 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L698-L701` → after: `L180-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/291.js#L180-L181) · [Before (L698-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/291.js#L698-L701)

```diff
-       offline: "homePage:onboardingNameNoAccount",
-       outdated: "general:updatedReloading",
-       busy: "homePage:changeNameTooFast",
-       server: "homePage:changeNameFailed"
+       pack: null,
+       gameSource: null
```

#### 5. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L703-L729` → after: `L183-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L183-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/291.js#L183-L440) · [Before (L703-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/291.js#L703-L729)

```diff
- 
-     function yk(kk) {
-       return ck[kk]
-     }
- 
-     function Uk(kk) {
-       return (0, Tk.d)(kk) ? "outdated" : kk instanceof rk.d ? 429 === kk.httpCode ? "busy" : "server" : "offline"
-     }
- 
-     function Ak(kk, Rk, jk) {
-       return (0, wk.postJsonWithMetricsCookiesAndJsonResponse)(`${Qk.clientSideServerUrls.indexUrl}${Rk}`, jk, {
-         retries: 3
-       }, kk.getMetricsCookies()).catch((kk => (console.error("Bad response from the server when trying to change name:", Rk, kk), {
-         outcome: "failed",
-         failure: Uk(kk)
-       })))
- ... (11 more removed lines; see GitHub link above)
+     class ME {
+       constructor(EE) {
+         this.host = EE, this.ready = void 0, this.state = LE, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks =  … [truncated]
+       }
+       readyWithin(EE) {
+         return Promise.race([this.ready, new Promise((mE => {
+           setTimeout(mE, EE)
+         }))])
+       }
+       current() {
+         return this.state
+       }
+       playerState() {
+         return {
+           pack: this.playerPack,
+           gameSource: null
+ ... (242 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L732-L735` → after: `L443-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L443-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/291.js#L443-L456) · [Before (L732-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/291.js#L732-L735)

```diff
-       const Rk = await Ak(kk, "/index/name/random", {});
-       return Ck(Rk) ? Rk : "err" in Rk ? Ek(Rk.err) : (kk.setPlayerName(Rk.name), {
-         outcome: "changed",
-         name: Rk.name
+       let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pE.b;
+       if (null === EE.pack) return null;
+       const {
+         packAssets: uE
+       } = await XE.e(61).then((() => XE(65451)));
+       return uE(EE, mE)
+     }
+ 
+     function JE(EE) {
+       const mE = (0, lE.p)();
+       return null === mE ? () => {} : (mE.onmessage = mE => {
+         EE.readPlayerPack((0, UE.h)(mE.data))
+       }, () => {
+         mE.close()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/292.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/292.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76)

#### 1. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L4-L6` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/292.js#L4-L9) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/292.js#L4-L6)

```diff
-   38958: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       c: () => tk
+   39104: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       packDisplayName: () => eE,
+       packModelMessage: () => AE,
+       packModelSummary: () => oE,
+       refusedPackModels: () => PE
```

#### 2. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L8-L40` → after: `L11-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L11-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/292.js#L11-L39) · [Before (L8-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/292.js#L8-L40)

```diff
-     var rk = jk(76),
-       Yk = jk(38972),
-       Qk = jk(21),
-       wk = jk(1528),
-       Tk = jk(4655),
-       ck = jk(7279),
-       yk = jk(1973),
-       Uk = jk(2973),
-       Ak = jk(1982),
-       Ck = jk(4277),
-       Ek = jk(1970),
-       Gk = jk(1642),
-       Lk = jk(2307),
-       Dk = jk(2978),
-       bk = jk(3014),
-       Bk = jk(1454),
- ... (17 more removed lines; see GitHub link above)
+     var uE = XE(6243),
+       OE = XE(6247);
+     const pE = "DRACO",
+       lE = 0,
+       UE = 1,
+       DE = 0,
+       qE = 1,
+       CE = 32768;
+ 
+     function IE(EE) {
+       const mE = new DataView(EE.buffer, EE.byteOffset, EE.byteLength);
+       let XE = 0;
+       const uE = () => {
+           if (XE >= EE.byteLength) throw new RangeError("past the stream");
+           return EE[XE++]
+         },
+ ... (13 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L42-L50` → after: `L41-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L41-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/292.js#L41-L115) · [Before (L42-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/292.js#L42-L50)

```diff
-         rk = await Rk()
-       } catch (wk) {
-         return console.error("Redeeming a gift card couldn't get a traffic code:", wk), wk instanceof qk.e ? {
-           ok: !1,
-           reason: "verifyHuman"
-         } : {
-           ok: !1,
-           reason: "failed",
-           unsent: !0
+         for (let EE = 0; EE < pE.length; EE++)
+           if (uE() !== pE.charCodeAt(EE)) return null;
+         const mE = uE(),
+           cE = uE(),
+           LE = uE(),
+           ME = uE(),
+           eE = uE() | uE() << 8;
+         if (2 !== mE) return null;
+         0 !== (eE & CE) && function(EE, mE, XE) {
+           const uE = () => {
+               mE(XE())
+             },
+             OE = () => {
+               let XE = 1,
+                 OE = !0;
+               for (; XE > 0;) {
+ ... (59 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L53-L106` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/292.js#L118) · [Before (L53-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/292.js#L53-L106)

```diff
-       try {
-         Yk = await kk(Sk.d, {
-           code: jk,
-           trafficCode: rk
-         })
-       } catch (wk) {
-         return wk instanceof Ik.d && 435 === wk.httpCode && wk.errorMessageForUser === Sk.f ? {
-           ok: !1,
-           reason: "tooFast"
-         } : (console.error("Redeeming a gift card failed:", wk), {
-           ok: !1,
-           reason: "failed"
-         })
-       }
-       const Qk = function(kk) {
-         if ("object" !== typeof kk || null === kk) return null;
- ... (38 more removed lines; see GitHub link above)
+       return null
```

#### 5. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L108-L112` → after: `L120-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/292.js#L120-L121) · [Before (L108-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/292.js#L108-L112)

```diff
-     var ak = jk(38956),
-       pk = jk(38967),
-       zk = jk(1413);
-     const Fk = 6e4,
-       Hk = 5e3;
+     const LE = "has a Draco stream whose counts don't match its accessors",
+       ME = "has a Draco stream too old to decode: export it again";
```

#### 6. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L115` → after: `L124-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L124-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/292.js#L124-L125) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/292.js#L115)

```diff
-       return null === (0, Yk.i)(kk) && kk.replace(/[\s-]/g, "").length >= Yk.e
+       var mE;
+       return null !== (mE = EE.name) && void 0 !== mE ? mE : EE.fromFolderName || EE.id
```

#### 7. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L118-L348` → after: `L128-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/292.js#L128-L129) · [Before (L118-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/292.js#L118-L348)

```diff
-     function tk(kk) {
-       let {
-         initialCode: Rk,
-         onSpend: jk
-       } = kk;
-       const {
-         t: Sk
-       } = (0, wk.D)(), qk = function() {
-         const kk = (0, ak.d)(),
-           [Rk, jk] = (0, rk.useState)(!1);
-         return (0, rk.useEffect)((() => {
-           if (null !== kk) return;
-           const Rk = setTimeout((() => {
-             jk(!0)
-           }), Hk);
-           return () => {
- ... (215 more removed lines; see GitHub link above)
+     function AE(EE, mE, XE) {
+       return `Texture pack "${EE}": model "${mE}" was not loaded because it ${XE}. The default model is used instead.`
```

#### 8. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L351-L374` → after: `L132-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L132-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/292.js#L132-L153) · [Before (L351-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/292.js#L351-L374)

```diff
-     function wk() {
-       return "on" === Qk()
-     }
-   },
-   38967: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       c: () => wk,
-       f: () => Yk,
-       h: () => Tk
-     });
-     var rk = jk(38964);
- 
-     function Yk(kk) {
-       return new Date(kk).toLocaleString(void 0, {
-         dateStyle: "medium",
-         timeStyle: "short"
- ... (8 more removed lines; see GitHub link above)
+     function PE(EE, mE, XE) {
+       let {
+         strictDraco: pE = !1
+       } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+       const lE = {};
+       for (const [UE, DE] of Object.entries(mE)) {
+         let mE;
+         if (DE.startsWith("data:")) try {
+           const EE = new Uint8Array((0, OE.q)(DE));
+           if (mE = (0, uE.c)(EE), null === mE) {
+             const {
+               json: XE,
+               bin: uE
+             } = (0, OE.s)(EE);
+             mE = cE(XE, uE, pE)
+           }
+ ... (6 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L378-L445` → after: `L157-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L157-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/292.js#L157-L161) · [Before (L378-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/292.js#L378-L445)

```diff
-       switch (Rk.reason) {
-         case "notYetRedeemable":
-           return kk("giftCardRedeem:notYetRedeemable", {
-             time: Yk(Rk.redeemableAt)
-           });
-         case "verifyHuman":
-           return kk("accountRecovery:verifyHuman");
-         case "tooFast":
-           return kk(rk.f);
-         case "rateLimited":
-         case "dailyLimit":
-           return kk(`giftCardRedeem:${Rk.reason}`, {
-             time: Qk(Rk.retryAt)
-           });
-         case "invalid":
-         case "loginRequired":
- ... (52 more removed lines; see GitHub link above)
+       const XE = Object.keys(mE);
+       if (0 === XE.length) return null;
+       if (1 === XE.length) return AE(EE, XE[0], mE[XE[0]]);
+       const uE = XE.map((EE => `"${EE}" ${mE[EE]}`)).join("; ");
+       return `Texture pack "${EE}": ${XE.length} models were not loaded (${uE}). The default models are used instead.`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/293.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/293.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663)

#### 1. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4-L36` → after: `L5-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/293.js#L5-L7) · [Before (L4-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/293.js#L4-L36)

```diff
-   42605: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       default: () => nR
-     });
-     jk(42611);
-     var rk = jk(2144),
-       Yk = jk(1528),
-       Qk = jk(7341),
-       wk = jk(6157),
-       Tk = jk(2034),
-       ck = jk(39190),
-       yk = jk(1606),
-       Uk = (jk(5026), jk(76)),
-       Ak = jk(1383),
-       Ck = jk.n(Ak),
-       Ek = jk(5037),
- ... (17 more removed lines; see GitHub link above)
+   42333: (EE, mE, XE) => {
+     function uE() {
+       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
```

#### 2. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L40-L78` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/293.js#L11-L12) · [Before (L40-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/293.js#L40-L78)

```diff
-       let {
-         title: Rk,
-         close: jk,
-         onContinue: rk
-       } = kk;
-       const {
-         t: Qk
-       } = (0, Yk.D)(), [wk, Tk] = (0, Uk.useState)(!1);
-       return (0, dk.jsx)(lk, {
-         close: jk,
-         children: (0, dk.jsxs)("div", {
-           className: "GiftCardCheckoutStep",
-           children: [(0, dk.jsx)(bk.c, {
-             children: Rk
-           }), (0, dk.jsxs)("label", {
-             className: "GiftCardConsent",
- ... (23 more removed lines; see GitHub link above)
+       return EE instanceof Uint8Array && (!uE() || !Buffer.isBuffer(EE))
+     }
```

#### 3. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L81-L118` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/293.js#L15) · [Before (L81-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/293.js#L81-L118)

```diff
-       let {
-         card: Rk,
-         to: jk,
-         from: rk,
-         message: Qk
-       } = kk;
-       const {
-         t: wk
-       } = (0, Yk.D)();
-       return (0, dk.jsxs)("div", {
-         className: "GiftCardPrintCard",
-         children: [(0, dk.jsx)("div", {
-           className: "GiftCardPrintCardBrand",
-           children: "bloxd.io"
-         }), "" !== jk && (0, dk.jsx)("div", {
-           children: wk("giftCard:printCardTo", {
- ... (22 more removed lines; see GitHub link above)
+       return EE instanceof ArrayBuffer
```

#### 4. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L122-L201` → after: `L19-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L19-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/293.js#L19-L35) · [Before (L122-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/293.js#L122-L201)

```diff
-       var Rk;
-       let {
-         cards: jk
-       } = kk;
-       const {
-         t: rk
-       } = (0, Yk.D)(), [Qk, wk] = (0, Uk.useState)(jk[0].code), [Tk, ck] = (0, Uk.useState)(""), [yk, Ak] = (0, Uk.useState)(""), [Ck, Ek] = (0, Uk.useState)(""), Gk = null !== (Rk = jk.find((kk => kk.code === Qk))) && void 0 !== Rk ? Rk : jk[0];
-       (0, pk.b)(Hk, !0);
-       const Dk = kk => `${rk("giftCard:codeGems",{gems:kk.gems.toLocaleString()})} \xb7 ${(0,qk.g)(kk.code)}`,
-         bk = {
-           card: Gk,
-           to: Tk,
-           from: yk,
-           message: Ck
-         };
-       return (0, dk.jsxs)("div", {
- ... (64 more removed lines; see GitHub link above)
+       return !!uE() && Buffer.isBuffer(EE)
+     }
+     var UE = XE(42337).e,
+       DE = XE(42342).e,
+       qE = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
+     mE.b = function(EE) {
+       if (!OE(EE) && !pE(EE) && !lE(EE)) throw new TypeError(qE);
+       var mE = !1,
+         XE = !1;
+       OE(EE) ? mE = !0 : pE(EE) && (XE = !0, EE = new Uint8Array(EE));
+       var uE, UE, CE, IE = new DE(EE),
+         cE = IE.maxCompressedLength();
+       if (mE ? (uE = new Uint8Array(cE), CE = IE.compressToBuffer(uE)) : XE ? (uE = new ArrayBuffer(cE), UE = new Uint8Array(uE), CE = IE.compressToBuffer(UE)) : (uE = Buffer.alloc(cE), CE = IE.compressToBuffer(uE)), !uE.slice) {
+         var LE = new Uint8Array(Array.prototype.slice.call(uE, 0, CE));
+         if (mE) return LE;
+         if (XE) return LE.buffer;
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L205-L230` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/293.js#L43-L44) · [Before (L205-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/293.js#L205-L230)

```diff
-     function Vk(kk) {
-       let {
-         card: Rk
-       } = kk;
-       const {
-         t: jk
-       } = (0, Yk.D)(), rk = Rk.gems.toLocaleString();
-       return (0, dk.jsxs)("li", {
-         className: "GiftCardCode",
-         children: [(0, dk.jsx)("span", {
-           className: "SmallTextBold",
-           children: jk("giftCard:codeGems", {
-             gems: rk
-           })
-         }), "active" === Rk.status ? (0, dk.jsx)(nk.e, {
-           text: (0, qk.g)(Rk.code)
- ... (10 more removed lines; see GitHub link above)
+     function uE(EE, mE) {
+       return 506832829 * EE >>> mE
```

#### 6. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L233-L341` → after: `L47-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/293.js#L47-L48) · [Before (L233-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/293.js#L233-L341)

```diff
-     function sk(kk) {
-       let {
-         intentIds: Rk
-       } = kk;
-       const {
-         t: jk
-       } = (0, Yk.D)(), [rk, Qk] = (0, Uk.useState)(null), [wk, Tk] = (0, Uk.useState)(!1), [ck, yk] = (0, Uk.useState)(!0), [Ak, Ck] = (0, Uk.useState)(0), [Ek, Dk] = (0, Uk.useState)(Rk);
-       Ek !== Rk && (Dk(Rk), Ck(0)), (0, Uk.useEffect)((() => {
-         let kk, jk = !1;
-         yk(!0);
-         const rk = Rk => {
-           yk(!1);
-           const jk = fk[Ak];
-           Rk || void 0 === jk || (kk = setTimeout((() => {
-             Ck(Ak + 1)
-           }), jk))
- ... (93 more removed lines; see GitHub link above)
+     function OE(EE, mE) {
+       return EE[mE] + (EE[mE + 1] << 8) + (EE[mE + 2] << 16) + (EE[mE + 3] << 24)
```

#### 7. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L345-L352` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/293.js#L52) · [Before (L345-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/293.js#L345-L352)

```diff
-       var rk;
-       return {
-         definition: kk,
-         tier: null !== (rk = Mk.get(kk.sku)) && void 0 !== rk ? rk : 0,
-         bonusPercent: (0, mk.f)(kk.usdPrice, kk.gems),
-         package: Rk,
-         price: jk
-       }
+       return EE[mE] === EE[XE] && EE[mE + 1] === EE[XE + 1] && EE[mE + 2] === EE[XE + 2] && EE[mE + 3] === EE[XE + 3]
```

#### 8. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L362-L372` → after: `L55-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L55-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/293.js#L55-L61) · [Before (L362-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/293.js#L362-L372)

```diff
-     function wR(kk, Rk) {
-       const jk = QR[kk];
-       return (Math.floor(Rk / jk) + 1) * jk
-     }
-     var TR = jk(4827),
-       cR = jk(4783),
-       yR = jk(4848),
-       UR = jk(29),
-       AR = jk(1583);
-     const CR = 6e5;
-     let ER = !1;
+     function lE(EE, mE, XE, uE, OE) {
+       return XE <= 60 ? (uE[OE] = XE - 1 << 2, OE += 1) : XE < 256 ? (uE[OE] = 240, uE[OE + 1] = XE - 1, OE += 2) : (uE[OE] = 244, uE[OE + 1] = XE - 1 & 255, uE[OE + 2] = XE - 1 >>> 8, OE += 3),
+         function(EE, mE, XE, uE, OE) {
+           var pE;
+           for (pE = 0; pE < OE; pE++) XE[uE + pE] = EE[mE + pE]
+         }(EE, mE, uE, OE, XE), OE + XE
+     }
```

#### 9. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L374-L381` → after: `L63-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/293.js#L63-L64) · [Before (L374-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/293.js#L374-L381)

```diff
-     function GR(kk) {
-       return {
-         kind: "info",
-         key: "giftCard:paymentUnconfirmed",
-         values: {
-           reference: kk
-         }
-       }
+     function UE(EE, mE, XE, uE) {
+       return uE < 12 && XE < 2048 ? (EE[mE] = 1 + (uE - 4 << 2) + (XE >>> 8 << 5), EE[mE + 1] = 255 & XE, mE + 2) : (EE[mE] = 2 + (uE - 1 << 2), EE[mE + 1] = 255 & XE, EE[mE + 2] = XE >>> 8, mE + 3)
```

#### 10. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L384-L391` → after: `L67-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L67-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/293.js#L67-L70) · [Before (L384-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/293.js#L384-L391)

```diff
-     function LR() {
-       const kk = (0, yR.d)(),
-         [Rk, jk] = (0, Uk.useState)(null),
-         [rk, Yk] = (0, Uk.useState)([]),
-         [Qk, wk] = (0, Uk.useState)((() => ER)),
-         [Tk] = (0, Uk.useState)((() => new TR.d(gk.getBillingClient, gk.addPurchaseRecordOrTimerListener))),
-         ck = (0, Uk.useRef)(new Set),
-         yk = (0, Uk.useRef)(!1);
+     function DE(EE, mE, XE, uE) {
+       for (; uE >= 68;) mE = UE(EE, mE, XE, 64), uE -= 64;
+       return uE > 64 && (mE = UE(EE, mE, XE, 60), uE -= 60), UE(EE, mE, XE, uE)
+     }
```

#### 11. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L393-L470` → after: `L72-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L72-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/293.js#L72-L87) · [Before (L393-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/293.js#L393-L470)

```diff
-       function Ak(kk) {
-         Yk((Rk => Rk.includes(kk) ? Rk : [...Rk, kk]))
-       }(0, Uk.useEffect)((() => {
-         yk.current = !0;
-         const kk = Tk.listen(),
-           Rk = ck.current;
-         return () => {
-           yk.current = !1, kk();
-           for (const kk of Rk) clearTimeout(kk);
-           Rk.clear()
-         }
-       }), [Tk]);
-       const Ck = void 0 !== (null === Rk || void 0 === Rk ? void 0 : Rk.pendingIntentId);
-       return {
-         buyHeld: kk || Ck,
-         notice: Rk,
- ... (62 more removed lines; see GitHub link above)
+     function qE(EE, mE, UE, qE, CE) {
+       for (var IE = 1; 1 << IE <= UE && IE <= 14;) IE += 1;
+       var cE = 32 - (IE -= 1);
+       "undefined" === typeof XE[IE] && (XE[IE] = new Uint16Array(1 << IE));
+       var LE, ME = XE[IE];
+       for (LE = 0; LE < ME.length; LE++) ME[LE] = 0;
+       var eE, AE, PE, oE, JE, TE, yE, bE, HE, hE, jE = mE + UE,
+         zE = mE,
+         QE = mE,
+         SE = !0;
+       if (UE >= 15)
+         for (eE = jE - 15, PE = uE(OE(EE, mE += 1), cE); SE;) {
+           TE = 32, oE = mE;
+           do {
+             if (AE = PE, yE = TE >>> 5, TE += 1, oE = (mE = oE) + yE, mE > eE) {
+               SE = !1;
```

#### 12. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L473-L493` → after: `L90-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L90-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/293.js#L90-L97) · [Before (L473-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/293.js#L473-L493)

```diff
-             case "failed": {
-               if (rk.errorKey === rR.g.giftCardWaiverRequired) return ER = !0, wk(!0), jk(null), !0;
-               const kk = function(kk) {
-                 const Rk = (0, rR.c)(kk);
-                 if (void 0 === Rk) return null;
-                 const {
-                   window: jk,
-                   openCheckouts: rk
-                 } = Rk;
-                 return rk ? {
-                   kind: "error",
-                   key: "giftCard:capOpenCheckouts"
-                 } : {
-                   kind: "error",
-                   key: "giftCard:capReached",
-                   values: {
- ... (5 more removed lines; see GitHub link above)
+             PE = uE(OE(EE, oE), cE), JE = zE + ME[AE], ME[AE] = mE - zE
+           } while (!pE(EE, mE, JE));
+           if (!SE) break;
+           CE = lE(EE, QE, mE - QE, qE, CE);
+           do {
+             for (bE = mE, HE = 4; mE + HE < jE && EE[mE + HE] === EE[JE + HE];) HE += 1;
+             if (mE += HE, CE = DE(qE, CE, bE - JE, HE), QE = mE, mE >= eE) {
+               SE = !1;
```

#### 13. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L496-L497` → after: `L100-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L100-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/293.js#L100-L103) · [Before (L496-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/293.js#L496-L497)

```diff
-           }
-           return !1
+             ME[uE(OE(EE, mE - 1), cE)] = mE - 1 - zE, JE = zE + ME[hE = uE(OE(EE, mE), cE)], ME[hE] = mE - zE
+           } while (pE(EE, mE, JE));
+           if (!SE) break;
+           PE = uE(OE(EE, mE += 1), cE)
```

#### 14. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L499` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/293.js#L105) · [Before (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/293.js#L499)

```diff
-       }
+       return QE < jE && (CE = lE(EE, QE, jE - QE, qE, CE)), CE
```

#### 15. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L503-L736` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/293.js#L109) · [Before (L503-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/293.js#L503-L736)

```diff
-       const Rk = Math.max(1, kk);
-       return {
-         "--gift-card-columns": Rk,
-         "--gift-card-phone-columns": 4 === Rk ? 2 : Rk
-       }
-     }
- 
-     function bR() {
-       const {
-         t: kk
-       } = (0, Yk.D)(), {
-         onSale: Rk,
-         cards: jk,
-         waiverRequired: rk
-       } = function() {
-         var kk, Rk;
- ... (218 more removed lines; see GitHub link above)
+       this.array = EE
```

#### 16. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L739-L754` → after: `L128-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/293.js#L128-L129) · [Before (L739-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/293.js#L739-L754)

```diff
-   39195: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => yk,
-       h: () => Uk
-     });
-     const rk = jk.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
-       Yk = jk.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
-       Qk = jk.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
-       wk = jk.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
-       Tk = jk.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
-       ck = new Map([
-         [2100, rk],
-         [5250, Qk],
-         [11e3, wk],
-         [22e3, Tk]
-       ]);
+   42337: (EE, mE) => {
+     var XE = [0, 255, 65535, 16777215, 4294967295];
```

#### 17. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L756-L757` → after: `L131-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/293.js#L131-L133) · [Before (L756-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/293.js#L756-L757)

```diff
-     function yk(kk) {
-       return ck.get(kk)
+     function uE(EE, mE, XE, uE, OE) {
+       var pE;
+       for (pE = 0; pE < OE; pE++) XE[uE + pE] = EE[mE + pE]
```

#### 18. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L769-L773` → after: `L136-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/293.js#L136-L138) · [Before (L769-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/293.js#L769-L773)

```diff
-     function Yk(kk) {
-       return new Date(kk).toLocaleString(void 0, {
-         dateStyle: "medium",
-         timeStyle: "short"
-       })
+     function OE(EE, mE, XE, uE) {
+       var OE;
+       for (OE = 0; OE < uE; OE++) EE[mE + OE] = EE[mE - XE + OE]
```

#### 19. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L777-L780` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/293.js#L142) · [Before (L777-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/293.js#L777-L780)

```diff
-       const Rk = new Date(kk);
-       return Rk.toDateString() === (new Date).toDateString() ? Rk.toLocaleTimeString(void 0, {
-         timeStyle: "short"
-       }) : Yk(kk)
+       this.array = EE, this.pos = 0
```

#### 20. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L782-L803` → after: `L144-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L144-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/293.js#L144-L148) · [Before (L782-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/293.js#L782-L803)

```diff
- 
-     function wk(kk, Rk) {
-       switch (Rk.reason) {
-         case "notYetRedeemable":
-           return kk("giftCardRedeem:notYetRedeemable", {
-             time: Yk(Rk.redeemableAt)
-           });
-         case "verifyHuman":
-           return kk("accountRecovery:verifyHuman");
-         case "tooFast":
-           return kk(rk.f);
-         case "rateLimited":
-         case "dailyLimit":
-           return kk(`giftCardRedeem:${Rk.reason}`, {
-             time: Qk(Rk.retryAt)
-           });
- ... (6 more removed lines; see GitHub link above)
+     pE.prototype.readUncompressedLength = function() {
+       for (var EE, mE, XE = 0, uE = 0; uE < 32 && this.pos < this.array.length;) {
+         if (EE = this.array[this.pos], this.pos += 1, (mE = 127 & EE) << uE >>> uE !== mE) return -1;
+         if (XE |= mE << uE, EE < 128) return XE;
+         uE += 7
```

#### 21. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L805-L809` → after: `L150-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L150-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/293.js#L150-L176) · [Before (L805-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/293.js#L805-L809)

```diff
-     }
- 
-     function Tk(kk) {
-       return "invalid" === kk.reason || "notYetRedeemable" === kk.reason
-     }
+       return -1
+     }, pE.prototype.uncompressToBuffer = function(EE) {
+       for (var mE, pE, lE, UE, DE = this.array, qE = DE.length, CE = this.pos, IE = 0; CE < DE.length;)
+         if (mE = DE[CE], CE += 1, 0 === (3 & mE)) {
+           if ((pE = 1 + (mE >>> 2)) > 60) {
+             if (CE + 3 >= qE) return !1;
+             lE = pE - 60, pE = 1 + ((pE = DE[CE] + (DE[CE + 1] << 8) + (DE[CE + 2] << 16) + (DE[CE + 3] << 24)) & XE[lE]), CE += lE
+           }
+           if (CE + pE > qE) return !1;
+           uE(DE, CE, EE, IE, pE), CE += pE, IE += pE
+         } else {
+           switch (3 & mE) {
+             case 1:
+               pE = 4 + (mE >>> 2 & 7), UE = DE[CE] + (mE >>> 5 << 8), CE += 1;
+               break;
+             case 2:
+ ... (11 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L811-L827` → after: `L178-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L178-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/293.js#L178-L199) · [Before (L811-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/293.js#L811-L827)

```diff
-   39190: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       b: () => Yk
-     });
-     var rk = jk(1413);
- 
-     function Yk(kk) {
-       let {
-         title: Rk
-       } = kk;
-       return (0, rk.jsx)("h2", {
-         className: "StoreSectionDivider",
-         children: (0, rk.jsx)("span", {
-           className: "StoreSectionDividerTitle",
-           children: Rk
-         })
- ... (1 more removed lines; see GitHub link above)
+   41081: EE => {
+     EE.exports = function(EE, mE, XE, uE) {
+       var OE = self || window;
+       try {
+         try {
+           var pE;
+           try {
+             pE = new OE.Blob([EE])
+           } catch (qE) {
+             (pE = new(OE.BlobBuilder || OE.WebKitBlobBuilder || OE.MozBlobBuilder || OE.MSBlobBuilder)).append(EE), pE = pE.getBlob()
+           }
+           var lE = OE.URL || OE.webkitURL,
+             UE = lE.createObjectURL(pE),
+             DE = new OE[mE](UE, XE);
+           return lE.revokeObjectURL(UE), DE
+         } catch (qE) {
+ ... (6 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L830` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/293.js#L202) · [Before (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/293.js#L830)

```diff
-   38983: (kk, Rk, jk) => {
+   42486: (EE, mE, XE) => {
```

#### 24. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L832` → after: `L204-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L204-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/293.js#L204-L209) · [Before (L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/293.js#L832)

```diff
-       e: () => ck
+       e: () => pE,
+       i: () => OE,
+       m: () => qE,
+       o: () => LE,
+       p: () => lE,
+       s: () => ME
```

#### 25. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L834-L869` → after: `L211-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L211-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/293.js#L211-L302) · [Before (L834-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/293.js#L834-L869)

```diff
-     var rk = jk(5378),
-       Yk = jk(1528),
-       Qk = jk(5415),
-       wk = jk(1970),
-       Tk = jk(1413);
- 
-     function ck(kk) {
-       let {
-         text: Rk,
-         shareLabel: jk
-       } = kk;
-       const {
-         t: ck
-       } = (0, Yk.D)(), [yk, Uk] = (0, Qk.j)(), Ak = void 0 !== jk && (0, Qk.e)();
-       return (0, Tk.jsxs)("div", {
-         className: "CopyTextRow",
- ... (20 more removed lines; see GitHub link above)
+     var uE = XE(42492);
+     const OE = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
+       pE = [-1, 1, 2, 3, 4, 5, 6, 8],
+       lE = EE => {
+         if (!EE || EE.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
+         const mE = new uE.c(EE),
+           XE = UE(mE),
+           {
+             frequencyIndex: OE,
+             sampleRate: lE
+           } = DE(mE),
+           qE = mE.readBits(4);
+         let CE = null;
+         qE >= 1 && qE <= 7 && (CE = pE[qE]);
+         let IE = XE,
+           cE = !1,
+ ... (76 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L871` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/293.js#L304) · [Before (L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/293.js#L871)

```diff
-   39280: (kk, Rk, jk) => {
+   42492: (EE, mE, XE) => {
```

#### 27. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L873` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/293.js#L306) · [Before (L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/293.js#L873)

```diff
-       b: () => Yk
+       c: () => uE
```

#### 28. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L875-L882` → after: `L308-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L308-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/293.js#L308-L334) · [Before (L875-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/293.js#L875-L882)

```diff
-     var rk = jk(76);
- 
-     function Yk(kk, Rk) {
-       (0, rk.useLayoutEffect)((() => {
-         if (!Rk) return;
-         const jk = document.documentElement.classList;
-         return jk.add(kk), () => {
-           jk.remove(kk)
+     class uE {
+       constructor(EE) {
+         this.bytes = EE, this.pos = 0
+       }
+       seekToByte(EE) {
+         this.pos = 8 * EE
+       }
+       readBit() {
+         const EE = Math.floor(this.pos / 8),
+           mE = this.bytes[EE] ?? 0,
+           XE = 7 - (7 & this.pos),
+           uE = (mE & 1 << XE) >> XE;
+         return this.pos++, uE
+       }
+       readBits(EE) {
+         if (1 === EE) return this.readBit();
+ ... (11 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L884` → after: `L336-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L336-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/293.js#L336-L359) · [Before (L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/293.js#L884)

```diff
-       }), [kk, Rk])
+         this.pos = XE
+       }
+       copyBits(EE, mE) {
+         let XE = 0;
+         for (; XE < EE - 7; XE += 8) this.writeBits(8, mE.readBits(8));
+         const uE = EE - XE;
+         uE > 0 && this.writeBits(uE, mE.readBits(uE))
+       }
+       readAlignedByte() {
+         if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
+         const EE = this.pos / 8,
+           mE = this.bytes[EE] ?? 0;
+         return this.pos += 8, mE
+       }
+       skipBits(EE) {
+         this.pos += EE
+ ... (8 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L887` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/293.js#L362) · [Before (L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/293.js#L887)

```diff
-   38964: (kk, Rk, jk) => {
+   42509: (EE, mE, XE) => {
```

#### 31. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L891-L893` → after: `L365-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L365-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/293.js#L365-L392) · [Before (L891-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/293.js#L891-L893)

```diff
-       f: () => Qk,
-       i: () => Tk,
-       k: () => wk
+       h: () => DE,
+       l: () => Em,
+       m: () => ZE,
+       o: () => qE,
+       r: () => vE,
+       t: () => Mm,
+       v: () => PE,
+       z: () => oE,
+       C: () => dE,
+       D: () => yE,
+       E: () => WE,
+       G: () => rE,
+       L: () => GE,
+       J: () => JE,
+       N: () => QE,
+       O: () => ME,
+ ... (12 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L895-L901` → after: `L394-L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L394-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/293.js#L394-L1137) · [Before (L895-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/293.js#L895-L901)

```diff
-     const rk = "/index/gift-cards/redeem",
-       Yk = "/index/gift-cards/purchased",
-       Qk = "giftCardRedeem:tooFast";
- 
-     function wk(kk) {
-       return "notRequired" !== (null === kk || void 0 === kk ? void 0 : kk.cancellationWaiver)
-     }
+     var uE = XE(42501),
+       OE = XE(42473),
+       pE = XE(42517);
+     const lE = [48e3, 44100, 32e3],
+       UE = [24e3, 22050, 16e3];
+     var DE, qE, CE = XE(42492),
+       IE = XE(42523);
+     ! function(EE) {
+       EE[EE.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", EE[EE.SLICE_DPA = 2] = "SLICE_DPA", EE[EE.SLICE_DPB = 3] = "SLICE_DPB", EE[EE.SLICE_DPC = 4] = "SLICE_DPC", EE[EE.IDR = 5] = "IDR", EE[EE.SEI = 6] = "SEI", EE[EE.SPS = 7] = "SPS", EE[EE.PPS = 8] = "PPS", EE[EE.AUD = 9] = "AUD", EE … [truncated]
+     }(DE || (DE = {})),
+     function(EE) {
+       EE[EE.RASL_N = 8] = "RASL_N", EE[EE.RASL_R = 9] = "RASL_R", EE[EE.BLA_W_LP = 16] = "BLA_W_LP", EE[EE.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", EE[EE.VPS_NUT = 32] = "VPS_NUT", EE[EE.SPS_NUT = 33] = "SPS_NUT", EE[EE.PPS_NUT = 34] = "PPS_NUT", EE[EE.AUD_NUT = 35] = "AUD_NUT",  … [truncated]
+     }(qE || (qE = {}));
+     const cE = function*(EE) {
+         let mE = 0,
+           XE = -1;
+ ... (728 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L903` → after: `L1139-L6693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1139-L6693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/293.js#L1139-L6693) · [Before (L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/293.js#L903)

```diff
-       cancellationWaiver: "1"
+         1: {
+           colourPrimaries: 5,
+           transferCharacteristics: 6,
+           matrixCoefficients: 5
+         },
+         2: {
+           colourPrimaries: 1,
+           transferCharacteristics: 1,
+           matrixCoefficients: 1
+         },
+         3: {
+           colourPrimaries: 6,
+           transferCharacteristics: 6,
+           matrixCoefficients: 6
+         },
+         4: {
+ ... (5539 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L906` → after: `L6696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R6696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L6696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/293.js#L6696) · [Before (L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/293.js#L906)

```diff
-   38972: (kk, Rk, jk) => {
+   42569: (EE, mE, XE) => {
```

#### 35. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L908` → after: `L6698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R6698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L6698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/293.js#L6698) · [Before (L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/293.js#L908)

```diff
-       e: () => Yk,
+       d: () => RE,
```

#### 36. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L910` → after: `L6700-L6702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R6700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L6700-L6702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/293.js#L6700-L6702) · [Before (L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/293.js#L910)

```diff
-       i: () => wk
+       h: () => FE,
+       i: () => xE,
+       k: () => yE
```

#### 37. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L912-L918` → after: `L6704-L7313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R6704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L6704-L7313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/293.js#L6704-L7313) · [Before (L912-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/293.js#L912-L918)

```diff
-     const rk = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
-       Yk = 16,
-       Qk = 4;
- 
-     function wk(kk) {
-       const Rk = kk.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
-       if (Rk.length !== Yk) return null;
+     var uE = XE(42473),
+       OE = XE(42517),
+       pE = function(EE, mE, XE) {
+         if (null !== mE && void 0 !== mE) {
+           if ("object" !== typeof mE && "function" !== typeof mE) throw new TypeError("Object expected.");
+           var uE, OE;
+           if (XE) {
+             if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
+             uE = mE[Symbol.asyncDispose]
+           }
+           if (void 0 === uE) {
+             if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
+             uE = mE[Symbol.dispose], XE && (OE = uE)
+           }
+           if ("function" !== typeof uE) throw new TypeError("Object not disposable.");
+           OE && (uE = function() {
+ ... (594 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L920-L921` → after: `L7315-L7362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R7315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L7315-L7362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/293.js#L7315-L7362) · [Before (L920-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/293.js#L920-L921)

```diff
-         if (!rk.includes(jk)) return null;
-       return Rk
+         if (uE.canvas.width === EE && uE.canvas.height === mE) return uE.age = AE++, {
+           canvas: uE.canvas,
+           context: uE.context,
+           isNew: !1
+         };
+       let XE;
+       if ("undefined" !== typeof OffscreenCanvas) XE = new OffscreenCanvas(EE, mE);
+       else {
+         if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideo … [truncated]
+         XE = document.createElement("canvas"), XE.width = EE, XE.height = mE
+       }
+       const OE = XE.getContext("2d", {
+         alpha: !0,
+         willReadFrequently: !1
+       });
+       if (!OE) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
+ ... (32 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L923-L927` → after: `L7364-L8239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R7364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L7364-L8239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/293.js#L7364-L8239) · [Before (L923-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/293.js#L923-L927)

```diff
- 
-     function Tk(kk) {
-       const Rk = [];
-       for (let jk = 0; jk < kk.length; jk += Qk) Rk.push(kk.slice(jk, jk + Qk));
-       return Rk.join("-")
+     const JE = EE => "undefined" !== typeof VideoFrame && EE instanceof VideoFrame,
+       TE = (EE, mE, XE) => {
+         const OE = Math.min(EE.left, mE),
+           pE = Math.min(EE.top, XE),
+           lE = Math.min(EE.width, mE - OE),
+           UE = Math.min(EE.height, XE - pE);
+         return (0, uE.R)(lE >= 0), (0, uE.R)(UE >= 0), {
+           left: OE,
+           top: pE,
+           width: lE,
+           height: UE
+         }
+       },
+       yE = (EE, mE) => {
+         if (!EE || "object" !== typeof EE) throw new TypeError(mE + "crop, when provided, must be an object.");
+         if (!Number.isInteger(EE.left) || EE.left < 0) throw new TypeError(mE + "crop.left must be a non-negative integer.");
+ ... (860 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L930` → after: `L8242-L8305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R8242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L8242-L8305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/293.js#L8242-L8305) · [Before (L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/293.js#L930)

```diff
-   42611: () => {}
+   42523: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => uE
+     });
+     const uE = "Mediabunny v1.61.3"
+   },
+   42536: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => OE
+     });
+     var uE = XE(42473);
+     class OE {
+       constructor(EE, mE) {
+         if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, EE._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
+         this.target = EE, EE._setMonotonicity(mE), EE._writerAcquired = !0
+       }
+ ... (48 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/294.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/294.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b)

#### 1. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L4-L16` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/294.js#L4-L6) · [Before (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/294.js#L4-L16)

```diff
-   39010: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => LR,
-       f: () => NR,
-       g: () => rj,
-       k: () => jj,
-       n: () => Qj,
-       p: () => oR,
-       r: () => xR,
-       u: () => JR,
-       v: () => fR,
-       x: () => Yj,
-       z: () => vR
+   44125: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       default: () => pE
```

#### 2. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L18-L434` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/294.js#L8-L9) · [Before (L18-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/294.js#L18-L434)

```diff
-     var rk = jk(975),
-       Yk = jk(21),
-       Qk = jk(117),
-       wk = jk(2194),
-       Tk = jk(6933),
-       ck = jk(5876),
-       yk = jk(5884),
-       Uk = jk(6031),
-       Ak = jk(6018),
-       Ck = jk(6045),
-       Ek = jk(6049),
-       Gk = jk(6052),
-       Lk = jk(39);
-     const {
-       windows: Dk,
-       target: bk,
- ... (401 more removed lines; see GitHub link above)
+     var uE = XE(41081),
+       OE = XE.n(uE);
```

#### 3. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L437-L486` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/294.js#L12) · [Before (L437-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/294.js#L437-L486)

```diff
-       return cR().share
-     }
- 
-     function UR() {
-       return cR().byUrl ? RR : kR
-     }
- 
-     function AR() {
-       const kk = Lk.k.getItem(UR());
-       return "object" !== typeof kk || null === kk || "string" !== typeof kk.gpu ? null : kk
-     }
- 
-     function CR(kk) {
-       return {
-         untilEpochMs: Date.now() + (kk.untilMs - performance.now()),
-         backoffMs: kk.backoffMs,
- ... (34 more removed lines; see GitHub link above)
+       return OE()('/*! For license information please see replayMoments.worker.6f8e37d3.worker.js.LICENSE.txt */\n(()=>{var EE={10:(EE,mE,XE)=>{var uE=XE(14),OE=XE(32);EE.exports={Protocol:uE.Service,assemble:uE.assembleProtocol},OE.copyOwnProperties(uE,EE.exports)},14:(EE,mE,XE) … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L488-L585` → after: `L14-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L14-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/294.js#L14-L19) · [Before (L488-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/294.js#L488-L585)

```diff
-     let dR = null,
-       lR = 0;
- 
-     function SR() {
-       if (null === dR || lR !== YR()) {
-         var kk;
-         lR = YR();
-         const Rk = Number(null !== (kk = new URLSearchParams(window.location.search).get(rR)) && void 0 !== kk ? kk : ""),
-           jk = wR();
-         if (Rk > 0 && Rk <= 1) dR = (0, ck.A)(jk, jk[0] / Rk);
-         else {
-           const kk = AR(),
-             Rk = qR(jk, YR()),
-             rk = !(0, Wk.l)() && DR(null === kk || void 0 === kk ? void 0 : kk.heldAt) && (null === kk || void 0 === kk ? void 0 : kk.heldTarget) === YR() ? null === kk || void 0 === kk ? void 0 : kk.heldN : void 0;
-           dR = "number" === typeof rk ? Math.min(Rk, (0, ck.A)(jk, rk)) : Rk
-         }
- ... (82 more removed lines; see GitHub link above)
+   },
+   41081: EE => {
+     EE.exports = function(EE, mE, XE, uE) {
+       var OE = self || window;
+       try {
+         try {
```

#### 5. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L587-L712` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/294.js#L21-L24) · [Before (L587-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/294.js#L587-L712)

```diff
-           null === (kk = aR) || void 0 === kk || kk.hidden()
-         } catch (Rk) {
-           Yj(), console.error("The quality steps stopped", Rk)
-         }
-       }))
-     }
-     let iR = 0,
-       VR = !0,
-       sR = !0;
- 
-     function uR(kk) {
-       sR && WR(kk)
-     }
- 
-     function PR() {
-       var kk;
- ... (110 more removed lines; see GitHub link above)
+           try {
+             pE = new OE.Blob([EE])
+           } catch (qE) {
+             (pE = new(OE.BlobBuilder || OE.WebKitBlobBuilder || OE.MozBlobBuilder || OE.MSBlobBuilder)).append(EE), pE = pE.getBlob()
```

#### 6. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L714-L719` → after: `L26-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L26-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/294.js#L26-L29) · [Before (L714-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/294.js#L714-L719)

```diff
-           this.last = rk
-         }))
-       }
-       guarded(kk) {
-         try {
-           kk()
+           var lE = OE.URL || OE.webkitURL,
+             UE = lE.createObjectURL(pE),
+             DE = new OE[mE](UE, XE);
+           return lE.revokeObjectURL(UE), DE
```

#### 7. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L721` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/294.js#L31) · [Before (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/294.js#L721)

```diff
-           console.warn("[bloxd-wasm-client] the CORE-pixelNChange line failed", Rk)
+           return new OE[mE]("data:application/javascript,".concat(encodeURIComponent(EE)), XE)
```

#### 8. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L778-L787` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/294.js#L34-L35) · [Before (L778-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/294.js#L778-L787)

```diff
-         console.warn("[bloxd-wasm-client] CORE-pixelNChange not built", Rk)
-       }
-     }), (() => {
-       var kk;
-       const Rk = (0, ck.I)(Yk.c.get("clientEscMenuOptions").pixelScale);
-       return {
-         n: null !== (kk = oR()) && void 0 !== kk ? kk : tR(),
-         target: YR(),
-         pixelScale: Rk,
-         auto: BR()
+         if (!uE) throw Error("Inline worker is not supported");
+         return new OE[mE](uE, XE)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/295.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/295.js` (59 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617)

#### 1. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L4)

```diff
-   41561: (kk, Rk, jk) => {
+   43914: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L6-L53` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L6-L7) · [Before (L6-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L6-L53)

```diff
-       e: () => rk,
-       i: () => Yk
-     });
-     const rk = "renderer",
-       Yk = "bloxdRenderer"
-   },
-   41557: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       b: () => Gj,
-       f: () => bR,
-       i: () => cR,
-       l: () => Bj,
-       n: () => KR,
-       q: () => JR,
-       s: () => xR,
-       u: () => cj,
- ... (32 more removed lines; see GitHub link above)
+       c: () => pE,
+       g: () => lE
```

#### 3. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L55-L319` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L9-L10) · [Before (L55-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L55-L319)

```diff
-     var rk = jk(827),
-       Yk = jk(460),
-       Qk = jk(972),
-       wk = jk(975),
-       Tk = jk(21),
-       ck = jk(1720),
-       yk = jk(1675),
-       Uk = jk(6958),
-       Ak = jk(41561),
-       Ck = jk(5769),
-       Ek = jk(117),
-       Gk = jk(817),
-       Lk = jk(835),
-       Dk = jk(1040),
-       bk = jk(39),
-       Bk = jk(1032),
- ... (249 more removed lines; see GitHub link above)
+     var uE = XE(2642);
+     let OE = !1;
```

#### 4. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L322-L331` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L13) · [Before (L322-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L322-L331)

```diff
-       try {
-         return new URLSearchParams(window.location.search).has(Ok)
-       } catch {
-         return !1
-       }
-     }
-     async function kR(kk, Rk) {
-       const jk = navigator.gpu,
-         rk = void 0 === jk ? "error" : await Wk(jk, Rk);
-       return kk && (0, Kk.x)(rk, Rk), console.info(`Old Intel draw check: ${rk}.`), rk
+       OE = !0
```

#### 5. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L338-L339` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L16-L17) · [Before (L338-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L338-L339)

```diff
-     function QR(kk) {
-       return kk.includes("Web page caused context loss and was blocked")
+     function lE() {
+       OE && (OE = !1, (0, uE.d)())
```

#### 6. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L358-L407` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L34-L37) · [Before (L358-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L358-L407)

```diff
-       let Rk;
-       try {
-         Rk = kk.getContext("webgl", {
-           powerPreference: ak.d
-         })
-       } catch {
-         Rk = null
-       }
-       if (null === Rk) return null;
-       let jk = null;
-       try {
-         const kk = Rk.getParameter(Rk.MAX_TEXTURE_SIZE);
-         jk = "number" === typeof kk && kk > 0 ? kk : null
-       } catch {
-         jk = null
-       }
- ... (34 more removed lines; see GitHub link above)
+       if (uE === EE) return !1;
+       uE = EE;
+       for (const mE of OE) mE();
+       return !0
```

#### 7. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L411` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L41) · [Before (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L411)

```diff
-       return ER.has(kk)
+       OE.push(EE)
```

#### 8. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L413-L430` → after: `L43-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L43-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L43-L97) · [Before (L413-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L413-L430)

```diff
- 
-     function SR(kk, Rk, jk) {
-       if ("android_qualcomm" === kk && Rk === AR && "mobileAndroid" === jk) return "adreno6_webgl2";
-       if (!cR.has(kk)) return null;
-       if ("android_arm" === kk && Rk === UR) return "bifrost_webgl2";
-       if ("chromeos_intel" === kk) return "cros_intel_webgl2";
-       const rk = "windows_intel_low" === kk ? CR.get(Rk) : void 0;
-       return void 0 !== rk ? rk : "android_arm" === kk && Rk === yR && "mobileAndroid" !== jk ? "webgpu_default" : "webgl_default"
-     }
- 
-     function qR(kk) {
-       return HR((() => {
-         var Rk, jk, rk, Yk;
-         const Tk = null !== (Rk = null === (jk = kk.info) || void 0 === jk ? void 0 : jk.vendor) && void 0 !== Rk ? Rk : "";
-         return "windows" === (0, Ek.getOperatingSystem)() && "" !== Tk && "intel" !== (0, Ek.normaliseGpuVendor)(Tk) ? null : ((0, Ek.seedGpuVendor)(Tk), (0, Sk.p)() ? "webgl_default" : SR((0, Qk.h)(), function(kk, Rk, jk) {
-           return jk !== UR || "" !== kk && !(0, wk.o)(kk, UR) ? (0, wk.i)(kk, Rk) : UR
- ... (2 more removed lines; see GitHub link above)
+   },
+   43906: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => lE,
+       h: () => pE,
+       k: () => UE
+     });
+     var uE = XE(43524),
+       OE = XE(41428);
+     new Set(Object.keys({
+       glCalls: !0,
+       glDraws: !0,
+       glBufferBinds: !0,
+       glRangeBinds: !0,
+       glAttributes: !0,
+       glUniforms: !0,
+ ... (39 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L434-L451` → after: `L101-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L101-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L101-L112) · [Before (L434-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L434-L451)

```diff
-       return HR((() => {
-         var Rk;
-         const jk = function(kk, Rk, jk) {
-           const rk = Rk.architecture.toLowerCase(),
-             Yk = kk => "" === rk || kk.includes(rk);
-           if ("windows" !== kk || "amd" !== (0, Ek.normaliseGpuVendor)(Rk.vendor) || ![...bR.values()].some(Yk)) return !1;
-           const wk = jk(),
-             Tk = null === wk ? void 0 : (0, Qk.m)(wk.renderer),
-             ck = void 0 === Tk ? void 0 : bR.get(Tk);
-           return void 0 !== ck && Yk(ck)
-         }(null !== (Rk = (0, Ek.pageOperatingSystem)()) && void 0 !== Rk ? Rk : "other", kk, (() => {
-           var kk;
-           return null !== (kk = (0, ak.p)()) && void 0 !== kk ? kk : (0, ak.B)()
-         }));
-         if (!jk) return null;
-         const Yk = Gk.c.vega_igpu_webgpu_v1;
- ... (2 more removed lines; see GitHub link above)
+       const {
+         terrainOpaque: mE,
+         terrainTransparent: XE,
+         earthSky: uE,
+         skyMeshes: OE,
+         regular: pE,
+         thin: lE,
+         line: UE,
+         text: DE,
+         particles: qE
+       } = EE;
+       return mE + XE + uE + OE + pE + lE + UE + DE + qE
```

#### 10. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L455-L554` → after: `L116-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L116-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L116-L148) · [Before (L455-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L455-L554)

```diff
-       var kk;
-       return {
-         gpu: null !== (kk = navigator.gpu) && void 0 !== kk ? kk : null,
-         webgl2: Nk.e,
-         webgl1: () => function(kk) {
-           let Rk, jk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fk.e;
-           try {
-             Rk = kk.getContext("webgl")
-           } catch {
-             Rk = null
-           }
-           if (null === Rk) return [rR];
-           const rk = [];
-           try {
-             for (const Yk of jk.extensions) null === Rk.getExtension(Yk) && rk.push(Yk);
-             for (const [Yk, Qk] of Object.entries(jk.limits)) {
- ... (84 more removed lines; see GitHub link above)
+       const EE = (0, OE.f)();
+       return !0 === (null === EE || void 0 === EE ? void 0 : EE.isCoreRunning) ? function(EE) {
+         const mE = pE(EE);
+         if (null === mE) return [];
+         const {
+           terrainOpaque: XE,
+           terrainTransparent: uE,
+           terrainPack: OE,
+           earthSky: UE,
+           skyMeshes: DE,
+           regular: qE,
+           thin: CE,
+           line: IE,
+           text: cE,
+           particles: LE
+         } = mE;
+ ... (17 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L557-L559` → after: `L167-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L167-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L167-L169) · [Before (L557-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L557-L559)

```diff
-     function aR() {
-       var kk, Rk;
-       return null !== (kk = null === (Rk = FR(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === Rk ? void 0 : Rk.asked) && void 0 !== kk ? kk : null
+     function cE(EE) {
+       const mE = (0, lE.f)();
+       return null !== mE && +EE === mE.api.localId
```

#### 12. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L564` → after: `L173-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L173-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L173-L193) · [Before (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L564)

```diff
-       return pR
+       IE || (IE = !0, (0, qE.o)(UE.o, (EE => {
+         var mE, XE;
+         const uE = (0, DE.f)(UE.o, EE);
+         if (!(0, DE.b)(uE)) return;
+         const pE = uE;
+         (0, OE.b)(pE.GE, cE) && ME(pE.vE, {
+           icon: pE.VE,
+           level: pE.kE,
+           displayName: null !== (mE = pE.nE) && void 0 !== mE ? mE : null,
+           durationMs: null !== (XE = pE.YE) && void 0 !== XE ? XE : null
+         })
+       })), (0, qE.o)(UE.T, (EE => {
+         const mE = (0, DE.f)(UE.T, EE);
+         if (!(0, DE.b)(mE)) return;
+         const XE = mE;
+         (0, OE.b)(XE.GE, cE) && uE.d.remove(XE.vE)
+ ... (5 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L567-L591` → after: `L196-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L196-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L196-L199) · [Before (L567-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L567-L591)

```diff
-     function FR() {
-       let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-       if ((0, ck.s)("render") && "webgl1" === (0, ck.o)("renderer")) return {
-         asked: "webgl1",
-         from: "debug"
-       };
-       const Rk = [
-         ["url", () => new URLSearchParams(window.location.search).get(Ak.e)],
-         ["key", () => bk.k.getItem(Ak.i)],
-         ["legacy", () => {
-           const Rk = localStorage.getItem(jR);
-           return null !== Rk && kk && localStorage.removeItem(jR), "1" === Rk ? "webgl2" : null
-         }]
-       ];
-       for (const [jk, rk] of Rk) {
-         let kk = null;
- ... (9 more removed lines; see GitHub link above)
+     function ME(EE, mE) {
+       uE.d.update(EE, mE), CE.forEach((mE => {
+         mE(EE)
+       }))
```

#### 14. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L593-L598` → after: `L201-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L201-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L201-L203) · [Before (L593-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L593-L598)

```diff
- 
-     function HR(kk) {
-       try {
-         return kk()
-       } catch {
-         return null
+     const eE = {
+       localEffectUpdated: {
+         watch: EE => CE.add(EE)
```

#### 15. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L602-L605` → after: `L219-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L219-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L219-L229) · [Before (L602-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L602-L605)

```diff
-     function ZR(kk) {
-       try {
-         return kk()
-       } catch {
+     function CE(EE, mE) {
+       var XE;
+       return null === (XE = qE.get(EE)) || void 0 === XE ? void 0 : XE[mE]
+     }(0, lE.o)(uE.Fc.NewOtherEntitySettings, (EE => {
+       EE.payloadKind === OE.xc.Msgpack && DE.some((mE => function(EE, mE) {
+         const XE = mE[0];
+         for (let uE = EE.indexOf(XE); - 1 !== uE && uE + mE.length <= EE.length; uE = EE.indexOf(XE, uE + 1)) {
+           let XE = 1;
+           for (; XE < mE.length && EE[uE + XE] === mE[XE];) XE++;
+           if (XE === mE.length) return !0
+         }
```

#### 16. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L607-L646` → after: `L231-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L231-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L231-L239) · [Before (L607-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L607-L646)

```diff
-       }
-     }
- 
-     function oR(kk) {
-       return "lite" === kk ? "webgpu" : "webgl2" === kk || "babylon" === kk ? "webgl" : null
-     }
- 
-     function tR(kk) {
-       return "none" === kk || "compatibility_mode" === kk
-     }
-     async function XR() {
-       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : KR();
-       const Rk = await async function(kk) {
-         var Rk, jk, rk, Yk, Qk, Tk, ck, yk, Uk, Ak;
-         const Ck = NR(kk),
-           {
- ... (24 more removed lines; see GitHub link above)
+       }(EE.payload, mE))) && function(EE) {
+         if (null === EE || "object" !== typeof EE || null === EE.settings || "object" !== typeof EE.settings) return;
+         const mE = String(EE.eId),
+           XE = EE.settings;
+         let uE = qE.get(mE);
+         for (const OE in XE) {
+           if (!UE.has(OE)) continue;
+           const EE = XE[OE];
+           null === EE || void 0 === EE ? uE && delete uE[OE] : (uE ??= {}, uE[OE] = EE)
```

#### 17. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L648-L688` → after: `L241-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L241-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L241-L289) · [Before (L648-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L648-L688)

```diff
-         if ("string" === typeof bk) return Dk(bk);
-         const {
-           adapter: Bk,
-           compatibility: Ik
-         } = bk, dk = (0, pk.b)(Bk);
-         if ((0, pk.i)(Bk)) return Dk("software_adapter", dk);
-         const lk = kk.windows() && lR((0, wk.i)(dk.vendor, dk.architecture));
-         if (kk.storeHoldbackSpared(lk), Lk && !lk) return Dk("webgl_holdback");
-         const Sk = kk.intelGen9(Bk);
-         kk.storeIntelGen9Verdict(Sk);
-         const qk = Sk ? null : kk.gpuClassWebGlArm(Bk);
-         kk.storeGpuClassVerdict(null !== qk && void 0 !== qk && qk);
-         const nk = kk.webGlDefaultFamily(dk);
-         kk.storeWebGlDefaultFamilyVerdict(nk);
-         const ak = kk.oldIntelDriver(Bk);
-         null === (Rk = kk.storeOldIntelSeen) || void 0 === Rk || Rk.call(kk, ak);
- ... (25 more removed lines; see GitHub link above)
+         uE && qE.set(mE, uE)
+       }((0, pE.e)(EE.payload))
+     })), (0, lE.g)((() => {
+       qE.clear()
+     }))
+   },
+   43876: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => cE,
+       h: () => DE,
+       l: () => CE
+     });
+     var uE = XE(2633),
+       OE = XE(1652),
+       pE = XE(43546),
+       lE = XE(43553),
+ ... (33 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L713-L770` → after: `L293-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L293-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L293-L294) · [Before (L713-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L713-L770)

```diff
-     }
- 
-     function xR(kk, Rk, jk) {
-       let {
-         intelGen9: rk,
-         webGlArm: Yk,
-         webGlDefaultFamily: Qk
-       } = Rk;
-       return "default" !== kk ? null : rk && jk.intelGen9OnWebGl() ? "intel_gen9" : null !== Yk && jk.gpuClassOnWebGl(Yk) ? "gpu_class_webgl" : Qk ? "gpu_wasm_arm" : null
-     }
- 
-     function JR(kk, Rk) {
-       let {
-         source: jk
-       } = Rk;
-       return "pack" === jk || "claim" === jk ? void 0 : (0, Jk.i)(jk, kk.defaultCompatibility)
- ... (42 more removed lines; see GitHub link above)
+       has(EE) {
+         return this.members.has(EE)
```

#### 19. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L772-L780` → after: `L296-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L296-L297) · [Before (L772-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L772-L780)

```diff
-     }
-     let vR = !1;
-     async function fR(kk) {
-       let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KR();
-       if (null === kk) return null;
-       const jk = await XR(Rk);
-       return vR = !("missing" in jk) && "webgpu" === jk.backend && "claim" === jk.source, "missing" in jk ? jk : {
-         ...jk,
-         load: kk[jk.backend]
+       ids() {
+         return [...this.members.keys()]
```

#### 20. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L782-L798` → after: `L299-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L299-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L299-L303) · [Before (L782-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L782-L798)

```diff
-     }
- 
-     function iR(kk, Rk, jk) {
-       var rk;
-       return "webgpu" === kk.backend && (null !== (rk = rj(kk, Rk, "indirectDraws", "off", "on")) && void 0 !== rk ? rk : VR(kk, jk))
-     }
- 
-     function VR(kk, Rk) {
-       return "vega_webgpu_no_indirect" === kk.vegaArm || (!(null === kk.adapter || !(0, Ik.C)(kk.adapter, Rk) || "gen9_no_indirect" !== Gk.c.intel_gen9_indirect_v1) || (!(null === kk.adapter || !(0, Ik.B)(kk.adapter, Rk)) || null))
-     }
-     async function sR(kk, Rk) {
-       let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : KR().gpu,
-         rk = arguments.length > 3 ? arguments[3] : void 0;
-       const Yk = iR(kk, Rk, rk);
-       if (null !== Yk) return Yk;
-       if (null === jk) return !1;
- ... (1 more removed lines; see GitHub link above)
+       getName(EE) {
+         var mE, XE;
+         return null !== (mE = null === (XE = this.members.get(EE)) || void 0 === XE ? void 0 : XE.name) && void 0 !== mE ? mE : void 0
+       }
+       getSettings(EE) {
```

#### 21. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L800-L805` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L305) · [Before (L800-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L800-L805)

```diff
-         const kk = await (0, Hk.g)(jk.requestAdapter({
-           powerPreference: "low-power"
-         }).then((async kk => (null !== kk && await (0, pk.e)(kk), kk))), Lj, `the low-power requestAdapter didn't settle in ${Lj/1e3} s`);
-         return (0, Ik.B)(null !== (Qk = null === kk || void 0 === kk ? void 0 : kk.info) && void 0 !== Qk ? Qk : {}, rk)
-       } catch (wk) {
-         return wk instanceof Hk.e
+         return null === (mE = this.members.get(EE)) || void 0 === mE ? void 0 : mE.settings
```

#### 22. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L807-L852` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L307) · [Before (L807-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L807-L852)

```diff
-     }
- 
-     function uR(kk, Rk, jk) {
-       let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Ek.pageOperatingSystem)();
-       if ("webgpu" !== kk.backend) return !1;
-       const Yk = rj(kk, Rk, "terrainFetch", "texture", "storage");
-       return null !== Yk ? Yk : null !== kk.adapter && ((0, Ik.q)(kk.adapter, jk) || (0, Ik.m)(kk.adapter, rk))
-     }
- 
-     function PR(kk, Rk) {
-       let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, Ek.pageOperatingSystem)();
-       if ("webgpu" !== kk.backend) return !1;
-       const rk = rj(kk, Rk, "terrainSlots", "offset", "instance");
-       return null !== rk ? rk : null !== kk.adapter && null !== jk && (0, Ik.i)(kk.adapter, jk)
-     }
- 
- ... (30 more removed lines; see GitHub link above)
+       getSetting(EE, mE) {
```

#### 23. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L854-L857` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L309) · [Before (L854-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L854-L857)

```diff
-         const rk = !0 === rj(kk, Rk, "glFenceTrim", "on", "off"),
-           Yk = !0 === rj(kk, Rk, "constantArrays", "on", "off"),
-           Qk = null !== (jk = rj(kk, Rk, "particleRecords", "inst", "tex")) && void 0 !== jk ? jk : "inst" === Gk.c.infernal_records_inst_v1;
-         return (rk ? xk.g : 0) | (Yk ? xk.e : 0) | (Qk ? xk.l : 0)
+         return null === (XE = this.members.get(EE)) || void 0 === XE ? void 0 : XE.settings[mE]
```

#### 24. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L859-L860` → after: `L311-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L311-L312) · [Before (L859-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L859-L860)

```diff
-       if ("webgpu" === kk.backend) {
-         return (!0 === rj(kk, Rk, "gpuWorkDoneTrim", "on", "off") ? xk.j : 0) | ("vega_webgpu_pacing" === kk.vegaArm ? xk.p : 0)
+       clear() {
+         this.members.clear()
```

#### 25. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L862-L887` → after: `L314-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L314-L315) · [Before (L862-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L862-L887)

```diff
-       return 0
-     }
- 
-     function kj(kk, Rk) {
-       let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, Ek.pageOperatingSystem)();
-       if ("webgl" !== kk.backend) return 0;
-       const rk = rj(kk, Rk, "vaoPool", "1", "0");
-       if (!(null !== rk && void 0 !== rk ? rk : "ios" === jk)) return 0;
-       const Yk = !0 === rj(kk, Rk, "vaoPoolSize", "256", "64");
-       return xk.s | (Yk ? xk.q : 0)
-     }
- 
-     function Rj(kk, Rk) {
-       return "webgpu" !== kk.backend || Rk && (null === kk.adapter || !(0, Bk.L)(kk.adapter))
-     }
- 
- ... (10 more removed lines; see GitHub link above)
+     };
+     let qE = {};
```

#### 26. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L890` → after: `L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L318) · [Before (L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L890)

```diff
-       return null !== kk && "missing" in kk
+       return qE[EE]
```

#### 27. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L894` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L323) · [Before (L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L894)

```diff
-       return 1 === kk.missing.length && kk.missing[0] === rR
+       return IE.add(EE)
```

#### 28. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L898-L912` → after: `L327-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L327-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L327-L352) · [Before (L898-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L898-L912)

```diff
-       let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !yj(),
-         jk = arguments.length > 2 ? arguments[2] : void 0;
-       return Rk ? function(kk) {
-         let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Tk.c,
-           jk = arguments.length > 2 ? arguments[2] : void 0;
-         try {
-           const rk = "start_failed" === kk || "pipeline_failed" === kk,
-             Yk = (0, RR.j)(kk, jk),
-             Qk = Rk.turnOffWebGpuAfterDeviceLoss(rk ? "visible" : (0, Bk.p)((0, Dk.g)()), rk, Yk);
-           return vR && (0, yk.u)("webgpuLoss"), Rk.isWebGpuOffAfterLoss() && "webgpu" === oR(bk.k.getItem(Ak.i)) && bk.k.removeItem(Ak.i), (0, ck.s)("webgpuloss") && (0, Uk.e)((Rk => {
-             var jk;
-             Rk.noteWebGpuLoss("wasm", Qk ? kk : `${kk}, which storage didn't keep`, null !== (jk = Yk.message) && void 0 !== jk ? jk : null)
-           })), Qk
-         } catch {
-           return !1
+       IE.callEach(EE, "a roster listener")
+     }(0, UE.o)(pE.db, (EE => {
+       const mE = (0, lE.f)(pE.db, EE);
+       if (void 0 === mE) return;
+       const XE = mE.hE.some((EE => {
+           let {
+             jE: mE,
+             zE: XE
+           } = EE;
+           return null !== XE && DE.has(mE) && DE.getName(mE) !== XE
+         })),
+         {
+           added: OE,
+           removed: UE,
+           settingChanges: qE
+         } = DE.apply(mE),
+ ... (10 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L914-L981` → after: `L354-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L354-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L354-L375) · [Before (L914-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L914-L981)

```diff
-       }(kk, Tk.c, jk) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
-     }
-     const Tj = "framePacing";
- 
-     function cj(kk, Rk) {
-       const jk = jj("webgpu" === (null === Rk || void 0 === Rk ? void 0 : Rk.backend) ? Rk : null, kk, Tj, (kk => /^\d{1,9}$/.test(kk)));
-       return null !== jk ? Number(jk) : "webgpu" === (null === Rk || void 0 === Rk ? void 0 : Rk.backend) && "vega_webgpu_pacing" === Rk.vegaArm ? BR : void 0
-     }
- 
-     function yj() {
-       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
-       try {
-         return "webgpu" === oR(new URLSearchParams(kk).get(Ak.e))
-       } catch {
-         return !1
-       }
- ... (52 more removed lines; see GitHub link above)
+         uE.b.replaceAll(EE)
+       }(), LE({
+         kind: "roster",
+         members: IE,
+         settings: CE
+       })
+     })), (0, UE.o)(pE.P, (EE => {
+       const mE = (0, lE.f)(pE.P, EE);
+       if (void 0 !== mE) {
+         for (const {
+             nm: EE,
+             Vm: XE,
+             Ym: uE
+           }
+           of mE) qE[EE] = {
+           ...qE[EE],
+ ... (6 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L983-L989` → after: `L377-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L377-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L377-L387) · [Before (L983-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L983-L989)

```diff
-     }
- 
-     function Ij(kk) {
-       try {
-         kk.free()
-       } catch {}
-     }
+     })), (0, UE.g)((() => {
+       DE.clear(), qE = {}, uE.b.clear(), LE({
+         kind: "reset",
+         resume: !1
+       })
+     })), (0, UE.k)((() => {
+       DE.clear(), LE({
+         kind: "reset",
+         resume: !0
+       })
+     }))
```

#### 31. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L991-L1008` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L389) · [Before (L991-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L991-L1008)

```diff
-   41567: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => rk
-     });
-     const rk = {
-       extensions: ["ANGLE_instanced_arrays", "OES_vertex_array_object", "OES_element_index_uint", "OES_standard_derivatives"],
-       limits: {
-         MAX_VERTEX_ATTRIBS: 16,
-         MAX_TEXTURE_SIZE: 2048,
-         MAX_TEXTURE_IMAGE_UNITS: 8,
-         MAX_VARYING_VECTORS: 8,
-         MAX_VERTEX_UNIFORM_VECTORS: 128,
-         MAX_FRAGMENT_UNIFORM_VECTORS: 34
-       },
-       vertexHighFloatBits: 23
-     }
- ... (2 more removed lines; see GitHub link above)
+   43894: (EE, mE, XE) => {
```

#### 32. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1011-L1012` → after: `L392-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L392-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L392-L394) · [Before (L1011-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L1011-L1012)

```diff
-       e: () => bk,
-       h: () => Tk
+       h: () => AE,
+       k: () => RE,
+       m: () => BE
```

#### 33. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1014-L1035` → after: `L396-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L396-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L396-L406) · [Before (L1014-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L1014-L1035)

```diff
-     var rk = jk(7623),
-       Yk = jk(5722),
-       Qk = jk(1103),
-       wk = jk(5802);
- 
-     function Tk() {
-       return (0, Yk.i)() || (0, wk.shaderPackPresetV2ArmLowAppliesOnGl)() || (0, Qk.g)() ? "low" : "classic"
-     }
-     const ck = {
-         classic: 0,
-         low: 1
-       },
-       yk = 0,
-       Uk = 1,
-       Ak = 2,
-       Ck = 3,
- ... (6 more removed lines; see GitHub link above)
+     var uE = XE(1595),
+       OE = XE(743),
+       pE = XE(129),
+       lE = XE(7849),
+       UE = XE(43524),
+       DE = XE(43542),
+       qE = XE(41428),
+       CE = XE(43887),
+       IE = XE(43876),
+       cE = XE(43553),
+       LE = XE(43571);
```

#### 34. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1038-L1067` → after: `L409-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L409-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L409-L425) · [Before (L1038-L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L1038-L1067)

```diff
-       const Rk = Gk[kk] ??= ("low" === kk ? jk.e(47).then((() => jk.t(46321, 17))) : jk.e(46).then((() => jk.t(46328, 17)))).then((kk => {
-         let {
-           default: Rk
-         } = kk;
-         return Rk
-       }));
-       return Rk.catch((() => {
-         Gk[kk] === Rk && delete Gk[kk]
-       })), Rk
-     }
-     class Dk {
-       constructor(kk) {
-         this.module = kk, this.loading = {}
-       }
-       pB() {
-         return this.module.pB()
- ... (14 more removed lines; see GitHub link above)
+       let {
+         deadEId: mE,
+         killerEId: XE,
+         killerLifeformType: uE,
+         withItem: OE,
+         killstreak: pE
+       } = EE;
+       return {
+         killer: TE({
+           eId: XE,
+           lifeformType: uE
+         }),
+         victim: TE({
+           eId: mE
+         }),
+         withItem: OE,
+ ... (1 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1072-L1086` → after: `L430-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L430-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L430-L440) · [Before (L1072-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L1072-L1086)

```diff
-       const Rk = kk;
-       return "function" !== typeof Rk.wjk || "function" !== typeof Rk.Qjk ? null : new Dk(Rk)
-     }
-   },
-   41581: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => rk,
-       g: () => wk,
-       k: () => Yk,
-       l: () => Qk
-     });
-     const rk = 1e4;
- 
-     function Yk(kk) {
-       return kk instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(kk.message)
+       let {
+         killer: mE,
+         victim: XE,
+         withItem: uE
+       } = EE;
+       return {
+         killer: TE(mE),
+         victim: TE(XE),
+         withItem: uE,
+         killstreak: 0
+       }
```

#### 36. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1090-L1126` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L444) · [Before (L1090-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L1090-L1126)

```diff
-       return kk instanceof Error && /^\d+: (GPU device creation failed: the WebGL[12]? context is lost|no GPU adapter: the browser has no WebGL[12]? \(a new canvas has one\))/.test(kk.message)
-     }
-     class wk {
-       constructor(kk) {
-         var Rk, jk;
-         this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = kk => {
-           var Rk;
-           kk.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (Rk = this.wake) || void 0 === Rk || Rk.call(this)
-         }, this.onRestored = () => {
-           var kk;
-           this.restoredSeen = !0, null === (kk = this.wake) || void 0 === kk || kk.call(this)
-         };
-         const rk = kk;
-         this.target = "function" === typeof(null === rk || void 0 === rk ? void 0 : rk.addEventListener) && "function" === typeof rk.removeEventListener ? rk : null, null === (Rk = this.target) || void 0 === Rk || Rk.addEventListener("webglcontextlost", this.onLost), null === (jk … [truncated]
-       }
-       waitForRestore() {
- ... (21 more removed lines; see GitHub link above)
+       hE && zE((() => "killed" === EE.kind ? ME(EE.body) : eE(EE.body)))
```

#### 37. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1128-L1152` → after: `L446-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L446-L447) · [Before (L1128-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L1128-L1152)

```diff
-   },
-   41593: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => Uk,
-       g: () => ck,
-       j: () => yk,
-       l: () => Gk,
-       p: () => Ek,
-       q: () => Ck,
-       s: () => Ak,
-       u: () => Dk,
-       w: () => Lk
-     });
-     var rk = jk(817),
-       Yk = jk(117);
-     const Qk = 1,
- ... (9 more removed lines; see GitHub link above)
+     const PE = "#2727f1",
+       oE = "#912c2c";
```

#### 38. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1160-L1165` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L451) · [Before (L1160-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L1160-L1165)

```diff
-       const jk = (0, Yk.pageOperatingSystem)();
-       return null !== (Rk = function(kk, Rk, jk, rk) {
-         if ("android" === Rk && !jk) return "flush" === rk ? "webgl" === kk ? Qk : void 0 : "pause_compiles" !== rk || "webgl" !== kk && "webgpu" !== kk ? void 0 : wk
-       }(kk, jk, (0, Yk.isMobileApp)(), rk.c.android_held_frames_v1)) && void 0 !== Rk ? Rk : function(kk, Rk, jk) {
-         return "windows" !== Rk || "webgl" !== kk && "webgpu" !== kk || "capped" !== jk ? void 0 : Tk
-       }(kk, jk, rk.c.cpu_warm_links_v1)
+       return IE.h.has(EE) ? null === (XE = IE.h.getSettings(EE)) || void 0 === XE ? void 0 : XE[mE] : (0, CE.c)(EE, mE)
```

#### 39. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1216-L1256` → after: `L455-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L455-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L455-L471) · [Before (L1216-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L1216-L1256)

```diff
-       return function(kk, Rk, jk, rk) {
-         if ("webgl" !== kk || "windows" !== Rk) return;
-         const Yk = rk();
-         return null !== Yk && (lk.has(Yk) || Sk.has(Yk) && "capped" === jk) ? dk : void 0
-       }(kk.backend, (0, wk.pageOperatingSystem)(), Bk.c.khr_warm_links_v1, (() => (0, Ik.e)(kk)))
-     }
- 
-     function Kk(kk) {
-       return function(kk, Rk, jk) {
-         if ("android" === Rk) return !1;
-         if ("webgl" !== kk || "windows" !== Rk) return;
-         const rk = jk();
-         return (null === rk || !qk.has(rk)) && void 0
-       }(kk.backend, (0, wk.pageOperatingSystem)(), (() => (0, Ik.e)(kk)))
-     }
-     var ak = jk(41641),
- ... (25 more removed lines; see GitHub link above)
+       var mE, XE, lE, UE, CE;
+       let {
+         eId: cE,
+         name: LE,
+         colour: ME,
+         lifeformType: eE
+       } = EE;
+       if (void 0 === cE || null === cE || "" === cE) {
+         const EE = LE || null;
+         return {
+           id: null,
+           shownName: EE,
+           lifeformType: null === EE && null !== eE && void 0 !== eE ? eE : null,
+           colour: ME || null,
+           local: !1,
+           realName: null
+ ... (1 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1258-L1280` → after: `L473-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L473-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L473-L482) · [Before (L1258-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L1258-L1280)

```diff
-     }
- 
-     function xk() {
-       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
-           ...(0, Ek.n)(),
-           override: () => (0, Ek.$)(!1)
-         },
-         Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xk;
-       try {
-         const jk = Rk();
-         if (null === jk) return !1;
-         const rk = (0, Ek.Ib)(kk);
-         if (!("gpu" in rk) || rk.heldBack && (!kk.windows() || !(0, Ek.z)(jk.family))) return !1;
-         if ("windows" === jk.os && "qualcomm" === jk.vendor && void 0 === (0, Ek.q)(kk, rk)) return !1;
-         const Yk = "windows" === jk.os && "intel_gen9" === jk.family,
-           Qk = {
- ... (7 more removed lines; see GitHub link above)
+       const AE = String(cE),
+         TE = null === (mE = (0, qE.f)()) || void 0 === mE ? void 0 : mE.api,
+         yE = void 0 !== TE && String(TE.localId) === AE,
+         bE = null !== (XE = IE.h.getName(AE)) && void 0 !== XE ? XE : null,
+         HE = null !== (lE = JE(AE, "hideNameSeed")) && void 0 !== lE ? lE : null;
+       let hE = null === bE ? null : (0, uE.e)(bE, !pE.featureFlags.canSeeRealPlayerNames, HE) || null,
+         jE = null;
+       if (null === hE && void 0 !== TE) {
+         const EE = TE.getEntityType(AE);
+         "Player" !== EE && (hE = (0, DE.h)(TE, +AE) || null), jE = OE.g.includes(EE) ? EE : null
```

#### 41. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1282-L1300` → after: `L484-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L484-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L484-L490) · [Before (L1282-L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L1282-L1300)

```diff
-     }
-     var Jk = jk(41664),
-       Nk = jk(2287),
-       vk = jk(1060);
- 
-     function fk(kk, Rk) {
-       let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
-       switch (kk) {
-         case "override":
-           return `override:${null!==Rk&&void 0!==Rk?Rk:"unknown"}`;
-         case "setting":
-           return `setting:${(0,vk.k)(!1,jk)}`;
-         case "claim":
-           return "claim:diag";
-         case "pack":
-         case "default":
- ... (3 more removed lines; see GitHub link above)
+       return {
+         id: AE,
+         shownName: hE,
+         lifeformType: null === hE && null !== (UE = null !== (CE = jE) && void 0 !== CE ? CE : eE) && void 0 !== UE ? UE : null,
+         colour: ME || JE(AE, "killfeedColour") || (yE ? PE : oE),
+         local: yE,
+         realName: bE
```

#### 42. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1303-L1305` → after: `L493-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L493-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L493-L494) · [Before (L1303-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L1303-L1305)

```diff
-     var ik = jk(41599);
-     const Vk = "wasmJoinBuild";
-     let sk = null,
+     const yE = 32;
+     let bE = [],
```

#### 43. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1307-L1334` → after: `L496-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L496-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L496-L497) · [Before (L1307-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L1307-L1334)

```diff
-       Pk = null;
- 
-     function mk(kk) {
-       Pk = kk
-     }
-     let hk = !1;
- 
-     function gk() {
-       hk = !0
-     }
- 
-     function ek() {
-       return hk
-     }
-     let Wk = !1;
- 
- ... (12 more removed lines; see GitHub link above)
+       hE = !1,
+       jE = !1;
```

#### 44. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1337-L1346` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L500) · [Before (L1337-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L1337-L1346)

```diff
-       RR = kk, (0, yk.b)(kk), Ak.b.noteOpened()
-     }
-     const rR = "wasmClientRenderLost";
- 
-     function YR() {
-       Uk.m.setItem(rR, !0)
-     }
- 
-     function QR() {
-       return !0 === Uk.m.getItem(rR)
+       null === HE ? (bE.length === yE && bE.shift(), bE.push(EE)) : HE(EE())
```

#### 45. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1350` → after: `L504-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L504-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L504-L512) · [Before (L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L1350)

```diff
-       RR = null
+       jE || (jE = !0, (0, LE.o)(lE.Fc.PlayerKilled, (EE => {
+         const mE = (0, cE.g)(EE);
+         (0, cE.b)(mE) && zE((() => ME(mE)))
+       })), (0, LE.o)(lE.Fc.CustomKillfeed, (EE => {
+         const mE = (0, cE.g)(EE);
+         (0, cE.b)(mE) && (0, cE.b)(mE.killer) && (0, cE.b)(mE.victim) && zE((() => eE(mE)))
+       })), (0, LE.g)((() => {
+         bE = []
+       })))
```

#### 46. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1352-L1411` → after: `L514-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L514-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L514-L534) · [Before (L1352-L1411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L1352-L1411)

```diff
- 
-     function TR() {
-       return RR
-     }
- 
-     function cR() {
-       if (null === sk) {
-         Uk.k.removeItem("wasmLastPick"), Uk.k.removeItem("wasmGuessVerdict");
-         try {
-           localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
-         } catch {}(0, yk.i)(), sk = (0, Ck.k)().then((() => (0, Ek.V)(ak.f))).then((kk => (Ak.b.notePick(kk, (0, wk.pageOperatingSystem)()), function(kk) {
-           if (null !== kk && !("missing" in kk) && "not_requested" === kk.reason) try {
-             (0, Nk.c)({
-               id: "device.webgpu_not_requested",
-               value: fk(kk.source, (0, Ek.X)())
-             })
- ... (44 more removed lines; see GitHub link above)
+     const SE = Object.freeze([0, 0, 0]),
+       iE = [0, 0, 0],
+       sE = [0, 0, 0],
+       RE = {
+         kill: {
+           watch(EE) {
+             if (hE = !0, 0 === bE.length) return HE = EE, () => {
+               hE = !1, HE = null
+             };
+             const mE = setTimeout((() => {
+               const mE = bE;
+               bE = [], HE = EE;
+               for (const uE of mE) try {
+                 EE(uE())
+               } catch (XE) {
+                 console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", XE)
+ ... (5 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1413-L1508` → after: `L536-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L536-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L536-L551) · [Before (L1413-L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L1413-L1508)

```diff
-         }() ? "webgl1" : "webgl"
-       }(kk) : "none" === jk ? null : "string" === typeof jk && void 0 !== (0, rk.b)(kk, jk) ? jk : (Rk && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(jk)}, is none of this client's: guessing WebGL2's`), "webgl")
-     }
-     async function GR() {
-       if (null === ak.f) return UR(null);
-       const kk = ER(ak.f, !0);
-       return "webgl" === kk && (0, Gk.d)((0, Gk.h)()).catch((() => {})), null === kk ? null : ak.f[kk]()
-     }
- 
-     function LR() {
-       if (null !== sk || null === ak.f) return;
-       const kk = ER(ak.f, !1);
-       ("webgl" === kk || "webgpu" === kk && (0, Tk.s)()) && (0, ik.d)()
-     }
-     let DR = null,
-       bR = null,
- ... (80 more removed lines; see GitHub link above)
+         }
+       },
+       BE = {
+         localPos() {
+           const EE = (0, qE.f)();
+           if (null === EE) return SE;
+           const mE = EE.api.apiView;
+           for (let XE = 0; XE < 3; XE++) iE[XE] = UE.s.localPos(mE, 0, XE);
+           return iE
+         },
+         targetedBlockPos() {
+           const EE = (0, qE.f)();
+           if (null === EE || UE.s.targetBlockId(EE.api.apiView, 0) === UE.jd) return null;
+           for (let mE = 0; mE < 3; mE++) sE[mE] = UE.s.targetBlock(EE.api.apiView, 0, mE);
+           return sE
+         }
```

#### 48. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1512` → after: `L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L554) · [Before (L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L1512)

```diff
-   41606: (kk, Rk, jk) => {
+   41090: (EE, mE, XE) => {
```

#### 49. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1514-L1517` → after: `L556-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L556-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L556-L558) · [Before (L1514-L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L1514-L1517)

```diff
-       d: () => yk,
-       g: () => Tk,
-       j: () => Uk,
-       n: () => wk
+       e: () => uE,
+       f: () => OE,
+       h: () => pE
```

#### 50. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1519-L1545` → after: `L560-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L560-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L560-L561) · [Before (L1519-L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L1519-L1545)

```diff
-     var rk = jk(1047),
-       Yk = jk(1057);
-     let Qk;
- 
-     function wk(kk) {
-       var Rk;
-       const jk = Qk;
-       return Qk = void 0, null !== (Rk = ck(kk)) && void 0 !== Rk ? Rk : jk
-     }
- 
-     function Tk(kk) {
-       try {
-         const Rk = ck(kk);
-         void 0 !== Rk && (Qk = Rk, (0, Yk.e)((0, rk.s)(Rk.reason, Rk.message)))
-       } catch (Rk) {
-         console.warn("Couldn't keep the WebGPU loss's cause", Rk)
- ... (11 more removed lines; see GitHub link above)
+     const uE = 1024,
+       OE = 1024 * uE;
```

#### 51. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1548-L1552` → after: `L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L564) · [Before (L1548-L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L1548-L1552)

```diff
-       return kk instanceof Error ? kk : void 0
-     }
- 
-     function Uk(kk, Rk) {
-       return "lost" !== kk && "frames_refused" !== kk ? {} : (0, rk.s)("frames_refused" === kk ? kk : null === Rk || void 0 === Rk ? void 0 : Rk.reason, null === Rk || void 0 === Rk ? void 0 : Rk.message)
+       return (EE / OE).toFixed(1)
```

#### 52. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1555` → after: `L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L567) · [Before (L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L1555)

```diff
-   41641: (kk, Rk, jk) => {
+   43889: (EE, mE, XE) => {
```

#### 53. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1557-L1558` → after: `L569-L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L569-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L569-L571) · [Before (L1557-L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L1557-L1558)

```diff
-       b: () => wk,
-       f: () => Qk
+       e: () => UE,
+       h: () => OE,
+       j: () => lE
```

#### 54. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1560-L1561` → after: `L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L573) · [Before (L1560-L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L1560-L1561)

```diff
-     var rk = jk(41650);
-     const Yk = new WeakSet;
+     var uE = XE(43704);
```

#### 55. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1563-L1596` → after: `L575-L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L575-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L575-L579) · [Before (L1563-L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L1563-L1596)

```diff
-         webgpu: async () => (function() {
-           let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
-           if (void 0 === kk || Yk.has(kk.prototype)) return;
-           Yk.add(kk.prototype);
-           const Rk = kk.prototype.requestDevice;
-           kk.prototype.requestDevice = function(kk) {
-             var jk;
-             const Yk = null !== (jk = null === kk || void 0 === kk ? void 0 : kk.requiredLimits) && void 0 !== jk ? jk : {},
-               Qk = Object.keys(Yk).filter((kk => !(kk in this.limits)));
-             if (0 === Qk.length) return Rk.call(this, kk);
-             const wk = Object.fromEntries(Object.entries(Yk).filter((kk => {
-               let [Rk] = kk;
-               return Rk in this.limits
-             })));
-             return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${Qk.join(", ")}`), (0, rk.reportDroppedRequiredLimits)(Qk), Rk.call(this, {
-               ...kk,
- ... (18 more removed lines; see GitHub link above)
+       reason: "none",
+       blurToHideMs: NaN,
+       lockLossToHideMs: NaN
+     };
+     let pE = 0;
```

#### 56. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1599-L1620` → after: `L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L582) · [Before (L1599-L1620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L1599-L1620)

```diff
-       return Tk ??= function() {
-         let kk = null;
-         try {
-           var Rk, jk, Yk;
-           const wk = document.createElement("canvas"),
-             Tk = {
-               powerPreference: Qk.d
-             };
-           if (kk = null !== (Rk = wk.getContext("webgl2", Tk)) && void 0 !== Rk ? Rk : wk.getContext("webgl", Tk), !kk) return null;
-           const ck = kk.getExtension("WEBGL_debug_renderer_info");
-           if (!ck) return "unknown";
-           const yk = String(null !== (jk = kk.getParameter(ck.UNMASKED_RENDERER_WEBGL)) && void 0 !== jk ? jk : "");
-           return "" === yk ? "unknown" : (0, rk.k)(String(null !== (Yk = kk.getParameter(ck.UNMASKED_VENDOR_WEBGL)) && void 0 !== Yk ? Yk : ""), yk)
-         } catch {
-           return null
-         } finally {
- ... (6 more removed lines; see GitHub link above)
+       pE++
```

#### 57. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1622-L1651` → after: `L584-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L584-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L584-L610) · [Before (L1622-L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L1622-L1651)

```diff
- 
-     function yk(kk) {
-       const Rk = (0, Yk.pageOperatingSystem)();
-       return null === Rk ? null : function(kk, Rk, jk) {
-         const Yk = "software_adapter" === kk.reason ? null : kk.adapter,
-           Qk = null === Yk || "" === Yk.vendor ? null : (0, rk.i)(Yk.vendor, Yk.architecture);
-         return null !== Qk && "other_intel" !== Qk ? Qk : wk.has(Rk) ? null : jk()
-       }(kk, Rk, ck)
-     }
-   },
-   39028: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       c: () => ck,
-       f: () => Uk,
-       i: () => yk
-     });
- ... (14 more removed lines; see GitHub link above)
+     class UE {
+       constructor() {
+         let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => pE;
+         this.menus = EE, this.lastShowMs = -1, this.blurAtMs = -1, this.focusAtMs = -1, this.lockLostAtMs = -1, this.menusSeen = void 0, this.unlisten = null, this.menusSeen = EE()
+       }
+       blurred(EE) {
+         this.blurAtMs = EE
+       }
+       focused(EE) {
+         this.focusAtMs = EE
+       }
+       lockChanged(EE, mE, XE) {
+         this.lockLostAtMs = !EE && mE ? XE : -1, EE && (this.menusSeen = this.menus())
+       }
+       shown(EE) {
+         this.lastShowMs = EE, this.menusSeen = this.menus()
+ ... (11 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1653-L1671` → after: `L612-L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L612-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L612-L625) · [Before (L1653-L1671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L1653-L1671)

```diff
-       const jk = (0, rk.q)();
-       return null !== jk && kk.has(jk) ? kk => (0, rk.o)((0, Qk.b)(kk).vendor, jk) : void 0
-     }
- 
-     function yk(kk, Rk) {
-       return "override" === kk ? () => !0 : Rk()
-     }
-     async function Uk() {
-       try {
-         const kk = ck(),
-           Rk = navigator.gpu;
-         if (void 0 === kk || void 0 === Rk) return !1;
-         const jk = await (0, Qk.q)(Rk, {
-           seed: !1,
-           compatibility: kk
-         });
- ... (3 more removed lines; see GitHub link above)
+       listen() {
+         const EE = EE => {
+             this.blurred(EE.timeStamp)
+           },
+           mE = EE => {
+             this.focused(EE.timeStamp)
+           };
+         window.addEventListener("blur", EE), window.addEventListener("focus", mE);
+         const XE = (0, uE.z)(((EE, mE) => {
+           this.lockChanged(EE, (0, uE.k)(), mE)
+         }));
+         this.unlisten = () => {
+           window.removeEventListener("blur", EE), window.removeEventListener("focus", mE), XE()
+         }
```

#### 59. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1673-L1693` → after: `L627-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L627-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/295.js#L627-L629) · [Before (L1673-L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/295.js#L1673-L1693)

```diff
-     }
-   },
-   41599: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => Tk,
-       e: () => ck
-     });
-     var rk = jk(803);
-     let Yk = !1;
- 
-     function Qk() {
-       let kk = null;
-       try {
-         return kk = document.createElement("canvas").getContext("webgl2"), null !== kk
-       } catch {
-         return !1
- ... (5 more removed lines; see GitHub link above)
+       stop() {
+         var EE;
+         null === (EE = this.unlisten) || void 0 === EE || EE.call(this), this.unlisten = null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/296.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/296.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486)

#### 1. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L4-L61` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/296.js#L4) · [Before (L4-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/296.js#L4-L61)

```diff
-   39112: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       MAX_BLOCK_ID: () => rk,
-       armourReductionOf: () => sk,
-       clipSizeOf: () => Vk,
-       creativeAltNames: () => yR,
-       creativeCategoryOf: () => RR,
-       creativeItemCategories: () => Tk,
-       creativeItemCategoryIcons: () => ck,
-       creativeItemIds: () => kR,
-       dashImpulseOf: () => uk,
-       descriptionOf: () => vk,
-       displayNameOf: () => Nk,
-       dropsNothing: () => hk,
-       enchantmentPerksOf: () => Ok,
-       gunTypeOf: () => mk,
- ... (42 more removed lines; see GitHub link above)
+   41155: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L63-L73` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/296.js#L6-L8) · [Before (L63-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/296.js#L63-L73)

```diff
-       const rk = Ck(kk);
-       let Yk = null,
-         Qk = [];
-       return kk => {
-         const wk = rk(kk);
-         if (0 !== wk) return null === Yk && (Yk = Rk.split(Uk.r), Qk = new Array(Yk.length)), Qk[wk - 1] ??= jk(Yk[wk - 1])
-       }
-     }
- 
-     function Gk(kk) {
-       return kk
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(EE, mE).getContext("2d", XE);
+       const uE = document.createElement("canvas");
+       return uE.width = EE, uE.height = mE, uE.getContext("2d", XE)
```

#### 3. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L76-L77` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/296.js#L11-L12) · [Before (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/296.js#L76-L77)

```diff
-     function Lk(kk) {
-       return kk === Uk.e ? null : (0, Uk.A)(kk)
+     function OE(EE, mE) {
+       return EE.getContext("2d", mE)
```

#### 4. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L79-L83` → after: `L14-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L14-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/296.js#L14-L26) · [Before (L79-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/296.js#L79-L83)

```diff
-     const Dk = Ek("T$$#&#$T'#$F$#$$%$B#$>#$##=$$1$.)$*#$(&$)#)$N$#$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$+##$&#$$%$*/$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$T$&$($$$*$(#$$1$$1$$1$$1$$1$$1$$)$$)$$)$$)$$)$*)$N2#$.($$1$$)$T$$$,#$4#$)##$V'#$)#[$$+#$#$($$'#%$&$$N)*$4#$ … [truncated]
-       bk = Ek("$J$#$&$$F&$23$$J$$$A$$c$$,^'$&H2$$'$$'$$0$*9$$R$#49$$($$&$$%$$$#,C(##$$#$&U)#$#$$($B+#2R$$1#7$%#+$6#$$)$J$O$#*-$1#M1$$a$$&'#%$&)$$4$.&$(;$*%$$$$$#$$#$,Z/$$T&$&V$$$Z-$###$%/V$O$$&2$*5#X$#$V%.$&2$&#$*&$$5$$E$#c2R1$&$$cc$c]$$$R%$*G=$]/=$2:$J5-$b*#G$$*T+$,(#%$+##$#4+#+ … [truncated]
-       Bk = new Map,
-       Ik = new Map;
-     let dk = -1;
+     XE.d(mE, {
+       d: () => OE,
+       h: () => uE
+     })
+   },
+   41400: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => UE
+     });
+     const uE = 1 << 20,
+       OE = 1 << 21,
+       pE = 1024,
+       lE = 2048;
```

#### 5. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L86-L110` → after: `L29-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L29-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/296.js#L29-L32) · [Before (L86-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/296.js#L86-L110)

```diff
-       dk !== (0, yk.j)() && (dk = (0, yk.j)(), Bk.clear(), Ik.clear());
-       let rk = kk.get(Rk);
-       return void 0 === rk && (rk = jk(), void 0 !== rk && kk.set(Rk, rk)), rk
-     }
-     const Sk = Ek("_$CW+###Y$#b'#%$=%/#I'%##7%))+%[%(#%9##%)(#%9(#%?(I$%'('%%('%%('%%('%#(%%%('%%('%%('%#(%%%('%#('%%('%%('%%('%%('%#(%%#(%%#(%%%('%#(%%%(#%I%##%%)M&%A)A%A)b&%b&(Q.%)(#%)(W%%#(1%#(-%#(#%#(Q$%#(G(%/(#%1('%I%$O&%+$+&3(-$%%+$+&3(-$%%+$+&3(-$%%+$+&3(-$?&#%#$3(-$+&#%#$ … [truncated]
-       qk = Ek("J,##O$##$#%/$#%/$#%/$-%9$1%#$)%A$#%b&$1%-$[+%S%$%%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%9$M2#+%-$#%/$#%/$#%/$#%%$-&/$-%+$9%3$-%E$$b%%I%$A%#$%%=$b(&-$-&#%/$#%/$#%/$#%%$-&)%'$-%#$7%M'$E+%#$%%#$?%K)$5%#$-&#%%$#%+$#%/$#%/$#%/$#%%$-&Q$%#$-& … [truncated]
-       nk = Ek(".IE,#%#%#%#%#%#%#%#%%%#%#%#%%%#%#%#", "30|20|16|1|2|5|7|12|8|100|21|24|22|75", Number),
-       Kk = Ek("&cW+#####%####################$#%#,#%#####,%&#)#,#.#%#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1$HD$'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$1'#*# … [truncated]
-       ak = Ek("$TY,#######%#$J&($<($<($<($A($7($7($7(", "18|20|22|25|28", Number),
-       pk = Ek(">IE,#%#)$)%9$", "none|sniper", Gk),
-       zk = Ek("*IE,#%#%#%#%$%#)&%(%%%$%%)$)'%&", "semi_automatic|submachine|rifle|pistol|shotgun", Gk),
-       Fk = Ck("]%__+#c&M.$4E2$44$44$44$49$4/$4/$4/$"),
-       Hk = Ck("$a&#$9$Z$K?$&;$$[($(c($6Y&$$)$$$$&G%$*$$$*$(V*$Z$V$$$#$$#$&+$$#$$%$$$$$$$$$$&$$$#$$($,E0$$T&$&V$$D$`-$(%$6*$$%$T$M$$$L%$6;$$$$$2$$W:$*D^%$$N%$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$2O'$2*$2*$2*$2*$2*$2*$2*$2*$2*$:*$0=$&^$$$N$$(Q$$$]$$.#$&6$$K%$:.$*I$$*&$*S+$V$,$H&&$.G)$" … [truncated]
-       Zk = Ek("$VW+#######%#$ZD$$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%($]$(.1($'(.1($'(.1($'(.1($2(.+($((.+($((.+($((.+($C&($@$", "1|2|3|4|5", (kk => "" === kk ? null : Number(kk))),
-       tk = Ek("$F(#$%$$&#$)%$)%$0$$,$$%$$&$$6$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$@$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$'$$I$%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$.#$'&$'&$'&$'&$'&$'&$'&$'&$'&$'&$' … [truncated]
-       Xk = Ek(",CW+####$/#+#+###+#4####1+##S(+$$#2A#$H%#$%0$%0$%0$%0$%0$%0$%0$%0$%0$U.0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0:C/(:.($Y$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$(?+$#(#0$%0&&(&#(,#+$#(#0$%0&&(&#(,#+$#(#0$%0 … [truncated]
- ... (9 more removed lines; see GitHub link above)
+       const UE = EE + uE,
+         DE = mE + pE,
+         qE = XE + uE;
+       return UE < 0 || UE >= OE || qE < 0 || qE >= OE || DE < 0 || DE >= lE ? -1 : (UE * OE + qE) * lE + DE
```

#### 6. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L113-L119` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/296.js#L49) · [Before (L113-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/296.js#L113-L119)

```diff
-     function vk(kk) {
-       const Rk = bk(kk);
-       return null !== Rk ? Rk : lk(Ik, kk, (() => {
-         var Rk;
-         return null !== (Rk = (0, Uk.C)(Nk(kk))) && void 0 !== Rk ? Rk : void 0
-       }))
-     }
+     function uE(EE) {}
```

#### 7. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L121-L123` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/296.js#L51) · [Before (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/296.js#L121-L123)

```diff
-     function fk(kk) {
-       return Sk(kk)
-     }
+     function OE(EE) {}
```

#### 8. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L125-L127` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/296.js#L53) · [Before (L125-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/296.js#L125-L127)

```diff
-     function ik(kk) {
-       return qk(kk)
-     }
+     function pE(EE) {}
```

#### 9. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L129-L131` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/296.js#L55) · [Before (L129-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/296.js#L129-L131)

```diff
-     function Vk(kk) {
-       return nk(kk)
-     }
+     function lE(EE) {}
```

#### 10. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L133-L135` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/296.js#L57) · [Before (L133-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/296.js#L133-L135)

```diff
-     function sk(kk) {
-       return Kk(kk)
-     }
+     function UE(EE) {}
```

#### 11. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L137-L139` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/296.js#L59) · [Before (L137-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/296.js#L137-L139)

```diff
-     function uk(kk) {
-       return ak(kk)
-     }
+     function DE(EE, mE, XE) {}
```

#### 12. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L141-L143` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/296.js#L61) · [Before (L141-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/296.js#L141-L143)

```diff
-     function Pk(kk) {
-       return pk(kk)
-     }
+     function qE(EE) {}
```

#### 13. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L145-L146` → after: `L63-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L63-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/296.js#L63-L181) · [Before (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/296.js#L145-L146)

```diff
-     function mk(kk) {
-       return zk(kk)
+     function CE(EE) {}
+   },
+   41383: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => yE,
+       d: () => AE,
+       f: () => dE,
+       i: () => iE,
+       j: () => kE,
+       k: () => BE,
+       n: () => fE,
+       p: () => TE,
+       q: () => oE,
+       r: () => JE,
+       v: () => SE,
+       w: () => vE,
+ ... (103 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L150` → after: `L186-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L186-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/296.js#L186-L189) · [Before (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/296.js#L150)

```diff
-       return 0 !== Hk(kk)
+       if (0 === EE) return UE;
+       const mE = new pE.c(uE.kc);
+       for (let XE = 0; XE < uE.kc; XE++) mE[XE] = EE >>> 8 * XE & 255;
+       return mE
```

#### 15. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L152-L154` → after: `L191-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L191-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/296.js#L191-L213) · [Before (L152-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/296.js#L152-L154)

```diff
- 
-     function gk(kk) {
-       return Zk(kk)
+     class qE {
+       constructor(EE, mE) {
+         this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new lE(mE, {
+           ptr: () => EE.uL(),
+           capacity: () => EE.XEE(),
+           reserve: mE => EE.jEE(mE)
+         }), this.net = new lE(mE, {
+           ptr: () => EE.cEE(),
+           capacity: () => EE.IEE(),
+           reserve: mE => EE.zEE(mE)
+         }), this.worker = new lE(mE, {
+           ptr: () => EE.OmE(),
+           capacity: () => EE.umE(),
+           reserve: mE => EE.QEE(mE)
+         }), this.cmd = new lE(mE, {
+           ptr: () => EE.J3(),
+ ... (7 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L157-L158` → after: `L240-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L240-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/296.js#L240-L253) · [Before (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/296.js#L157-L158)

```diff
-     function ek(kk) {
-       return 0 !== Fk(kk)
+     function KE(EE, mE) {
+       EE.forEachWorkerOut(((XE, OE, pE) => {
+         if ((0, uE.re)(XE)) try {
+           var lE;
+           null === (lE = mE.worldgen) || void 0 === lE || lE.take(XE, pE)
+         } catch (DE) {
+           EE.crash(hE, DE)
+         } else try {
+           var UE;
+           null === (UE = mE.mesh) || void 0 === UE || UE.take(XE, OE, pE)
+         } catch (DE) {
+           EE.crash(fE, DE)
+         }
+       }))
```

#### 17. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L161-L165` → after: `L257-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L257-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/296.js#L257-L264) · [Before (L161-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/296.js#L161-L165)

```diff
-     function Wk(kk) {
-       const Rk = tk(kk);
-       if (void 0 === Rk || Rk.startsWith(Uk.n)) return null === Rk || void 0 === Rk ? void 0 : Rk.slice(Uk.n.length);
-       const jk = (0, yk.f)(kk);
-       return void 0 === jk ? void 0 : `${jk}${Uk.r}${Rk}`
+     function WE(EE, mE) {
+       let XE = !1;
+       const uE = () => {
+         XE = !1, mE()
+       };
+       return () => {
+         !XE && EE.cursor >= gE && (XE = !0, queueMicrotask(uE))
+       }
```

#### 18. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L169-L170` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/296.js#L269) · [Before (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/296.js#L169-L170)

```diff
-       var Rk;
-       return null !== (Rk = Xk(kk)) && void 0 !== Rk ? Rk : Ak
+       return RE.has(EE.site) ? EE.error instanceof WebAssembly.RuntimeError || (0, OE.i)(EE.error) : !xE.has(EE.site) && EE.error instanceof Error
```

#### 19. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L172` → after: `L271-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L271-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/296.js#L271-L283) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/296.js#L172)

```diff
-     let Mk = null;
+     const FE = "events",
+       wE = [],
+       GE = "debugLog",
+       vE = "terrainTextures",
+       nE = "setShaderPack",
+       VE = "sunShadowTextures",
+       YE = "joinWarm",
+       kE = {
+         Home: 0,
+         Play: 1,
+         Joined: 2
+       },
+       rE = new TextDecoder;
```

#### 20. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L174-L175` → after: `L285-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L285-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/296.js#L285-L652) · [Before (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/296.js#L174-L175)

```diff
-     function kR() {
-       if (null === Mk) {
+     function ZE(EE, mE) {
+       const {
+         site: XE,
+         error: OE,
+         header: pE
+       } = EE, lE = pE ? (0, uE.oe)(pE.lastError) : "noFrame", UE = `CORE-${XE===PE?lE:XE}`, DE = null === OE || void 0 === OE ? "" : ` ${(0,IE.k)(OE)}`, qE = {
+         site: XE,
+         wasmBuild: mE.wasm,
+         clientVersion: mE.client
+       };
+       return pE && (qE.status = String(pE.status), qE.lastError = lE, qE.lastErrorCode = String(pE.lastError), qE.lastErrorDetail = String(pE.lastErrorDetail), qE.errorCount = String(pE.errorCount), qE.frameIndex = String(pE.frameIndex), qE.tickIndex = String(pE.tickIndex)), {
+         code: UE,
+         message: `core ${XE}, last error ${lE};${DE}`,
+         details: qE
+       }
+     }
+ ... (352 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L177` → after: `L654-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L654-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/296.js#L654-L658) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/296.js#L177)

```diff
-           Rk = new Uk.s(Yk);
+           lE = this.memory().buffer;
+         if (XE % 4 !== 0 || XE + OE > lE.byteLength) return this.crash(FE, `events of ${OE} bytes at ${XE} outside ${lE.byteLength} bytes of memory`), wE;
+         const UE = new DataView(lE, XE, OE),
+           DE = this.rings.net,
+           qE = (mE, XE) => mE + XE <= EE ? DE.copyWritten(mE, XE) : null;
```

#### 22. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L179-L180` → after: `L660-L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L660-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/296.js#L660-L867) · [Before (L179-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/296.js#L179-L180)

```diff
-         for (; !Rk.done;) jk += (0, Uk.I)(Rk.next()), kk.push(jk);
-         Mk = Object.freeze(kk)
+         for (; CE < OE;) {
+           const EE = CE + uE.db,
+             mE = EE <= OE ? UE.getUint32(CE, !0) : -1,
+             DE = mE >>> 16;
+           if (mE < 0 || DE > OE - EE) return this.crash(FE, `event record at ${CE} overruns its ${OE} bytes`), wE;
+           const QE = 65535 & mE,
+             SE = mE => UE.getUint32(EE + 4 * mE, !0);
+           if (QE === uE.eb.RawMessage) {
+             const EE = DE >= uE.Vc.BYTES ? 65535 & SE(1) : -1,
+               mE = EE === uE.Vc.STRING_TYPE,
+               XE = DE === (mE ? uE.Vc.STRING_TYPE_BYTES : uE.Vc.BYTES) ? qE(SE(2), SE(3)) : null,
+               OE = mE && XE ? qE(SE(4), SE(5)) : null;
+             if (!XE || mE && !OE) return this.crash(FE, `RawMessage at ${CE} of ${DE} bytes names bytes outside net-in`), wE;
+             this.netOffsets.push(CE), pE.push({
+               type: "message",
+               conn: SE(0),
+ ... (192 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L186` → after: `L880-L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L880-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/296.js#L880-L887) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/296.js#L186)

```diff
-       return xk(kk)
+       OE = {
+         scanned: !1
+       };
+       try {
+         return EE()
+       } finally {
+         OE = null
+       }
```

#### 24. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L189-L191` → after: `L890-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L890-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/296.js#L890-L894) · [Before (L189-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/296.js#L189-L191)

```diff
-     function jR(kk, Rk) {
-       var jk;
-       return 0 !== ((null !== (jk = Jk(kk)) && void 0 !== jk ? jk : 0) & Rk)
+     function lE() {
+       const EE = OE;
+       if (null === EE) return (0, uE.c)();
+       const mE = (0, uE.c)(!EE.scanned);
+       return EE.scanned = !0, mE
```

#### 25. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L194-L195` → after: `L916-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L916-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/296.js#L916-L930) · [Before (L194-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/296.js#L194-L195)

```diff
-     function rR(kk) {
-       return jR(kk, Uk.b.OnlyInSearch)
+     function pE(EE, mE) {
+       if (void 0 === EE.builtIn) return function(EE, mE) {
+         const XE = EE.filter((EE => (0, uE.h)([EE], mE))),
+           OE = EE => XE.some((mE => mE[EE]));
+         return {
+           sceneDepth: OE("sceneDepth"),
+           sunShadow: OE("sunShadow"),
+           airShadow: OE("airShadow")
+         }
+       }(EE.variants, mE);
+       return {
+         sceneDepth: (0, OE.m)(mE) && OE.c[EE.builtIn].sceneDepth,
+         sunShadow: !1,
+         airShadow: !1
+       }
```

#### 26. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L198-L199` → after: `L933-L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L933-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/296.js#L933-L936) · [Before (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/296.js#L198-L199)

```diff
-     function YR(kk) {
-       return jR(kk, Uk.b.OnlyInCategory)
+     function lE(EE, mE) {
+       return mE && function(EE) {
+         return UE.test(EE)
+       }(EE) ? `${EE}_spot` : EE
```

#### 27. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L203` → after: `L941-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L941-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/296.js#L941-L944) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/296.js#L203)

```diff
-       return jR(kk, Uk.b.DevOnly)
+       if (void 0 === EE.builtIn) return "compiled";
+       const mE = EE.plantless ? "builtin_plantless" : "builtin",
+         XE = (0, OE.i)(EE.builtIn);
+       return 0 === XE ? mE : `${mE}_levers${XE}`
```

#### 28. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L207` → after: `L957-L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L957-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/296.js#L957-L959) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/296.js#L207)

```diff
-       return !jR(kk, Uk.b.HiddenByDefault) && void 0
+       if (EE instanceof WebAssembly.RuntimeError) return !0;
+       const mE = EE instanceof Error ? EE.stack : void 0;
+       return "string" === typeof mE && OE.test(mE)
```

#### 29. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L210` → after: `L963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/296.js#L963) · [Before (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/296.js#L210)

```diff
-     function TR(kk, Rk, jk, rk) {
+     function UE(EE) {
```

#### 30. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L212-L213` → after: `L965-L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L965-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/296.js#L965-L972) · [Before (L212-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/296.js#L212-L213)

```diff
-       const Qk = null !== (Yk = Jk(kk)) && void 0 !== Yk ? Yk : 0;
-       return 0 !== (Qk & Uk.b.DisabledInPublicLobbies) && Rk || 0 !== (Qk & Uk.b.DisabledInProduction) && !0 || !jk || !rk && 0 !== (Qk & Uk.b.DevOnly)
+       let XE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
+       if (!(EE instanceof Error) || !lE.test(EE.message)) return {};
+       if (!("detached" in XE)) return {
+         arrayBufferDetached: "absent"
+       };
+       return {
+         arrayBufferDetached: (0, uE.U)(null === (mE = (0, uE.P)(XE, "detached")) || void 0 === mE ? void 0 : mE.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
+       }
```

#### 31. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L215` → after: `L974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/296.js#L974) · [Before (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/296.js#L215)

```diff
-     let cR = null;
+     const DE = 500;
```

#### 32. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L217-L229` → after: `L976-L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L976-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/296.js#L976-L986) · [Before (L217-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/296.js#L217-L229)

```diff
-     function yR() {
-       if (null === cR) {
-         const kk = wk.split(Uk.r),
-           Rk = new Map,
-           jk = new Uk.s(Qk);
-         let rk = 0,
-           Yk = 0;
-         for (; !jk.done;) {
-           rk += (0, Uk.I)(jk.next());
-           const Qk = jk.next();
-           Rk.set(rk, Object.freeze(kk.slice(Yk, Yk + Qk))), Yk += Qk
-         }
-         cR = Rk
+     function qE(EE) {
+       let mE = "[object Object]";
+       try {
+         mE = String(EE)
+       } catch {}
+       if ("[object Object]" !== mE) return mE;
+       try {
+         var XE, uE;
+         return null !== (XE = null === (uE = JSON.stringify(EE)) || void 0 === uE ? void 0 : uE.slice(0, DE)) && void 0 !== XE ? XE : mE
+       } catch {
+         return mE
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/297.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/297.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3)

#### 1. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L4-L8` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/297.js#L4-L10) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/297.js#L4-L8)

```diff
-   39282: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       b: () => Sk,
-       c: () => nk,
-       f: () => qk
+   41107: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       ITEM_FILES_WITHOUT_SPRITE: () => UE,
+       ITEM_SPRITES: () => pE,
+       ITEM_SPRITES_WITHOUT_FILE: () => lE,
+       ITEM_SPRITE_RUNS: () => OE,
+       MAX_SPRITE_ITEM_ID: () => uE
```

#### 2. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L10-L1983` → after: `L12-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/297.js#L12-L16) · [Before (L10-L1983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/297.js#L10-L1983)

```diff
-     var rk = jk(76),
-       Yk = jk(460),
-       Qk = jk(4311),
-       wk = jk(1606),
-       Tk = jk(1970),
-       ck = jk(1867),
-       yk = jk(1528),
-       Uk = jk(21),
-       Ak = jk(1397),
-       Ck = jk(39285),
-       Ek = jk(39291),
-       Gk = jk(39325);
-     const Lk = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];
- 
-     function Dk(kk, Rk) {
-       const jk = 0 === kk.kills ? null : Rk(1 === kk.kills && kk.finalKill ? "postMatch:potgFinalKill" : Lk[Math.min(kk.kills, Lk.length - 1)]);
- ... (1958 more removed lines; see GitHub link above)
+     const uE = 10408,
+       OE = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
+       pE = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
+       lE = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
+       UE = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/298.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/298.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89)

#### 1. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/298.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/298.js#L4)

```diff
-   55234: (kk, Rk, jk) => {
+   41143: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/298.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/298.js#L6)

```diff
-       CharacterCustomisationUI: () => SR
+       rasterNametag: () => lE
```

#### 3. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L8-L151` → after: `L8-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L8-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/298.js#L8-L33) · [Before (L8-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/298.js#L8-L151)

```diff
-     var rk = jk(76),
-       Yk = jk(4009),
-       Qk = jk(6521),
-       wk = jk(6477),
-       Tk = jk(1454),
-       ck = jk(1463),
-       yk = jk(1383),
-       Uk = jk.n(yk),
-       Ak = jk(791),
-       Ck = jk(757),
-       Ek = jk(745),
-       Gk = jk(460),
-       Lk = jk(1528),
-       Dk = jk(3284),
-       bk = jk(2082),
-       Bk = jk(4602),
- ... (128 more removed lines; see GitHub link above)
+     var uE = XE(41148),
+       OE = XE(41151),
+       pE = XE(41221);
+     async function lE(EE) {
+       var mE;
+       await pE.n.load();
+       const XE = {
+           name: EE.name,
+           info: null,
+           colour: null !== (mE = EE.nameColour) && void 0 !== mE ? mE : "default",
+           ranks: EE.ranks,
+           effects: [],
+           health: null,
+           YD: null,
+           hideNameSeed: null,
+           player: !EE.isYou && void 0 === EE.relation
+ ... (10 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L240` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/298.js#L57) · [Before (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/298.js#L240)

```diff
-     function ek(kk) {
+     function ME(EE, mE) {
```

#### 5. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L242-L247` → after: `L59-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L59-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/298.js#L59-L61) · [Before (L242-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/298.js#L242-L247)

```diff
-         lj: Rk,
-         Sj: jk,
-         missingRanks: rk,
-         playerRanks: Yk,
-         canBuy: Qk,
-         closePopup: wk
+         canvas: XE,
+         x: uE,
+         width: OE
```

#### 6. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L249-L300` → after: `L63-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L63-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/298.js#L63-L89) · [Before (L249-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/298.js#L249-L300)

```diff
-       const {
-         t: Tk
-       } = (0, Lk.D)(), ck = (0, qk.t)(Date.now()), yk = Ek.p.find((kk => Yk.includes(kk.rank))), Uk = Tk((void 0 === yk ? ck : (0, qk.o)(yk.id)).nameKey), {
-         title: Ak,
-         subtitle: Gk,
-         textOpts: Dk,
-         soldRankUnlocks: bk
-       } = function(kk, Rk, jk, rk) {
-         const Yk = kk.find((kk => !(0, Ek.i)(Ek.p, kk)));
-         if (void 0 === Yk) return {
-           title: jk.unlockWithKey,
-           soldRankUnlocks: !0
-         };
-         if ("youtuber" === Yk) return {
-           title: "homePage:youtuberCape",
-           subtitle: "homePage:youtuberCapeHow",
- ... (36 more removed lines; see GitHub link above)
+       if (0 === OE || 0 === XE.height) return null;
+       if (LE ??= document.createElement("canvas").getContext("2d", {
+           willReadFrequently: !0
+         }), null === LE) return null;
+       const pE = LE.canvas;
+       pE.height = Math.min(XE.height, mE), pE.width = Math.max(1, Math.round(OE * pE.height / XE.height));
+       const lE = LE;
+       return lE.imageSmoothingQuality = "high", lE.drawImage(XE, uE, 0, OE, XE.height, 0, 0, pE.width, pE.height), {
+         cols: pE.width,
+         rows: pE.height,
+         pixels: lE.getImageData(0, 0, pE.width, pE.height).data
+       }
+     }
+     var eE = XE(787),
+       AE = XE(4586);
+     const PE = 30,
+ ... (11 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L302-L341` → after: `L91-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L91-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/298.js#L91-L94) · [Before (L302-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/298.js#L302-L341)

```diff
-         cancel: Bk ? {
-           text: "general:cancel",
-           onClick: wk
-         } : void 0,
-         children: (0, sk.jsx)("div", {
-           className: "RankLockedCosmeticPicture",
-           children: (0, sk.jsx)(tk.e, {
-             lj: Rk,
-             Sj: jk
-           })
-         })
-       })
-     }
-     var Wk = jk(39248),
-       Ok = jk(4580);
- 
- ... (24 more removed lines; see GitHub link above)
+         now: hE = () => performance.now()
+       });
+     var HE, hE;
+     const jE = lE.e * DE.g / DE.d;
```

#### 8. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L344-L415` → after: `L97-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L97-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/298.js#L97-L135) · [Before (L344-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/298.js#L344-L415)

```diff
-       return !(0, Ok.t)(kk, Rk, jk) || rk && null !== (0, Ok.k)(kk, Rk, jk)
-     }
- 
-     function rR(kk, Rk, jk, rk) {
-       const Yk = kR(kk, Rk),
-         Qk = [],
-         wk = Object.keys(Dk.i[kk]).sort(((Rk, jk) => {
-           var rk, Yk, Qk, wk;
-           return (null !== (rk = null === (Yk = (0, Dk.l)(kk, Rk)) || void 0 === Yk ? void 0 : Yk.clientIdx) && void 0 !== rk ? rk : 0) - (null !== (Qk = null === (wk = (0, Dk.l)(kk, jk)) || void 0 === wk ? void 0 : wk.clientIdx) && void 0 !== Qk ? Qk : 0)
-         }));
-       for (const ck of wk) {
-         var Tk;
-         if (!jR(kk, ck, Rk, jk)) continue;
-         const wk = RR(kk, ck, Yk),
-           yk = (0, Dk.j)(ck);
-         if (null === wk || !yk) {
- ... (56 more removed lines; see GitHub link above)
+       const LE = OE.h.openCharacter(EE, "player");
+       let JE = !1,
+         TE = !1,
+         yE = null,
+         HE = {
+           alpha: uE.c.player.yaw,
+           beta: uE.c.player.pitch
+         };
+       let hE = null,
+         zE = null;
+       const QE = async () => {
+         const EE = LE.dev.canvas(),
+           mE = await (uE = () => EE.isConnected && function(EE) {
+             const mE = ME((0, qE.d)(EE), IE);
+             return null !== mE && (0, CE.c)(mE.pixels)
+           }(EE), OE = pE.b, lE = () => !JE && LE.isReady(), UE = bE, new Promise((EE => {
+ ... (23 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L417-L441` → after: `L137-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L137-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/298.js#L137-L154) · [Before (L417-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/298.js#L417-L441)

```diff
-       }), [kk]), (0, rk.useLayoutEffect)((() => {
-         var rk;
-         const Yk = 0 === Rk.seq ? kk[0] : kk.includes(Rk.tab) ? Rk.tab : null !== (rk = wk.current) && void 0 !== rk ? rk : kk[0];
-         wk.current = Yk, jk(Yk);
-         const Tk = Qk.current.get(Rk.tab);
-         return 0 !== Rk.seq && Tk && Ak(Tk, 0, 30), Uk
-       }), [Rk]), {
-         listRef: Yk,
-         listProps: {
-           onScroll: function() {
-             if (null !== Tk.current) return;
-             const Rk = Yk.current,
-               rk = Rk.getBoundingClientRect().top,
-               ck = Rk.scrollTop + Rk.clientHeight >= Rk.scrollHeight - 2;
-             let yk = kk[0];
-             for (const jk of kk) {
- ... (9 more removed lines; see GitHub link above)
+         const OE = Promise.all(eE.y.map((mE => EE.untilDrawn(mE)))).then((() => !0)),
+           pE = new Promise((EE => {
+             setTimeout((() => {
+               XE((() => {
+                 EE(!1)
+               }))
+             }), oE)
+           }));
+         return Promise.race([OE, pE])
+       }(LE, mE, pE.b))).then((async EE => {
+         if (!JE && LE.isReady() && await QE() && EE) return (0, qE.e)(LE.dev.canvas(), (() => !JE && LE.isReady()), DE, PE)
+       })).catch((EE => {
+         console.warn("[loading-character] a figure couldn't draw", EE)
+       })), {
+         resize: (EE, mE) => {
+           const uE = (0, lE.i)(EE, mE, window.devicePixelRatio, void 0, jE),
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L443-L472` → after: `L156-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L156-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/298.js#L156-L160) · [Before (L443-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/298.js#L443-L472)

```diff
-         isSectionDrawn: kk => YR || ck.has(kk),
-         sectionRef: kk => Rk => {
-           Rk ? Qk.current.set(kk, Rk) : Qk.current.delete(kk)
-         }
-       }
-     }
-     var wR = jk(3287),
-       TR = jk(5e3),
-       cR = jk(1842);
- 
-     function yR(kk) {
-       let {
-         emotes: Rk,
-         equippedEmoteIds: jk,
-         ownedPacks: rk,
-         onUpdateLoadout: Yk,
- ... (14 more removed lines; see GitHub link above)
+         turn: (EE, mE) => {
+           !JE && LE.isReady() && ((EE, mE) => {
+             HE = (0, UE.j)(HE, EE, mE), LE.setOrbit({
+               yaw: HE.alpha,
+               pitch: HE.beta
```

#### 11. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L474-L655` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/298.js#L162) · [Before (L474-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/298.js#L474-L655)

```diff
-           }), (0, sk.jsx)("span", {
-             className: "EmoteLoadoutSummaryHint SmallTextLight",
-             children: Tk("emotes:loadoutHint")
-           })]
-         }), (0, sk.jsx)("div", {
-           className: "CharCustomisationSectionItems",
-           children: Rk.map((kk => {
-             var Rk, wk;
-             let {
-               Sj: Ak
-             } = kk;
-             const Ck = Ak,
-               Ek = jk.indexOf(Ck),
-               Gk = -1 !== Ek,
-               Lk = (0, Ok.t)("emote", Ck, rk),
-               Dk = Lk || !Gk && yk;
- ... (166 more removed lines; see GitHub link above)
+           })(EE, mE)
```

#### 12. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L657-L749` → after: `L164-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L164-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/298.js#L164-L187) · [Before (L657-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/298.js#L657-L749)

```diff
-         children: [(0, sk.jsx)(Hk.e, {
-           name: "store"
-         }), "characters" === Rk ? rk("homePage:getPack", {
-           name: (0, DR.e)(jk)
-         }) : rk(bR[Rk])]
-       })
-     }
-     var IR = jk(4587);
- 
-     function dR(kk) {
-       let {
-         locked: Rk,
-         children: jk
-       } = kk;
-       return Rk ? (0, sk.jsx)(lR, {
-         children: jk
- ... (77 more removed lines; see GitHub link above)
+         readHitMask: () => {
+           var EE;
+           null === (EE = zE) || void 0 === EE || EE();
+           const mE = EE => {
+             zE = (0, pE.b)((() => {
+               zE = null;
+               const XE = LE.dev.canvas(),
+                 uE = !JE && LE.isReady() && XE.isConnected ? function(EE) {
+                   const mE = ME({
+                     canvas: EE,
+                     x: 0,
+                     width: EE.width
+                   }, cE);
+                   if (null === mE || !(0, CE.c)(mE.pixels)) return null;
+                   const XE = new Uint8Array(mE.cols * mE.rows);
+                   for (let uE = 0; uE < XE.length; uE++) XE[uE] = 0 !== mE.pixels[4 * uE + 3] ? 1 : 0;
+ ... (8 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L751-L775` → after: `L189-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L189-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/298.js#L189-L194) · [Before (L751-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/298.js#L751-L775)

```diff
-           return delete jk[kk], jk
-         }))
-       }
- 
-       function XR(kk) {
-         Object.keys(hk).length > 0 && jR({});
-         const Rk = (0, Ok.j)(kk, DR.current, xR, NR);
-         for (const [jk, rk] of Rk) oR(jk, rk, !1);
-         Rk.length > 0 && (0, Wk.c)(vk, Rk)
-       }(0, lk.d)("cosmeticsUpdated", (kk => {
-         let Rk = !1;
-         for (const {
-             local: jk,
-             lj: rk,
-             Sj: Yk
-           }
- ... (9 more removed lines; see GitHub link above)
+           mE(PE)
+         },
+         hitMask: () => hE,
+         close: () => {
+           var EE;
+           JE = !0, null === (EE = zE) || void 0 === EE || EE(), LE.close()
```

#### 14. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1179` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/298.js#L199) · [Before (L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/298.js#L1179)

```diff
-   39153: (kk, Rk, jk) => {
+   41123: (EE, mE, XE) => {
```

#### 15. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1185-L1189` → after: `L204-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/298.js#L204-L205) · [Before (L1185-L1189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/298.js#L1185-L1189)

```diff
-     var rk = jk(163);
-     const Yk = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2]," … [truncated]
-     let Qk = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brow … [truncated]
-       wk = Yk;
-     new Map, new Map, new Map;
+     const uE = 4e5,
+       OE = 2;
```

#### 16. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1191-L1220` → after: `L207-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L207-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/298.js#L207-L210) · [Before (L1191-L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/298.js#L1191-L1220)

```diff
-     function Tk(kk) {
-       var Rk;
-       return null !== (Rk = (0, rk.b)(Qk, kk)) && void 0 !== Rk ? Rk : null
-     }
- 
-     function ck(kk) {
-       var Rk;
-       return null !== (Rk = (0, rk.b)(wk, kk)) && void 0 !== Rk ? Rk : null
-     }
- 
-     function yk(kk, Rk) {
-       const jk = kk[Rk];
-       return void 0 === jk || null === ("pet" === Rk ? Tk(jk) : ck(jk)) ? null : jk
-     }
-   },
-   46392: (kk, Rk, jk) => {
- ... (14 more removed lines; see GitHub link above)
+     function pE(EE, mE, XE) {
+       let [pE, lE] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [EE, mE], UE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : uE, DE = Math.min(Number.isFinite(XE) && XE > 0 ? XE : 1, OE);
+       const qE = Math.max(0, pE, EE) * Math.max(0, lE, mE) * DE * DE;
+       return qE > UE && (DE *= Math.sqrt(UE / qE)), [Math.max(1, Math.floor(Math.max(0, EE) * DE)), Math.max(1, Math.floor(Math.max(0, mE) * DE))]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/299.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/299.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8)

#### 1. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4` → after: `L4-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/299.js#L4-L136) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/299.js#L4)

```diff
-   41393: (kk, Rk, jk) => {
+   42293: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => IE,
+       g: () => lE,
+       j: () => cE,
+       m: () => CE,
+       p: () => qE,
+       q: () => DE
+     });
+     var uE = XE(86),
+       OE = XE(962);
+     const pE = {
+       frame: EE => {
+         const mE = requestAnimationFrame((() => {
+           EE()
+         }));
+ ... (117 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10-L16` → after: `L143-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L143-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/299.js#L143-L179) · [Before (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/299.js#L10-L16)

```diff
-     var rk = jk(41380),
-       Yk = jk(6469),
-       Qk = jk(41396),
-       wk = jk(6480);
-     const Tk = new(jk(41398).c)(new URL(jk.p + jk.u(44), jk.b), {
-       name: "figurePictureWorker",
-       type: "module"
+     let uE = 0;
+     const OE = new Set;
+ 
+     function pE() {
+       for (const EE of [...OE]) EE()
+     }
+ 
+     function lE(EE) {
+       let mE = !0;
+       uE++, 1 === uE && pE();
+       const XE = () => {
+         mE && (mE = !1, null === EE || void 0 === EE || EE.removeEventListener("abort", XE), uE--, 0 === uE && pE())
+       };
+       return null !== EE && void 0 !== EE && EE.aborted ? XE() : null === EE || void 0 === EE || EE.addEventListener("abort", XE, {
+         once: !0
+       }), XE
+ ... (21 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L18-L71` → after: `L181-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L181-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/299.js#L181-L191) · [Before (L18-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/299.js#L18-L71)

```diff
-     var ck = jk(1163),
-       yk = jk(117);
-     const Uk = 3e4,
-       Ak = 1e4;
-     let Ck = null,
-       Ek = !1,
-       Gk = 0;
-     const Lk = new Map;
-     const Dk = !1;
- 
-     function bk() {
-       return !Ek && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, yk.isWebKit)()
-     }
- 
-     function Bk(kk) {
-       var Rk;
- ... (38 more removed lines; see GitHub link above)
+     var uE = XE(41281);
+     let OE = null;
+ 
+     function pE(EE) {
+       OE = EE
+     }
+ 
+     function lE() {
+       const EE = OE;
+       if (void 0 === (null === EE || void 0 === EE ? void 0 : EE.aY)) return null;
+       if ((0, uE.j)(EE)) return !1;
```

#### 4. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L73-L217` → after: `L193-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L193-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/299.js#L193-L196) · [Before (L73-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/299.js#L73-L217)

```diff
-         performance.measure(kk, {
-           start: Rk,
-           end: performance.now()
-         })
-       } catch {}
-     }
- 
-     function qk(kk) {
-       const Rk = Math.min(kk.width, Math.round(kk.height * Yk.e));
-       return {
-         canvas: kk,
-         x: Math.round((kk.width - Rk) / 2),
-         width: Rk,
-         y: 0,
-         height: kk.height
-       }
- ... (129 more removed lines; see GitHub link above)
+         return EE.aY()
+       } catch (mE) {
+         return (0, uE.l)(EE, mE), !1
+       }
```

#### 5. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L220-L225` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/299.js#L199) · [Before (L220-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/299.js#L220-L225)

```diff
-   41396: (kk, Rk, jk) => {
-     function rk(kk) {
-       for (let Rk = 3; Rk < kk.length; Rk += 4)
-         if (0 !== kk[Rk]) return !0;
-       return !1
-     }
+   41116: (EE, mE, XE) => {
```

#### 6. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L227-L438` → after: `L201-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L201-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/299.js#L201-L204) · [Before (L227-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/299.js#L227-L438)

```diff
-       d: () => rk
-     })
-   },
-   39181: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => wk,
-       g: () => Uk
-     });
-     var rk = jk(2082),
-       Yk = jk(4904),
-       Qk = jk(4921);
- 
-     function wk(kk) {
-       var Rk;
-       return {
-         ...Yk.e.store,
- ... (196 more removed lines; see GitHub link above)
+       A: () => bE,
+       D: () => hE,
+       b: () => RE,
+       f: () => JE,
```

#### 7. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L440` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/299.js#L206) · [Before (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/299.js#L440)

```diff
-       k: () => lk,
+       l: () => jE,
```

#### 8. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L442-L443` → after: `L208-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/299.js#L208-L209) · [Before (L442-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/299.js#L442-L443)

```diff
-       r: () => dk,
-       s: () => tk,
+       p: () => HE,
+       q: () => TE,
```

#### 9. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L446` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/299.js#L212) · [Before (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/299.js#L446)

```diff
-       x: () => Sk
+       z: () => QE
```

#### 10. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L448` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/299.js#L214) · [Before (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/299.js#L448)

```diff
-     var rk = jk(7196);
+     var uE = XE(7189);
```

#### 11. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L513` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/299.js#L279) · [Before (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/299.js#L513)

```diff
-       if ((0, rk.b)(kk), yk + Uk.length > 0) {
+       if ((0, uE.d)(EE), qE + CE.length > 0) {
```

#### 12. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L517` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/299.js#L283) · [Before (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/299.js#L517)

```diff
-           }(Math.min(yk > 0 ? Yk : 1 / 0, ...Uk.map((kk => kk.fps))), Rk) - Qk) return !1
+           }(Math.min(qE > 0 ? OE : 1 / 0, ...CE.map((EE => EE.fps))), mE) - pE) return !1
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/300.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/300.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008)

#### 1. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/300.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/300.js#L4-L6)

```diff
-   41946: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => Qk
+   41143: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       rasterNametag: () => lE
```

#### 2. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8-L26` → after: `L8-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/300.js#L8-L34) · [Before (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/300.js#L8-L26)

```diff
-     var rk = jk(76),
-       Yk = jk(5675);
- 
-     function Qk(kk, Rk, jk) {
-       const Qk = (0, rk.useRef)(null),
-         {
-           width: wk,
-           height: Tk
-         } = (0, Yk.e)(kk);
-       (0, rk.useEffect)((() => {
-         const jk = Rk(kk.current);
-         return Qk.current = jk, () => {
-           jk.close(), Qk.current = null
-         }
-       }), [kk, Rk]), (0, rk.useEffect)((() => {
-         wk <= 0 || Tk <= 0 || Qk.current.resize(wk, Tk)
- ... (3 more removed lines; see GitHub link above)
+     var uE = XE(41148),
+       OE = XE(41151),
+       pE = XE(41221);
+     async function lE(EE) {
+       var mE;
+       await pE.n.load();
+       const XE = {
+           name: EE.name,
+           info: null,
+           colour: null !== (mE = EE.nameColour) && void 0 !== mE ? mE : "default",
+           ranks: EE.ranks,
+           effects: [],
+           health: null,
+           YD: null,
+           hideNameSeed: null,
+           player: !EE.isYou && void 0 === EE.relation
+ ... (11 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L29-L48` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/300.js#L37) · [Before (L29-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/300.js#L29-L48)

```diff
-   41919: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       c: () => Ck,
-       d: () => Ak,
-       g: () => ck
-     });
-     var rk = jk(41929),
-       Yk = jk(41923);
- 
-     function Qk(kk, Rk) {
-       let [jk, rk, Yk] = kk;
-       return [0, .5, 1].map((kk => ({
-         timeFraction: kk,
-         rotation: {
-           sQ: "catmull-rom-spline",
-           point: [jk, rk, Yk + (.5 === kk ? Rk : 0)]
- ... (4 more removed lines; see GitHub link above)
+   41155: (EE, mE, XE) => {
```

#### 4. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L50-L118` → after: `L39-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L39-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/300.js#L39-L41) · [Before (L50-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/300.js#L50-L118)

```diff
-       return {
-         NQ: 3200,
-         loop: !0,
-         fQ: {
-           Root: {
-             timeline: [0, .5, 1].map((kk => ({
-               timeFraction: kk,
-               position: {
-                 sQ: "catmull-rom-spline",
-                 point: [0, .5 === kk ? .18 : 0, 0]
-               }
-             })))
-           },
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((kk => ({
-               timeFraction: kk,
- ... (53 more removed lines; see GitHub link above)
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(EE, mE).getContext("2d", XE);
+       const uE = document.createElement("canvas");
+       return uE.width = EE, uE.height = mE, uE.getContext("2d", XE)
```

#### 5. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L122-L124` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/300.js#L45) · [Before (L122-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/300.js#L122-L124)

```diff
-       kk instanceof Promise ? kk.then(Rk).catch((kk => {
-         console.error("Couldn't open the preview", kk)
-       })) : Rk(kk)
+       return EE.getContext("2d", mE)
```

#### 6. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L269-L362` → after: `L48-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/300.js#L48-L50) · [Before (L269-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/300.js#L269-L362)

```diff
-       d: () => rk.e,
-       e: () => wk,
-       f: () => rk.g
-     });
-     var rk = jk(39181);
-     class Yk {
-       constructor(kk) {
-         this.load = kk, this.loaded = null, this.loading = null
-       }
-       run(kk) {
-         return null !== this.loaded ? kk(this.loaded) : (this.loading ??= this.load().then((kk => (this.loaded = kk, kk)), (kk => {
-           throw this.loading = null, kk
-         })), this.loading.then(kk))
-       }
-     }
-     class Qk {
- ... (78 more removed lines; see GitHub link above)
+       d: () => OE,
+       h: () => uE
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/301.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/301.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad)

#### 1. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/301.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/301.js#L4-L6)

```diff
-   68712: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       MobPreview: () => Ak
+   43993: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => UE
```

#### 2. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L8-L36` → after: `L8-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L8-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/301.js#L8-L28) · [Before (L8-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/301.js#L8-L36)

```diff
-     var rk = jk(76),
-       Yk = jk(1383),
-       Qk = jk.n(Yk),
-       wk = jk(41946),
-       Tk = jk(39173),
-       ck = jk(41919),
-       yk = jk(1413);
- 
-     function Uk(kk) {
-       return Tk.f.openMob(kk)
-     }
-     const Ak = (0, rk.memo)((function(kk) {
-       let {
-         mobType: Rk,
-         variation: jk = null,
-         animation: Yk = ck.g,
- ... (13 more removed lines; see GitHub link above)
+     var uE = XE(41556),
+       OE = XE(2649),
+       pE = XE(5164);
+     const lE = 1e3;
+ 
+     function UE(EE) {
+       let mE;
+       const XE = () => {
+           clearTimeout(mE);
+           const EE = (0, pE.C)(),
+             XE = (0, uE.j)(EE);
+           null !== XE && (mE = setTimeout(UE, Math.min(XE - EE + lE, OE.b)))
+         },
+         UE = () => {
+           EE(), XE()
+         },
+ ... (5 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L38` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/301.js#L30) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/301.js#L38)

```diff
-   41946: (kk, Rk, jk) => {
+   43988: (EE, mE, XE) => {
```

#### 4. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L127-L132` → after: `L36-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L36-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/301.js#L36-L55) · [Before (L127-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/301.js#L127-L132)

```diff
-     var rk = jk(2082),
-       Yk = jk(4904),
-       Qk = jk(4921);
- 
-     function wk(kk) {
-       var Rk;
+     var uE = XE(41164);
+ 
+     function OE(EE) {
+       const mE = new Map;
+       for (const uE of EE) {
+         var XE;
+         if (uE) mE.set(uE.currency, (null !== (XE = mE.get(uE.currency)) && void 0 !== XE ? XE : 0) + uE.amount)
+       }
+       return [...mE].map((EE => {
+         let [mE, XE] = EE;
+         return {
+           currency: mE,
+           amount: XE
+         }
+       }))
+     }
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L134-L135` → after: `L57-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L57-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/301.js#L57-L73) · [Before (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/301.js#L134-L135)

```diff
-         ...Yk.e.store,
-         yaw: Yk.e.store.yaw + (null !== (Rk = rk.d[kk].previewYaw) && void 0 !== Rk ? Rk : 0)
+         keys: EE.achClaims.map((EE => {
+           let {
+             achKey: mE
+           } = EE;
+           return mE
+         })),
+         xp: mE,
+         rewards: OE(EE.achClaims.map((EE => {
+           let {
+             achReward: mE
+           } = EE;
+           return mE && {
+             currency: mE.achCurrency,
+             amount: mE.achAmount
+           }
+         }))),
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L140-L142` → after: `L78-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L78-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/301.js#L78-L388) · [Before (L140-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/301.js#L140-L142)

```diff
-       kk instanceof Promise ? kk.then(Rk).catch((kk => {
-         console.error("Couldn't open the preview", kk)
-       })) : Rk(kk)
+       const XE = [EE.newLevel, mE.newLevel].filter((EE => null !== EE));
+       return {
+         keys: [...EE.keys, ...mE.keys],
+         xp: EE.xp + mE.xp,
+         rewards: OE([...EE.rewards, ...mE.rewards]),
+         newLevel: 0 === XE.length ? null : Math.max(...XE)
+       }
+     }
+   },
+   43949: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => AE
+     });
+     var uE = XE(4435),
+       OE = XE(4444),
+       pE = XE(41542),
+ ... (295 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L146-L147` → after: `L392-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L392-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/301.js#L392-L644) · [Before (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/301.js#L146-L147)

```diff
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, Tk(kk, (kk => {
-           this.closed ? kk.close() : (this.opened = kk, null !== this.size && kk.resize(this.size.width, this.size.height), null !== this.view && kk.show(this.view))
+         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pE.h;
+         this.sender = EE, this.JI = mE, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new PE, this.backfills = new PE, this.claimed = new PE, this.announced = new Set, this.stopWatchingClaimXp = null, this.snapshot = this.buildSnapshot(JE())
+       }
+       getSnapshot() {
+         return this.snapshot
+       }
+       subscribe(EE) {
+         return this.listeners.add(EE), this.stopWatchingClaimXp ??= (0, cE.c)((() => {
+           this.snapshot = this.buildSnapshot(this.snapshot), this.notify()
+         })), () => {
+           var mE;
+           (this.listeners.delete(EE), 0 === this.listeners.size) && (null === (mE = this.stopWatchingClaimXp) || void 0 === mE || mE.call(this), this.stopWatchingClaimXp = null)
+         }
+       }
+       onUnlock(EE) {
+         return this.unlocks.subscribe(EE)
+ ... (237 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L150` → after: `L647-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L647-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/301.js#L647-L773) · [Before (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/301.js#L150)

```diff
-       show(kk) {
+       send(EE) {
+         if (null === (0, eE.d)().websocketUrl) return !1;
+         0 === this.queued.length && (this.queuedFor = (0, eE.d)().websocketUrl), this.queued.push(EE);
+         try {
+           this.flush()
+         } catch (mE) {
+           return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", mE), !1
+         }
+         return !0
+       }
+       dropQueued() {
+         this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
+       }
+       flush() {
+         const EE = Date.now();
+         for (; this.sentAtMs.length > 0 && EE - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
+ ... (111 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L152-L163` → after: `L775-L859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L775-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/301.js#L775-L859) · [Before (L152-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/301.js#L152-L163)

```diff
-         this.view = kk, null === (Rk = this.opened) || void 0 === Rk || Rk.show(kk)
-       }
-       resize(kk, Rk) {
-         var jk;
-         this.size = {
-           width: kk,
-           height: Rk
-         }, null === (jk = this.opened) || void 0 === jk || jk.resize(kk, Rk)
-       }
-       close() {
-         var kk;
-         this.closed = !0, null === (kk = this.opened) || void 0 === kk || kk.close(), this.opened = null
+         return (null !== (mE = cE.findLast((mE => {
+           let [, XE] = mE;
+           return EE >= XE
+         }))) && void 0 !== mE ? mE : cE[0])[0]
+       }(EE)]
+     }
+     const eE = "trophy"
+   },
+   41570: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => DE,
+       c: () => UE,
+       d: () => cE,
+       g: () => qE,
+       k: () => LE
+     });
+ ... (69 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L167-L174` → after: `L863-L907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L863-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/301.js#L863-L907) · [Before (L167-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/301.js#L167-L174)

```diff
-       constructor(kk) {
-         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(kk).then((kk => kk.ready)), Tk(kk, (kk => {
-           if (this.closed) kk.close();
-           else {
-             this.opened = kk, null !== this.size && kk.resize(...this.size);
-             for (const [Rk, jk] of this.cosmetics) kk.setCosmetic(Rk, jk);
-             null !== this.armour && kk.setArmour(this.armour), this.still && kk.setStill(!0), this.sceneShown && kk.showScene(!0), this.parked && kk.setParked(!0)
-           }
+       constructor(EE, mE) {
+         this.shown = void 0, this.scopes = void 0, this.isScopeShown = EE => (0, pE.e)(EE) || null !== this.shown.getAchievementSet(EE), this.isKeyShown = EE => {
+           var mE;
+           const XE = null === (mE = (0, pE.f)(EE)) || void 0 === mE ? void 0 : mE.scope;
+           return void 0 !== XE && ((0, pE.e)(XE) || null !== this.shown.getDefinition(EE))
+         }, this.isCounterShown = EE => {
+           const mE = (0, pE.f)(EE);
+           if (!mE) return !1;
+           if ((0, pE.e)(mE.scope)) return !0;
+           const XE = this.shown.getAchievementSet(mE.scope);
+           return null !== XE && Object.hasOwn(XE.counters, mE.name)
+         };
+         const XE = EE.sets.filter((XE => XE !== EE.globalSet && (0, OE.h)(mE, XE.scope))).map(IE),
+           uE = function(EE, mE) {
+             const XE = mE.reduce(((EE, mE) => EE + DE(mE).length), 0),
+               uE = mE.filter((EE => DE(EE).length > 0)).length,
+ ... (29 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L177-L283` → after: `L910-L920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L910-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/301.js#L910-L920) · [Before (L177-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/301.js#L177-L283)

```diff
-       get dev() {
-         return this.opened.dev
-       }
-       isReady() {
-         var kk, Rk;
-         return null !== (kk = null === (Rk = this.opened) || void 0 === Rk ? void 0 : Rk.isReady()) && void 0 !== kk && kk
-       }
-       setCosmetic(kk, Rk) {
-         var jk;
-         this.cosmetics.set(kk, Rk), null === (jk = this.opened) || void 0 === jk || jk.setCosmetic(kk, Rk)
-       }
-       setNametag(kk) {
-         var Rk;
-         null === (Rk = this.opened) || void 0 === Rk || Rk.setNametag(kk)
-       }
-       playEmote(kk) {
- ... (91 more removed lines; see GitHub link above)
+     }
+     const LE = new WeakMap,
+       ME = 16;
+ 
+     function eE(EE, mE) {
+       const XE = "all" === mE ? "*" : [...mE].sort().join(",");
+       let uE = LE.get(EE);
+       uE || (uE = new Map, LE.set(EE, uE));
+       let OE = uE.get(XE);
+       return OE || (uE.size >= ME && uE.clear(), OE = new cE(EE, mE), uE.set(XE, OE)), OE
+     }
```

#### 12. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L285` → after: `L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/301.js#L922) · [Before (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/301.js#L285)

```diff
-   39173: (kk, Rk, jk) => {
+   43969: (EE, mE, XE) => {
```

#### 13. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L287-L289` → after: `L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/301.js#L924) · [Before (L287-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/301.js#L287-L289)

```diff
-       d: () => rk.e,
-       e: () => wk,
-       f: () => rk.g
+       c: () => UE
```

#### 14. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L291-L323` → after: `L926-L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L926-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/301.js#L926-L946) · [Before (L291-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/301.js#L291-L323)

```diff
-     var rk = jk(39181);
-     class Yk {
-       constructor(kk) {
-         this.load = kk, this.loaded = null, this.loading = null
-       }
-       run(kk) {
-         return null !== this.loaded ? kk(this.loaded) : (this.loading ??= this.load().then((kk => (this.loaded = kk, kk)), (kk => {
-           throw this.loading = null, kk
-         })), this.loading.then(kk))
-       }
-     }
-     class Qk {
-       constructor() {
-         this.client = "js", this.sharesCharacter = !0, this.mobScene = new Yk((() => Promise.all([jk.e(104), jk.e(139), jk.e(105), jk.e(107), jk.e(106), jk.e(108), jk.e(103), jk.e(366), jk.e(341), jk.e(340), jk.e(110), jk.e(260), jk.e(137), jk.e(227), jk.e(328), jk.e(178), jk.e(1 … [truncated]
-       }
-       openMob(kk) {
- ... (17 more removed lines; see GitHub link above)
+     var uE = XE(4435),
+       OE = XE(4444);
+ 
+     function pE(EE, mE) {
+       var XE, pE;
+       const lE = (0, uE.f)(mE),
+         UE = lE && EE.getAchievementSet(lE.scope),
+         DE = null === (XE = EE.getDefinition(mE)) || void 0 === XE || null === (pE = XE.progress) || void 0 === pE ? void 0 : pE.counter;
+       return UE && void 0 !== DE ? (0, OE.W)(UE, DE).map((EE => (0, uE.c)(UE.scope, EE))) : []
+     }
+ 
+     function lE(EE, mE, XE) {
+       const uE = EE.indexOf(mE);
+       return uE >= 0 && uE < EE.indexOf(XE) ? XE : mE
+     }
+ 
+ ... (5 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/302.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/302.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a)

#### 1. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4-L16` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/302.js#L4-L6) · [Before (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/302.js#L4-L16)

```diff
-   41873: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       default: () => TR
-     });
-     var rk = jk(76),
-       Yk = jk(2044);
-     const Qk = "newPlayerDeal",
-       wk = 36e5,
-       Tk = [4, 12, 20, 20, 30];
-     const ck = 12 * wk;
- 
-     function yk(kk) {
-       return kk - ck
+   41229: (EE, mE, XE) => {
+     function uE() {
+       return XE(41234)
```

#### 2. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L19-L131` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/302.js#L9-L10) · [Before (L19-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/302.js#L19-L131)

```diff
-     function Uk(kk, Rk, jk) {
-       const rk = yk(jk);
-       return Rk >= rk && Rk < jk && (null === kk.lastShownAt || kk.lastShownAt < rk)
-     }
- 
-     function Ak(kk, Rk) {
-       const {
-         arrival: jk,
-         now: rk,
-         endsAt: Yk,
-         playedOnDevice: Qk
-       } = Rk;
-       return !(rk >= Yk || !Qk) && (!(!Uk(kk, rk, Yk) && 0 !== kk.shownCount && null !== kk.lastShownAt) || "open" === jk && rk - kk.lastShownAt >= (ck = kk.shownCount, Tk[Math.min(Math.max(ck, 1), Tk.length) - 1] * wk));
-       var ck
-     }
-     var Ck = jk(460),
- ... (97 more removed lines; see GitHub link above)
+     function OE() {
+       return XE(41240)
```

#### 3. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L135-L141` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/302.js#L14) · [Before (L135-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/302.js#L135-L141)

```diff
-       let {
-         arm: Rk,
-         children: jk
-       } = kk;
-       return (0, rk.useEffect)((() => {
-         (0, tk.G)(!0)
-       }), []), (0, tk.S)(Rk, "popup"), jk
+       return ["pl", "ru", "tr", "uk", "vi"].includes(EE)
```

#### 4. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L402-L551` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/302.js#L18-L20) · [Before (L402-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/302.js#L402-L551)

```diff
-       c: () => bk
-     });
-     jk(39231);
-     var rk = jk(76),
-       Yk = jk(1383),
-       Qk = jk.n(Yk),
-       wk = jk(1528),
-       Tk = jk(1606),
-       ck = jk(1970),
-       yk = jk(4641),
-       Uk = jk(1867),
-       Ak = jk(4277),
-       Ck = jk(5021),
-       Ek = jk(3228),
-       Gk = jk(1413);
- 
- ... (134 more removed lines; see GitHub link above)
+       f: () => uE,
+       j: () => OE
+     })
```

#### 5. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L553-L682` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/302.js#L22-L23) · [Before (L553-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/302.js#L553-L682)

```diff
-   39233: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       b: () => qk,
-       f: () => Kk
-     });
-     jk(39231);
-     var rk = jk(4712),
-       Yk = jk(1995),
-       Qk = jk(4706),
-       wk = jk(4767),
-       Tk = jk(4827),
-       ck = jk(4742),
-       yk = jk(1528),
-       Uk = jk(1828),
-       Ak = jk(1454),
-       Ck = jk(1970),
- ... (114 more removed lines; see GitHub link above)
+   41234: (EE, mE, XE) => {
+     EE.exports = XE.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
```

#### 6. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L684` → after: `L25-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L25-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/302.js#L25-L27) · [Before (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/302.js#L684)

```diff
-   39231: () => {}
+   41240: (EE, mE, XE) => {
+     EE.exports = XE.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/303.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/303.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a)

#### 1. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/303.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/303.js#L4)

```diff
-   39237: (kk, Rk, jk) => {
+   41325: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/303.js#L6-L12) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/303.js#L6)

```diff
-       e: () => rk
+       c: () => iE,
+       f: () => kE,
+       j: () => YE,
+       l: () => VE,
+       o: () => xE,
+       p: () => nE,
+       s: () => GE
```

#### 3. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8` → after: `L14-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L14-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/303.js#L14-L300) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/303.js#L8)

```diff
-     const rk = 10
+     var uE = XE(939),
+       OE = XE(129),
+       pE = XE(848),
+       lE = XE(992),
+       UE = XE(5960),
+       DE = XE(6865),
+       qE = XE(1244),
+       CE = XE(1676),
+       IE = XE(6873),
+       cE = XE(3109),
+       LE = XE(6887),
+       ME = XE(41332),
+       eE = XE(41334),
+       AE = XE(41340);
+     const PE = 1048576,
+       oE = 1024 * PE,
+ ... (271 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/304.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/304.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc)

#### 1. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/304.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/304.js#L2)

```diff
- export const ids = [303, 304];
+ export const ids = [304];
```

#### 2. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L4` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/304.js#L4-L12) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/304.js#L4)

```diff
-   41822: (kk, Rk, jk) => {
+   43592: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => uE,
+       g: () => OE
+     });
+     const uE = "The world isn't loaded, so no blocks can be seen.",
+       OE = "The world isn't loaded, so nothing in it can be seen."
+   },
+   43540: (EE, mE, XE) => {
```

#### 3. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L8` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/304.js#L16-L17) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/304.js#L8)

```diff
-       f: () => Lk
+       g: () => oE,
+       k: () => AE
```

#### 4. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L10-L38` → after: `L19-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L19-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/304.js#L19-L91) · [Before (L10-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/304.js#L10-L38)

```diff
-     var rk = jk(1383),
-       Yk = jk.n(rk),
-       Qk = jk(4484),
-       wk = jk(38636),
-       Tk = jk(41835),
-       ck = jk(1528),
-       yk = jk(38625),
-       Uk = jk(41826),
-       Ak = jk(1413);
- 
-     function Ck(kk) {
-       let {
-         achievementKey: Rk,
-         unlockedAt: jk
-       } = kk;
-       const {
- ... (13 more removed lines; see GitHub link above)
+     var uE = XE(33),
+       OE = XE(43542),
+       pE = XE(41428),
+       lE = XE(43546),
+       UE = XE(43536),
+       DE = XE(43553),
+       qE = XE(43571);
+ 
+     function CE(EE) {
+       var mE, XE;
+       const uE = (0, pE.f)();
+       return uE ? null === (mE = (0, OE.d)(uE.api, EE[0], EE[1], EE[2])) || void 0 === mE || null === (XE = mE.persisted) || void 0 === XE ? void 0 : XE.shared : void 0
+     }
+ 
+     function IE(EE) {
+       return `${EE[0]},${EE[1]},${EE[2]}`
+ ... (57 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L40-L42` → after: `L93-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L93-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/304.js#L93-L181) · [Before (L40-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/304.js#L40-L42)

```diff
-     }
- 
-     function Ek(kk) {
+     })), (0, qE.g)((() => {
+       cE.clear(), LE = null, ME++
+     })), (0, qE.k)((() => {
+       uE.n.DI("gameConnectionResumed"), null !== LE && (LE = null, ME++, uE.n.DI("chestToggleFromServer", !1, !0))
+     }));
+     const oE = {
+         boardEditRequested: {
+           watch: EE => (0, uE.q)("EditBoard", (mE => {
+             let {
+               pos: XE
+             } = mE;
+             if (null === XE) return void EE(null);
+             const uE = (0, pE.f)(),
+               OE = (0, pE.q)();
+             uE && OE && EE(OE.readBoardToEdit(uE.api, uE.chunks, XE))
+           }))
+ ... (73 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L44-L126` → after: `L183-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L183-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/304.js#L183-L244) · [Before (L44-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/304.js#L44-L126)

```diff
-       let {
-         unlock: jk,
-         onPick: rk
-       } = kk;
-       const {
-         t: Yk
-       } = (0, ck.D)(), Qk = null === jk.achKey ? null : wk.f.getDefinition(jk.achKey);
-       if (null !== jk.achKey && !Qk) return null;
-       const Tk = null !== jk.achKey ? (0, Ak.jsx)(Ck, {
-         achievementKey: jk.achKey,
-         unlockedAt: jk.achUnlockedAt
-       }) : (0, Ak.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: Yk("achievements:secretTitle"),
-         children: (0, Ak.jsx)(Gk, {
-           scope: jk.achScope
- ... (67 more removed lines; see GitHub link above)
+       const mE = null === (EE = (0, pE.f)()) || void 0 === EE ? void 0 : EE.api.localId;
+       return void 0 === mE || mE === uE.fd ? null : String(mE)
+     }
+     const UE = new Set;
+     let DE = null;
+ 
+     function qE() {
+       const EE = (0, pE.f)();
+       if (null === EE) return;
+       let mE = null;
+       for (const uE of UE) try {
+         uE.follow(EE)
+       } catch (XE) {
+         mE ??= {
+           error: XE
+         }
+ ... (46 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L128` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/304.js#L246) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/304.js#L128)

```diff
-       })
+       }
```

#### 8. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L131-L134` → after: `L249-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L249-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/304.js#L249-L251) · [Before (L131-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/304.js#L131-L134)

```diff
-   41810: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       ProfileCardAchievements: () => Ck,
-       default: () => Ak
+   43580: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => qE
```

#### 9. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L136-L184` → after: `L253-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L253-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/304.js#L253-L308) · [Before (L136-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/304.js#L136-L184)

```diff
-     jk(41814);
-     var rk = jk(41436),
-       Yk = jk(1528),
-       Qk = jk(1867),
-       wk = jk(41822),
-       Tk = jk(41826),
-       ck = jk(41837),
-       yk = jk(41845),
-       Uk = jk(1413);
- 
-     function Ak(kk) {
-       let {
-         player: Rk
-       } = kk;
-       const jk = (0, ck.e)((0, ck.b)(Rk));
-       return "loaded" === jk.status && null !== jk.response.achView && (0, yk.p)(jk.response.achView, !1) ? (0, Uk.jsx)(Ck, {
- ... (33 more removed lines; see GitHub link above)
+     var uE = XE(41428),
+       OE = XE(43584),
+       pE = XE(43589);
+ 
+     function lE() {
+       var EE, mE;
+       return null !== (EE = null === (mE = (0, uE.f)()) || void 0 === mE ? void 0 : mE.itemBridgeSources) && void 0 !== EE ? EE : pE.e
+     }
+ 
+     function UE(EE) {
+       return {
+         current: () => lE().states[EE].current(),
+         watch: mE => (0, OE.e)((XE => {
+           const uE = XE.itemBridgeSources.states[EE];
+           return mE(uE.current()), uE.watch(mE)
+         }))
+ ... (40 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L187` → after: `L311-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L311-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/304.js#L311-L562) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/304.js#L187)

```diff
-   41837: (kk, Rk, jk) => {
+   43589: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => DE
+     });
+     var uE = XE(43592),
+       OE = XE(42052);
+ 
+     function pE(EE) {
+       return {
+         current: () => EE,
+         watch: () => () => {}
+       }
+     }
+ 
+     function lE() {}
+     const UE = Object.freeze([0, 0, 0]),
+ ... (236 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L191` → after: `L566-L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L566-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/304.js#L566-L568) · [Before (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/304.js#L191)

```diff
-       e: () => Sk
+       f: () => zE,
+       j: () => HE,
+       l: () => yE
```

#### 12. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L193-L207` → after: `L570-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L570-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/304.js#L570-L621) · [Before (L193-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/304.js#L193-L207)

```diff
-     var rk = jk(76),
-       Yk = jk(2241),
-       Qk = jk.n(Yk),
-       wk = jk(761),
-       Tk = jk(776),
-       ck = jk(2421),
-       yk = jk(2015),
-       Uk = jk(2260),
-       Ak = jk(2253),
-       Ck = jk(1454);
-     const Ek = new(Qk())({
-         ttl: 6e4,
-         max: 100
-       }),
-       Gk = new Set;
+     var uE = XE(43598),
+       OE = XE(441),
+       pE = XE(2656),
+       lE = XE(2669),
+       UE = XE(6334),
+       DE = XE(42057),
+       qE = XE(1817),
+       CE = XE(41428),
+       IE = XE(7710),
+       cE = XE(4218),
+       LE = XE(43536),
+       ME = XE(43540),
+       eE = XE(43580);
+     let AE = null;
+ 
+     function PE(EE) {
+ ... (36 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L210-L220` → after: `L624-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L624-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/304.js#L624-L754) · [Before (L210-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/304.js#L210-L220)

```diff
-       Ek.clear();
-       for (const kk of Gk) kk()
-     }
- 
-     function Dk(kk) {
-       var Rk, jk, rk;
-       return `${null!==(Rk=kk.playerUrlId)&&void 0!==Rk?Rk:""}|${null!==(jk=kk.playerLowerCaseName)&&void 0!==jk?jk:""}|${null!==(rk=kk.achScope)&&void 0!==rk?rk:""}|${!0===kk.achAll}`
-     }
-     const bk = new Set([420, 435]),
-       Bk = new WeakSet;
-     const Ik = 1500;
+       return Boolean(pE.d.get("useInventory") && pE.d.get("useFullInventory"))
+     }
+     let bE = null;
+     const HE = {
+         inventory: function() {
+           const EE = eE.b.states.inventory;
+           let mE = null;
+           const XE = EE => {
+             var XE;
+             return null === EE.chest ? EE : ((null === (XE = mE) || void 0 === XE ? void 0 : XE.from) === EE && mE.chestVersion === (0, ME.c)() || (mE = {
+               from: EE,
+               chestVersion: (0, ME.c)(),
+               view: {
+                 ...EE,
+                 chest: (0, ME.k)(EE.chest)
+               }
+ ... (115 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L223-L319` → after: `L757-L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L757-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/304.js#L757-L777) · [Before (L223-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/304.js#L223-L319)

```diff
-       const jk = Dk(Rk),
-         rk = Ek.get(jk);
-       if ((null === rk || void 0 === rk ? void 0 : rk.userContext) === kk) return rk.response;
-       const Yk = async function(kk, Rk) {
-         try {
-           return await kk()
-         } catch (rk) {
-           var jk;
-           if (!(rk instanceof wk.d) || 429 !== rk.httpCode) throw rk;
-           if (await (0, Tk.F)((0, Uk.j)(Math.max(Ik, null !== (jk = rk.retryAfterMs) && void 0 !== jk ? jk : 0))), !Rk()) throw Bk.add(rk), rk;
-           return kk()
-         }
-       }((() => yk.d.makeSocialApiRequest("/social/get-player-achievements", kk, Rk)), (() => {
-         var kk;
-         return (null === (kk = Ek.get(jk)) || void 0 === kk ? void 0 : kk.response) === Yk
-       })).then((kk => function(kk) {
- ... (81 more removed lines; see GitHub link above)
+       const XE = EE.queries.entityName(mE);
+       if (XE === OE.Oc) return;
+       const lE = EE.memoryData(EE.scratch(), 4 + XE, 4, "entity_name's answer");
+       if (!lE) return;
+       const UE = lE.getUint32(0, !0),
+         DE = pE.decode(new Uint8Array(lE.buffer, lE.byteOffset + 4, XE));
+       return (0, uE.e)(DE, !1, UE === OE._d ? null : UE)
+     }
+ 
+     function DE(EE, mE, XE) {
+       const uE = lE.encode(XE);
+       if (uE.length > OE.Cb) return !1;
+       const pE = EE.memoryView(Uint8Array, EE.scratch(), uE.length, "has_effect's name");
+       return !!pE && (pE.set(uE), 1 === EE.queries.hasEffect(mE, uE.length))
+     }
+ 
+ ... (5 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L322` → after: `L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/304.js#L780) · [Before (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/304.js#L322)

```diff
-   41845: (kk, Rk, jk) => {
+   41392: (EE, mE, XE) => {
```

#### 16. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L326` → after: `L784-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L784-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/304.js#L784-L826) · [Before (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/304.js#L326)

```diff
-       e: () => Ak,
+       h: () => lE,
+       i: () => OE,
+       l: () => UE,
+       m: () => qE
+     });
+     class uE extends Error {
+       constructor() {
+         super(...arguments), this.name = "CoreCorruption"
+       }
+     }
+ 
+     function OE(EE) {
+       return EE instanceof RangeError && /call stack/i.test(EE.message) || EE instanceof Error && "InternalError" === EE.name && /recursion/i.test(EE.message)
+     }
+     const pE = /wasm:\/\/|wasm-function\[|\[wasm code\]/;
+ 
+ ... (27 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L329` → after: `L829-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L829-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/304.js#L829-L832) · [Before (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/304.js#L329)

```diff
-       p: () => Tk
+       m: () => LE,
+       q: () => CE,
+       r: () => IE,
+       u: () => ME
```

#### 18. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L331-L337` → after: `L834-L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L834-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/304.js#L834-L845) · [Before (L331-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/304.js#L331-L337)

```diff
-     var rk = jk(38636),
-       Yk = jk(4490),
-       Qk = jk(4484);
- 
-     function wk(kk) {
-       return kk.achRecent.length > 0 || kk.achSets.some((kk => kk.achUnlocked > 0))
-     }
+     class uE extends Error {
+       constructor(EE) {
+         super(`the join's code did not load: ${EE instanceof Error?EE.message:String(EE)}`, {
+           cause: EE
+         }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === EE || void 0 === EE ? void 0 : EE.request
+       }
+     }
+     let OE = null,
+       pE = null,
+       lE = null;
+     const UE = [];
+     let DE = null;
```

#### 19. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L340-L341` → after: `L848-L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L848-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/304.js#L848-L878) · [Before (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/304.js#L340-L341)

```diff
-       var jk;
-       return Rk || (null !== (jk = kk.achXp) && void 0 !== jk ? jk : 0) > 0 || wk(kk)
+       try {
+         EE(mE)
+       } catch (XE) {
+         console.error("[bloxd-wasm-client] the game chunk's listener failed", XE)
+       }
+     }
+ 
+     function CE() {
+       return DE
+     }
+ 
+     function IE(EE) {
+       null === DE ? UE.push(EE) : qE(EE, DE)
+     }
+ 
+     function cE(EE) {
+ ... (15 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L345-L373` → after: `L882-L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L882-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/304.js#L882-L904) · [Before (L345-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/304.js#L345-L373)

```diff
-       let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rk.f;
-       const wk = [],
-         Tk = [];
-       let ck = 0;
-       for (const rk of kk) {
-         const kk = jk.getDefinition(rk);
-         kk && jk.givesClaimAt(rk, Rk) && (jk.isClaimableIn(rk, []) ? (wk.push(rk), ck += (0, Yk.S)(kk)) : Tk.push((0, Qk.i)(rk).scope))
-       }
-       if (0 === wk.length && 0 === Tk.length) return null;
-       const yk = new Set(Tk);
-       return {
-         keys: wk,
-         xp: ck,
-         inGames: Tk.length,
-         inGameScope: 1 === yk.size ? [...yk][0] : null
-       }
- ... (13 more removed lines; see GitHub link above)
+       pE = {
+         running: EE,
+         shell: mE
+       }
+     }
+ 
+     function eE() {
+       return lE
+     }
+     async function AE(EE) {
+       const mE = pE;
+       if ((null === mE || void 0 === mE ? void 0 : mE.running) !== EE) throw new Error("the core's session has ended");
+       const XE = await cE(mE.shell.audio).catch((EE => {
+         throw new uE(EE)
+       }));
+       if (null !== lE) return lE;
+ ... (7 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L376` → after: `L907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/304.js#L907) · [Before (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/304.js#L376)

```diff
-   41436: (kk, Rk, jk) => {
+   43598: (EE, mE, XE) => {
```

#### 22. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L378-L381` → after: `L909-L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L909-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/304.js#L909-L910) · [Before (L378-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/304.js#L378-L381)

```diff
-       e: () => Yk,
-       f: () => Lk,
-       j: () => Gk,
-       k: () => Ak
+       d: () => pE,
+       h: () => UE
```

#### 23. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L383-L496` → after: `L912-L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L912-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/304.js#L912-L922) · [Before (L383-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/304.js#L383-L496)

```diff
-     var rk = jk(39237);
-     const Yk = !1,
-       Qk = 12e3,
-       wk = 101,
-       Tk = rk.e,
-       ck = (() => {
-         const kk = (Qk / 1e3) ** (1 / (wk - 2)),
-           Rk = 1e3 / Tk,
-           jk = [0, 0];
-         for (let rk = 2; rk <= wk; rk++) jk.push(jk[rk - 1] + Math.round(Rk * kk ** (rk - 2)) * Tk);
-         return jk
-       })();
- 
-     function yk(kk) {
-       return kk < wk ? ck[kk + 1] - ck[kk] : Qk
-     }
- ... (98 more removed lines; see GitHub link above)
+     var uE = XE(460),
+       OE = XE(9778);
+     const pE = new Set(OE.j),
+       lE = new Map;
+ 
+     function UE(EE, mE) {
+       let XE = lE.get(mE);
+       void 0 === XE && (XE = new Map, lE.set(mE, XE));
+       let OE = XE.get(EE);
+       return void 0 === OE && (OE = `${EE}${(0,uE.n)(mE)}`, XE.set(EE, OE)), OE
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/305.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/305.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e)

#### 1. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/305.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/305.js#L2)

```diff
- export const ids = [303, 305];
+ export const ids = [305];
```

#### 2. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/305.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/305.js#L4-L7)

```diff
-   44310: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       GameAchievementsPanel: () => Hk,
-       default: () => Fk
+   41536: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => eE
```

#### 3. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L9-L11` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/305.js#L8-L9) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/305.js#L9-L11)

```diff
-     jk(41814);
-     var rk = jk(76),
-       Yk = jk(1383),
+     var uE = XE(86),
+       OE = XE(1392),
```

#### 4. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L13-L29` → after: `L11-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/305.js#L11-L18) · [Before (L13-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/305.js#L13-L29)

```diff
-       wk = jk(1356),
-       Tk = jk(38636),
-       ck = jk(44335),
-       yk = jk(1528),
-       Uk = jk(44318),
-       Ak = jk(1606),
-       Ck = jk(1970),
-       Ek = jk(1867),
-       Gk = jk(44342),
-       Lk = jk(44364),
-       Dk = (jk(44370), jk(4490)),
-       bk = jk(38625),
-       Bk = jk(44372),
-       Ik = jk(44375),
-       dk = jk(44392),
-       lk = jk(41826),
- ... (1 more removed lines; see GitHub link above)
+       lE = XE(41542),
+       UE = XE(4435),
+       DE = XE(41540),
+       qE = XE(1897),
+       CE = XE(1412);
+     const IE = new Map;
+     const cE = 128;
+     let LE = 0;
```

#### 5. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L33` → after: `L22-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L22-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/305.js#L22-L84) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/305.js#L33)

```diff
-         view: Rk,
+         src: mE,
+         silhouette: XE
+       } = EE;
+       const [OE] = (0, uE.useState)((() => LE++)), [pE, lE] = (0, uE.useState)(!1);
+       if (pE) return null;
+       const UE = `AchievementArtOutline${OE}${XE?"Silhouette":""}`;
+       return (0, CE.jsxs)("svg", {
+         className: "AchievementIconArt",
+         viewBox: "-8 -8 144 144",
+         children: [(0, CE.jsxs)("filter", {
+           id: UE,
+           colorInterpolationFilters: "sRGB",
+           children: [(0, CE.jsx)("feComponentTransfer", {
+             in: XE ? "SourceAlpha" : "SourceGraphic",
+             result: "art",
+             children: (0, CE.jsx)("feFuncA", {
+ ... (47 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L172-L175` → after: `L89-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L89-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/305.js#L89-L110) · [Before (L172-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/305.js#L172-L175)

```diff
-           return null !== (Rk = Tk.f.getAchievementSetsForGame((0, wk.g)(kk, !0))[0]) && void 0 !== Rk ? Rk : null
-         }(jk),
-         Qk = (0, pk.e)(Yk && {
-           achScope: Yk.scope
+           const [XE, OE] = (0, uE.useState)(null);
+           return (0, uE.useEffect)((() => {
+             if (null === EE || IE.has(EE) || !(0, DE.c)(EE)) return;
+             let mE = !0;
+             return (0, DE.g)(EE).then((XE => {
+               null !== XE && (IE.set(EE, XE), mE && OE({
+                 scope: EE,
+                 art: XE
+               }))
+             })), () => {
+               mE = !1
+             }
+           }), [EE]), null === EE ? null : (null === XE || void 0 === XE ? void 0 : XE.scope) === EE ? XE.art : null !== (mE = IE.get(EE)) && void 0 !== mE ? mE : null
+         }(cE ? null : mE),
+         PE = AE && Object.hasOwn(AE, XE) ? AE[XE] : null,
+         oE = cE ? null : function(EE, mE) {
+ ... (6 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L177-L181` → after: `L112-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L112-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/305.js#L112-L238) · [Before (L177-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/305.js#L177-L181)

```diff
-         yk = "loaded" === Qk.status ? Qk.response : null;
-       return Yk && null !== (null === yk || void 0 === yk ? void 0 : yk.achView) && (0, ck.g)(null !== (Rk = null === yk || void 0 === yk ? void 0 : yk.achReleasedScopes) && void 0 !== Rk ? Rk : ck.e.releasedSets, Yk.scope) ? (0, Sk.jsx)(Hk, {
-         set: Yk,
-         response: yk,
-         inEventPanel: rk
+         "aria-hidden": "true",
+         children: [(0, CE.jsxs)("span", {
+           className: "AchievementIconFace",
+           children: [cE && (0, CE.jsx)("span", {
+             className: "AchievementIconSecretMark",
+             children: "?"
+           }), null !== PE && (0, CE.jsx)(ME, {
+             src: PE,
+             silhouette: OE
+           }, PE)]
+         }), OE && LE && (0, CE.jsx)("span", {
+           className: "AchievementIconLockBadge",
+           children: (0, CE.jsx)(qE.d, {
+             name: "lock"
+           })
+         })]
+ ... (111 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L185-L207` → after: `L242-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L242-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/305.js#L242-L302) · [Before (L185-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/305.js#L185-L207)

```diff
-     function Hk(kk) {
-       let {
-         set: Rk,
-         response: jk,
-         inEventPanel: Yk
-       } = kk;
-       const {
-         t: wk,
-         selectedLanguage: Tk
-       } = (0, yk.D)(), [Dk, bk] = (0, rk.useState)(!1), Bk = (0, rk.useMemo)((() => function(kk) {
-         var Rk, jk, rk, Yk, Qk, wk, Tk, yk;
-         return (0, Uk.d)({
-           hasRecord: null !== kk,
-           releasedScopes: null !== (Rk = null === kk || void 0 === kk ? void 0 : kk.achReleasedScopes) && void 0 !== Rk ? Rk : ck.e.releasedSets,
-           scopes: [],
-           rewardScopes: [],
- ... (7 more removed lines; see GitHub link above)
+     function eE(EE, mE, XE, uE) {
+       const OE = null === XE ? [] : [XE];
+       for (const pE of uE) OE.push(IE(EE, mE, pE));
+       return OE
+     }
+ 
+     function AE(EE, mE, XE, uE) {
+       return eE(EE, mE, LE(EE, mE, XE), uE)
+     }
+ 
+     function PE(EE, mE, XE, uE) {
+       return eE(EE, mE, ME(EE, mE, XE), uE)
+     }
+ 
+     function oE(EE, mE, XE, uE, OE) {
+       const pE = AE(EE, mE, XE, uE);
+ ... (45 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L209-L258` → after: `L304-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L304-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/305.js#L304-L339) · [Before (L209-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/305.js#L209-L258)

```diff
-       }(jk)), [jk]), Ik = (0, nk.o)(Bk, Rk), dk = Ik.filter((kk => !kk.hidden)), lk = Ik.filter((kk => kk.hidden)), qk = (0, nk.u)(Bk, Rk), pk = {
-         claims: null,
-         saveShowcase: null,
-         rarities: (0, Gk.d)(),
-         friends: null
-       }, Fk = dk.length > zk || lk.length > 0;
-       return 0 === Ik.length ? null : (0, Sk.jsx)("section", {
-         className: Qk()("GameAchievementsPanel", {
-           InEventPanel: Yk
-         }),
-         children: (0, Sk.jsxs)(Ak.b, {
-           level: 3,
-           size: "medium",
-           surface: "panel",
-           className: "GameAchievementsPanelCard",
-           children: [(0, Sk.jsxs)("div", {
- ... (34 more removed lines; see GitHub link above)
+       })
+     }
+ 
+     function jE(EE, mE) {
+       return new Date(1e3 * mE).toLocaleDateString(EE, {
+         day: "numeric",
+         month: "short",
+         year: "numeric"
+       })
+     }
+ 
+     function zE(EE, mE) {
+       return new Date(mE).toLocaleDateString(EE, {
+         month: "short",
+         year: "numeric",
+         timeZone: "UTC"
+ ... (20 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L262-L266` → after: `L343-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L343-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/305.js#L343-L345) · [Before (L262-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/305.js#L262-L266)

```diff
-   39237: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => rk
-     });
-     const rk = 10
+   41524: (EE, mE, XE) => {
+     const uE = JSON.parse('{"achievements":{"tab":"Achievements","tabShort":"Awards","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}}  … [truncated]
+     (0, XE(1530).c)(uE)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/306.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/306.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2)

#### 1. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/306.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/306.js#L2)

```diff
- export const ids = [303, 306];
+ export const ids = [306];
```

#### 2. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/306.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/306.js#L4)

```diff
-   44702: (kk, Rk, jk) => {
+   41536: (EE, mE, XE) => {
```

#### 3. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/306.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/306.js#L6-L7)

```diff
-       e: () => Lk,
-       f: () => Ek
+       d: () => eE
```

#### 4. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L9-L11` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/306.js#L8-L9) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/306.js#L9-L11)

```diff
-     jk(44370);
-     var rk = jk(76),
-       Yk = jk(1383),
+     var uE = XE(86),
+       OE = XE(1392),
```

#### 5. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L13-L19` → after: `L11-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/306.js#L11-L18) · [Before (L13-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/306.js#L13-L19)

```diff
-       wk = jk(1528),
-       Tk = jk(1606),
-       ck = jk(38625),
-       yk = jk(44364),
-       Uk = jk(41826),
-       Ak = jk(44705),
-       Ck = jk(1413);
+       lE = XE(41542),
+       UE = XE(4435),
+       DE = XE(41540),
+       qE = XE(1897),
+       CE = XE(1412);
+     const IE = new Map;
+     const cE = 128;
+     let LE = 0;
```

#### 6. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L21-L28` → after: `L20-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L20-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/306.js#L20-L75) · [Before (L21-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/306.js#L21-L28)

```diff
-     function Ek() {
-       const {
-         t: kk
-       } = (0, wk.D)();
-       return (0, Ck.jsx)("span", {
-         className: "AchievementUnverifiedBadge",
-         title: kk("achievements:unverifiedHint"),
-         children: kk("achievements:unverified")
+     function ME(EE) {
+       let {
+         src: mE,
+         silhouette: XE
+       } = EE;
+       const [OE] = (0, uE.useState)((() => LE++)), [pE, lE] = (0, uE.useState)(!1);
+       if (pE) return null;
+       const UE = `AchievementArtOutline${OE}${XE?"Silhouette":""}`;
+       return (0, CE.jsxs)("svg", {
+         className: "AchievementIconArt",
+         viewBox: "-8 -8 144 144",
+         children: [(0, CE.jsxs)("filter", {
+           id: UE,
+           colorInterpolationFilters: "sRGB",
+           children: [(0, CE.jsx)("feComponentTransfer", {
+             in: XE ? "SourceAlpha" : "SourceGraphic",
+ ... (40 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L34` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/306.js#L179) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/306.js#L34)

```diff
-         snapshot: Rk
+         achievementKey: mE
```

#### 8. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L36-L295` → after: `L181-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/306.js#L181-L182) · [Before (L36-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/306.js#L36-L295)

```diff
-       const {
-         t: jk,
-         selectedLanguage: rk
-       } = (0, wk.D)(), Yk = rk.code, Tk = (0, Ak.g)(Rk);
-       return (0, Ck.jsxs)("div", {
-         className: "AchievementCreatorGames",
-         children: [(0, Ck.jsx)("p", {
-           className: "AchievementCreatorGamesNotice",
-           children: 0 === Tk.length ? jk("achievements:creatorGamesEmpty") : jk((0, Uk.V)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
-         }), Tk.map((kk => (0, Ck.jsxs)("section", {
-           className: Qk()("AchievementCreatorGame", {
-             Current: kk.current
-           }),
-           children: [(0, Ck.jsxs)("div", {
-             className: "AchievementCreatorGameHeading",
-             children: [(0, Ck.jsx)("span", {
- ... (244 more removed lines; see GitHub link above)
+       const XE = (0, OE.f)(mE);
+       return XE && uE.h.getDefinition(mE) ? (0, UE.jsx)(pE.d, {
```

#### 9. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L298-L305` → after: `L185-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L185-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/306.js#L185-L186) · [Before (L298-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/306.js#L298-L305)

```diff
-         title: wk.title,
-         description: wk.description,
-         difficulty: (0, Ik.C)(wk),
-         claimXp: (0, Ik.S)(wk),
-         reward: Bk.f.getReward(kk),
-         creatorGameName: null,
-         companion: rk
-       } : (console.warn(`No achievement ${kk} to announce`), null)
+         locked: !1
+       }) : null
```

#### 10. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L307-L785` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/306.js#L188) · [Before (L307-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/306.js#L307-L785)

```diff
- 
-     function Xk(kk) {
-       return kk.reduce(((kk, Rk) => Ik.f.indexOf(Rk.difficulty) > Ik.f.indexOf(kk.difficulty) ? Rk : kk))
-     }
- 
-     function xk(kk) {
-       return kk.filter((kk => null !== kk && "" !== kk)).join(" \xb7 ")
-     }
- 
-     function Jk(kk, Rk, jk, rk, Yk, Qk) {
-       const wk = rk.length.toLocaleString(Rk);
-       if ("claimed" === jk.kind) {
-         const Yk = xk((0, zk.P)(kk, Rk, jk.claimed.xp, jk.claimed.rewards)),
-           Qk = "" === Yk ? null : Yk;
-         return 1 === rk.length ? {
-           name: rk[0].title,
- ... (463 more removed lines; see GitHub link above)
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/307.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/307.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a)

#### 1. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L4` → after: `L4-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L4-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/307.js#L4-L738) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/307.js#L4)

```diff
-   39255: (kk, Rk, jk) => {
+   41549: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => CE,
+       d: () => cE,
+       f: () => IE
+     });
+     var uE = XE(4444);
+ 
+     function OE(EE) {
+       return Number.isInteger(EE) && EE > 0 && EE <= uE.p
+     }
+ 
+     function pE(EE, mE, XE, pE) {
+       const DE = (0, uE.mb)(mE);
+       return void 0 === mE.reward || pE && OE(mE.reward) || DE.push(`reward must be an integer 1-${uE.p}, in a set with a reward`), (0, uE.hb)(EE) || DE.push(`id must match ${uE.e} and not be a prototype key`), mE.progress && (Object.hasOwn(XE, mE.progress.counter) || DE.push(`pr … [truncated]
+     }
+ ... (719 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L7-L8` → after: `L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/307.js#L741) · [Before (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/307.js#L7-L8)

```diff
-       h: () => lk,
-       j: () => Ik
+       h: () => DE
```

#### 3. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L10-L33` → after: `L743-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L743-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/307.js#L743-L801) · [Before (L10-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/307.js#L10-L33)

```diff
-     var rk = jk(1383),
-       Yk = jk.n(rk),
-       Qk = jk(2089),
-       wk = jk(745),
-       Tk = jk(4211),
-       ck = jk(1528),
-       yk = jk(2691),
-       Uk = jk(1970),
-       Ak = jk(2782),
-       Ck = jk(3224),
-       Ek = jk(3303),
-       Gk = jk(4688),
-       Lk = jk(4018),
-       Dk = jk(4871),
-       bk = jk(5299),
-       Bk = jk(1413);
- ... (8 more removed lines; see GitHub link above)
+     var uE = XE(4435),
+       OE = XE(4444),
+       pE = XE(41549),
+       lE = XE(41556);
+     class UE {
+       constructor(EE) {
+         this.sets = EE, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
+         const mE = EE.filter((EE => EE.games === OE.A));
+         if (1 !== mE.length) throw new Error(`Expected one global achievement set, got ${mE.length}`);
+         this.globalSet = mE[0];
+         for (const XE of EE) this.add(XE);
+         for (const XE of this.setsByGame.values()) XE.sort(((EE, mE) => EE.games.length - mE.games.length))
+       }
+       add(EE) {
+         if (this.setByScope.has(EE.scope) || (0, uE.e)(EE.scope)) throw new Error(`Achievement set scope ${EE.scope} is taken by another set or reads as a custom game's`);
+         if (this.setByScope.set(EE.scope, EE), EE.games !== OE.A)
+ ... (43 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L35-L37` → after: `L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/307.js#L803) · [Before (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/307.js#L35-L37)

```diff
-         waitingCount: Rk,
-         hasHyperRank: jk,
-         accruing: rk
+         set: mE
```

#### 5. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L39-L587` → after: `L805-L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L805-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/307.js#L805-L807) · [Before (L39-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/307.js#L39-L587)

```diff
-       const {
-         t: yk
-       } = (0, ck.D)(), Ck = Ik(jk, rk), Lk = rk && (0, Qk.d)(wk.g.id, Date.now()), Dk = (0, bk.e)(Ck && Lk);
-       if (!Ck) return null;
-       const dk = () => {
-           (0, Gk.b)({
-             productId: Tk.q.id,
-             start: "ask",
-             source: "seasonPassGift"
-           })
-         },
-         Sk = Yk()("SeasonPassHyperUpsell", {
-           SeasonPassHyperUpsellWithTierGift: Dk
-         });
-       return jk ? (0, Bk.jsxs)("div", {
-         className: Sk,
- ... (533 more removed lines; see GitHub link above)
+       return mE
+     })).sort(((EE, mE) => Number(mE.games === OE.A) - Number(EE.games === OE.A) || (EE.scope < mE.scope ? -1 : EE.scope > mE.scope ? 1 : 0))))
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/308.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/308.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e)

#### 1. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4-L7` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/308.js#L4-L9) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/308.js#L4-L7)

```diff
-   39361: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => Yk,
-       g: () => Qk
+   41578: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       getPlayerAchievementsRequest: () => yE,
+       invalidatePlayerAchievements: () => eE,
+       prefetchPlayerAchievements: () => bE,
+       usePlayerAchievements: () => HE
```

#### 2. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L9` → after: `L11-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L11-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/308.js#L11-L25) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/308.js#L9)

```diff
-     var rk = jk(6282);
+     var uE = XE(86),
+       OE = XE(2246),
+       pE = XE.n(OE),
+       lE = XE(739),
+       UE = XE(756),
+       DE = XE(2433),
+       qE = XE(2032),
+       CE = XE(2266),
+       IE = XE(2260),
+       cE = XE(1441);
+     const LE = new(pE())({
+         ttl: 6e4,
+         max: 100
+       }),
+       ME = new Set;
```

#### 3. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L12-L22` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/308.js#L28-L29) · [Before (L12-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/308.js#L12-L22)

```diff
-       if ("undefined" === typeof BroadcastChannel) return null;
-       const kk = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
-       try {
-         const Rk = new BroadcastChannel(rk.l);
-         Rk.postMessage({
-           stored: kk
-         }), Rk.close()
-       } catch {
-         return null
-       }
-       return kk
+       LE.clear();
+       for (const EE of ME) EE()
```

#### 4. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L26-L27` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/308.js#L33-L34) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/308.js#L26-L27)

```diff
-       const Rk = "object" === typeof kk && null !== kk ? kk.stored : null;
-       return "string" === typeof Rk ? Rk : null
+       var mE, XE, uE;
+       return `${null!==(mE=EE.playerUrlId)&&void 0!==mE?mE:""}|${null!==(XE=EE.playerLowerCaseName)&&void 0!==XE?XE:""}|${null!==(uE=EE.achScope)&&void 0!==uE?uE:""}|${!0===EE.achAll}`
```

#### 5. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L29-L47` → after: `L36-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L36-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/308.js#L36-L72) · [Before (L29-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/308.js#L29-L47)

```diff
-   },
-   39354: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       b: () => wk,
-       d: () => Yk,
-       g: () => Qk
-     });
-     var rk = jk(6282);
-     async function Yk(kk, Rk, jk) {
-       let Yk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
-       const Qk = wk(await kk.getItem(rk.f, Rk));
-       if (null === Qk || Yk()) return null;
-       const Tk = await kk.getItem(rk.h, Rk);
-       return Yk() ? null : (await async function(kk) {
-         await Promise.all([kk.removeItem(rk.f), kk.removeItem(rk.h)])
-       }(kk).catch(jk), {
- ... (3 more removed lines; see GitHub link above)
+     const PE = new Set([420, 435]),
+       oE = new WeakSet;
+     const JE = 1500;
+ 
+     function TE(EE, mE) {
+       const XE = AE(mE),
+         uE = LE.get(XE);
+       if ((null === uE || void 0 === uE ? void 0 : uE.userContext) === EE) return uE.response;
+       const OE = async function(EE, mE) {
+         try {
+           return await EE()
+         } catch (uE) {
+           var XE;
+           if (!(uE instanceof lE.d) || 429 !== uE.httpCode) throw uE;
+           if (await (0, UE.N)((0, CE.j)(Math.max(JE, null !== (XE = uE.retryAfterMs) && void 0 !== XE ? XE : 0))), !mE()) throw oE.add(uE), uE;
+           return EE()
+ ... (21 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L51-L53` → after: `L76-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L76-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/308.js#L76-L84) · [Before (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/308.js#L51-L53)

```diff
-       return (0, rk.t)() ? Promise.resolve(null) : Yk(kk, !1, (kk => {
-         console.error("Error removing temporary texture pack: ", kk)
-       }), rk.t)
+       return EE.urlId ? {
+         playerUrlId: EE.urlId
+       } : {
+         playerLowerCaseName: EE.name.toLowerCase()
+       }
+     }
+ 
+     function bE(EE, mE) {
+       TE(EE, yE(mE))
```

#### 7. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L57-L107` → after: `L88-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L88-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/308.js#L88-L112) · [Before (L57-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/308.js#L57-L107)

```diff
-       if ("object" !== typeof kk || null === kk) return null;
-       const Rk = kk.metaData;
-       return "object" !== typeof Rk || null === Rk || "string" !== typeof Rk.id ? null : kk
-     }
-   },
-   56339: (kk, Rk, jk) => {
-     function rk(kk) {
-       return null === kk.gameSource ? "player" : "customGame"
-     }
-     jk.d(Rk, {
-       c: () => Qk,
-       g: () => Lk,
-       j: () => Gk,
-       n: () => rk
-     });
-     const Yk = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;
- ... (35 more removed lines; see GitHub link above)
+       const {
+         userContext: mE,
+         isUserContextUpdating: XE
+       } = (0, cE.d)(), OE = null === EE || void 0 === EE ? void 0 : EE.playerUrlId, pE = null === EE || void 0 === EE ? void 0 : EE.playerLowerCaseName, lE = null === EE || void 0 === EE ? void 0 : EE.achScope, UE = null === EE || void 0 === EE ? void 0 : EE.achAll, DE = EE && AE … [truncated]
+         key: null,
+         userContext: null,
+         state: {
+           status: "loading"
+         }
+       }), [IE, LE] = (0, uE.useState)(0);
+       return (0, uE.useEffect)((() => {
+         const EE = () => {
+           LE((EE => EE + 1))
+         };
+         return ME.add(EE), () => {
+           ME.delete(EE)
+ ... (9 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L109-L135` → after: `L114-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L114-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/308.js#L114-L137) · [Before (L109-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/308.js#L109-L135)

```diff
-         }(null !== (Rk = null !== (jk = null !== (rk = null === Yk || void 0 === Yk ? void 0 : Yk.doubleQuoted) && void 0 !== rk ? rk : null === Yk || void 0 === Yk ? void 0 : Yk.singleQuoted) && void 0 !== jk ? jk : null === Yk || void 0 === Yk ? void 0 : Yk.unquoted) && void 0  … [truncated]
-       }))
-     }
- 
-     function Gk(kk) {
-       var Rk, jk, rk, Yk, Tk, ck, yk;
-       const Uk = [...Object.values(null !== (Rk = kk.textureOverrides) && void 0 !== Rk ? Rk : {}), ...Object.values(null !== (jk = kk.modelOverrides) && void 0 !== jk ? jk : {})],
-         Ak = [...Object.values(null !== (rk = null === (Yk = kk.customCss) || void 0 === Yk ? void 0 : Yk.fontFaces) && void 0 !== rk ? rk : {}), ...Object.values(null !== (Tk = null === (ck = kk.customCss) || void 0 === ck ? void 0 : ck.classStyles) && void 0 !== Tk ? Tk : {})]. … [truncated]
-       return !Uk.every(Qk) || !Object.values(null !== (yk = kk.skyBoxes) && void 0 !== yk ? yk : {}).every(wk) || Ak.some((kk => "string" === typeof kk && Ek(kk)))
-     }
- 
-     function Lk(kk, Rk) {
-       if (null === kk || "player" === Rk || !Gk(kk)) return kk;
-       const jk = {
-         ...kk
-       };
- ... (11 more removed lines; see GitHub link above)
+         })), TE(mE, {
+           playerUrlId: OE,
+           playerLowerCaseName: pE,
+           achScope: lE,
+           achAll: UE
+         }).then((XE => {
+           EE && CE({
+             key: DE,
+             userContext: mE,
+             state: {
+               status: "loaded",
+               response: XE
+             }
+           })
+         })).catch((XE => {
+           console.error("Failed to load player achievements", XE), EE && CE({
+ ... (8 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L137-L155` → after: `L139-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/308.js#L139-L140) · [Before (L137-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/308.js#L137-L155)

```diff
-       }(kk.customCss)), jk
-     }
- 
-     function Dk(kk) {
-       return "object" === typeof kk && null !== kk && !Array.isArray(kk)
-     }
- 
-     function bk(kk, Rk, jk) {
-       const rk = Object.entries(Dk(kk) ? kk : {}),
-         Yk = rk.filter((kk => {
-           let [, jk] = kk;
-           return !Rk(jk)
-         }));
-       if (Yk.length > 0) {
-         const kk = Yk.map((kk => {
-           let [Rk] = kk;
- ... (3 more removed lines; see GitHub link above)
+       }), [DE, XE, mE, IE]), qE.key === DE ? qE.state : {
+         status: "loading"
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/309.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/309.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868)

#### 1. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/309.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/309.js#L2)

```diff
- export const ids = [309];
+ export const ids = [308, 309];
```

#### 2. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L4-L9` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/309.js#L4-L7) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/309.js#L4-L9)

```diff
-   39368: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       packDisplayName: () => Lk,
-       packModelMessage: () => Dk,
-       packModelSummary: () => Bk,
-       refusedPackModels: () => bk
+   44011: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => DE,
+       g: () => UE
```

#### 3. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L11-L21` → after: `L9-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L9-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/309.js#L9-L151) · [Before (L11-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/309.js#L11-L21)

```diff
-     var rk = jk(6221),
-       Yk = jk(6226);
-     const Qk = "DRACO",
-       wk = 0,
-       Tk = 1,
-       ck = 0,
-       yk = 1,
-       Uk = 32768;
- 
-     function Ak(kk) {
-       const Rk = new DataView(kk.buffer, kk.byteOffset, kk.byteLength);
+     var uE = XE(4444),
+       OE = XE(1530),
+       pE = XE(41565),
+       lE = XE(1412);
+ 
+     function UE(EE) {
+       return `AchievementDifficulty-${EE}`
+     }
+ 
+     function DE(EE) {
+       let {
+         difficulty: mE,
+         labelShown: XE = !0
+       } = EE;
+       const {
+         t: DE
+ ... (127 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L23-L38` → after: `L153-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L153-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/309.js#L153-L201) · [Before (L23-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/309.js#L23-L38)

```diff
-       const rk = () => {
-           if (jk >= kk.byteLength) throw new RangeError("past the stream");
-           return kk[jk++]
-         },
-         Yk = () => {
-           if (jk + 4 > kk.byteLength) throw new RangeError("past the stream");
-           const rk = Rk.getUint32(jk, !0);
-           return jk += 4, rk
-         },
-         Ak = () => {
-           let kk = 0;
-           for (let Rk = 0; Rk < 35; Rk += 7) {
-             const jk = rk();
-             if (kk += (127 & jk) * 2 ** Rk, 0 === (128 & jk)) return kk
-           }
-           throw new RangeError("varint too long")
+       for (const OE of XE) uE += OE.xp;
+       return {
+         keys: mE.map((EE => EE.key)),
+         xp: uE,
+         rewards: (0, OE.g)(XE.map((EE => EE.reward))),
+         here: mE.length > 0
+       }
+     }
+ 
+     function DE(EE) {
+       let mE = null;
+       for (const XE of EE.toClaim) XE.claimableHere && (null === mE || XE.unlockedAt > mE) && (mE = XE.unlockedAt);
+       return mE
+     }
+ 
+     function qE(EE, mE) {
+ ... (33 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L40-L93` → after: `L203-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L203-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/309.js#L203-L563) · [Before (L40-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/309.js#L40-L93)

```diff
-       try {
-         for (let kk = 0; kk < Qk.length; kk++)
-           if (rk() !== Qk.charCodeAt(kk)) return null;
-         const Rk = rk(),
-           Ck = rk(),
-           Ek = rk(),
-           Gk = rk(),
-           Lk = rk() | rk() << 8;
-         if (2 !== Rk) return null;
-         0 !== (Lk & Uk) && function(kk, Rk, jk) {
-           const rk = () => {
-               Rk(jk())
-             },
-             Yk = () => {
-               let jk = 1,
-                 Yk = !0;
- ... (38 more removed lines; see GitHub link above)
+       return EE.shown.sets.filter((EE => CE(EE, mE))).sort(((EE, mE) => OE(EE) - OE(mE)))
+     }
+ 
+     function LE(EE, mE) {
+       return EE.tiers.some((EE => EE.key === mE))
+     }
+ 
+     function ME(EE, mE) {
+       var XE;
+       return null !== (XE = EE.tiers.find((EE => EE.key === mE))) && void 0 !== XE ? XE : EE.face
+     }
+ 
+     function eE(EE, mE) {
+       return EE.tiers.filter((EE => EE !== mE))
+     }
+ 
+ ... (345 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L99-L100` → after: `L569-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L569-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/309.js#L569-L604) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/309.js#L99-L100)

```diff
-       if (null === (rk = null === (Yk = kk.extensionsUsed) || void 0 === Yk ? void 0 : Yk.includes("KHR_draco_mesh_compression")) || void 0 === rk || !rk) return null;
-       for (const Lk of null !== (Qk = kk.meshes) && void 0 !== Qk ? Qk : []) {
+       const qE = (0, uE.j)();
+       for (const uE of mE.achUnlocked) qE[uE] = 0;
+       return {
+         hasRecord: !0,
+         releasedScopes: XE,
+         shown: (0, UE.b)(lE.h, XE).shown,
+         scopes: [],
+         rewardScopes: [],
+         unlocks: qE,
+         claims: qE,
+         counters: (0, uE.j)(),
+         xp: null !== (OE = EE.achXp) && void 0 !== OE ? OE : 0,
+         level: (0, DE.p)(null !== (pE = EE.achXp) && void 0 !== pE ? pE : 0),
+         unclaimed: [],
+         claimable: [],
+         showcase: EE.achShowcase,
+ ... (20 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L102-L146` → after: `L606-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L606-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/309.js#L606-L789) · [Before (L102-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/309.js#L102-L146)

```diff
-         for (const rk of Lk.primitives) {
-           var wk, Tk, ck, yk, Uk, Ck;
-           const Yk = null === (wk = rk.extensions) || void 0 === wk ? void 0 : wk.KHR_draco_mesh_compression;
-           if ("object" !== typeof Yk || null === Yk) continue;
-           const Qk = null === (Tk = kk.bufferViews) || void 0 === Tk ? void 0 : Tk[Yk.bufferView];
-           if (null === Rk || void 0 === Qk) return Ek;
-           const Lk = null !== (ck = Qk.byteOffset) && void 0 !== ck ? ck : 0,
-             Dk = Ak(Rk.subarray(Lk, Lk + Qk.byteLength));
-           if (null === Dk && !jk) continue;
-           const bk = null !== (yk = kk.accessors) && void 0 !== yk ? yk : [],
-             Bk = null === (Uk = bk[rk.attributes.POSITION]) || void 0 === Uk ? void 0 : Uk.count,
-             Ik = void 0 === rk.indices ? 0 : null === (Ck = bk[rk.indices]) || void 0 === Ck ? void 0 : Ck.count;
-           if (null === Dk || void 0 === Bk || void 0 === Ik || 3 * Dk.faces !== Ik || Dk.vertices > Bk) return Ek;
-           if (jk && Dk.minor < 2) return Gk
-         }
-       }
- ... (29 more removed lines; see GitHub link above)
+         if (uE.hint) mE.set(uE.hint, (null !== (XE = mE.get(uE.hint)) && void 0 !== XE ? XE : 0) + 1)
+       }
+       return [...mE]
+     }
+ 
+     function PE(EE, mE) {
+       const XE = (0, pE.f)(mE),
+         uE = XE && EE.shown.getAchievementSet(XE.scope);
+       return uE && Object.hasOwn(uE.achievements, XE.name) ? LE(EE, uE, XE.name) : null
+     }
+ 
+     function oE(EE, mE) {
+       return (0, qE.g)(mE) || Object.hasOwn(EE.unlocks, mE)
+     }
+ 
+     function JE(EE, mE) {
+ ... (168 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L148-L163` → after: `L791-L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L791-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/309.js#L791-L839) · [Before (L148-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/309.js#L148-L163)

```diff
-         } catch {
-           Rk = "is not a binary glTF 2.0 file"
-         } else Rk = "loads data from outside the file";
-         Rk && (wk[Tk] = Rk, jk && console.warn(Dk(kk, Tk, Rk)))
-       }
-       return wk
-     }
- 
-     function Bk(kk, Rk) {
-       const jk = Object.keys(Rk);
-       if (0 === jk.length) return null;
-       if (1 === jk.length) return Dk(kk, jk[0], Rk[jk[0]]);
-       const rk = jk.map((kk => `"${kk}" ${Rk[kk]}`)).join("; ");
-       return `Texture pack "${kk}": ${jk.length} models were not loaded (${rk}). The default models are used instead.`
-     }
-   }
+         })), TE(mE, {
+           playerUrlId: OE,
+           playerLowerCaseName: pE,
+           achScope: lE,
+           achAll: UE
+         }).then((XE => {
+           EE && CE({
+             key: DE,
+             userContext: mE,
+             state: {
+               status: "loaded",
+               response: XE
+             }
+           })
+         })).catch((XE => {
+           console.error("Failed to load player achievements", XE), EE && CE({
+ ... (33 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/310.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/310.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d)

#### 1. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L5-L6696` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/310.js#L4) · [Before (L5-L6696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/310.js#L5-L6696)

```diff
-   42637: (kk, Rk, jk) => {
-     function rk() {
-       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
-     }
- 
-     function Yk(kk) {
-       return kk instanceof Uint8Array && (!rk() || !Buffer.isBuffer(kk))
-     }
- 
-     function Qk(kk) {
-       return kk instanceof ArrayBuffer
-     }
- 
-     function wk(kk) {
-       return !!rk() && Buffer.isBuffer(kk)
-     }
- ... (6676 more removed lines; see GitHub link above)
+   41596: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L6702` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/310.js#L10) · [Before (L6702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/310.js#L6702)

```diff
-       l: () => lk
+       i: () => JE
```

#### 3. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L6704-L6775` → after: `L12-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L12-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/310.js#L12-L14) · [Before (L6704-L6775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/310.js#L6704-L6775)

```diff
-     var rk = jk(42794),
-       Yk = jk(42833),
-       Qk = function(kk, Rk, jk) {
-         if (null !== Rk && void 0 !== Rk) {
-           if ("object" !== typeof Rk && "function" !== typeof Rk) throw new TypeError("Object expected.");
-           var rk, Yk;
-           if (jk) {
-             if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
-             rk = Rk[Symbol.asyncDispose]
-           }
-           if (void 0 === rk) {
-             if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
-             rk = Rk[Symbol.dispose], jk && (Yk = rk)
-           }
-           if ("function" !== typeof rk) throw new TypeError("Object not disposable.");
-           Yk && (rk = function() {
- ... (56 more removed lines; see GitHub link above)
+     var uE = XE(765),
+       OE = XE(2401),
+       pE = XE(7849);
```

#### 4. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L6799-L7032` → after: `L17-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L17-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/310.js#L17-L28) · [Before (L6799-L7032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/310.js#L6799-L7032)

```diff
-         if (this._closed = !1, kk instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && kk instanceof SharedArrayBuffer || ArrayBuffer.isView(kk)) {
-           if (!Rk || "object" !== typeof Rk) throw new TypeError("init must be an object.");
-           if (void 0 === Rk.format || !Ck.has(Rk.format)) throw new TypeError("init.format must be one of: " + Ak.join(", "));
-           if (!Number.isInteger(Rk.codedWidth) || Rk.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
-           if (!Number.isInteger(Rk.codedHeight) || Rk.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
-           if (void 0 !== Rk.rotation && ![0, 90, 180, 270].includes(Rk.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
-           if (void 0 !== Rk.flip && "boolean" !== typeof Rk.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
-           if (!Number.isFinite(Rk.timestamp)) throw new TypeError("init.timestamp must be a number.");
-           if (void 0 !== Rk.duration && (!Number.isFinite(Rk.duration) || Rk.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
-           if (void 0 !== Rk.layout) {
-             if (!Array.isArray(Rk.layout)) throw new TypeError("init.layout, when provided, must be an array.");
-             for (const kk of Rk.layout) {
-               if (!kk || "object" !== typeof kk || Array.isArray(kk)) throw new TypeError("Each entry in init.layout must be an object.");
-               if (!Number.isInteger(kk.offset) || kk.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
-               if (!Number.isInteger(kk.stride) || kk.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
-             }
- ... (218 more removed lines; see GitHub link above)
+         this.width = EE, this.capacity = mE, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(EE * mE)
+       }
+       push(EE) {
+         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const XE = this.data,
+           uE = this.next * this.width;
+         for (let OE = 0; OE < this.width; OE++) XE[uE + OE] = EE[mE + OE];
+         this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
+       }
+       rows() {
+         let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
```

#### 5. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L7034-L7066` → after: `L30-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L30-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/310.js#L30-L33) · [Before (L7034-L7066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/310.js#L7034-L7066)

```diff
-           Ak = Tk.length;
-         for (let rk = 0; rk < Ak; rk++) {
-           const kk = jk.computedLayouts[rk],
-             Rk = ck[rk].stride,
-             Qk = ck[rk].data;
-           let wk = kk.sourceTop * Rk;
-           wk += kk.sourceLeftBytes;
-           let Tk = kk.destinationOffset;
-           const Uk = kk.sourceWidthBytes,
-             Ak = {
-               offset: Tk,
-               stride: kk.destinationStride
-             };
-           for (let jk = 0; jk < kk.sourceHeight; jk++) {
-             if (wk + Uk > Qk.byteLength) throw new Error("Source buffer OOB read.");
-             if (Tk + Uk > Yk.byteLength) throw new Error("Destination buffer OOB write.");
- ... (17 more removed lines; see GitHub link above)
+           uE = (this.next - this.size + this.capacity) % this.capacity;
+         for (let OE = 0; OE < this.size; OE++) {
+           const pE = (uE + OE) % this.capacity * this.width;
+           this.data[pE + EE] >= mE && XE.push(Array.from(this.data.subarray(pE, pE + this.width)))
```

#### 6. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L7070-L7361` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/310.js#L37-L38) · [Before (L7070-L7361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/310.js#L7070-L7361)

```diff
-       toVideoFrame() {
-         if (this._closed) throw new Error("VideoSample is closed.");
-         if ((0, rk.O)(null !== this._data), this._data instanceof Uk) {
-           if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
-           const kk = this._data.getDataPlanes();
-           if ((0, rk.cc)(kk)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
-           const Rk = kk.reduce(((kk, Rk) => kk + Rk.data.byteLength), 0),
-             jk = new Uint8Array(Rk);
-           let Yk = 0;
-           const Qk = [];
-           for (const rk of kk) jk.set(rk.data, Yk), Qk.push(Yk), Yk += rk.data.byteLength;
-           return new VideoFrame(jk, {
-             format: this.format,
-             layout: kk.map(((kk, Rk) => ({
-               offset: Qk[Rk],
-               stride: kk.stride
- ... (276 more removed lines; see GitHub link above)
+       lines() {
+         return this.rows().map((EE => EE.join(",")))
```

#### 7. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L7364-L7535` → after: `L41-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L41-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/310.js#L41-L47) · [Before (L7364-L7535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/310.js#L7364-L7535)

```diff
-     const Ik = kk => "undefined" !== typeof VideoFrame && kk instanceof VideoFrame,
-       dk = (kk, Rk, jk) => {
-         const Yk = Math.min(kk.left, Rk),
-           Qk = Math.min(kk.top, jk),
-           wk = Math.min(kk.width, Rk - Yk),
-           Tk = Math.min(kk.height, jk - Qk);
-         return (0, rk.O)(wk >= 0), (0, rk.O)(Tk >= 0), {
-           left: Yk,
-           top: Qk,
-           width: wk,
-           height: Tk
-         }
-       },
-       lk = (kk, Rk) => {
-         if (!kk || "object" !== typeof kk) throw new TypeError(Rk + "crop, when provided, must be an object.");
-         if (!Number.isInteger(kk.left) || kk.left < 0) throw new TypeError(Rk + "crop.left must be a non-negative integer.");
- ... (156 more removed lines; see GitHub link above)
+     const UE = 16,
+       DE = {
+         idle: 0,
+         II: 1,
+         BmE: 2,
+         fmE: 3,
+         jL: 4
```

#### 8. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L7537-L7574` → after: `L49-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L49-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/310.js#L49-L53) · [Before (L7537-L7574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/310.js#L7537-L7574)

```diff
-       zk = (kk, Rk, jk) => {
-         const rk = nk(Rk),
-           Yk = rk.length;
-         if (void 0 !== jk && jk.length !== Yk) throw new TypeError(`Layout must have ${Yk} planes.`);
-         let Qk = 0;
-         const wk = [],
-           Tk = [];
-         for (let ck = 0; ck < Yk; ck++) {
-           const Rk = rk[ck],
-             Yk = Rk.sampleBytes,
-             yk = Rk.widthDivisor,
-             Uk = Rk.heightDivisor,
-             Ak = {
-               destinationOffset: 0,
-               destinationStride: 0,
-               sourceTop: 0,
- ... (22 more removed lines; see GitHub link above)
+       qE = {
+         none: 0,
+         skipped: 1,
+         paced: 2,
+         drawn: 3
```

#### 9. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L7576` → after: `L55-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L55-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/310.js#L55-L78) · [Before (L7576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/310.js#L7576)

```diff
-       Fk = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
+       CE = {
+         lockGained: 1,
+         lockLost: 2,
+         lockError: 3,
+         visible: 4,
+         hidden: 5,
+         focus: 6,
+         blur: 7,
+         jsClient: 8,
+         wasmClient: 9,
+         droppedCopies: 10,
+         stepsLost: 11,
+         cameraSetsLost: 12
+       },
+       IE = 12e3,
+       cE = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
+ ... (8 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L7579` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/310.js#L81) · [Before (L7579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/310.js#L7579)

```diff
-         this._referenceCount = 0
+         this.steps = new lE(UE, IE), this.events = new lE(LE.length, IE), this.frames = new lE(ME.length, IE), this.cameraSets = new lE(pE.w, 256), this.changes = new lE(AE.length, 256)
```

#### 11. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L7582-L7805` → after: `L84-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/310.js#L84-L86) · [Before (L7582-L7805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/310.js#L7582-L7805)

```diff
-     class Zk {
-       get microsecondTimestamp() {
-         return Math.trunc(rk.x * this.timestamp)
-       }
-       get microsecondDuration() {
-         return Math.trunc(rk.x * this.duration)
-       }
-       constructor(kk) {
-         if (this._closed = !1, Nk(kk)) {
-           if (null === kk.format) throw new TypeError("AudioData with null format is not supported.");
-           this._data = kk, this.format = kk.format, this.sampleRate = kk.sampleRate, this.numberOfFrames = kk.numberOfFrames, this.numberOfChannels = kk.numberOfChannels, this.timestamp = kk.timestamp / 1e6, this.duration = kk.numberOfFrames / kk.sampleRate
-         } else if (kk instanceof Hk) {
-           if (this._data = kk, kk._referenceCount++, this.format = kk.getFormat(), !Fk.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
-           if (this.sampleRate = kk.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
-           if (this.numberOfFrames = kk.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
-           if (this.numberOfChannels = kk.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
- ... (208 more removed lines; see GitHub link above)
+     const JE = new class {
+       constructor() {
+         this.rings = null, this.sample = new Float64Array(LE.length), this.startedClient = null, this.startedAtMs = 0
```

#### 12. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L7807-L7842` → after: `L88-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/310.js#L88-L89) · [Before (L7807-L7842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/310.js#L7807-L7842)

```diff
-       _createAudioDataFromData() {
-         if (Xk(this.format)) {
-           const kk = this.allocationSize({
-               planeIndex: 0,
-               format: this.format
-             }),
-             Rk = new ArrayBuffer(kk * this.numberOfChannels);
-           for (let jk = 0; jk < this.numberOfChannels; jk++) this.copyTo(new Uint8Array(Rk, jk * kk, kk), {
-             planeIndex: jk,
-             format: this.format
-           });
-           return new AudioData({
-             format: this.format,
-             sampleRate: this.sampleRate,
-             numberOfFrames: this.numberOfFrames,
-             numberOfChannels: this.numberOfChannels,
- ... (20 more removed lines; see GitHub link above)
+       get client() {
+         return this.startedClient
```

#### 13. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L7844-L7859` → after: `L91-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/310.js#L91-L92) · [Before (L7844-L7859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/310.js#L7844-L7859)

```diff
-       toAudioBuffer() {
-         if (this._closed) throw new Error("AudioSample is closed.");
-         const kk = new AudioBuffer({
-             numberOfChannels: this.numberOfChannels,
-             length: this.numberOfFrames,
-             sampleRate: this.sampleRate
-           }),
-           Rk = new Float32Array(this.allocationSize({
-             planeIndex: 0,
-             format: "f32-planar"
-           }) / 4);
-         for (let jk = 0; jk < this.numberOfChannels; jk++) this.copyTo(Rk, {
-           planeIndex: jk,
-           format: "f32-planar"
-         }), kk.copyToChannel(Rk, jk);
-         return kk
+       start(EE, mE) {
+         this.startedClient = EE, this.startedAtMs = performance.now(), null !== this.rings ? this.change(PE(EE)) : mE && this.allocate()
```

#### 14. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L7861-L7865` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/310.js#L94-L95) · [Before (L7861-L7865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/310.js#L7861-L7865)

```diff
-       setTimestamp(kk) {
-         if (!Number.isFinite(kk)) throw new TypeError("newTimestamp must be a number.");
-         this.timestamp = kk
-       } [Symbol.dispose]() {
-         this.close()
+       lockGained() {
+         this.allocate(), this.change(CE.lockGained)
```

#### 15. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L7867-L7887` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/310.js#L97-L98) · [Before (L7867-L7887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/310.js#L7867-L7887)

```diff
-       static * _fromAudioBuffer(kk, Rk) {
-         if (!(kk instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
-         const jk = kk.numberOfChannels,
-           rk = kk.sampleRate,
-           Yk = kk.length,
-           Qk = Math.floor(24e4 / jk);
-         let wk = 0,
-           Tk = Yk;
-         for (; Tk > 0;) {
-           const Yk = Math.min(Qk, Tk),
-             ck = new Float32Array(jk * Yk);
-           for (let Rk = 0; Rk < jk; Rk++) kk.copyFromChannel(ck.subarray(Rk * Yk, (Rk + 1) * Yk), Rk, wk);
-           yield new Zk({
-             format: "f32-planar",
-             sampleRate: rk,
-             numberOfFrames: Yk,
- ... (5 more removed lines; see GitHub link above)
+       allocate() {
+         null === this.rings && (this.rings = new oE, null !== this.startedClient && this.changeAt(this.startedAtMs, PE(this.startedClient), 1))
```

#### 16. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L7889-L7912` → after: `L100-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L100-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/310.js#L100-L102) · [Before (L7889-L7912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/310.js#L7889-L7912)

```diff
-       static fromAudioBuffer(kk, Rk) {
-         if (!(kk instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
-         const jk = kk.numberOfChannels,
-           rk = kk.sampleRate,
-           Yk = kk.length,
-           Qk = Math.floor(24e4 / jk);
-         let wk = 0,
-           Tk = Yk;
-         const ck = [];
-         for (; Tk > 0;) {
-           const Yk = Math.min(Qk, Tk),
-             yk = new Float32Array(jk * Yk);
-           for (let Rk = 0; Rk < jk; Rk++) kk.copyFromChannel(yk.subarray(Rk * Yk, (Rk + 1) * Yk), Rk, wk);
-           const Uk = new Zk({
-             format: "f32-planar",
-             sampleRate: rk,
- ... (8 more removed lines; see GitHub link above)
+       step(EE, mE) {
+         var XE;
+         EE[mE + 6] !== DE.jL && (null === (XE = this.rings) || void 0 === XE || XE.steps.push(EE, mE))
```

#### 17. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L7914-L8048` → after: `L104-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L104-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/310.js#L104-L146) · [Before (L7914-L8048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/310.js#L7914-L8048)

```diff
-     }
-     const tk = kk => {
-         switch (kk) {
-           case "u8":
-           case "u8-planar":
-             return 1;
-           case "s16":
-           case "s16-planar":
-             return 2;
-           case "s32":
-           case "s32-planar":
-           case "f32":
-           case "f32-planar":
-             return 4;
-           default:
-             throw new Error("Unknown AudioSampleFormat")
- ... (119 more removed lines; see GitHub link above)
+       cameraSet(EE, mE) {
+         var XE;
+         null === (XE = this.rings) || void 0 === XE || XE.cameraSets.push(EE, mE)
+       }
+       mouseMove(EE, mE) {
+         const XE = this.rings;
+         if (null === XE) return;
+         const uE = this.sample;
+         uE[0] = EE.timeStamp, uE[1] = performance.now(), uE[2] = EE.movementX, uE[3] = EE.movementY, uE[4] = mE ? 1 : 0, XE.events.push(uE)
+       }
+       frame(EE, mE, XE, uE) {
+         const OE = this.rings;
+         if (null === OE || uE === qE.none) return;
+         const pE = this.sample;
+         pE[0] = performance.now(), pE[1] = EE, pE[2] = mE, pE[3] = XE, pE[4] = uE, OE.frames.push(pE)
+       }
+ ... (27 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L8050-L8117` → after: `L148-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L148-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/310.js#L148-L179) · [Before (L8050-L8117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/310.js#L8050-L8117)

```diff
-         }
-       },
-       ik = (kk, Rk) => {
-         const jk = kk.allocationSize({
-             format: Rk,
-             planeIndex: 0
-           }),
-           rk = new ArrayBuffer(jk);
-         return kk.copyTo(rk, {
-           format: Rk,
-           planeIndex: 0
-         }), new Zk({
-           data: rk,
-           format: Rk,
-           numberOfChannels: kk.numberOfChannels,
-           sampleRate: kk.sampleRate,
- ... (52 more removed lines; see GitHub link above)
+           };
+         return {
+           version: uE.d,
+           client: null !== (XE = this.startedClient) && void 0 !== XE ? XE : "not started",
+           savedAt: (new Date).toISOString(),
+           savedAtMs: EE,
+           keptMs: 6e4,
+           page: window.location.href,
+           userAgent: navigator.userAgent,
+           devicePixelRatio: window.devicePixelRatio,
+           screen: {
+             width: window.screen.width,
+             height: window.screen.height
+           },
+           yL: null !== document.pointerLockElement,
+           visibility: document.visibilityState,
+ ... (16 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L8134-L8140` → after: `L183-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L183-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/310.js#L183-L189) · [Before (L8134-L8140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/310.js#L8134-L8140)

```diff
-   42853: (kk, Rk, jk) => {
-     var rk;
-     jk.d(Rk, {
-       b: () => yk,
-       e: () => Uk,
-       h: () => Ck,
-       k: () => wk
+   41587: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       LOOK_DEBUG_HEADER: () => IE,
+       endLookDebugTake: () => oE,
+       noteLookDroppedCopy: () => JE,
+       saveLookCapture: () => TE,
+       startLookDebug: () => PE
```

#### 20. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L8142-L8161` → after: `L191-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L191-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/310.js#L191-L200) · [Before (L8142-L8161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/310.js#L8142-L8161)

```diff
-     var Yk = jk(42858),
-       Qk = jk(42794);
-     "undefined" !== typeof(rk || (rk = jk.t(Yk, 2))) && (rk || (rk = jk.t(Yk, 2)));
-     class wk extends Qk.m {
-       constructor() {
-         super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
-       }
-       _setMonotonicity(kk) {
-         !1 !== this._monotonicity && (this._monotonicity = kk)
-       }
-       _dispatchWrite(kk, Rk) {
-         this.onwrite?.(kk, Rk), this._emit("write", {
-           start: kk,
-           end: Rk
-         })
-       }
- ... (4 more removed lines; see GitHub link above)
+     var uE = XE(7849),
+       OE = XE(1726),
+       pE = XE(2595);
+     const lE = new Map(Object.entries(uE.C).map((EE => {
+       let [mE, XE] = EE;
+       return [XE, mE]
+     })));
+ 
+     function UE(EE) {
+       return (0, pE.v)(EE).toFixed(1)
```
