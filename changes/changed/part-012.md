# Changed — Bundle Modifications Report (Part 012 / 073)

- **Updated at**: `2026-12-22T01:01 JST`
- **Part**: `12 / 73` (**292** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 011](part-011.md) · [Part 013 →](part-013.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/258.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a · continued)

- **File**: `bundles/bloxd.io/chunks/js/258.js` (52 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d)

#### 48. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L826-L827` → after: `L500-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L500-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/258.js#L500-L501) · [Before (L826-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/258.js#L826-L827)

```diff
-       sendUnreliable(kk) {
-         console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
+       openMob(EE) {
+         return this.open((mE => mE.openMob(EE)))
```

#### 49. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L829-L838` → after: `L503-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L503-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/258.js#L503-L504) · [Before (L829-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/258.js#L829-L838)

```diff
-       connect(kk, Rk) {
-         try {
-           this.ws = new Yk(kk, {
-             headers: Rk,
-             protocols: this.protocols
-           })
-         } catch (jk) {
-           this.ws = new Yk(kk, this.protocols)
-         }
-         this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
+       openPet(EE) {
+         return this.open((mE => mE.openPet(EE)))
```

#### 50. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L840-L841` → after: `L506-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L506-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/258.js#L506-L507) · [Before (L840-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/258.js#L840-L841)

```diff
-       close(kk, Rk) {
-         this.ws.close(kk, Rk)
+       openMobLineup(EE) {
+         return this.open((mE => mE.openMobLineup(EE)))
```

#### 51. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L843-L844` → after: `L509-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L509-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/258.js#L509-L510) · [Before (L843-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/258.js#L843-L844)

```diff
-       get isOpen() {
-         return this.ws.readyState === Yk.OPEN
+       openCharacter(EE, mE) {
+         return this.open((XE => XE.openCharacter(EE, mE)))
```

#### 52. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L7726-L7784` → after: `L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/258.js#L515) · [Before (L7726-L7784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/258.js#L7726-L7784)

```diff
-       function Rk(Rk) {
-         kk.error = kk.hasError ? new Nk(Rk, kk.error, "An error was suppressed during disposal.") : Rk, kk.hasError = !0
-       }
-       var jk, rk = 0;
-       return function Yk() {
-         for (; jk = kk.stack.pop();) try {
-           if (!jk.async && 1 === rk) return rk = 0, kk.stack.push(jk), Promise.resolve().then(Yk);
-           if (jk.dispose) {
-             var Qk = jk.dispose.call(jk.value);
-             if (jk.async) return rk |= 2, Promise.resolve(Qk).then(Yk, (function(kk) {
-               return Rk(kk), Yk()
-             }))
-           } else rk |= 1
-         } catch (wk) {
-           Rk(wk)
-         }
- ... (43 more removed lines; see GitHub link above)
+       return uE.e.openMobLineup(EE)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/259.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/259.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b)

#### 1. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L4-L17` → after: `L4-L11892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L4-L11892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/259.js#L4-L11892) · [Before (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/259.js#L4-L17)

```diff
-   13230: (kk, Rk, jk) => {
-     jk.r(Rk);
-     var rk = jk(7872),
-       Yk = jk(13239),
-       Qk = jk(13244),
-       wk = jk(2305);
-     let Tk = null;
-     (0, wk.c)((kk => {
-       Tk ??= new rk.Howl({
-         src: [...(0, Qk.u)("uiClick").src]
-       });
-       const Rk = Tk.play(Yk.d);
-       (0, Yk.f)(Tk, .5 * kk, Rk)
-     }))
+   38344: function(module, __unused_webpack_exports, __webpack_require__) {
+     var n;
+     this || self, n = function() {
+       return function() {
+         var __webpack_modules__ = {
+             4264: function(EE, mE, XE) {
+               EE.exports = XE(7588)
+             },
+             5036: function(EE, mE, XE) {
+               XE(1719), XE(5677), XE(6394), XE(5334), XE(6969), XE(2021), XE(8328), XE(2129);
+               var uE = XE(1287);
+               EE.exports = uE.Promise
+             },
+             2582: function(EE, mE, XE) {
+               XE(1646), XE(6394), XE(2004), XE(462), XE(8407), XE(2429), XE(1172), XE(8288), XE(1274), XE(8201), XE(6626), XE(3211), XE(9952), XE(15), XE(9831), XE(7521), XE(2972), XE(6956), XE(5222), XE(2257);
+               var uE = XE(1287);
+ ... (11873 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/260.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/260.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073)

#### 1. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L4-L14` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/260.js#L4-L8) · [Before (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/260.js#L4-L14)

```diff
-   13244: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => UR,
-       e: () => lR,
-       i: () => LR,
-       l: () => CR,
-       m: () => DR,
-       p: () => GR,
-       r: () => SR,
-       u: () => ER,
-       x: () => BR
+   41603: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       isMoreOptionsInFooter: () => VE,
+       isOnboardingShort: () => YE,
+       showOnboardingPopup: () => kE
```

#### 2. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L16-L147` → after: `L10-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L10-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/260.js#L10-L32) · [Before (L16-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/260.js#L16-L147)

```diff
-     const rk = JSON.parse('{"sounds":{"lavaFlow":{"src":["/sounds/generatedSounds/ambient/lavaFlow.ba535035cf.ogg","/sounds/generatedSounds/ambient/lavaFlow.40571c16d7.m4a"],"ms":34000}}}'),
-       Yk = JSON.parse('{"sounds":{"carCrash":{"src":["/sounds/generatedSounds/cars/carCrash.e9cf35a412.ogg","/sounds/generatedSounds/cars/carCrash.378aeb32a4.m4a"],"ms":539.7732426303855},"carDoorClose":{"src":["/sounds/generatedSounds/cars/carDoorClose.792cfcf48d.ogg","/sounds/g … [truncated]
-       Qk = JSON.parse('{"sounds":{"crowdAmbience":{"src":["/sounds/generatedSounds/crowd/crowdAmbience.c8437e74dd.ogg","/sounds/generatedSounds/crowd/crowdAmbience.ea6c2e684d.m4a"],"ms":54935.51020408163},"crowdCheer":{"src":["/sounds/generatedSounds/crowd/crowdCheer.d4ed8b2c1c.o … [truncated]
-       wk = JSON.parse('{"sounds":{"cryptWhoosh":{"src":["/sounds/generatedSounds/customGame_horror/cryptWhoosh.844ce087ed.ogg","/sounds/generatedSounds/customGame_horror/cryptWhoosh.c75574f860.m4a"],"ms":1700},"doorKnock":{"src":["/sounds/generatedSounds/customGame_horror/doorKno … [truncated]
-       Tk = JSON.parse('{"sounds":{"cloth1":{"src":["/sounds/generatedSounds/dig/cloth1.05a08dc4fb.ogg","/sounds/generatedSounds/dig/cloth1.f8fe54888d.m4a"],"ms":1671.8367346938776},"cloth2":{"src":["/sounds/generatedSounds/dig/cloth2.7829e18f4b.ogg","/sounds/generatedSounds/dig/c … [truncated]
-       ck = JSON.parse('{"sounds":{"extinguisherSpray":{"src":["/sounds/generatedSounds/fire/extinguisherSpray.a0ff717082.ogg","/sounds/generatedSounds/fire/extinguisherSpray.0d3a5c7316.m4a"],"ms":2598.7301587301586},"fireAlarmBell":{"src":["/sounds/generatedSounds/fire/fireAlarmB … [truncated]
-       yk = JSON.parse('{"sounds":{"caughtFish":{"src":["/sounds/generatedSounds/fishing/caughtFish.6e9d3bcd83.ogg","/sounds/generatedSounds/fishing/caughtFish.720027e64c.m4a"],"ms":1976.7573696145125},"reel":{"src":["/sounds/generatedSounds/fishing/reel.0d8a9b6ef7.ogg","/sounds/g … [truncated]
-       Uk = JSON.parse('{"sounds":{"game_start_countdown_01":{"src":["/sounds/generatedSounds/gameStart/game_start_countdown_01.cf3394eef0.ogg","/sounds/generatedSounds/gameStart/game_start_countdown_01.3008ea2146.m4a"],"ms":1000.7709750566893},"game_start_countdown_02":{"src":["/ … [truncated]
-       Ak = JSON.parse('{"sounds":{"bullet_shell_bounce_general_07":{"src":["/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.1dee1c5e3e.ogg","/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.36191552b5.m4a"],"ms":823.0612244897959},"bullet_shell_bounce … [truncated]
-       Ck = JSON.parse('{"sounds":{"pistol_cock_01":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_01.6bb1557b84.ogg","/sounds/generatedSounds/gunPistol/pistol_cock_01.213b7dc7b8.m4a"],"ms":510},"pistol_cock_02":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_02.61a … [truncated]
-       Ek = JSON.parse('{"sounds":{"rifle_cock_01":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_01.7f2d42f56d.ogg","/sounds/generatedSounds/gunRifle/rifle_cock_01.7facd07e84.m4a"],"ms":705.3061224489796},"rifle_cock_02":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_ … [truncated]
-       Gk = JSON.parse('{"sounds":{"semiAuto_cock_01":{"src":["/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.1bf3b423df.ogg","/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.c1262696d3.m4a"],"ms":500},"semiAuto_cock_02":{"src":["/sounds/generatedSounds/gunSem … [truncated]
-       Lk = JSON.parse('{"sounds":{"shotgun_cock_01":{"src":["/sounds/generatedSounds/gunShotgun/shotgun_cock_01.c54ea385b9.ogg","/sounds/generatedSounds/gunShotgun/shotgun_cock_01.ee18a51143.m4a"],"ms":914.2857142857142},"shotgun_cock_02":{"src":["/sounds/generatedSounds/gunShotg … [truncated]
-       Dk = JSON.parse('{"sounds":{"submachine_cock_01":{"src":["/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.32e98c51f0.ogg","/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.afcbd0a497.m4a"],"ms":500},"submachine_cock_02":{"src":["/sounds/generatedSound … [truncated]
-       bk = JSON.parse('{"sounds":{"lavaEnter":{"src":["/sounds/generatedSounds/liquid/lavaEnter.4c0623ee7e.ogg","/sounds/generatedSounds/liquid/lavaEnter.0890be4f63.m4a"],"ms":1200},"lavaExit":{"src":["/sounds/generatedSounds/liquid/lavaExit.51ddfe025d.ogg","/sounds/generatedSoun … [truncated]
-       Bk = JSON.parse('{"sounds":{"bearRoar1":{"src":["/sounds/generatedSounds/mobBear/bearRoar1.63c50e53db.ogg","/sounds/generatedSounds/mobBear/bearRoar1.035fff53ae.m4a"],"ms":1011.1791383219954},"bearRoar2":{"src":["/sounds/generatedSounds/mobBear/bearRoar2.78b4410ea2.ogg","/s … [truncated]
- ... (116 more removed lines; see GitHub link above)
+     var uE = XE(86),
+       OE = XE(1392),
+       pE = XE.n(OE),
+       lE = XE(1530),
+       UE = XE(1626),
+       DE = XE(1850),
+       qE = XE(2920),
+       CE = XE(1991),
+       IE = XE(1640),
+       cE = XE(1184),
+       LE = XE(6747),
+       ME = XE(2093),
+       eE = XE(460),
+       AE = XE(2091),
+       PE = XE(3285),
+       oE = XE(1448),
+ ... (7 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L150-L152` → after: `L35-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L35-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/260.js#L35-L53) · [Before (L150-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/260.js#L150-L152)

```diff
-       const Rk = yR.get(kk);
-       if (void 0 === Rk) throw new Error(`Invalid sound name ${kk} (not in any sound group)`);
-       return Rk
+       let {
+         open: mE,
+         onToggle: XE
+       } = EE;
+       const {
+         t: uE
+       } = (0, lE.F)();
+       return (0, hE.jsxs)("button", {
+         type: "button",
+         className: "OnboardingMoreOptions",
+         "aria-expanded": mE,
+         "aria-controls": mE ? jE : void 0,
+         onClick: () => {
+           mE || (0, LE.j)("more"), XE()
+         },
+         children: [uE("homePage:onboardingMoreOptions"), (0, hE.jsx)(HE.d, {
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L156` → after: `L61-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L61-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/260.js#L61-L84) · [Before (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/260.js#L156)

```diff
-       return AR(kk).group
+       return AE.d.default.colourGroups[EE].colours.map(((EE, mE) => {
+         let {
+           rbg: XE,
+           order: uE
+         } = EE;
+         return {
+           rbg: XE,
+           order: uE,
+           index: mE
+         }
+       })).sort(((EE, mE) => EE.order - mE.order))
+     }
+     const iE = SE("eyes"),
+       sE = SE("skin");
+ 
+     function RE(EE, mE) {
+ ... (8 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L160` → after: `L88-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L88-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/260.js#L88-L130) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/260.js#L160)

```diff
-       return AR(kk).file
+       let {
+         label: mE,
+         colours: XE,
+         picked: uE,
+         onPick: OE
+       } = EE;
+       const {
+         t: UE
+       } = (0, lE.F)();
+       return (0, hE.jsxs)("div", {
+         className: "OnboardingColours",
+         children: [(0, hE.jsx)("div", {
+           className: "OnboardingColoursLabel",
+           children: mE
+         }), (0, hE.jsx)("div", {
+           className: "OnboardingSwatches",
+ ... (27 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L164` → after: `L134-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L134-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/260.js#L134-L273) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/260.js#L164)

```diff
-       return yR.has(kk)
+       let {
+         moreOptions: mE,
+         onToggleMoreOptions: XE,
+         moreOptionsBelowPresets: OE
+       } = EE;
+       const {
+         t: UE
+       } = (0, lE.F)(), {
+         userContext: DE,
+         isUserContextUpdating: qE
+       } = (0, bE.d)(), [, CE] = (0, uE.useReducer)((EE => EE + 1), 0), IE = (0, uE.useRef)({}), cE = (0, uE.useRef)(null), ME = (0, uE.useRef)({}), AE = (0, yE.c)(), PE = {
+         ...DE.getPlayerCosmetics(),
+         ...cE.current
+       }, HE = (0, uE.useRef)(null);
+       (0, uE.useEffect)((() => {
+         var EE;
+ ... (124 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L167-L168` → after: `L278-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L278-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/260.js#L278-L306) · [Before (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/260.js#L167-L168)

```diff
-     function LR(kk, Rk) {
-       return DR(kk).includes(Rk)
+     function xE(EE) {
+       let {
+         disabled: mE,
+         loading: XE,
+         onPress: uE,
+         held: OE
+       } = EE;
+       const {
+         t: UE
+       } = (0, lE.F)();
+       return (0, hE.jsxs)("div", {
+         className: pE()("OnboardingSignIn", {
+           OnboardingSignInHeld: OE
+         }),
+         "aria-hidden": OE || void 0,
+         children: [(0, hE.jsx)(HE.d, {
+ ... (13 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L172-L173` → after: `L315-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L315-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/260.js#L315-L471) · [Before (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/260.js#L172-L173)

```diff
-       if (!(kk in cR)) throw new Error(`Invalid sound group ${kk}`);
-       return Object.keys(cR[kk].sounds)
+       const {
+         t: mE
+       } = (0, lE.F)(), {
+         userContext: XE,
+         isUserContextUpdating: OE
+       } = (0, bE.d)(), pE = OE ? null : XE.getPlayerName(), UE = (0, uE.useRef)(null), [DE, qE] = (0, uE.useState)((() => null === pE ? (0, NE.f)() : null)), [IE, cE] = (0, uE.useState)(null), [ME, eE] = (0, uE.useState)(!1), [AE, PE] = (0, uE.useState)(!1), oE = (0, uE.useRef)(" … [truncated]
+         UE.current && (UE.current.value = EE), qE(EE)
+       }, sE = (0, uE.useRef)(!1);
+       (0, uE.useEffect)((() => {
+         var EE, mE;
+         !AE && sE.current && (sE.current = !1, null === (EE = UE.current) || void 0 === EE || EE.focus(), null === (mE = UE.current) || void 0 === mE || mE.select())
+       }), [AE]);
+       const RE = (0, uE.useRef)(null);
+       (0, uE.useEffect)((() => {
+         var EE;
+         null !== IE && (null === (EE = RE.current) || void 0 === EE || EE.scrollIntoView({
+ ... (141 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L178-L179` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/260.js#L475) · [Before (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/260.js#L178-L179)

```diff
-       let Rk = bR.get(kk);
-       return void 0 === Rk && (Rk = [...yR.keys()].filter((Rk => Rk.startsWith(kk))), bR.set(kk, Rk)), Rk
+       return EE < 500
```

#### 10. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L185-L195` → after: `L479-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L479-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/260.js#L479-L508) · [Before (L185-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/260.js#L185-L195)

```diff
-       const Rk = BR(kk),
-         jk = Rk[Math.floor(Math.random() * Rk.length)];
-       if (Rk.length > 1) {
-         const Rk = function(kk, Rk) {
-           const jk = `${Rk}\n${kk}`;
-           let rk = dR.get(jk);
-           return void 0 === rk && (rk = BR(kk).filter((kk => yR.get(kk).group === Rk)), dR.set(jk, rk)), rk
-         }(kk, yR.get(jk).group);
-         Rk.length > 1 ? IR.set(jk, Rk) : IR.delete(jk)
-       }
-       return jk
+       return EE < 320
+     }
+ 
+     function kE() {
+       const EE = {
+           finished: !1,
+           signIn: !1
+         },
+         mE = {
+           press: null
+         };
+       return DE.NotificationProvider.showCustomPopup({
+         body: XE => (0, hE.jsx)(rE, {
+           onFinish: mE => {
+             EE.finished || ((0, LE.f)(), mE && (0, LE.q)(), EE.finished = !0, EE.signIn = mE, XE())
+           },
+ ... (14 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L199` → after: `L512-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L512-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/260.js#L512-L616) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/260.js#L199)

```diff
-       return IR.get(kk)
+       let {
+         onFinish: mE,
+         doneRef: XE
+       } = EE;
+       const {
+         t: OE
+       } = (0, lE.F)(), [DE, qE] = (0, uE.useState)(!1), ME = (0, uE.useRef)(!1), eE = nE((() => {
+         mE(ME.current)
+       })), AE = EE => {
+         ME.current = EE, qE(EE), eE.submit()
+       };
+       (0, uE.useEffect)((() => {
+         !eE.busy && DE && qE(!1)
+       }), [eE.busy, DE]);
+       const PE = eE.busy ? DE ? "signIn" : "done" : null,
+         oE = EE => ({
+ ... (89 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L202` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/260.js#L619) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/260.js#L202)

```diff
-   13239: (kk, Rk, jk) => {
+   38375: (EE, mE, XE) => {
```

#### 13. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L205-L206` → after: `L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/260.js#L622) · [Before (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/260.js#L205-L206)

```diff
-       f: () => Yk,
-       i: () => wk
+       g: () => lE
```

#### 14. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L208` → after: `L624-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L624-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/260.js#L624-L733) · [Before (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/260.js#L208)

```diff
-     const rk = "__default";
+     var uE = XE(2630),
+       OE = XE(2032);
+     const pE = new class {
+       constructor() {
+         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Ma … [truncated]
+       }
+       save(EE, mE) {
+         EE !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = EE;
+         for (const [uE, OE] of mE) this.pending.set(uE, OE);
+         if (null !== this.timer) return;
+         const XE = this.lastSentAt + 1100 - Date.now();
+         XE <= 0 ? this.send(EE) : (this.timer = setTimeout((() => {
+           this.sendHeld()
+         }), XE), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
+           "hidden" === document.visibilityState && this.sendHeld()
+         }))))
+ ... (94 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L211-L215` → after: `L736-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L736-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/260.js#L736-L770) · [Before (L211-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/260.js#L211-L215)

```diff
-       kk.volume(Rk, jk);
-       if (!(Rk >= 0 && Rk <= 1)) return;
-       if (!("loaded" !== kk.state() || kk._playLock)) return;
-       const rk = kk._soundById(jk);
-       rk && (rk._volume = Rk)
+       return (0, lE.postJsonWithMetricsCookiesAndJsonResponse)(`${pE.clientSideServerUrls.indexUrl}${mE}`, XE, {
+         retries: 3
+       }, EE.getMetricsCookies()).catch((EE => (console.error("Bad response from the server when trying to change name:", mE, EE), {
+         outcome: "failed",
+         failure: CE(EE)
+       })))
+     }
+ 
+     function cE(EE) {
+       return "outcome" in EE && "failed" === EE.outcome
+     }
+ 
+     function LE(EE) {
+       return console.error("Error when trying to get with new name from DB", EE), {
+         outcome: "refused",
+         message: EE
+ ... (19 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L220-L229` → after: `L774-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L774-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/260.js#L774-L790) · [Before (L220-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/260.js#L220-L229)

```diff
-       const jk = () => {
-         if (function(kk) {
-             return "loaded" === kk.state() && !kk.playing() && !kk._playLock
-           }(kk)) {
-           for (const Rk of Qk) kk.off(Rk, jk);
-           kk.unload(), null === Rk || void 0 === Rk || Rk()
-         }
-       };
-       for (const rk of Qk) kk.on(rk, jk);
-       jk()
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
+ ... (1 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/261.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/261.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9)

#### 1. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/261.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/261.js#L2)

```diff
- export const ids = [261, 262];
+ export const ids = [261];
```

#### 2. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/261.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/261.js#L4)

```diff
-   13252: (kk, Rk, jk) => {
+   53938: (EE, mE, XE) => {
```

#### 3. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/261.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/261.js#L6)

```diff
-       openRankBenefitPopup: () => xk
+       CharacterCustomisationUI: () => Jm
```

#### 4. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L8` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/261.js#L8-L12) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/261.js#L8)

```diff
-     var rk = jk(1383),
+     var uE = XE(86),
+       OE = XE(3951),
+       pE = XE(1441),
+       lE = XE(1448),
+       UE = XE(1392),
```

#### 5. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L10-L37` → after: `L14-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L14-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/261.js#L14-L129) · [Before (L10-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/261.js#L10-L37)

```diff
-       Qk = jk(76),
-       wk = jk(745),
-       Tk = jk(2089),
-       ck = jk(4211),
-       yk = jk(4712),
-       Uk = jk(1995),
-       Ak = jk(2691),
-       Ck = jk(4886),
-       Ek = jk(1528),
-       Gk = jk(1828),
-       Lk = jk(1833),
-       Dk = jk(4277),
-       bk = jk(1970),
-       Bk = jk(1454),
-       Ik = jk(5269),
-       dk = jk(5191),
- ... (12 more removed lines; see GitHub link above)
+       qE = XE(787),
+       CE = XE(735),
+       IE = XE(728),
+       cE = XE(452),
+       LE = XE(1530),
+       ME = XE(3285),
+       eE = XE(2093),
+       AE = XE(4586),
+       PE = XE(7212),
+       oE = XE(4955),
+       JE = XE(2682),
+       TE = XE(1991),
+       yE = XE(4155),
+       bE = XE(25),
+       HE = XE(53942),
+       hE = XE(2091),
+ ... (100 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L42-L44` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/261.js#L133-L134) · [Before (L42-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/261.js#L42-L44)

```diff
-         popup: rk,
-         placement: Uk,
-         closePopup: Gk
+         wornOutfit: mE,
+         onApply: XE
```

#### 7. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L48` → after: `L138-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L138-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/261.js#L138-L141) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/261.js#L48)

```diff
-       } = (0, Ek.D)(), {
+       } = (0, LE.F)(), {
+         accountId: lE,
+         data: UE
+       } = (0, BE.h)(xE, !1), {
```

#### 8. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L50-L54` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/261.js#L143) · [Before (L50-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/261.js#L50-L54)

```diff
-       } = (0, Bk.d)(), zk = (0, lk.i)(), Fk = pk.getPlayerRanks().includes(wk.g.rank), Zk = (0, Qk.useRef)(Fk), [Xk, xk] = (0, Qk.useState)(Ak.subscriptionsSold), Jk = zk && (0, Ak.subscriptionsSold)() && Xk, Nk = null !== (Rk = rk.noteKey) && void 0 !== Rk ? Rk : zk ? function(k … [truncated]
-         return "homes" !== kk.benefit ? null : "rankBenefit:homeLockedTitle" === kk.titleKey ? "rankBenefit:homeLockedHint" : kk.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
-       }(rk) : null, vk = zk && (0, Tk.d)(wk.g.id, Date.now()), fk = (0, dk.i)(vk && Jk), ik = (0, dk.e)(zk), Vk = function(kk, Rk) {
-         return null === Rk ? `rankBenefitPopup:${kk}` : `rankBenefitPopup:${kk}:${Rk}`
-       }(rk.benefit, Uk), sk = zk ? Jk || !vk ? "cancel" : "content" : "confirm";
+       } = (0, pE.d)();
```

#### 9. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L56-L70` → after: `L145-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L145-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/261.js#L145-L149) · [Before (L56-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/261.js#L56-L70)

```diff
-       function uk() {
-         const kk = ck.q.id;
-         (0, Kk.e)(Gk, {
-           productId: kk,
-           logIn: (kk, Rk) => {
-             (0, qk.s)(rk.benefit, Vk), (0, Ck.e)(kk, Rk)
-           },
-           source: Vk,
-           doneValue: "self:superRank",
-           pointerKey: "rankBenefitBuy",
-           failedPointerKey: "rankBenefitBuyFailed",
-           onRefused: Rk => {
-             Rk === yk.g.rankTierNotSold && (0, nk.e)(kk)
-           }
-         })
+       function CE(EE) {
+         var XE;
+         (0, PE.c)(null !== (XE = xE.getState().data) && void 0 !== XE ? XE : [], mE, EE) ? KE.g.showMessage({
+           translationKey: "homePage:outfitAlreadySaved"
+         }): xE.save(EE, mE)
```

#### 10. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L73-L82` → after: `L152-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L152-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/261.js#L152-L296) · [Before (L73-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/261.js#L73-L82)

```diff
-         Fk && !Zk.current && Gk(), Zk.current = Fk
-       }), [Fk, Gk]), (0, Hk.jsxs)(Lk.k, {
-         className: "RankBenefitPopup",
-         title: rk.titleKey,
-         subtitle: zk ? rk.textKey : null !== (jk = rk.textKeyNoPurchase) && void 0 !== jk ? jk : rk.textKey,
-         textOpts: {
-           title: rk.params,
-           subtitle: rk.params
-         },
-         confirm: zk ? void 0 : {
+         xE.ensureLoaded()
+       }), []), null === UE || lE !== qE.whamm ? null : (0, FE.jsxs)("div", {
+         className: "CharCustomisationGroup SavedOutfits",
+         children: [(0, FE.jsx)("div", {
+           className: "CharCustomisationGroupLabel",
+           children: OE("homePage:myOutfits")
+         }), (0, FE.jsx)("div", {
+           className: "CharacterPresetsGrid SavedOutfitsGrid",
+           children: UE.map(((EE, uE) => {
+             const pE = (0, PE.h)(EE);
+             return (0, FE.jsxs)("div", {
+               className: DE()("SavedOutfitSlot", {
+                 SavedOutfitSlotFilled: !pE
+               }),
+               children: [(0, FE.jsxs)("div", {
+                 ...(0, TE.db)(),
+ ... (129 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L88` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/261.js#L301) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/261.js#L88)

```diff
-           text: "rankBenefit:notNow",
+           text: "general:cancel",
```

#### 12. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L91-L125` → after: `L304-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L304-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/261.js#L304-L397) · [Before (L91-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/261.js#L91-L125)

```diff
-         footer: zk && (0, Hk.jsx)("button", {
-           type: "button",
-           className: "RankBenefitPopupAllBenefits",
-           onClick: () => {
-             Gk(), (0, qk.s)(rk.benefit, Vk)
-           },
-           children: ak("rankBenefit:seeAllBenefits")
-         }),
-         children: [(0, Hk.jsx)(Sk.e, {
-           className: "RankBenefitPopupLogo"
-         }), rk.details && (0, Hk.jsx)("ul", {
-           className: Yk()("RankBenefitPopupDetails", {
-             RankBenefitPopupDetailsColumns: rk.details.length > tk
-           }),
-           children: rk.details.map((kk => (0, Hk.jsx)("li", {
-             children: kk
- ... (19 more removed lines; see GitHub link above)
+         children: (0, FE.jsx)("div", {
+           className: "RankLockedCosmeticPicture",
+           children: (0, FE.jsx)(sE.d, {
+             Vm: mE,
+             Ym: XE
+           })
+         })
+       })
+     }
+     var kE = XE(38375),
+       rE = XE(4559);
+ 
+     function ZE(EE, mE) {
+       const XE = (0, ME.i)(EE, mE);
+       return void 0 === (null === XE || void 0 === XE ? void 0 : XE.colourGroup) ? null : `${XE.cosmeticPack}_${EE}_${XE.colourGroup}`
+     }
+ ... (78 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L127-L131` → after: `L399-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L399-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/261.js#L399-L417) · [Before (L127-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/261.js#L127-L131)

```diff
-           }), vk && !fk && (0, Hk.jsx)("div", {
-             className: "StoreCta RankBenefitPopupBuy",
-             children: (0, Hk.jsxs)(bk.e, {
-               className: Yk()({
-                 GemSalientB: ik
+           }), (0, FE.jsx)("span", {
+             className: "EmoteLoadoutSummaryHint SmallTextLight",
+             children: UE("emotes:loadoutHint")
+           })]
+         }), (0, FE.jsx)("div", {
+           className: "CharCustomisationSectionItems",
+           children: mE.map((EE => {
+             var mE, lE;
+             let {
+               Ym: qE
+             } = EE;
+             const cE = qE,
+               LE = XE.indexOf(cE),
+               ME = -1 !== LE,
+               eE = (0, rE.y)("emote", cE, uE),
+               AE = eE || !ME && IE;
+ ... (3 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L133-L137` → after: `L419-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L419-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/261.js#L419-L420) · [Before (L133-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/261.js#L133-L137)

```diff
-               padDefaultFocus: "content" === sk,
-               touchPressOn: "pointerup",
-               analyticsClick: {
-                 id: "store.buy",
-                 value: "superRank"
+               onClick: () => {
+                 pE(cE)
```

#### 15. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L139-L148` → after: `L422-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L422-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/261.js#L422-L462) · [Before (L139-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/261.js#L139-L148)

```diff
-               onClick: uk,
-               children: [(0, Hk.jsx)("span", {
-                 className: "StoreCtaLabel",
-                 children: ak("store:buyDays", {
-                   days: ck.q.product.days
-                 })
-               }), (0, Hk.jsxs)("span", {
-                 className: "StoreCtaPrice",
-                 children: ["\xb7", (0, Hk.jsx)(Dk.g, {
-                   amount: ck.q.price
+               children: [(0, FE.jsxs)("div", {
+                 className: "CharCustomPart EmoteCustomPart",
+                 children: [(0, FE.jsx)("div", {
+                   className: "EmoteCustomPartIcon",
+                   style: {
+                     backgroundImage: `url(${(0,um.e)("emote",cE)})`
+                   },
+                   "aria-hidden": !0
+                 }), (0, FE.jsx)("span", {
+                   className: "EmoteCustomPartLabel SmallTextBold",
+                   children: null !== (mE = null === (lE = (0, Xm.l)(cE)) || void 0 === lE ? void 0 : lE.displayName) && void 0 !== mE ? mE : cE
+                 })]
+               }), (0, FE.jsxs)("div", {
+                 className: "EmoteCustomPartToggleContainer",
+                 children: [ME && (0, FE.jsx)("span", {
+                   className: "EmoteCustomPartSlotBadge",
+ ... (25 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L152` → after: `L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/261.js#L541) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/261.js#L152)

```diff
-           })]
+           }
```

#### 17. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L158-L187` → after: `L568-L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L568-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/261.js#L568-L571) · [Before (L158-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/261.js#L158-L187)

```diff
-       let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       const jk = function(kk, Rk, jk) {
-         return null !== Rk || kk.onlyWhereSold && !jk() ? void 0 !== kk.limitLine && Rk !== kk.benefit ? {
-           kind: "line",
-           line: kk.limitLine
-         } : {
-           kind: "drop"
-         } : {
-           kind: "open"
-         }
-       }(kk, Zk, lk.e);
-       if ("open" !== jk.kind) return void("line" === jk.kind && function(kk) {
-         var Rk;
-         zk.e.addMessage({
-           content: [kk]
-         });
- ... (14 more removed lines; see GitHub link above)
+       let {
+         get: {
+           kind: mE,
+           pack: XE
```

#### 18. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L189-L198` → after: `L573-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L573-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/261.js#L573-L613) · [Before (L189-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/261.js#L189-L198)

```diff
-       }(jk.line));
-       Zk = kk.benefit, (0, Uk.reportAnalyticsClick)({
-         id: "rank_benefit.shown",
-         value: kk.benefit
-       });
-       Gk.NotificationProvider.showCustomPopup({
-         body: jk => (0, Hk.jsx)(Xk, {
-           popup: kk,
-           placement: Rk,
-           closePopup: jk
+       } = EE;
+       const {
+         t: uE
+       } = (0, LE.F)();
+       return (0, FE.jsxs)(TE.M, {
+         className: "CharCustomisationGet",
+         onClick: () => {
+           (0, Im.i)(XE, "triedOnGet")
+         },
+         children: [(0, FE.jsx)(SE.d, {
+           name: "store"
+         }), "characters" === mE ? uE("homePage:getPack", {
+           name: (0, cm.e)(XE)
+         }) : uE(Lm[mE])]
+       })
+     }
+ ... (25 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L200-L205` → after: `L615-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L615-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/261.js#L615-L616) · [Before (L200-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/261.js#L200-L205)

```diff
-         middleScreenPopupClassName: "RankBenefitPopupPanel",
-         disableExitButton: !0,
-         unlockPointerKey: "rankBenefitPopup"
-       }).getResult().finally((() => {
-         Zk = null
-       }))
+         children: XE
+       })
```

#### 20. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L208` → after: `L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/261.js#L1116) · [Before (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/261.js#L208)

```diff
-   13255: (kk, Rk, jk) => {
+   38375: (EE, mE, XE) => {
```

#### 21. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L210` → after: `L1118-L1119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1118-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/261.js#L1118-L1119) · [Before (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/261.js#L210)

```diff
-       e: () => Uk
+       d: () => UE,
+       g: () => lE
```

#### 22. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L212-L218` → after: `L1121-L1183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1121-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/261.js#L1121-L1183) · [Before (L212-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/261.js#L212-L218)

```diff
-     var rk = jk(1995),
-       Yk = jk(1650),
-       Qk = jk(1828),
-       wk = jk(4655),
-       Tk = jk(4721),
-       ck = jk(4877);
-     let yk = !1;
+     var uE = XE(2630),
+       OE = XE(2032);
+     const pE = new class {
+       constructor() {
+         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Ma … [truncated]
+       }
+       save(EE, mE) {
+         EE !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = EE;
+         for (const [uE, OE] of mE) this.pending.set(uE, OE);
+         if (null !== this.timer) return;
+         const XE = this.lastSentAt + 1100 - Date.now();
+         XE <= 0 ? this.send(EE) : (this.timer = setTimeout((() => {
+           this.sendHeld()
+         }), XE), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
+           "hidden" === document.visibilityState && this.sendHeld()
+         }))))
+ ... (47 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L220-L246` → after: `L1185-L1190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1185-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/261.js#L1185-L1190) · [Before (L220-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/261.js#L220-L246)

```diff
-     function Uk(kk, Rk) {
-       yk ? kk() : ((0, Yk.w)(Rk.pointerKey), kk(), async function(kk) {
-         let {
-           productId: Rk,
-           logIn: jk,
-           source: Uk,
-           doneValue: Ak,
-           pointerKey: Ck,
-           failedPointerKey: Ek,
-           onRefused: Gk
-         } = kk;
-         yk = !0;
-         try {
-           const kk = await (0, Tk.j)(Rk, null, jk, Uk);
-           if (!kk) return;
-           const Yk = await wk.premiumCurrencyWalletStore.purchase(Rk, null, kk, Uk);
- ... (11 more removed lines; see GitHub link above)
+     function lE() {
+       const EE = pE.sendCount;
+       return {
+         whenSaved: async () => {
+           const mE = await pE.whenSaved();
+           return pE.failedSince(EE) ? "failed" : mE ? "saved" : "unsaved"
```

#### 24. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L248` → after: `L1192-L1202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1192-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/261.js#L1192-L1202) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/261.js#L248)

```diff
-       }(Rk))
+       }
+     }
+ 
+     function UE(EE, mE) {
+       for (const [XE, uE] of mE) EE.setPlayerCosmetics(XE, uE);
+       if (null === uE.gameBridge.latest("connectedGame").websocketUrl) pE.save(EE, mE);
+       else
+         for (const [XE, OE] of mE) uE.gameBridge.send("updateMyCosmetic", {
+           Vm: XE,
+           Ym: OE
+         })
```

#### 25. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L251` → after: `L1205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/261.js#L1205) · [Before (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/261.js#L251)

```diff
-   13260: (kk, Rk, jk) => {
+   38807: (EE, mE, XE) => {
```

#### 26. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L257-L261` → after: `L1211-L1222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1211-L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/261.js#L1211-L1222) · [Before (L257-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/261.js#L257-L261)

```diff
-     const rk = "Plugin|RankBenefits|Popup",
-       Yk = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
-       Qk = 32,
-       wk = 4e3,
-       Tk = 200;
+     var uE = XE(86),
+       OE = XE(452),
+       pE = XE(25),
+       lE = XE(1401),
+       UE = XE(4559),
+       DE = XE(4566),
+       qE = XE(33);
+     let CE = null;
+ 
+     function IE() {
+       CE = null
+     }
```

#### 27. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L264-L278` → after: `L1225-L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1225-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/261.js#L1225-L1230) · [Before (L264-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/261.js#L264-L278)

```diff
-       if ("object" !== typeof kk || null === kk) return null;
-       const {
-         benefit: Rk,
-         titleKey: jk,
-         textKey: rk,
-         params: wk,
-         lapsed: ck,
-         textKeyNoPurchase: yk,
-         details: Uk,
-         noteKey: Ak,
-         onlyWhereSold: Ck,
-         limitLine: Ek
-       } = kk;
-       if (Gk = Rk, !Yk.includes(Gk) || "string" !== typeof jk || "string" !== typeof rk || "boolean" !== typeof ck) return null;
-       var Gk;
+       const mE = EE.getOwnedCosmeticPacks(),
+         XE = (0, DE.c)(EE.dailyDrop, mE);
+       return (EE, uE) => (0, UE.y)(EE, uE, mE) || (0, DE.f)(XE, EE, uE)
+     }
+ 
+     function LE(EE, mE) {
```

#### 28. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L280-L303` → after: `L1232-L1234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1232-L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/261.js#L1232-L1234) · [Before (L280-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/261.js#L280-L303)

```diff
-       if ("object" === typeof wk && null !== wk)
-         for (const [Yk, Qk] of Object.entries(wk)) "string" !== typeof Qk && "number" !== typeof Qk || (Lk[Yk] = Qk);
-       const Dk = Array.isArray(Uk) ? Uk.filter((kk => "string" === typeof kk)).slice(0, Qk) : [];
-       return {
-         benefit: Rk,
-         titleKey: jk,
-         textKey: rk,
-         params: Lk,
-         lapsed: ck,
-         ..."string" === typeof yk ? {
-           textKeyNoPurchase: yk
-         } : {},
-         ...Dk.length > 0 ? {
-           details: Dk
-         } : {},
-         ..."string" === typeof Ak ? {
- ... (8 more removed lines; see GitHub link above)
+       for (const uE of Object.keys(EE)) {
+         const OE = EE[uE];
+         void 0 !== OE && mE(uE, OE) && (XE[uE] = OE)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/262.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/262.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e)

#### 1. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/262.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/262.js#L4-L6)

```diff
-   13252: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       openRankBenefitPopup: () => xk
+   38988: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => TE,
+       f: () => yE,
+       g: () => JE
```

#### 2. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L8` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/262.js#L10) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/262.js#L8)

```diff
-     var rk = jk(1383),
+     var uE = XE(1392),
```

#### 3. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L10-L40` → after: `L12-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L12-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/262.js#L12-L33) · [Before (L10-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/262.js#L10-L40)

```diff
-       Qk = jk(76),
-       wk = jk(745),
-       Tk = jk(2089),
-       ck = jk(4211),
-       yk = jk(4712),
-       Uk = jk(1995),
-       Ak = jk(2691),
-       Ck = jk(4886),
-       Ek = jk(1528),
-       Gk = jk(1828),
-       Lk = jk(1833),
-       Dk = jk(4277),
-       bk = jk(1970),
-       Bk = jk(1454),
-       Ik = jk(5269),
-       dk = jk(5191),
- ... (15 more removed lines; see GitHub link above)
+       pE = XE(2101),
+       lE = XE(728),
+       UE = XE(4157),
+       DE = XE(1530),
+       qE = XE(2714),
+       CE = XE(1991),
+       IE = XE(2804),
+       cE = XE(3223),
+       LE = XE(3306),
+       ME = XE(4677),
+       eE = XE(3960),
+       AE = XE(4890),
+       PE = XE(5309),
+       oE = XE(1412);
+ 
+     function JE(EE, mE) {
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L42-L44` → after: `L35-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/262.js#L35-L37) · [Before (L42-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/262.js#L42-L44)

```diff
-         popup: rk,
-         placement: Uk,
-         closePopup: Gk
+         waitingCount: mE,
+         hasHyperRank: XE,
+         accruing: uE
```

#### 5. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L48` → after: `L41-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L41-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/262.js#L41-L164) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/262.js#L48)

```diff
-       } = (0, Ek.D)(), {
+       } = (0, DE.F)(), cE = JE(XE, uE), eE = uE && (0, pE.f)(lE.f.id, Date.now()), AE = (0, PE.d)(cE && eE);
+       if (!cE) return null;
+       const TE = () => {
+           (0, ME.e)({
+             productId: UE.j.id,
+             start: "ask",
+             source: "seasonPassGift"
+           })
+         },
+         bE = OE()("SeasonPassHyperUpsell", {
+           SeasonPassHyperUpsellWithTierGift: AE
+         });
+       return XE ? (0, oE.jsxs)("div", {
+         className: bE,
+         children: [(0, oE.jsxs)(CE.s, {
+           className: "SeasonPassHyperUpsellButton",
+ ... (108 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L50-L61` → after: `L166-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L166-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/262.js#L166-L278) · [Before (L50-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/262.js#L50-L61)

```diff
-       } = (0, Bk.d)(), zk = (0, lk.i)(), Fk = pk.getPlayerRanks().includes(wk.g.rank), Zk = (0, Qk.useRef)(Fk), [Xk, xk] = (0, Qk.useState)(Ak.subscriptionsSold), Jk = zk && (0, Ak.subscriptionsSold)() && Xk, Nk = null !== (Rk = rk.noteKey) && void 0 !== Rk ? Rk : zk ? function(k … [truncated]
-         return "homes" !== kk.benefit ? null : "rankBenefit:homeLockedTitle" === kk.titleKey ? "rankBenefit:homeLockedHint" : kk.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
-       }(rk) : null, vk = zk && (0, Tk.d)(wk.g.id, Date.now()), fk = (0, dk.i)(vk && Jk), ik = (0, dk.e)(zk), Vk = function(kk, Rk) {
-         return null === Rk ? `rankBenefitPopup:${kk}` : `rankBenefitPopup:${kk}:${Rk}`
-       }(rk.benefit, Uk), sk = zk ? Jk || !vk ? "cancel" : "content" : "confirm";
- 
-       function uk() {
-         const kk = ck.q.id;
-         (0, Kk.e)(Gk, {
-           productId: kk,
-           logIn: (kk, Rk) => {
-             (0, qk.s)(rk.benefit, Vk), (0, Ck.e)(kk, Rk)
+       } = (0, JE.d)(), OE = (0, RE.c)(), pE = uE.getOwnedCosmeticPacks(), lE = (0, IE.z)(mE);
+       if ("cosmetic" !== mE.kind || null === mE.pack || !pE.includes(mE.pack) || null === lE) return null;
+       const UE = function(EE, mE, XE) {
+         if (0 === Object.keys(XE.cosmetics).length) return null === XE.emote ? null : (0, sE.v)(EE).includes(XE.emote) ? [] : [
+           ["emote", (0, sE.j)(EE, XE.emote)]
+         ];
+         return (0, sE.s)(EE, XE.cosmetics, mE)
+       }(uE, pE, lE);
+       if (null === UE) return null;
+       const DE = 0 === UE.length;
+       return (0, BE.jsxs)(zE.f, {
+         className: "SeasonPassRewardPreviewEquip",
+         disabled: DE,
+         onClick: () => {
+           (0, iE.d)(uE, UE), OE()
+         },
+ ... (97 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L63-L68` → after: `L280-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L280-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/262.js#L280-L468) · [Before (L63-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/262.js#L63-L68)

```diff
-           source: Vk,
-           doneValue: "self:superRank",
-           pointerKey: "rankBenefitBuy",
-           failedPointerKey: "rankBenefitBuyFailed",
-           onRefused: Rk => {
-             Rk === yk.g.rankTierNotSold && (0, nk.e)(kk)
+           children: [(0, BE.jsx)(SE.d, {}), ME("seasonPass:saveForLater")]
+         }), null !== TE && (0, BE.jsxs)("div", {
+           className: "SeasonPassRewardPreviewError SmallTextBold",
+           children: [(0, BE.jsx)(eE.d, {
+             name: "triangle-exclamation"
+           }), " ", ME(TE)]
+         })]
+       })
+     }
+     var NE = XE(5339),
+       FE = XE(4864);
+     let wE = null;
+ 
+     function GE(EE, mE) {
+       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       vE((0, BE.jsx)(YE, {
+ ... (173 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L71-L125` → after: `L471-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L471-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/262.js#L471-L499) · [Before (L71-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/262.js#L71-L125)

```diff
-       }
-       return (0, Qk.useEffect)((() => {
-         Fk && !Zk.current && Gk(), Zk.current = Fk
-       }), [Fk, Gk]), (0, Hk.jsxs)(Lk.k, {
-         className: "RankBenefitPopup",
-         title: rk.titleKey,
-         subtitle: zk ? rk.textKey : null !== (jk = rk.textKeyNoPurchase) && void 0 !== jk ? jk : rk.textKey,
-         textOpts: {
-           title: rk.params,
-           subtitle: rk.params
-         },
-         confirm: zk ? void 0 : {
-           text: "general:ok",
-           onClick: Gk
-         },
-         padStartsOn: sk,
- ... (39 more removed lines; see GitHub link above)
+       })
+     }
+   },
+   38979: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => CE,
+       f: () => IE
+     });
+     XE(5314);
+     var uE = XE(2018),
+       OE = XE(4636),
+       pE = XE(5136),
+       lE = XE(5342),
+       UE = XE(4714),
+       DE = XE(5193),
+       qE = XE(1412);
+ ... (13 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L127-L150` → after: `L501-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L501-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/262.js#L501-L503) · [Before (L127-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/262.js#L127-L150)

```diff
-           }), vk && !fk && (0, Hk.jsx)("div", {
-             className: "StoreCta RankBenefitPopupBuy",
-             children: (0, Hk.jsxs)(bk.e, {
-               className: Yk()({
-                 GemSalientB: ik
-               }),
-               padDefaultFocus: "content" === sk,
-               touchPressOn: "pointerup",
-               analyticsClick: {
-                 id: "store.buy",
-                 value: "superRank"
-               },
-               onClick: uk,
-               children: [(0, Hk.jsx)("span", {
-                 className: "StoreCtaLabel",
-                 children: ak("store:buyDays", {
- ... (8 more removed lines; see GitHub link above)
+           }), (0, qE.jsx)("span", {
+             children: EE("seasonPass:skipCardDetail", {
+               reward: (0, pE.p)(XE, EE, mE)
```

#### 10. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L154-L166` → after: `L507-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L507-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/262.js#L507-L592) · [Before (L154-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/262.js#L154-L166)

```diff
-       })
-     }
- 
-     function xk(kk) {
-       let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       const jk = function(kk, Rk, jk) {
-         return null !== Rk || kk.onlyWhereSold && !jk() ? void 0 !== kk.limitLine && Rk !== kk.benefit ? {
-           kind: "line",
-           line: kk.limitLine
-         } : {
-           kind: "drop"
-         } : {
-           kind: "open"
+       });
+       return (0, UE.k)(EE("seasonPass:skipTitle"), lE, OE, "seasonPassSkip")
+     }
+     async function IE(EE, mE) {
+       const XE = await lE.b.skipToTier(EE, mE);
+       return OE.premiumCurrencyWalletStore.refresh(), null === XE && (0, uE.reportAnalyticsClick)({
+         id: "season_pass.skip_done",
+         value: `${EE}:${mE}`
+       }), XE
+     }
+   },
+   38375: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => UE,
+       g: () => lE
+     });
+ ... (70 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L168-L205` → after: `L594-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L594-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/262.js#L594-L604) · [Before (L168-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/262.js#L168-L205)

```diff
-       }(kk, Zk, lk.e);
-       if ("open" !== jk.kind) return void("line" === jk.kind && function(kk) {
-         var Rk;
-         zk.e.addMessage({
-           content: [kk]
-         });
-         const jk = null !== (Rk = pk.c.get("middleTextLower")) && void 0 !== Rk ? Rk : "";
-         let rk = jk;
-         null !== Fk && (clearTimeout(Fk.timer), jk === Fk.line && (rk = Fk.replaced)), pk.c.apply({
-           middleTextLower: kk
-         });
-         const Yk = setTimeout((() => {
-           Fk = null, pk.c.get("middleTextLower") === kk && pk.c.apply({
-             middleTextLower: rk
-           })
-         }), ak.g);
- ... (22 more removed lines; see GitHub link above)
+       }
+     }
+ 
+     function UE(EE, mE) {
+       for (const [XE, uE] of mE) EE.setPlayerCosmetics(XE, uE);
+       if (null === uE.gameBridge.latest("connectedGame").websocketUrl) pE.save(EE, mE);
+       else
+         for (const [XE, OE] of mE) uE.gameBridge.send("updateMyCosmetic", {
+           Vm: XE,
+           Ym: OE
+         })
```

#### 12. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L208-L250` → after: `L607-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L607-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/262.js#L607-L608) · [Before (L208-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/262.js#L208-L250)

```diff
-   13255: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => Uk
-     });
-     var rk = jk(1995),
-       Yk = jk(1650),
-       Qk = jk(1828),
-       wk = jk(4655),
-       Tk = jk(4721),
-       ck = jk(4877);
-     let yk = !1;
- 
-     function Uk(kk, Rk) {
-       yk ? kk() : ((0, Yk.w)(Rk.pointerKey), kk(), async function(kk) {
-         let {
-           productId: Rk,
- ... (27 more removed lines; see GitHub link above)
+   38996: () => {},
+   38999: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/263.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/263.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2)

#### 1. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/263.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/263.js#L2)

```diff
- export const ids = [263];
+ export const ids = [263, 264];
```

#### 2. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/263.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/263.js#L4)

```diff
-   66913: (kk, Rk, jk) => {
+   38389: (EE, mE, XE) => {
```

#### 3. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/263.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/263.js#L6-L7)

```diff
-       closeLobbyPromoPopup: () => Kk,
-       openLobbyPromoPopup: () => nk
+       GemsBought: () => nE
```

#### 4. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/263.js#L8-L9) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/263.js#L9)

```diff
-     var rk = jk(1383),
+     var uE = XE(86),
+       OE = XE(1392),
```

#### 5. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L11-L28` → after: `L11-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L11-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/263.js#L11-L52) · [Before (L11-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/263.js#L11-L28)

```diff
-       Qk = jk(2080),
-       wk = jk(4211),
-       Tk = jk(3282),
-       ck = jk(1995),
-       yk = jk(4886),
-       Uk = jk(1528),
-       Ak = jk(1828),
-       Ck = jk(1867),
-       Ek = jk(4277),
-       Gk = jk(1970),
-       Lk = jk(1454),
-       Dk = jk(4989),
-       bk = jk(3228),
-       Bk = jk(13255),
-       Ik = jk(3224),
-       dk = jk(4985),
- ... (2 more removed lines; see GitHub link above)
+       lE = XE(1530),
+       UE = XE(4506),
+       DE = XE(38393),
+       qE = XE(7006),
+       CE = XE(4216),
+       IE = XE(5021),
+       cE = XE(3229),
+       LE = XE(6131),
+       ME = XE(4772),
+       eE = XE(4642),
+       AE = XE(4636),
+       PE = XE(4650),
+       oE = XE(1412);
+     const JE = (0, uE.forwardRef)((function(EE, mE) {
+         var XE, uE;
+         let {
+ ... (26 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L31` → after: `L55-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L55-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/263.js#L55-L74) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/263.js#L31)

```diff
-       var Rk, jk;
+       const mE = EE.getBoundingClientRect();
+       if (0 === mE.width || 0 === mE.height) return !1;
+       for (const XE of document.elementsFromPoint(mE.left + mE.width / 2, mE.top + mE.height / 2))
+         if (null === XE.closest(".GemsBoughtScreen")) {
+           if (EE.contains(XE)) return !0;
+           if (!zE(XE)) return !1
+         } return !1
+     }
+     const jE = .9;
+ 
+     function zE(EE) {
+       return !(EE instanceof HTMLImageElement || EE instanceof HTMLCanvasElement || EE instanceof HTMLVideoElement || EE instanceof HTMLIFrameElement || EE instanceof SVGElement) && [null, "::before", "::after"].every((mE => function(EE) {
+         var mE;
+         if ("none" !== EE.backgroundImage) return !1;
+         const XE = null === (mE = /rgba?\(([^)]*)\)/.exec(EE.backgroundColor)) || void 0 === mE ? void 0 : mE[1].split(/[\s,/]+/).filter(Boolean)[3];
+         return "transparent" === EE.backgroundColor || void 0 !== XE && Number(XE) < jE
+ ... (4 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L33-L34` → after: `L76-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L76-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/263.js#L76-L239) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/263.js#L33-L34)

```diff
-         pack: rk,
-         close: Ak
+         flight: mE,
+         count: XE,
+         total: OE,
+         endAfterMs: pE = bE,
+         takeHeld: lE,
+         onDone: UE
+       } = EE;
+       const DE = (0, uE.useRef)([]),
+         qE = (0, uE.useRef)(UE);
+       qE.current = UE;
+       const IE = (0, uE.useRef)(lE);
+       IE.current = lE;
+       const cE = (0, uE.useRef)(null);
+       return (0, uE.useEffect)((() => {
+         if (null === mE) return;
+         const {
+ ... (148 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L38-L47` → after: `L243-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L243-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/263.js#L243-L369) · [Before (L38-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/263.js#L38-L47)

```diff
-       } = (0, Uk.D)(), {
-         userContext: qk
-       } = (0, Lk.d)(), nk = Qk.c[rk], Kk = null !== (Rk = null === (jk = (0, wk.m)((0, wk.e)(rk))) || void 0 === jk ? void 0 : jk.price) && void 0 !== Rk ? Rk : null, ak = (0, Tk.y)(rk, qk.getOwnedCosmeticPacks()), pk = (0, bk.j)(rk);
-       return (0, lk.jsxs)("div", {
-         className: Yk()("LobbyPromo", `LobbyPromo-${nk.tier}`),
-         children: [(0, lk.jsx)(Gk.f, {
-           className: "LobbyPromoExit",
-           onClick: Ak
-         }), (0, lk.jsxs)("div", {
-           className: "LobbyPromoArt",
+       } = (0, lE.F)(), [eE, AE] = (0, uE.useState)("load"), [TE, yE] = (0, uE.useState)(null), [bE, jE] = (0, uE.useState)(!1), [zE] = (0, uE.useState)(UE.c), nE = (0, uE.useRef)(null), VE = (0, uE.useRef)(null), YE = (0, uE.useRef)(eE);
+       YE.current = eE;
+       const kE = null !== (mE = vE[XE.tier]) && void 0 !== mE ? mE : vE[0],
+         rE = cE.b[XE.tier],
+         ZE = XE.bonus > 0 && null !== XE.bonusTrack,
+         [dE, aE] = (0, uE.useState)(zE);
+       (0, LE.g)(dE ? "unseen" : null), (0, uE.useEffect)((() => {
+         const EE = setTimeout((() => {
+           aE(!0)
+         }), xE + 100);
+         return () => {
+           clearTimeout(EE)
+         }
+       }), []);
+       const tE = !zE && void 0 !== XE.heldInWallet,
+         Em = (0, uE.useRef)(null),
+ ... (111 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L49-L54` → after: `L371-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L371-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/263.js#L371-L454) · [Before (L49-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/263.js#L49-L54)

```diff
-             className: "LobbyPromoGlow"
-           }), pk && (0, lk.jsx)("img", {
-             className: "LobbyPromoFigure",
-             src: pk,
-             alt: nk.displayName,
-             draggable: !1
+             className: "GemsBoughtBackdrop",
+             onAnimationEnd: EE => {
+               EE.target === EE.currentTarget && aE(!0)
+             }
+           }), (0, oE.jsxs)("div", {
+             className: "GemsBoughtStage",
+             children: [(0, oE.jsx)("div", {
+               className: "GemsBoughtRays"
+             }), (0, oE.jsx)("div", {
+               className: "GemsBoughtGlow"
+             }), (0, oE.jsx)("div", {
+               className: "GemsBoughtRing"
+             }), kE.big && (0, oE.jsx)("div", {
+               className: "GemsBoughtRing GemsBoughtRingSecond"
+             }), (0, oE.jsx)("div", {
+               className: "GemsBoughtShards",
+ ... (68 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L56-L106` → after: `L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/263.js#L456) · [Before (L56-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/263.js#L56-L106)

```diff
-         }), (0, lk.jsxs)("div", {
-           className: "LobbyPromoInfo",
-           children: [(0, lk.jsx)(dk.d, {
-             tier: nk.tier,
-             className: "LobbyPromoTier"
-           }), (0, lk.jsx)("h2", {
-             className: "LobbyPromoName",
-             children: nk.displayName
-           }), (0, lk.jsx)(Dk.e, {
-             pack: rk,
-             className: "LobbyPromoPerks",
-             withAura: !0
-           }), ak ? (0, lk.jsxs)("div", {
-             className: "LobbyPromoOwned",
-             children: [(0, lk.jsx)(Ck.e, {
-               name: "check"
- ... (35 more removed lines; see GitHub link above)
+         })
```

#### 11. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L111-L127` → after: `L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/263.js#L474) · [Before (L111-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/263.js#L111-L127)

```diff
-       if (null !== Sk) return;
-       (0, ck.reportAnalyticsClick)({
-         id: "lobby_promo.shown",
-         value: kk
-       });
-       const Rk = Ak.NotificationProvider.showCustomPopup({
-         body: Rk => (0, lk.jsx)(qk, {
-           pack: kk,
-           close: Rk
-         }),
-         middleScreenPopupClassName: "LobbyPromoPanel",
-         disableExitButton: !0,
-         unlockPointerKey: "lobbyPromo"
-       });
-       Sk = Rk, Rk.getResult().finally((() => {
-         Sk === Rk && (Sk = null)
- ... (1 more removed lines; see GitHub link above)
+       return EE === (0, qE.h)().iG ? (0, qE.h)().sG : EE
```

#### 12. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L129-L132` → after: `L476-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L476-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/263.js#L476-L629) · [Before (L129-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/263.js#L129-L132)

```diff
- 
-     function Kk() {
-       var kk;
-       null === (kk = Sk) || void 0 === kk || kk.tearDownNotification()
+     var IE = XE(475),
+       cE = XE.n(IE),
+       LE = XE(38453),
+       ME = XE(33),
+       eE = XE(25),
+       AE = XE(38407),
+       PE = XE(38410),
+       oE = XE(38414),
+       JE = XE(38422),
+       TE = XE(38427),
+       yE = XE(38439),
+       bE = XE(38446),
+       HE = XE(38448);
+     const hE = new Set(["note"]),
+       jE = {
+         gunHeadshot: .96,
+ ... (138 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L134-L175` → after: `L631-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L631-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/263.js#L631-L728) · [Before (L134-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/263.js#L134-L175)

```diff
-   },
-   13255: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => Uk
-     });
-     var rk = jk(1995),
-       Yk = jk(1650),
-       Qk = jk(1828),
-       wk = jk(4655),
-       Tk = jk(4721),
-       ck = jk(4877);
-     let yk = !1;
- 
-     function Uk(kk, Rk) {
-       yk ? kk() : ((0, Yk.w)(Rk.pointerKey), kk(), async function(kk) {
-         let {
- ... (26 more removed lines; see GitHub link above)
+     const SE = new class {
+       constructor() {
+         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new AE.b, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, ME.n.subscribe("appManagerUpdated|soundVolume", (EE => {
+           const mE = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
+           for (const XE of mE) XE.setGlobalVolume(EE)
+         }))
+       }
+       play(EE, mE) {
+         var XE;
+         let pE, lE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (XE = (0, qE.h)()) || void 0 === XE ? void 0 : XE.sG,
+           UE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : LE.d,
+           DE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : LE.f,
+           IE = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+         var ME;
+         (0, qE.h)() ? pE = !!Array.isArray(lE) || CE(lE) !== (null === (ME = (0, qE.h)()) || void 0 === ME ? void 0 : ME.sG): pE = !1;
+         const eE = (0, uE.d)(EE),
+ ... (82 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/264.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/264.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6)

#### 1. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L4-L9` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/264.js#L4-L7) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/264.js#L4-L9)

```diff
-   42379: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => Ik,
-       f: () => Bk,
-       i: () => Dk,
-       k: () => bk
+   38393: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       soundManager: () => SE,
+       soundVolumes: () => jE
```

#### 2. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L11-L23` → after: `L9-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/264.js#L9-L15) · [Before (L11-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/264.js#L11-L23)

```diff
-     var rk = jk(42387),
-       Yk = jk(42392);
-     const Qk = "Plugin|SeasonPass|RewardsCredited",
-       wk = 40;
-     const Tk = "Plugin|CreatorPurchases";
-     var ck = jk(13260),
-       yk = jk(42400),
-       Uk = jk(4494),
-       Ak = jk(2604),
-       Ck = jk(1802),
-       Ek = jk(3414),
-       Gk = jk(29);
-     let Lk = null;
+     var uE = XE(13259),
+       OE = XE(939),
+       pE = XE(7917),
+       lE = XE(13256),
+       UE = XE(38398),
+       DE = XE(38456),
+       qE = XE(3359);
```

#### 3. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L26` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/264.js#L18) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/264.js#L26)

```diff
-       Lk = kk
+       return EE === (0, qE.h)().iG ? (0, qE.h)().sG : EE
```

#### 4. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L28-L31` → after: `L20-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L20-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/264.js#L20-L173) · [Before (L28-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/264.js#L28-L31)

```diff
- 
-     function bk() {
-       const kk = Lk;
-       return Lk = null, kk
+     var IE = XE(475),
+       cE = XE.n(IE),
+       LE = XE(38453),
+       ME = XE(33),
+       eE = XE(25),
+       AE = XE(38407),
+       PE = XE(38410),
+       oE = XE(38414),
+       JE = XE(38422),
+       TE = XE(38427),
+       yE = XE(38439),
+       bE = XE(38446),
+       HE = XE(38448);
+     const hE = new Set(["note"]),
+       jE = {
+         gunHeadshot: .96,
+ ... (138 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L33-L35` → after: `L175-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L175-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/264.js#L175-L272) · [Before (L33-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/264.js#L33-L35)

```diff
- 
-     function Bk(kk) {
-       return "refetchCode" === kk || kk === rk.e || kk === rk.b || "devDownloadJson" === kk || kk.startsWith("Plugin")
+     const SE = new class {
+       constructor() {
+         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new AE.b, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, ME.n.subscribe("appManagerUpdated|soundVolume", (EE => {
+           const mE = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
+           for (const XE of mE) XE.setGlobalVolume(EE)
+         }))
+       }
+       play(EE, mE) {
+         var XE;
+         let pE, lE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (XE = (0, qE.h)()) || void 0 === XE ? void 0 : XE.sG,
+           UE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : LE.d,
+           DE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : LE.f,
+           IE = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+         var ME;
+         (0, qE.h)() ? pE = !!Array.isArray(lE) || CE(lE) !== (null === (ME = (0, qE.h)()) || void 0 === ME ? void 0 : ME.sG): pE = !1;
+         const eE = (0, uE.d)(EE),
+ ... (82 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/265.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/265.js` (84 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89)

#### 1. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L2)

```diff
- export const ids = [265];
+ export const ids = [264, 265];
```

#### 2. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L4-L167` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L4) · [Before (L4-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L4-L167)

```diff
-   42053: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => Kk
-     });
-     var rk = jk(76),
-       Yk = jk(1383),
-       Qk = jk.n(Yk),
-       wk = jk(5561),
-       Tk = jk(29),
-       ck = jk(3149),
-       yk = jk(5387),
-       Uk = jk(2656),
-       Ak = jk(21),
-       Ck = jk(2571),
-       Ek = jk(42060),
-       Gk = jk(4076),
- ... (148 more removed lines; see GitHub link above)
+   41609: (EE, mE, XE) => {
```

#### 3. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L169` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L6) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L169)

```diff
-       CodeEditor: () => TY
+       GiftOpening: () => lm
```

#### 4. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L171-L188` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L8-L9) · [Before (L171-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L171-L188)

```diff
-     var rk = jk(76),
-       Yk = jk(29),
-       Qk = jk(1963),
-       wk = jk(460),
-       Tk = jk(2604),
-       ck = jk(42379),
-       yk = jk(42407),
-       Uk = jk(2663),
-       Ak = jk(3454),
-       Ck = jk(1463),
-       Ek = jk(1606),
-       Gk = jk(6988),
-       Lk = jk(4311),
-       Dk = jk(1970),
-       bk = jk(117),
-       Bk = jk(2584),
- ... (2 more removed lines; see GitHub link above)
+     var uE = XE(86),
+       OE = XE(1392),
```

#### 5. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L190-L252` → after: `L11-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L11-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L11-L27) · [Before (L190-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L190-L252)

```diff
-       Sk = jk(1528),
-       qk = jk(446),
-       nk = jk(791),
-       Kk = jk(4309),
-       ak = jk(42429),
-       pk = jk(782),
-       zk = jk(41517),
-       Fk = jk(472),
-       Hk = jk(1867),
-       Zk = jk(1833),
-       tk = jk(1828),
-       Xk = jk(4260),
-       xk = jk(1413);
- 
-     function Jk(kk) {
-       let {
- ... (47 more removed lines; see GitHub link above)
+       lE = XE(1530),
+       UE = XE(25),
+       DE = XE(2018),
+       qE = XE(4493),
+       CE = XE(7006),
+       IE = XE(1991),
+       cE = XE(1897),
+       LE = XE(4216),
+       ME = XE(4487),
+       eE = XE(4206),
+       AE = XE(1441),
+       PE = XE(6131),
+       oE = XE(1412);
+     const JE = {
+       festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
+       sweater: "\u2744"
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L261-L276` → after: `L31-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L31-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L31-L36) · [Before (L261-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L261-L276)

```diff
-         files: jk,
-         activePath: Yk,
-         canEdit: Qk,
-         directoryLinked: wk,
-         pluginNames: Tk,
-         activePluginName: ck,
-         activePluginFile: yk,
-         onSelect: Uk,
-         onSelectPlugin: Ak,
-         onCreate: Ck,
-         onRename: Ek,
-         onRenameFolder: Gk,
-         onDelete: Lk,
-         onToggleDirectorySync: bk,
-         schematics: Bk,
-         onManageSchematic: Ik
+         wrap: mE,
+         className: XE,
+         rootRef: uE,
+         bodyRef: OE,
+         lidRef: lE,
+         seamRef: UE
```

#### 7. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L278-L415` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L38) · [Before (L278-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L278-L415)

```diff
-       const {
-         t: dk
-       } = (0, Sk.D)(), lk = null !== (Rk = (0, ak.e)(jk)) && void 0 !== Rk ? Rk : nk.g, qk = Object.keys(jk), [pk, Fk] = (0, rk.useState)((() => new Set)), Zk = function(kk, Rk, jk) {
-         const rk = {
-           folders: new Map,
-           files: []
-         };
-         for (const wk of kk) {
-           if (wk === Rk) continue;
-           let kk = rk;
-           for (const Rk of Vk(wk)) {
-             let jk = kk.folders.get(Rk);
-             jk || (jk = {
-               folders: new Map,
-               files: []
-             }, kk.folders.set(Rk, jk)), kk = jk
- ... (122 more removed lines; see GitHub link above)
+       const DE = JE[mE];
```

#### 8. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L417-L430` → after: `L40-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L40-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L40-L43) · [Before (L417-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L417-L430)

```diff
-         className: "CodeEditorFileTree",
-         children: [(0, xk.jsxs)("div", {
-           className: "FileTreeHeader",
-           children: [(0, xk.jsx)("span", {
-             children: "Files"
-           }), Qk && !Xk && (0, xk.jsx)(Dk.q, {
-             className: "FileTreeHeaderButton",
-             onClick: () => {
-               Nk()
-             },
-             children: (0, xk.jsx)(Hk.e, {
-               name: "plus"
-             })
-           })]
+         className: pE()("GiftBox", `GiftBoxWrap_${mE}`, XE),
+         ref: uE,
+         children: [(0, oE.jsx)("div", {
+           className: "GiftBoxPlinth"
```

#### 9. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L432-L499` → after: `L45-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L45-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L45-L78) · [Before (L432-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L432-L499)

```diff
-           className: "FileTreeList",
-           children: [Zk.map((kk => {
-             const Rk = kk.path;
-             if ("folder" === kk.kind) return (0, xk.jsx)(gk, {
-               path: Rk,
-               name: kk.name,
-               depth: kk.depth,
-               collapsed: kk.collapsed,
-               onToggle: () => {
-                 var kk;
-                 kk = Rk, Fk((Rk => {
-                   const jk = new Set(Rk);
-                   return jk.delete(kk) || jk.add(kk), jk
-                 }))
-               },
-               canCreate: Qk && !Xk,
- ... (52 more removed lines; see GitHub link above)
+           className: "GiftBoxBody",
+           ref: OE,
+           children: [(0, oE.jsxs)("div", {
+             className: "GiftBoxCube",
+             children: [(0, oE.jsxs)("div", {
+               className: "GiftBoxFace GiftBoxFront",
+               children: [DE && (0, oE.jsx)("span", {
+                 className: "GiftBoxPrint",
+                 children: DE
+               }), "blocks" === mE && (0, oE.jsxs)("svg", {
+                 className: "GiftBoxCracks",
+                 viewBox: "0 0 100 80",
+                 "aria-hidden": !0,
+                 children: [(0, oE.jsx)("polyline", {
+                   points: "50,0 44,18 56,30 47,48 58,62 52,80"
+                 }), (0, oE.jsx)("polyline", {
+ ... (18 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L501-L514` → after: `L80-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L80-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L80-L90) · [Before (L501-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L501-L514)

```diff
-                   className: "FileTreePluginName",
-                   children: (0, ak.B)(kk)
-                 }), rk.map((Rk => (0, xk.jsx)(Wk, {
-                   path: Rk,
-                   nested: !0,
-                   isActive: ck === kk && yk === Rk,
-                   canRename: !1,
-                   onSelect: () => {
-                     Ak(kk, Rk)
-                   },
-                   canDelete: !1
-                 }, Rk)))]
-               }, kk)
-             }))]
+                   className: "GiftBoxBowLoop GiftBoxBowLeft"
+                 }), (0, oE.jsx)("div", {
+                   className: "GiftBoxBowLoop GiftBoxBowRight"
+                 }), (0, oE.jsx)("div", {
+                   className: "GiftBoxBowKnot"
+                 })]
+               })]
+             })]
+           }), (0, oE.jsx)("div", {
+             className: "GiftBoxSeam",
+             ref: UE
```

#### 11. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L525` → after: `L94-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L94-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L94-L97) · [Before (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L525)

```diff
-     }));
+     }
+     var yE = XE(6796),
+       bE = XE(5057),
+       HE = XE(4016);
```

#### 12. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L527-L536` → after: `L99-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L99-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L99-L109) · [Before (L527-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L527-L536)

```diff
-     function mk(kk) {
-       return kk > 0 ? {
-         className: "Indented",
-         style: {
-           "--tree-depth": kk
-         }
-       } : {
-         className: void 0,
-         style: void 0
-       }
+     function hE(EE, mE) {
+       const [XE] = mE.cosmeticPacks;
+       return void 0 !== XE ? (0, HE.e)(XE) : mE.superDays > 0 ? EE("paymentHistory:superRankDays", {
+         count: mE.superDays
+       }) : mE.hyperDays > 0 ? EE("paymentHistory:hyperRankDays", {
+         count: mE.hyperDays
+       }) : void 0 !== mE.seasonPassLevel ? EE("paymentHistory:seasonPassLevel", {
+         level: mE.seasonPassLevel
+       }) : EE("paymentHistory:premiumCurrency", {
+         count: mE.premiumCurrency
+       })
```

#### 13. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L540-L551` → after: `L113-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L113-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L113-L119) · [Before (L540-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L540-L551)

```diff
-       let {
-         depth: Rk
-       } = kk;
-       return (0, xk.jsx)(xk.Fragment, {
-         children: Array.from({
-           length: Rk
-         }, ((kk, Rk) => (0, xk.jsx)("span", {
-           className: "FileTreeIndentGuide",
-           style: {
-             "--guide-level": Rk
-           }
-         }, Rk)))
+       var mE, XE;
+       const {
+         t: uE
+       } = (0, lE.F)(), OE = (0, bE.h)(null !== (mE = EE.message) && void 0 !== mE ? mE : "");
+       return null === OE ? null : uE(OE.key, {
+         name: EE.recipientName,
+         tier: null !== (XE = EE.tierLabel) && void 0 !== XE ? XE : ""
```

#### 14. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L557-L565` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L125-L126) · [Before (L557-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L557-L565)

```diff
-         path: Rk,
-         name: jk,
-         depth: rk,
-         collapsed: Yk,
-         onToggle: Qk,
-         canCreate: wk,
-         canRename: Tk,
-         onCreate: ck,
-         onRename: yk
+         gift: mE,
+         shown: XE
```

#### 15. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L567-L581` → after: `L128-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L128-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L128-L130) · [Before (L567-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L567-L581)

```diff
-       const Uk = [];
-       wk && Uk.push({
-         icon: "plus",
-         text: "codeEditor:newFile",
-         onPointerDown: () => {
-           ck(Rk)
-         }
-       }), Tk && Uk.push({
-         icon: "pen",
-         text: "codeEditor:renameFolder",
-         onPointerDown: () => {
-           yk(Rk)
-         }
-       });
-       const Ak = mk(rk);
+       const {
+         t: uE
+       } = (0, lE.F)(), OE = jE(mE);
```

#### 16. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L583-L601` → after: `L132-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L132-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L132-L143) · [Before (L583-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L583-L601)

```diff
-         className: lk()("FileTreeItem FileTreeFolder", Ak.className),
-         style: Ak.style,
-         children: [(0, xk.jsx)(hk, {
-           depth: rk
-         }), (0, xk.jsxs)("button", {
-           type: "button",
-           className: "FileTreeItemName",
-           "aria-expanded": !Yk,
-           onClick: Qk,
-           children: [(0, xk.jsx)(Hk.e, {
-             className: "FileTreeFolderCaret",
-             name: Yk ? "caret-right" : "caret-down"
-           }), (0, xk.jsx)(Hk.e, {
-             className: "FileTreeFolderIcon",
-             name: Yk ? "folder" : "folder-open"
-           }), jk]
- ... (3 more removed lines; see GitHub link above)
+         className: pE()("GiftOpeningCard", {
+           GiftOpeningCardShown: XE
+         }),
+         children: [(0, oE.jsx)("div", {
+           className: "GiftOpeningItem SmallTextBold",
+           children: hE(uE, mE.items)
+         }), null !== OE && (0, oE.jsx)("div", {
+           className: "GiftOpeningCardMessage SmallTextLight",
+           children: OE
+         }), (0, oE.jsx)("div", {
+           className: "GiftOpeningFrom SmallTextLight",
+           children: mE.senderName
```

#### 17. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L608-L609` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L150) · [Before (L608-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L608-L609)

```diff
-         path: Rk,
-         actions: jk
+         gift: mE
```

#### 18. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L611-L625` → after: `L152-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L152-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L152-L155) · [Before (L611-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L611-L625)

```diff
-       const Yk = (0, rk.useRef)(null);
-       return 0 === jk.length ? null : (0, xk.jsxs)("div", {
-         ref: Yk,
-         className: "FileTreeItemActions",
-         children: [(0, xk.jsx)("button", {
-           type: "button",
-           className: "FileTreeActionMenuButton",
-           "aria-label": `Actions for ${Rk}`,
-           children: (0, xk.jsx)(Hk.e, {
-             name: "ellipsis"
-           })
-         }), (0, xk.jsx)(fk.b, {
-           triggerElementRef: Yk,
-           options: jk
-         })]
+       const XE = jE(mE);
+       return null === XE ? null : (0, oE.jsx)("div", {
+         className: "GiftOpeningIntroMessage SmallTextLight",
+         children: `"${XE}"`
```

#### 19. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L631-L640` → after: `L161-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L161-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L161-L165) · [Before (L631-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L631-L640)

```diff
-         path: Rk,
-         label: jk = Rk,
-         depth: rk = 0,
-         isActive: Yk,
-         canRename: Qk,
-         onSelect: wk,
-         onRename: Tk,
-         onDelete: ck,
-         canDelete: yk,
-         nested: Uk
+         gift: mE,
+         preview: XE,
+         analyticsValue: uE,
+         onReplay: OE,
+         onClose: pE
```

#### 20. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L642-L656` → after: `L167-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L167-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L167-L171) · [Before (L642-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L642-L656)

```diff
-       const Ak = [];
-       Qk && Tk && Ak.push({
-         icon: "pen",
-         text: "codeEditor:rename",
-         onPointerDown: () => {
-           Tk(Rk)
-         }
-       }), yk && ck && Ak.push({
-         icon: "xmark",
-         text: "general:delete",
-         onPointerDown: () => {
-           ck(Rk)
-         }
-       });
-       const Ck = mk(rk);
+       const {
+         t: qE
+       } = (0, lE.F)(), {
+         gameState: CE
+       } = (0, UE.m)(["gameState"]), LE = !XE && mE.items.cosmeticPacks.length > 0 && !(0, UE.h)(CE);
```

#### 21. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L658-L668` → after: `L173-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L173-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L173-L184) · [Before (L658-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L658-L668)

```diff
-         className: lk()("FileTreeItem", Ck.className, {
-           Active: Yk,
-           Nested: Uk
-         }),
-         style: Ck.style,
-         children: [(0, xk.jsx)(hk, {
-           depth: rk
-         }), (0, xk.jsx)("button", {
-           type: "button",
-           className: "FileTreeItemName",
-           title: jk === Rk ? void 0 : Rk,
+         className: "GiftOpeningButtons",
+         children: [XE && (0, oE.jsxs)(IE.f, {
+           className: "GiftOpeningButton",
+           touchPressOn: "pointerup",
+           onClick: OE,
+           children: [(0, oE.jsx)(cE.d, {
+             name: "rotate-right"
+           }), " ", qE("giftOpening:replay")]
+         }), LE && (0, oE.jsx)(IE.f, {
+           className: "GiftOpeningButton",
+           padDefaultFocus: !0,
+           touchPressOn: "pointerup",
```

#### 22. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L670` → after: `L186-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L186-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L186-L189) · [Before (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L670)

```diff
-             wk(Rk)
+             (0, DE.reportAnalyticsClick)({
+               id: "gift.open_customise",
+               value: uE
+             }), (0, HE.i)(), pE()
```

#### 23. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L672-L675` → after: `L191-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L191-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L191-L197) · [Before (L672-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L672-L675)

```diff
-           children: jk
-         }), (0, xk.jsx)(ek, {
-           path: Rk,
-           actions: Ak
+           children: qE("general:customize")
+         }), (0, oE.jsx)(IE.f, {
+           className: "GiftOpeningButton",
+           padDefaultFocus: !LE,
+           touchPressOn: "pointerup",
+           onClick: pE,
+           children: qE(XE ? "giftOpening:back" : "giftOpening:done")
```

#### 24. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L679-L711` → after: `L201-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L201-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L201-L217) · [Before (L679-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L679-L711)

```diff
-     async function Ok(kk) {
-       const Rk = (0, ak.e)(kk);
-       if (!Rk || "" === kk[Rk].trim()) return [];
-       const {
-         collectImportedWorldCodePluginNames: rk
-       } = await Promise.all([jk.e(373), jk.e(374)]).then((() => jk(55685)));
-       return (0, vk.d)(rk(kk))
-     }
-     var Mk = jk(42438),
-       kR = jk(776),
-       RR = jk(1642);
- 
-     function jR(kk, Rk) {
-       const jk = Object.keys(kk),
-         rk = Object.keys(Rk);
-       if (jk.length !== rk.length) return !1;
- ... (17 more removed lines; see GitHub link above)
+     var iE = XE(38393);
+     const sE = {
+         1: "harp_pling",
+         2: "exp_levelup",
+         3: "trumpetFlare"
+       },
+       RE = {
+         wobble: "chestClose",
+         pop: "chestOpen",
+         sparkle: "exp_collect"
+       },
+       BE = {
+         wobble: .55,
+         pop: .8,
+         sparkle: .4,
+         sting: .7
+ ... (1 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L714-L728` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L220) · [Before (L714-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L714-L728)

```diff
-       var jk;
-       const rk = {
-           ...kk
-         },
-         Yk = (0, ak.e)(Rk),
-         Qk = (0, ak.e)(rk);
-       if (nk.g in rk && nk.k in rk) {
-         const kk = null !== Yk && void 0 !== Yk ? Yk : nk.k,
-           jk = kk === nk.g ? nk.k : nk.g;
-         var wk;
-         if (!(kk in rk)) rk[kk] = null !== (wk = Rk[kk]) && void 0 !== wk ? wk : "";
-         return delete rk[jk], rk
-       }
-       var Tk;
-       return Yk && !(Yk in rk) ? (Qk || (rk[Yk] = null !== (Tk = Rk[Yk]) && void 0 !== Tk ? Tk : ""), rk) : (Qk || Yk || (rk[nk.g] = null !== (jk = rk[nk.g]) && void 0 !== jk ? jk : "", delete rk[nk.k]), rk)
+       return "sting" === EE ? sE[mE] : RE[EE]
```

#### 26. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L732-L747` → after: `L224-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L224-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L224-L228) · [Before (L732-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L732-L747)

```diff
-       const jk = (0, ak.e)(Rk),
-         rk = nk.g in Rk && nk.k in Rk;
-       return kk.filter((kk => !(0, ak.i)(kk) || (!!rk || jk !== kk)))
-     }
-     async function wR(kk, Rk, rk) {
-       const Yk = kk.getLobbyFiles(),
-         Qk = (0, zk.p)(rk, (0, ak.r)(Yk, Rk)),
-         wk = await kk.ensureJoined(Rk),
-         ck = (0, Kk.u)(wk.docKey);
-       if (wk.doc === Qk) return;
-       for (let jk = 0; jk < 100; jk++) {
-         const jk = kk.getCollabSnapshot();
-         if (jk && (0, Kk.u)(jk.docKey) === ck && kk.getActivePath() === Rk) {
-           if (kk.replaceActiveDoc(ck, Qk)) return;
-           await (0, kR.F)(40)
-         } else await (0, kR.F)(40)
+       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       try {
+         iE.soundManager.play(fE(EE, mE), BE[EE]).rate(Math.pow(2, 2 * XE / 12))
+       } catch (uE) {
+         console.warn("[gift-opening] a sound failed to play", uE)
```

#### 27. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L780-L856` → after: `L233-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L233-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L233-L234) · [Before (L780-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L780-L856)

```diff
-       constructor(kk) {
-         this.handle = null, this.lastSynced = {}, this.lastLobbySeen = null, this.pendingDocText = new Map, this.flushingDocText = !1, this.recheckingDisk = !1, this.stopWatch = null, this.lobbyPollTimer = null, this.running = !1, this.applying = !1, this.reconcileSettled = !1, t … [truncated]
-       }
-       async writeLobbyFiles(kk) {
-         const Rk = {
-             ...this.bridge.getLobbyFiles()
-           },
-           jk = {
-             ...Rk
-           };
-         for (const {
-             path: Qk,
-             text: wk
-           }
-           of kk) jk[Qk] = wk;
-         if (!kk.every((kk => {
- ... (61 more removed lines; see GitHub link above)
+       constructor(EE, mE) {
+         this.parts = EE, this.options = mE, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
```

#### 28. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L858-L859` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L236-L237) · [Before (L858-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L858-L859)

```diff
-       stopContinuousSync() {
-         this.flushDocTextToDisk(), this.running = !1, this.stopWatch && (this.stopWatch(), this.stopWatch = null), this.lobbyPollTimer && (clearInterval(this.lobbyPollTimer), this.lobbyPollTimer = null)
+       setPhase(EE) {
+         this.phase = EE, this.options.onPhase(EE)
```

#### 29. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L861-L862` → after: `L239-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L239-L240) · [Before (L861-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L861-L862)

```diff
-       async onLobbyFilesChanged(kk) {
-         this.handle && await this.scaffoldLocalTypes(this.handle, kk), this.running && this.handle && !this.applying && await this.applyRemoteTreeToDisk(kk)
+       at(EE, mE) {
+         this.timers.push(setTimeout(mE, EE))
```

#### 30. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L864-L870` → after: `L242-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L242-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L242-L246) · [Before (L864-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L864-L870)

```diff
-       async onDocTextChanged(kk, Rk) {
-         if (!this.handle) return;
-         const jk = [this.scaffoldLocalTypes(this.handle, {
-           ...this.bridge.getLobbyFiles(),
-           [kk]: Rk
-         })];
-         this.running && (this.pendingDocText.set(kk, Rk), jk.push(this.flushDocTextToDisk())), await Promise.all(jk)
+       animate(EE, mE, XE) {
+         this.animations.push(EE.animate(mE, {
+           fill: "forwards",
+           ...XE
+         }))
```

#### 31. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L872-L889` → after: `L248-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L248-L249) · [Before (L872-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L872-L889)

```diff
-       async flushDocTextToDisk() {
-         if (this.flushingDocText || this.applying || !this.handle || 0 === this.pendingDocText.size) return;
-         const kk = this.handle;
-         this.flushingDocText = !0, this.applying = !0;
-         try {
-           for (; this.pendingDocText.size > 0;) {
-             const Rk = [...this.pendingDocText];
-             this.pendingDocText.clear();
-             for (const [jk, rk] of Rk) this.lastSynced[jk] !== rk && (await (0, Mk.Q)(kk, jk, rk), this.lastSynced = {
-               ...this.lastSynced,
-               [jk]: rk
-             })
-           }
-         } catch (Rk) {
-           console.error("[WorldCodeDirectorySync] Failed to write remote doc to disk", Rk), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
-         } finally {
- ... (2 more removed lines; see GitHub link above)
+       markOpened() {
+         this.opened || (this.opened = !0, this.options.onOpened())
```

#### 32. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L891-L892` → after: `L251-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L251-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L251-L278) · [Before (L891-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L891-L892)

```diff
-       settleAfterApplying() {
-         this.flushDocTextToDisk(), this.recheckDiskFiles()
+       arrive() {
+         const {
+           timeline: EE,
+           reducedMotion: mE
+         } = this.options, XE = mE ? [{
+           opacity: 0
+         }, {
+           opacity: 1
+         }] : [{
+           transform: "translateY(-140%) scale(0.9)",
+           opacity: 0,
+           easing: "cubic-bezier(0.55, 0, 1, 0.45)"
+         }, {
+           transform: "translateY(0) scale(1.14, 0.86)",
+           opacity: 1,
+           offset: .68
+ ... (12 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L894-L903` → after: `L280-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L280-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L280-L288) · [Before (L894-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L894-L903)

```diff
-       async recheckDiskFiles() {
-         if (this.running && this.handle && !this.applying && !this.recheckingDisk) {
-           this.recheckingDisk = !0;
-           try {
-             await this.onDiskFilesChanged(await (0, Mk.v)(this.handle))
-           } catch (kk) {
-             console.error("[WorldCodeDirectorySync] Failed to re-check disk after sync", kk)
-           } finally {
-             this.recheckingDisk = !1
-           }
+       tap() {
+         switch (this.phase) {
+           case "wait":
+             return void(this.options.reducedMotion ? this.openQuietly() : this.charge());
+           case "charge":
+             return this.clearTimers(), this.cancelAnimations(), void this.burst(this.options.timeline.burstAt);
+           case "reveal":
+           case "card":
+             return void this.skip()
```

#### 34. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L906-L950` → after: `L291-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L291-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L291-L308) · [Before (L906-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L906-L950)

```diff
-       async runInitialReconcileAndSync() {
-         if (this.handle && !this.reconcileInFlight) {
-           this.reconcileInFlight = !0;
-           try {
-             if (!await (0, Mk.j)(this.handle, "readwrite")) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncPermissionDenied"), "warning"), void(this.reconcileSettled = !0);
-             await this.bridge.pullLobbyFiles();
-             const Rk = this.bridge.getLobbyFiles(),
-               jk = await (0, Mk.v)(this.handle);
-             for (const kk of Object.keys(Rk).filter(ik.c)) {
-               if (jk[kk] === Mk.p) return void this.bridge.setMessage(`Move ${kk} outside the linked folder before syncing its placeholder.`, "warning");
-               jk[kk] = ik.l
-             }
-             if (jR(jk, Rk)) {
-               for (const kk of Object.keys(Rk).filter(ik.c)) await (0, Mk.Q)(this.handle, kk, ik.l);
-               return this.lastSynced = {
-                 ...jk
- ... (29 more removed lines; see GitHub link above)
+       openQuietly() {
+         this.setPhase("reveal"), this.markOpened(), this.animate(this.parts.body, [{
+           opacity: 1
+         }, {
+           opacity: 0
+         }], {
+           duration: 300
+         }), this.animate(this.parts.character, [{
+           opacity: 0,
+           transform: "scale(0.95)"
+         }, {
+           opacity: 1,
+           transform: "none"
+         }], {
+           duration: 300
+         }), KE("sting", this.options.tier), this.at(300, (() => {
+ ... (2 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L952-L1012` → after: `L310-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L310-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L310-L336) · [Before (L952-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L952-L1012)

```diff
-       async promptReconcile(kk) {
-         return await new Promise((Rk => {
-           const jk = [{
-               choice: "local",
-               Button: Dk.d,
-               labelKey: "directorySyncUseLocal",
-               descriptionKey: "directorySyncUseLocalDescription"
-             }, {
-               choice: "live",
-               Button: Dk.d,
-               labelKey: "directorySyncUseLive",
-               descriptionKey: "directorySyncUseLiveDescription"
-             }, {
-               choice: "unlink",
-               Button: Dk.d,
-               labelKey: "directorySyncUseUnlink",
- ... (45 more removed lines; see GitHub link above)
+       charge() {
+         const {
+           timeline: EE,
+           tier: mE,
+           fx: XE
+         } = this.options;
+         this.setPhase("charge");
+         const uE = EE.wobbles,
+           OE = EE.burstAt,
+           pE = (EE.chargeMs - 80) / uE.length,
+           lE = [{
+             transform: "none",
+             offset: 0
+           }, {
+             transform: "scale(1.06, 0.92)",
+             offset: 80 / OE
+ ... (11 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1016-L1061` → after: `L385-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L385-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L385-L390) · [Before (L1016-L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L1016-L1061)

```diff
-       beginWatch() {
-         this.handle && (this.stopContinuousSync(), this.reconcileSettled = !0, this.running = !0, this.stopWatch = (0, Mk.I)(this.handle, (kk => {
-           this.onDiskFilesChanged(kk)
-         })), this.lobbyPollTimer = setInterval((() => {
-           this.pollRemoteLobbyFiles()
-         }), 2e3))
-       }
-       async pollRemoteLobbyFiles() {
-         if (this.running && !this.applying) try {
-           await this.bridge.pullLobbyFiles()
-         } catch (kk) {
-           console.error("[WorldCodeDirectorySync] Lobby poll failed", kk)
-         }
-       }
-       async onDiskFilesChanged(kk) {
-         if (!this.running || !this.handle || this.applying) return;
- ... (30 more removed lines; see GitHub link above)
+       boxCentre() {
+         const EE = this.parts.box.getBoundingClientRect();
+         return {
+           x: EE.left + EE.width / 2,
+           y: EE.top + .45 * EE.height,
+           floorY: EE.bottom
```

#### 37. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1064-L1067` → after: `L393-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L393-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L393-L489) · [Before (L1064-L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L1064-L1067)

```diff
-       async persistEntryRepair(kk, Rk) {
-         if (this.handle) {
-           for (const jk of Object.keys(kk)) jk in Rk || await (0, Mk.y)(this.handle, jk);
-           for (const [jk, rk] of Object.entries(Rk)) kk[jk] !== rk && await (0, Mk.Q)(this.handle, jk, rk)
+       burst(EE) {
+         const {
+           timeline: mE,
+           tier: XE,
+           fx: uE
+         } = this.options;
+         if (this.popped) return;
+         this.popped = !0, this.markOpened();
+         const OE = mE => Math.max(0, mE - EE),
+           pE = {
+             duration: 620,
+             easing: gE
+           };
+         this.animate(this.parts.lid, [{
+           transform: "translateY(-0.36em)"
+         }, {
+ ... (81 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1070-L1106` → after: `L505-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L505-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L505-L539) · [Before (L1070-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L1070-L1106)

```diff
-       async applyRemoteTreeToDisk(kk) {
-         if (!this.handle) return;
-         const Rk = this.lastLobbySeen;
-         if (null === Rk) return void(this.lastLobbySeen = {
-           ...kk
-         });
-         const jk = Object.keys(kk).filter((jk => Rk[jk] !== kk[jk])),
-           rk = Object.keys(Rk).filter((Rk => !(Rk in kk)));
-         if (0 !== jk.length || 0 !== rk.length) {
-           this.applying = !0;
-           try {
-             for (const Rk of [...rk, ...jk]) try {
-               if (Rk in kk) await (0, Mk.Q)(this.handle, Rk, kk[Rk]), this.lastSynced = {
-                 ...this.lastSynced,
-                 [Rk]: kk[Rk]
-               }, this.lastLobbySeen = {
- ... (21 more removed lines; see GitHub link above)
+       reveal() {
+         const {
+           timeline: EE,
+           tier: mE,
+           fx: XE
+         } = this.options;
+         this.setPhase("reveal"), this.animate(this.parts.character, [{
+           opacity: 0,
+           transform: "translateY(30%) scale(0.5)"
+         }, {
+           opacity: 1,
+           transform: "translateY(-4%) scale(1.08)",
+           offset: .6
+         }, {
+           opacity: 1,
+           transform: "none"
+ ... (19 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1108-L1117` → after: `L541-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L541-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L541-L543) · [Before (L1108-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L1108-L1117)

```diff
-       async renameLobbyEntryIfSwitched(kk, Rk) {
-         const jk = function(kk, Rk) {
-           const jk = (0, ak.e)(kk),
-             rk = (0, ak.e)(Rk);
-           return jk && rk && jk !== rk ? {
-             from: jk,
-             to: rk
-           } : null
-         }(kk, Rk);
-         return !!jk && (this.bridge.renameFile(jk.from, jk.to), await this.bridge.waitForLobbyPath(jk.to, !0), !0)
+       cancelAnimations() {
+         for (const EE of this.animations) EE.cancel();
+         this.animations = []
```

#### 40. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1119-L1143` → after: `L545-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L545-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L545-L547) · [Before (L1119-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L1119-L1143)

```diff
-       async applyLocalTreeToLobby(kk) {
-         var Rk;
-         const jk = this.bridge.getActivePath();
-         await this.renameLobbyEntryIfSwitched(this.bridge.getLobbyFiles(), kk);
-         const rk = this.bridge.getLobbyFiles(),
-           Yk = rR(rk, kk),
-           Qk = QR(Yk.deletes, rk);
-         for (const yk of Yk.creates)(0, ik.c)(yk) || (this.bridge.createFile(yk, {
-           focus: !1
-         }), await this.bridge.waitForLobbyPath(yk, !0));
-         for (const yk of Qk)(0, ik.c)(yk) || (this.bridge.deleteFile(yk), await this.bridge.waitForLobbyPath(yk, !1));
-         if (!(0, ak.e)(this.bridge.getLobbyFiles()) && !(0, ak.e)(kk)) {
-           if (this.bridge.createFile(nk.g, {
-               focus: !1
-             }), await this.bridge.waitForLobbyPath(nk.g, !0), !this.handle) return;
-           await (0, Mk.Q)(this.handle, nk.g, ""), kk = {
- ... (9 more removed lines; see GitHub link above)
+       clearTimers() {
+         for (const EE of this.timers) clearTimeout(EE);
+         this.timers = []
```

#### 41. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1145-L1155` → after: `L549-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L549-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L549-L550) · [Before (L1145-L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L1145-L1155)

```diff
-       async pushDiskDeltaToLobby(kk, Rk) {
-         const jk = this.bridge.getActivePath(),
-           rk = await this.renameLobbyEntryIfSwitched(Rk, kk) ? this.bridge.getLobbyFiles() : Rk,
-           Yk = rR(this.lastSynced, kk),
-           Qk = QR(Yk.deletes, rk).filter((kk => kk in rk));
-         for (const wk of Yk.creates)(0, ik.c)(wk) || (wk in this.bridge.getLobbyFiles() || (this.bridge.createFile(wk, {
-           focus: !1
-         }), await this.bridge.waitForLobbyPath(wk, !0)), await wR(this.bridge, wk, kk[wk]));
-         for (const wk of Qk)(0, ik.c)(wk) ? await this.bridge.deleteSchematic(wk) : (this.bridge.deleteFile(wk), await this.bridge.waitForLobbyPath(wk, !1));
-         for (const wk of Yk.updates)(0, ik.c)(wk) || await wR(this.bridge, wk, kk[wk]);
-         jk in this.bridge.getLobbyFiles() && this.bridge.getActivePath() !== jk && await this.bridge.ensureJoined(jk)
+       dispose() {
+         this.clearTimers(), this.cancelAnimations(), this.parts.body.style.removeProperty("opacity"), this.parts.character.style.removeProperty("opacity"), this.parts.character.style.removeProperty("transform")
```

#### 42. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1158-L1568` → after: `L553-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L553-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L553-L598) · [Before (L1158-L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L1158-L1568)

```diff
-     var cR = jk(1543);
- 
-     function yR() {
-       const {
-         websocketUrl: kk,
-         gameNameWithVariation: Rk,
-         lobbyName: jk
-       } = Tk.gameBridge.latest("connectedGame");
-       return {
-         gsUrl: cR.clientSideServerUrls.getHttpUrlFromWebSocketUrl(kk),
-         gameNameWithVariation: Rk,
-         lobbyName: jk
-       }
-     }
-     async function UR(kk) {
-       const {
- ... (395 more removed lines; see GitHub link above)
+     var xE = XE(5062);
+     const NE = {
+       2: 500,
+       3: 1200
+     };
+     const FE = {
+       1: {
+         arriveMs: 450,
+         wobbles: [5, 9],
+         chargeMs: 500,
+         hitStopMs: 80,
+         revealAt: 700,
+         cardAt: 1050,
+         buttonsAt: 2400,
+         burstParticles: 50,
+         flashAlpha: .25,
+ ... (30 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1572-L1573` → after: `L603-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L603-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L603-L604) · [Before (L1572-L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L1572-L1573)

```diff
-         ids: [kk],
-         active: kk
+         ...mE,
+         burstAt: mE.chargeMs + mE.hitStopMs
```

#### 44. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1577-L1580` → after: `L608-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L608-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L608-L610) · [Before (L1577-L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L1577-L1580)

```diff
-       left: [xR("chat")],
-       right: [xR("worldView"), xR("docs"), xR("ai")],
-       top: [],
-       bottom: [xR("console")]
+       1: "#5ab8ff",
+       2: "#b673ff",
+       3: "#ffc83d"
```

#### 45. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1583-L1596` → after: `L613-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L613-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L613-L620) · [Before (L1583-L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L1583-L1596)

```diff
-     function NR(kk) {
-       return "left" === kk || "right" === kk
-     }
- 
-     function vR(kk, Rk) {
-       return XR.find((jk => kk[jk].some((kk => kk.ids.includes(Rk)))))
-     }
- 
-     function fR(kk, Rk) {
-       return kk[vR(kk, Rk)].find((kk => kk.ids.includes(Rk)))
-     }
- 
-     function iR(kk, Rk) {
-       return Object.fromEntries(XR.map((jk => [jk, kk[jk].map(Rk).filter((kk => kk.ids.length > 0))])))
+     function vE(EE, mE, XE) {
+       const uE = document.createElement("canvas"),
+         OE = Math.ceil(EE * mE);
+       uE.width = OE, uE.height = OE;
+       const pE = uE.getContext("2d");
+       return pE && XE(pE, OE), {
+         image: uE
+       }
```

#### 46. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1600-L1606` → after: `L624-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L624-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L624-L626) · [Before (L1600-L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L1600-L1606)

```diff
-       const jk = kk.ids.indexOf(Rk);
-       if (-1 === jk) return kk;
-       const rk = kk.ids.filter((kk => kk !== Rk));
-       return {
-         ids: rk,
-         active: kk.active === Rk ? rk[Math.min(jk, rk.length - 1)] : kk.active
-       }
+       return vE(16, mE, ((mE, XE) => {
+         mE.fillStyle = EE, mE.fillRect(.3 * XE, 0, .4 * XE, XE)
+       }))
```

#### 47. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1610-L1625` → after: `L630-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L630-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L630-L632) · [Before (L1610-L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L1610-L1625)

```diff
-       if ("join" in jk) return jk.join === Rk ? kk : iR(kk, (kk => {
-         const rk = VR(kk, Rk);
-         return rk.ids.includes(jk.join) ? {
-           ids: [...rk.ids, Rk],
-           active: Rk
-         } : rk
-       }));
-       const rk = iR(kk, (kk => VR(kk, Rk)));
-       return rk[jk.dock].push(xR(Rk)), rk
-     }
- 
-     function uR(kk, Rk) {
-       return fR(kk, Rk).active === Rk ? kk : iR(kk, (kk => kk.ids.includes(Rk) ? {
-         ...kk,
-         active: Rk
-       } : kk))
+       return vE(14, XE, ((XE, uE) => {
+         XE.fillStyle = mE, XE.fillRect(0, 0, uE, uE), XE.fillStyle = EE, XE.fillRect(0, 0, uE, .35 * uE)
+       }))
```

#### 48. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1629-L1633` → after: `L636-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L636-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L636-L642) · [Before (L1629-L1633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L1629-L1633)

```diff
-       return iR(kk, (kk => {
-         const jk = kk.ids.filter((kk => Rk.includes(kk)));
-         return {
-           ids: jk,
-           active: jk.includes(kk.active) ? kk.active : jk[0]
+       return vE(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, mE, ((mE, XE) => {
+         const uE = XE / 2;
+         mE.fillStyle = EE, mE.beginPath();
+         for (let EE = 0; EE < 10; EE++) {
+           const XE = EE % 2 === 0 ? uE : .45 * uE,
+             OE = -Math.PI / 2 + EE * Math.PI / 5;
+           mE.lineTo(uE + Math.cos(OE) * XE, uE + Math.sin(OE) * XE)
```

#### 49. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1639-L1667` → after: `L649-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L649-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L649-L652) · [Before (L1639-L1667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L1639-L1667)

```diff
-       return XR.every((jk => kk[jk].length === Rk[jk].length && kk[jk].every(((kk, rk) => {
-         const Yk = Rk[jk][rk];
-         return kk.active === Yk.active && kk.ids.length === Yk.ids.length && kk.ids.every(((kk, Rk) => Yk.ids[Rk] === kk))
-       }))))
-     }
-     const hR = new aR.b("codeEditorPanelDocks", JR, (function(kk) {
-       if ("object" !== typeof kk || null === kk) return null;
-       const Rk = new Set,
-         jk = Object.fromEntries(XR.map((jk => {
-           const rk = kk[jk],
-             Yk = (Array.isArray(rk) ? rk : []).flatMap((kk => {
-               if ("object" !== typeof kk || null === kk) return [];
-               const {
-                 ids: jk,
-                 active: rk
-               } = kk, Yk = (Array.isArray(jk) ? jk : []).filter((kk => !(!ZR.includes(kk) || Rk.has(kk)) && (Rk.add(kk), !0)));
- ... (13 more removed lines; see GitHub link above)
+       return vE(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, mE, ((mE, XE) => {
+         const uE = mE.createRadialGradient(XE / 2, XE / 2, 0, XE / 2, XE / 2, XE / 2);
+         uE.addColorStop(0, "rgba(255,255,255,1)"), uE.addColorStop(.25, EE), uE.addColorStop(1, "rgba(0,0,0,0)"), mE.fillStyle = uE, mE.fillRect(0, 0, XE, XE)
+       }))
```

#### 50. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1669-L1730` → after: `L654-L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L654-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L654-L660) · [Before (L1669-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L1669-L1730)

```diff
- 
-     function eR(kk) {
-       let {
-         ids: Rk,
-         front: jk,
-         closers: rk,
-         activate: Yk,
-         onPress: Qk,
-         consumeClick: wk
-       } = kk;
-       const {
-         t: Tk
-       } = (0, Sk.D)();
-       return (0, xk.jsx)("div", {
-         className: "PanelTabStrip",
-         role: "tablist",
- ... (46 more removed lines; see GitHub link above)
+     const rE = {
+       classic: EE => [nE("#e63946", EE), nE("#ffffff", EE), nE("#ffd166", EE), nE("#2a9d8f", EE), YE("#ffd166", EE, 14)],
+       blocks: EE => [VE("#6abe30", "#8a5a33", EE), VE("#8a5a33", "#6d4426", EE), VE("#9da3a6", "#7b8083", EE), VE("#7ff3f0", "#3fb7c0", EE)],
+       sweater: EE => [kE("#ffffff", EE, 18), kE("#dff3ff", EE, 12), YE("#ffffff", EE, 12)],
+       festive: EE => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((mE => function(EE, mE) {
+         return vE(26, mE, ((mE, XE) => {
+           mE.font = `${Math.round(.8*XE)}px sans-serif`, mE.textAlign = "center", mE.textBaseline = "middle", mE.fillText(EE, XE / 2, XE / 2 + .05 * XE)
```

#### 51. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1732-L1849` → after: `L662-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L662-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L662-L697) · [Before (L1732-L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L1732-L1849)

```diff
-       })
-     }
-     const WR = [
-         ["worldView", "max(18rem, 40%)"],
-         ["docs", "40%"],
-         ["ai", "max(18rem, 36%)"],
-         ["console", "max(18rem, 28%)"],
-         ["chat", "max(16rem, 24%)"]
-       ],
-       OR = ["ai", "docs"];
- 
-     function MR(kk) {
-       return kk.includes("console") ? "max(10rem, 45%)" : kk.some((kk => OR.includes(kk))) ? "max(18rem, 38%)" : "max(12rem, 30%)"
-     }
- 
-     function kj(kk) {
- ... (102 more removed lines; see GitHub link above)
+       }(mE, EE)))
+     };
+     const ZE = {
+       classic: {
+         gravity: 1e3,
+         speed: [380, 760],
+         lifeMs: [1e3, 1500],
+         drag: .35,
+         bounce: !1,
+         flutter: !0
+       },
+       blocks: {
+         gravity: 1500,
+         speed: [320, 700],
+         lifeMs: [1100, 1500],
+         drag: .6,
+ ... (20 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1852` → after: `L700-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L700-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L700-L701) · [Before (L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L1852)

```diff
-       return [kk.left + kk.width / 2, kk.top + kk.height / 2]
+       let [mE, XE] = EE;
+       return mE + Math.random() * (XE - mE)
```

#### 53. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1856-L1862` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L705) · [Before (L1856-L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L1856-L1862)

```diff
-       const [Rk, jk] = Yj(kk);
-       return {
-         left: Rk - 70,
-         top: jk - 70,
-         width: 140,
-         height: 140
-       }
+       return EE[Math.floor(Math.random() * EE.length)]
```

#### 54. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1864-L1881` → after: `L707-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L707-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L707-L767) · [Before (L1864-L1881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L1864-L1881)

```diff
- 
-     function wj(kk, Rk) {
-       const {
-         left: jk,
-         top: rk,
-         width: Yk,
-         height: Qk
-       } = kk;
-       return Rk ? {
-         left: jk,
-         top: rk + Qk / 2,
-         width: Yk,
-         height: Qk / 2
-       } : {
-         left: jk + Yk / 2,
-         top: rk,
- ... (2 more removed lines; see GitHub link above)
+     class tE {
+       constructor(EE, mE) {
+         var XE, uE, OE;
+         this.canvas = EE, this.options = mE, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
+           const mE = Math.min(EE - this.lastAt, 50);
+           this.lastAt = EE, this.spawnLingering(mE), this.step(mE), this.draw();
+           const XE = EE < this.embersUntil || EE < this.rainUntil;
+           this.frame = this.particles.length > 0 || XE ? requestAnimationFrame(this.KI) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
+         }, this.context = EE.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, mE.phone ? 1.5 : 2), this.sprites = (XE = mE.wrap, uE = GE[mE.tier], OE = this.scale, {
+           burst: rE[XE](OE),
+           spark: kE(uE, OE),
+           rain: [YE("#ffc83d", OE, 16), nE("#ffc83d", OE), nE("#fff1b8", OE)]
+         }), this.resize()
+       }
+       resize() {
+         const {
+ ... (45 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1883-L1896` → after: `L769-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L769-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L769-L803) · [Before (L1883-L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L1883-L1896)

```diff
-     }
- 
-     function Tj(kk, Rk) {
-       let {
-         main: jk,
-         centre: rk
-       } = Rk;
-       if (NR(kk)) {
-         const Rk = .3 * rk.width;
-         return {
-           left: "left" === kk ? rk.left : rk.left + rk.width - Rk,
-           top: jk.top,
-           width: Rk,
-           height: jk.height
+       burst(EE, mE, XE, uE) {
+         const OE = ZE[this.options.wrap];
+         for (let pE = 0; pE < this.count(XE); pE++) {
+           const XE = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
+             pE = dE(OE.speed);
+           this.add({
+             sprite: aE(this.sprites.burst),
+             x: EE + 30 * (Math.random() - .5),
+             y: mE,
+             SF: Math.cos(XE) * pE,
+             jF: Math.sin(XE) * pE,
+             gravity: OE.gravity,
+             drag: OE.drag,
+             spin: 14 * (Math.random() - .5),
+             flutterSpeed: OE.flutter ? dE([8, 16]) : 0,
+             size: dE([.7, 1.15]),
+ ... (19 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1899-L1904` → after: `L806-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L806-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L806-L808) · [Before (L1899-L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L1899-L1904)

```diff
-       const Yk = .3 * rk.height;
-       return {
-         left: rk.left,
-         top: "top" === kk ? rk.top : rk.top + rk.height - Yk,
-         width: rk.width,
-         height: Yk
+       linger(EE, mE, XE) {
+         const uE = performance.now();
+         this.embersX = EE, this.embersUntil = uE + mE, this.rainUntil = XE ? uE + Math.min(mE, 1800) : 0, this.wake()
```

#### 57. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1906-L1921` → after: `L810-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L810-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L810-L838) · [Before (L1906-L1921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L1906-L1921)

```diff
-     }
- 
-     function cj(kk, Rk, jk, rk) {
-       return NR(kk) ? jk.codeWidth + rk - Rk.width < 280 : jk.code.height + rk - Rk.height < 160
-     }
- 
-     function yj(kk, Rk, jk) {
-       const [rk, Yk] = Yj(Rk), Qk = kk.filter((kk => "worldView" !== kk));
-       let wk = null,
-         Tk = 1 / 0;
-       for (const ck of Qk.length > 0 ? Qk : kk) {
-         const kk = jk.groups[ck];
-         if (kk) {
-           const [Rk, jk] = Yj(kk), Qk = Math.hypot(Rk - rk, jk - Yk);
-           Qk < Tk && (wk = ck, Tk = Qk)
-         }
+       spawnLingering(EE) {
+         const {
+           clientWidth: mE,
+           clientHeight: XE
+         } = this.canvas, uE = performance.now(), OE = (uE < this.embersUntil ? this.count(14) : 0) + (uE < this.rainUntil ? this.count(50) : 0);
+         for (this.spawnCarry += OE * EE / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, uE < this.rainUntil && Math.random() < .75 ? this.add({
+           sprite: aE(this.sprites.rain),
+           x: Math.random() * mE,
+           y: -20,
+           SF: 60 * (Math.random() - .5),
+           jF: dE([160, 320]),
+           gravity: 500,
+           drag: .2,
+           spin: 8 * (Math.random() - .5),
+           flutterSpeed: dE([6, 12]),
+           size: dE([.6, 1]),
+ ... (13 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1923-L1992` → after: `L840-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L840-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L840-L864) · [Before (L1923-L1992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L1923-L1992)

```diff
-       return wk
-     }
- 
-     function Uj(kk, Rk, jk, rk) {
-       const Yk = PR(kk, Rk),
-         Qk = XR.flatMap((kk => Yk[kk].filter((kk => !kk.ids.includes(jk))).map((kk => kk.active)))),
-         wk = kk => Yk[kk].filter((kk => kk.ids.some((kk => kk !== jk)))).length + 1,
-         Tk = vR(kk, jk),
-         ck = 1 === Yk[Tk].length && 1 === Yk[Tk][0].ids.length && !!rk.docks[Tk],
-         yk = kk => ck && NR(kk) === NR(Tk) ? NR(kk) ? rk.docks[Tk].width : rk.docks[Tk].height : 0,
-         Uk = Yk[Tk].some((kk => 1 === kk.ids.length && kk.ids[0] === jk)),
-         Ak = kk => {
-           const Rk = rk.docks[kk];
-           if (!Rk || kk === Tk && Uk) return !1;
-           const Qk = ((kk, Rk) => {
-             const Qk = Yk[kk].findIndex((kk => kk.ids.includes("worldView"))),
- ... (54 more removed lines; see GitHub link above)
+       clear() {
+         var EE;
+         this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (EE = this.context) || void 0 === EE || EE.clearRect(0, 0, this.canvas.width, this.canvas.height)
+       }
+       stop() {
+         this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
+       }
+       wake() {
+         0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.KI), this.canvas.style.visibility = "visible")
+       }
+       step(EE) {
+         const mE = EE / 1e3;
+         let XE = 0;
+         for (const uE of this.particles)
+           if (uE.ageMs += EE, !(uE.ageMs >= uE.lifeMs)) {
+             if ("converge" === uE.motion) {
+ ... (9 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1994-L1995` → after: `L866-L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L866-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L866-L867) · [Before (L1994-L1995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L1994-L1995)

```diff
-       for (const Ik of Qk) {
-         const kk = rk.groups[Ik];
+       draw() {
+         const EE = this.context;
```

#### 60. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1997-L2009` → after: `L869-L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L869-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L869-L883) · [Before (L1997-L2009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L1997-L2009)

```diff
-           const [Rk, jk] = Yj(kk);
-           Ck.push({
-             key: `tab-${Ik}`,
-             kind: "tab",
-             arrow: null,
-             x: Rk,
-             y: jk,
-             place: {
-               join: Ik
-             },
-             preview: kk,
-             keepsCodeRoom: !1
-           })
+           EE.setTransform(1, 0, 0, 1, 0, 0), EE.clearRect(0, 0, this.canvas.width, this.canvas.height);
+           for (const mE of this.particles) {
+             const XE = mE.ageMs / mE.lifeMs,
+               uE = "converge" === mE.motion ? .35 + .65 * XE : Math.min(1, 4 * (1 - XE)),
+               OE = mE.size,
+               pE = Math.cos(mE.rotation) * OE,
+               lE = Math.sin(mE.rotation) * OE,
+               UE = 0 === mE.flutterSpeed ? 1 : Math.cos(mE.flutter);
+             EE.globalAlpha = uE, EE.globalCompositeOperation = mE.additive ? "lighter" : "source-over", EE.setTransform(pE * UE, lE * UE, -lE, pE, mE.x * this.scale, mE.y * this.scale);
+             const {
+               image: DE
+             } = mE.sprite;
+             EE.drawImage(DE, -DE.width / 2, -DE.height / 2)
+           }
+           EE.globalAlpha = 1, EE.globalCompositeOperation = "source-over"
```

#### 61. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2027-L2042` → after: `L887-L892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L887-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L887-L892) · [Before (L2027-L2042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L2027-L2042)

```diff
-     const Cj = {
-       left: {
-         name: "arrow-left"
-       },
-       right: {
-         name: "arrow-left",
-         flip: "horizontal"
-       },
-       top: {
-         name: "arrow-up"
-       },
-       bottom: {
-         name: "arrow-up",
-         flip: "vertical"
-       }
-     };
+     var Em = XE(4160),
+       mm = XE(2091),
+       Xm = XE(2093),
+       um = XE(3283);
+     var Om = XE(4506);
+     const pm = 5e3;
```

#### 62. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2046` → after: `L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L896) · [Before (L2046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L2046)

```diff
-         drag: Rk
+         request: mE
```

#### 63. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2050-L2176` → after: `L900-L907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L900-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L900-L907) · [Before (L2050-L2176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L2050-L2176)

```diff
-       } = (0, Sk.D)(), {
-         main: rk,
-         guides: Yk,
-         target: Qk
-       } = Rk, wk = kk => ({
-         left: kk.left - rk.left,
-         top: kk.top - rk.top,
-         width: kk.width,
-         height: kk.height
-       }), Tk = Yk.some((kk => "compass" === kk.kind)), ck = Rk.x - rk.left > rk.width - 200;
-       return (0, xk.jsxs)("div", {
-         className: "PanelDockGuides",
-         children: [Qk && (0, xk.jsx)("div", {
-           className: "PanelDockPreview",
-           style: wk(Qk.preview)
-         }), Tk && (0, xk.jsx)(Ek.b, {
- ... (111 more removed lines; see GitHub link above)
+       } = (0, lE.F)(), {
+         userContext: OE
+       } = (0, AE.d)(), {
+         gift: JE,
+         preview: bE
+       } = mE, {
+         isTouchScreen: HE
+       } = (0, UE.m)(["isTouchScreen"]), hE = function(EE) {
```

#### 64. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2178-L2237` → after: `L909-L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L909-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L909-L919) · [Before (L2178-L2237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L2178-L2237)

```diff
-         null === (kk = Tk.current) || void 0 === kk || kk.call(Tk)
-       }), []));
-       const yk = (0, rk.useCallback)(((kk, Rk) => {
-         if (0 !== Rk.button || Tk.current) return;
-         Rk.preventDefault();
-         const jk = Rk.currentTarget,
-           rk = jk.closest(".CodeEditorMainArea"),
-           {
-             pointerId: Yk,
-             clientX: yk,
-             clientY: Uk
-           } = Rk;
-         let Ak = null;
-         ck.current = !1;
-         const Ck = Rk => {
-             if (Rk.pointerId === Yk) {
- ... (44 more removed lines; see GitHub link above)
+         const XE = xE.i.find((mE => mE.id === EE));
+         return null !== (mE = null === XE || void 0 === XE ? void 0 : XE.id) && void 0 !== mE ? mE : "classic"
+       }(JE.wrap), jE = (sE = JE.gems) >= NE[3] ? 3 : sE >= NE[2] ? 2 : 1;
+       var sE;
+       const RE = `${hE}:t${jE}`,
+         [BE] = (0, uE.useState)((() => function(EE, mE) {
+           const [XE] = EE.cosmeticPacks;
+           let uE = null;
+           if ((0, Em.c)(EE) ? uE = "rank" : void 0 === XE && EE.premiumCurrency > 0 && (uE = "gems"), void 0 === XE) return {
+             cosmetics: mE,
+             badge: uE
```

#### 65. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2239-L2253` → after: `L921-L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L921-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L921-L959) · [Before (L2239-L2253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L2239-L2253)

```diff
-         Tk.current = bk, jk.setPointerCapture(Yk), window.addEventListener("pointermove", Ck), window.addEventListener("pointerup", Ek), window.addEventListener("lostpointercapture", Gk)
-       }), []);
-       return {
-         drag: Yk,
-         press: yk,
-         consumeClick: (0, rk.useCallback)((() => ck.current), [])
-       }
-     }
- 
-     function lj() {
-       const kk = (0, FR.o)(HR.i),
-         [Rk, jk] = (0, aR.y)(hR),
-         rk = kk ? JR : Rk,
-         Yk = mR(rk, JR) ? null : () => {
-           jk(JR)
+           const OE = (0, mm.e)(XE),
+             pE = void 0 === OE ? void 0 : Xm.d[OE];
+           if (void 0 !== pE) return {
+             cosmetics: pE.cosmetics,
+             badge: uE
+           };
+           const lE = {
+               ...mE
+             },
+             UE = new Set;
+           for (const DE of (0, um.h)(XE)) {
+             const [EE, mE] = DE.split("|");
+             UE.has(EE) || (UE.add(EE), lE[EE] = mE)
+           }
+           return {
+             cosmetics: lE,
+ ... (23 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2255-L2307` → after: `L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L961) · [Before (L2255-L2307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L2255-L2307)

```diff
-       return {
-         narrow: kk,
-         layout: rk,
-         setLayout: jk,
-         reset: Yk
-       }
-     }
- 
-     function Sj(kk) {
-       const {
-         layout: Rk
-       } = lj();
-       return function(kk, Rk) {
-         const jk = PR(kk, Rk);
-         return XR.flatMap((kk => jk[kk].map((kk => kk.active))))
-       }(Rk, kk)
- ... (37 more removed lines; see GitHub link above)
+       (0, PE.g)("paused"), (0, uE.useEffect)((() => {
```

#### 67. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2309-L2310` → after: `L963-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L963-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L963-L964) · [Before (L2309-L2310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L2309-L2310)

```diff
-           Dk(null)
-         }), 5e3);
+           ZE(!0)
+         }), pm);
```

#### 68. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2315-L2341` → after: `L1020-L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1020-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L1020-L1021) · [Before (L2315-L2341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L2315-L2341)

```diff
-       const bk = (0, rk.useCallback)(((kk, Rk) => {
-           Dk({
-             front: kk,
-             content: Qk("codeEditorPanels:joinedForCode", {
-               panel: Qk(oR[kk]),
-               group: Qk(oR[Rk])
-             })
-           })
-         }), [Qk]),
-         Bk = (0, rk.useCallback)(((kk, Rk, jk) => {
-           ck(sR(hR.get(), kk, Rk)), jk && "join" in Rk && bk(kk, Rk.join)
-         }), [ck, bk]),
-         {
-           drag: Ik,
-           press: dk,
-           consumeClick: qk
- ... (11 more removed lines; see GitHub link above)
+       const Um = () => {
+           (0, yE.b)(mE)
```

#### 69. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2343-L2354` → after: `L1023-L1028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1023-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L1023-L1028) · [Before (L2343-L2354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L2343-L2354)

```diff
-         ak = (kk, Rk) => {
-           const jk = function(kk, Rk, jk, rk) {
-             const Yk = vR(kk, jk),
-               Qk = PR(kk, Rk)[Yk],
-               wk = rk.groups[jk];
-             if (!Qk.some((kk => 1 === kk.ids.length && kk.ids[0] === jk)) || !wk) return null;
-             const Tk = NR(Yk);
-             return (Qk.length > 1 ? (Tk ? wk.height : wk.width) < 160 : Tk ? rk.codeWidth < 280 : rk.code.height < 160) ? yj(Object.keys(rk.groups).filter((kk => kk !== jk)), wk, rk) : null
-           }(Rk, Uk, kk, Ij(Kk(kk).closest(".CodeEditorMainArea")));
-           return jk ? (bk(kk, jk), sR(Rk, kk, {
-             join: jk
-           })) : Rk
+         Dm = () => {
+           var EE;
+           bE || (0, DE.reportAnalyticsClick)({
+             id: "gift.open_skip",
+             value: `${RE}:${KE}`
+           }), null === (EE = aE.current) || void 0 === EE || EE.skip()
```

#### 70. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2356-L2378` → after: `L1030-L1140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1030-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L1030-L1140) · [Before (L2356-L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L2356-L2378)

```diff
-         pk = (0, rk.useRef)(null),
-         zk = Uk.join();
-       (0, rk.useLayoutEffect)((() => {
-         const kk = pk.current;
-         pk.current = Uk;
-         const Rk = Uk.filter((Rk => kk && !kk.includes(Rk)));
-         if (wk || 0 === Rk.length) return;
-         const jk = hR.get(),
-           rk = Rk.reduce(uR, jk),
-           Yk = 1 === Rk.length ? ak(Rk[0], rk) : rk;
-         mR(Yk, jk) || ck(Yk)
-       }), [zk, wk]);
-       const Fk = Object.fromEntries(Uk.map((kk => [kk, Ak(kk).close]))),
-         Hk = PR(Tk, Uk),
-         Zk = kk => fR(Tk, kk.ids[0]).ids[0],
-         tk = function(kk) {
- ... (7 more removed lines; see GitHub link above)
+         qm = nE || rE,
+         Cm = "arrive" === KE || "wait" === KE || "charge" === KE,
+         Im = "charge" === KE || "reveal" === KE || "card" === KE || "wait" === KE && qm,
+         cm = {
+           "--gift-tier": GE[jE]
+         };
+       return (0, oE.jsx)(CE.b, {
+         className: "GiftOpeningScreen",
+         close: "done" === KE ? Um : Im ? Dm : () => {},
+         togglePointerLock: !0,
+         forcePointerUnlock: !0,
+         globallyUniqueKey: "giftOpening",
+         closeOnPressBackground: !1,
+         children: (0, oE.jsxs)("div", {
+           className: pE()("GiftOpening", `GiftOpeningTier${jE}`, `GiftOpeningPhase_${KE}`),
+           style: cm,
+ ... (95 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2380-L2450` → after: `L1142-L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1142-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L1142-L1144) · [Before (L2380-L2450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L2380-L2450)

```diff
-             rk = Rk("left").some((kk => "chat" !== kk));
-           return {
-             left: jk("left"),
-             right: rk ? `min(${jk("right")}, calc(70% - ${jk("left")}))` : jk("right"),
-             top: MR(Rk("top")),
-             bottom: MR(Rk("bottom"))
-           }
-         }(Hk),
-         Xk = kk => Hk[kk].length > 0 && (0, xk.jsx)(Rj, {
-           dock: kk,
-           groups: Hk[kk],
-           groupKey: Zk,
-           size: tk[kk],
-           hostFor: Kk,
-           closers: Fk,
-           worldExpanded: jk,
- ... (55 more removed lines; see GitHub link above)
+             onClose: Um
+           })]
+         })
```

#### 72. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2455-L2466` → after: `L1162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L1162) · [Before (L2455-L2466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L2455-L2466)

```diff
-       let {
-         setting: Rk,
-         label: jk,
-         hint: rk
-       } = kk;
-       const [Yk, Qk] = (0, aR.y)(Rk);
-       return (0, xk.jsx)(Kj, {
-         label: jk,
-         hint: rk,
-         checked: Yk,
-         onChange: Qk
-       })
+       return EE === (0, qE.h)().iG ? (0, qE.h)().sG : EE
```

#### 73. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2468-L2489` → after: `L1164-L1205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1164-L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L1164-L1205) · [Before (L2468-L2489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L2468-L2489)

```diff
- 
-     function pj() {
-       const {
-         t: kk
-       } = (0, Sk.D)(), Rk = (0, SR.d)(), jk = (0, SR.g)();
-       return Rk ? (0, xk.jsx)(xk.Fragment, {
-         children: ["logs", "errors"].map((rk => {
-           var Yk;
-           const Qk = dR.o[rk],
-             wk = Rk.state.rules.find((kk => kk.key === Qk));
-           return wk ? (0, xk.jsx)(Kj, {
-             label: kk("logs" === rk ? "codeEditorConsole:logsInChat" : "codeEditorConsole:errorsInChat"),
-             hint: kk("codeEditorConsole:inChatHint"),
-             checked: null !== (Yk = jk.get(Qk)) && void 0 !== Yk ? Yk : !0 === wk.value,
-             onChange: kk => {
-               jk.hold(Qk, kk, Rk.send({
- ... (6 more removed lines; see GitHub link above)
+     var IE = XE(475),
+       cE = XE.n(IE),
+       LE = XE(38453),
+       ME = XE(33),
+       eE = XE(25),
+       AE = XE(38407),
+       PE = XE(38410),
+       oE = XE(38414),
+       JE = XE(38422),
+       TE = XE(38427),
+       yE = XE(38439),
+       bE = XE(38446),
+       HE = XE(38448);
+     const hE = new Set(["note"]),
+       jE = {
+         gunHeadshot: .96,
+ ... (26 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2491-L2536` → after: `L1207-L1270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1207-L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L1207-L1270) · [Before (L2491-L2536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L2491-L2536)

```diff
-       }) : null
-     }
- 
-     function zj() {
-       const {
-         t: kk
-       } = (0, Sk.D)(), {
-         reset: Rk
-       } = lj();
-       return Rk ? (0, xk.jsxs)("div", {
-         className: "CodeEditorMoreOptionsRow",
-         children: [(0, xk.jsx)(nj, {
-           label: kk("codeEditorPanels:panelLayout"),
-           hint: kk("codeEditorPanels:panelLayoutHint")
-         }), (0, xk.jsx)(Dk.e, {
-           className: "CodeEditorButton",
- ... (30 more removed lines; see GitHub link above)
+       }
+       play() {
+         let EE = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         const mE = this._howl.play(lE.b);
+         EE && this._howl.loop(!0, mE);
+         let XE = 1;
+         (0, lE.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), mE);
+         const uE = {
+           stop: () => {
+             var EE;
+             return null === (EE = this.liveHowl()) || void 0 === EE || EE.stop(mE), uE
+           },
+           fade: (EE, XE, OE) => {
+             var pE;
+             return null === (pE = this.liveHowl()) || void 0 === pE || pE.fade(EE, XE, OE, mE), uE
+           },
+ ... (48 more added lines; see GitHub link above)
```

#### 75. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2538-L2633` → after: `L1272-L1317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1272-L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L1272-L1317) · [Before (L2538-L2633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L2538-L2633)

```diff
-         }), rk && (0, xk.jsx)(Kj, {
-           label: wk("codeEditorAiHints:toggle"),
-           hint: wk("codeEditorAiHints:toggleHint"),
-           checked: rk.shown,
-           onChange: rk.setShown
-         }), rk && yk && (0, xk.jsx)(Kj, {
-           label: wk("aiHelperSafetyCheck:toggle"),
-           hint: wk("aiHelperSafetyCheck:toggleHint"),
-           checked: !0 === ck,
-           onChange: pR.g
-         }), rk && aR.i.canChange && (0, xk.jsx)(Kj, {
-           label: wk("codeEditorAiKeySafetyCheck:toggle"),
-           hint: wk("codeEditorAiKeySafetyCheck:toggleHint"),
-           checked: Tk,
-           onChange: pR.d
-         }), (0, xk.jsx)(aj, {
- ... (80 more removed lines; see GitHub link above)
+         };
+         return uE
+       }
+       liveHowl() {
+         return this._unloaded ? null : this._howl
+       }
+       loaded() {
+         return "loaded" === this._howl.state()
+       }
+       unloadOnceIdle() {
+         (0, lE.h)(this._howl, (() => {
+           this._unloaded = !0
+         }))
+       }
+       setGlobalVolume(EE) {
+         this._volumeMultiplier.setMultiplierType("globalVolume", EE), this._howl.volume(EE)
+ ... (30 more added lines; see GitHub link above)
```

#### 76. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2635-L2660` → after: `L1319-L1364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1319-L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L1319-L1364) · [Before (L2635-L2660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L2635-L2660)

```diff
-     const Jj = "winterGameJamPopupShown",
-       Nj = ["welcome", "docsOverview", "aiHelperOverview"];
- 
-     function vj(kk) {
-       let {
-         onExport: Rk
-       } = kk;
-       const {
-         t: jk
-       } = (0, Sk.D)(), Yk = (0, rk.useRef)(null), Qk = (0, rk.useRef)(Rk);
-       Qk.current = Rk;
-       const wk = () => {
-         Xj.k.setItem(Jj, !0), Yk.current = function(kk) {
-           let {
-             onPublish: Rk
-           } = kk;
- ... (10 more removed lines; see GitHub link above)
+     const SE = new class {
+       constructor() {
+         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new AE.b, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, ME.n.subscribe("appManagerUpdated|soundVolume", (EE => {
+           const mE = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
+           for (const XE of mE) XE.setGlobalVolume(EE)
+         }))
+       }
+       play(EE, mE) {
+         var XE;
+         let pE, lE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (XE = (0, qE.h)()) || void 0 === XE ? void 0 : XE.sG,
+           UE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : LE.d,
+           DE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : LE.f,
+           IE = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+         var ME;
+         (0, qE.h)() ? pE = !!Array.isArray(lE) || CE(lE) !== (null === (ME = (0, qE.h)()) || void 0 === ME ? void 0 : ME.sG): pE = !1;
+         const eE = (0, uE.d)(EE),
+ ... (30 more added lines; see GitHub link above)
```

#### 77. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2662-L2668` → after: `L1366-L1391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1366-L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L1366-L1391) · [Before (L2662-L2668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L2662-L2668)

```diff
-             }),
-             unlockPointerKey: "winterGameJam",
-             middleScreenPopupContainerClassName: uk.e
-           })
-         }({
-           onPublish: () => {
-             Qk.current("Holiday")
+             })) return zE
+         }
+         return yE = PE.play(IE), yE.setRelativeVolume(mE), yE.setPannerAttr({
+           refDistance: DE
+         }), yE.setPosition([JE[0], JE[1] + OE.f.QL * OE.f.playerEyeToHeightRatio, JE[2]]), !IE && (0, bE.i)() && (0, bE.h)(eE, EE, JE[0] - TE[0], JE[2] - TE[2]), yE
+       }
+       preload(EE) {
+         const mE = (0, uE.g)(EE) ? [EE] : (0, uE.n)(EE);
+         if (0 === mE.length) throw new Error(`Invalid sound name ${EE} (no sound has it or starts with it)`);
+         for (const XE of mE) this.loadSound(this.stereoSounds, XE)
+       }
+       preloadAtIdle(EE) {
+         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JE.e;
+         const XE = EE.filter((EE => !this.idlePreloads.has(EE)));
+         for (const OE of XE) this.idlePreloads.add(OE);
+         const uE = this.idlePreloadGeneration;
+ ... (10 more added lines; see GitHub link above)
```

#### 78. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2671-L2682` → after: `L1394-L1399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1394-L1399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L1394-L1399) · [Before (L2671-L2682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L2671-L2682)

```diff
-       };
-       return (0, rk.useEffect)((() => {
-         const kk = () => {
-           !0 === Xj.k.getItem(Jj) || Nj.some((kk => null !== (0, oj.m)(kk))) || tk.NotificationProvider.hasPopup() || wk()
-         };
-         let Rk = setTimeout(kk, 0);
-         const jk = () => {
-             clearTimeout(Rk), Rk = setTimeout(kk, 0)
-           },
-           rk = (0, oj.M)(jk),
-           Qk = tk.NotificationProvider.subscribePopupChanges(jk);
-         return () => {
+       }
+       loadSound(EE, mE) {
+         const XE = EE[mE];
+         if (XE) return XE;
+         const OE = this.makeSound(EE, mE);
+         for (const lE of null !== (pE = (0, uE.i)(mE)) && void 0 !== pE ? pE : []) {
```

#### 79. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2684` → after: `L1401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L1401) · [Before (L2684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L2684)

```diff
-           clearTimeout(Rk), rk(), Qk(), null === (kk = Yk.current) || void 0 === kk || kk.tearDownNotification()
+           EE[lE] || this.makeSound(EE, lE)
```

#### 80. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2686-L7326` → after: `L1403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L1403) · [Before (L2686-L7326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L2686-L7326)

```diff
-       }), []), (0, xk.jsxs)(Dk.d, {
-         className: "CodeEditorButton WinterGameJamButton",
-         ariaLabel: jk("winterGameJam:button"),
-         onClick: wk,
-         children: [(0, xk.jsx)(Hk.e, {
-           name: "snowflake"
-         }), (0, xk.jsx)("span", {
-           className: "WinterGameJamButtonLabel",
-           children: jk("winterGameJam:button")
-         })]
-       })
-     }
-     var fj = jk(796),
-       ij = jk(2571),
-       Vj = jk(42053),
-       sj = jk(5554);
- ... (4625 more removed lines; see GitHub link above)
+         return OE
```

#### 81. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7328-L7383` → after: `L1405-L1408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1405-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L1405-L1408) · [Before (L7328-L7383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L7328-L7383)

```diff
-     }
-   },
-   41517: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       B: () => Uk,
-       D: () => Ak,
-       G: () => Ik,
-       I: () => bk,
-       J: () => Bk,
-       K: () => lk,
-       c: () => Yk,
-       f: () => Gk,
-       j: () => wk,
-       m: () => Lk,
-       p: () => dk,
-       s: () => Ck,
- ... (40 more removed lines; see GitHub link above)
+       makeSound(EE, mE) {
+         (0, TE.d)(mE);
+         const XE = new QE(mE, eE.e.get("soundVolume"));
+         return EE[mE] = XE, XE
```

#### 82. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7385-L7395` → after: `L1410-L1411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1410-L1411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L1410-L1411) · [Before (L7385-L7395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L7385-L7395)

```diff
-     }
- 
-     function Ak(kk, Rk, jk) {
-       const rk = Uk(kk, Rk),
-         {
-           numLines: Qk,
-           charsPerLine: wk
-         } = Yk[jk];
-       return {
-         numLines: Math.max(1, Math.floor(Qk / Tk * rk.height)),
-         charsPerLine: Math.max(1, Math.floor(wk * rk.width))
+       freeSoundsAfterGame() {
+         (0, yE.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
```

#### 83. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7397-L7444` → after: `L1413-L1415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1413-L1415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L1413-L1415) · [Before (L7397-L7444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L7397-L7444)

```diff
-     }
- 
-     function Ck(kk, Rk, jk, rk) {
-       const {
-         numLines: Yk,
-         charsPerLine: Qk
-       } = Ak(jk, rk, Rk);
-       return qk(kk, Yk, Qk, !1)
-     }
-     const Ek = Math.max(...Yk.map(((kk, Rk) => {
-         const {
-           numLines: jk,
-           charsPerLine: rk
-         } = Ak(yk, yk, Rk);
-         return jk * (3 * rk + 1)
-       }))),
- ... (32 more removed lines; see GitHub link above)
+       freeSounds() {
+         for (const EE of [this.stereoSounds, this.spatialSounds])
+           for (const [mE, XE] of Object.entries(EE)) !PE.c.has((0, uE.d)(mE)) && XE.loaded() && (XE.unloadOnceIdle(), delete EE[mE])
```

#### 84. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7662-L7667` → after: `L1418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/265.js#L1418) · [Before (L7662-L7667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/265.js#L7662-L7667)

```diff
- 
-     function ck(kk) {
-       return Object.fromEntries(Object.keys(kk).map((kk => [kk, Qk])))
-     }
-   },
-   42083: () => {}
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/266.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/266.js` (109 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e)

#### 1. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L2)

```diff
- export const ids = [266, 303];
+ export const ids = [264, 266];
```

#### 2. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L4)

```diff
-   38865: (kk, Rk, jk) => {
+   41636: (EE, mE, XE) => {
```

#### 3. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L6-L7)

```diff
-       EverythingMenu: () => DL,
-       preloadAchievementsBody: () => LL
+       openTeamRace: () => Hm,
+       showTeamRaceResult: () => hm
```

#### 4. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L9-L75` → after: `L9-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L9-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L9-L38) · [Before (L9-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L9-L75)

```diff
-     var rk = jk(76),
-       Yk = jk(94),
-       Qk = jk(1454),
-       wk = jk(1212),
-       Tk = jk(4311),
-       ck = jk(117),
-       yk = jk(1528),
-       Uk = jk(2604),
-       Ak = jk(6928),
-       Ck = jk(1902),
-       Ek = jk(21),
-       Gk = jk(1386),
-       Lk = jk(1397),
-       Dk = jk(1963),
-       bk = jk(460),
-       Bk = jk(776),
- ... (51 more removed lines; see GitHub link above)
+     XE(4690), XE(38996), XE(38999);
+     var uE = XE(1392),
+       OE = XE.n(uE),
+       pE = XE(86),
+       lE = XE(1530),
+       UE = XE(1850),
+       DE = XE(5136),
+       qE = XE(38393),
+       CE = XE(38375),
+       IE = XE(4559),
+       cE = XE(4124),
+       LE = XE(1897),
+       ME = XE(3223),
+       eE = XE(1991),
+       AE = XE(1441),
+       PE = (XE(5226), XE(2714)),
+ ... (14 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L78-L87` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L41) · [Before (L78-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L78-L87)

```diff
-       let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Rk;
-       if ("useTouchControls" === kk) return void(0, Kk.e)(Rk);
-       kk in Ek.c.get("clientEscMenuOptions") && Ek.c.setClientEscMenuOptions({
-         [kk]: Rk
-       });
-       const rk = pk(kk);
-       null !== rk && Uk.gameBridge.send("setChunkAddDistance", {
-         ...rk,
-         [ak.get(kk)]: Rk
-       }), nk.k.setItem(kk, jk)
+       return EE(`teamRace:team_${mE}`)
```

#### 6. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L95` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L45) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L95)

```diff
-       return Object.keys(kk).some((kk => kk.startsWith("__reactFiber$")))
+       return `TeamRaceTeam-${EE}`
```

#### 7. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L100-L101` → after: `L49-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L49-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L49-L60) · [Before (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L100-L101)

```diff
-       var Rk;
-       return (null !== (Rk = kk.textContent) && void 0 !== Rk ? Rk : "").replace(/\s+/g, " ").trim()
+       let {
+         team: mE
+       } = EE;
+       const {
+         t: XE
+       } = (0, lE.F)();
+       return (0, RE.jsxs)("span", {
+         className: OE()("TeamRaceTeamName", fE(mE)),
+         children: [(0, RE.jsx)(sE.c, {
+           team: mE
+         }), " ", BE(XE, mE)]
+       })
```

#### 8. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L105-L113` → after: `L64-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L64-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L64-L69) · [Before (L105-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L105-L113)

```diff
-       for (const Rk of function(kk) {
-           const Rk = new Set;
-           for (const jk of kk.querySelectorAll(".SegmentedToggleOption, [data-pad-tab]")) Rk.add(jk);
-           for (const jk of [kk, ...kk.querySelectorAll(fk)])
-             for (const kk of jk.children) Rk.add(kk);
-           return [...Rk]
-         }(kk))
-         if (!vk(Rk) || !Rk.matches(fk) && Jk.test(ik(Rk))) return Rk;
-       return null
+       const [mE, XE] = EE.teams, uE = mE.superGems + XE.superGems;
+       if (uE <= 0 || mE.superGems === XE.superGems) return [50, 50];
+       const OE = mE.superGems > XE.superGems,
+         [pE, lE] = OE ? [mE.superGems, XE.superGems] : [XE.superGems, mE.superGems],
+         UE = lE > 0 ? Math.min(Math.ceil(100 * pE / uE), 99) : 100;
+       return OE ? [UE, 100 - UE] : [100 - UE, UE]
```

#### 9. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L117` → after: `L73-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L73-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L73-L144) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L117)

```diff
-       return kk.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
+       let {
+         race: mE
+       } = EE;
+       const {
+         t: XE
+       } = (0, lE.F)(), [uE, UE] = mE.teams, DE = gE(mE), qE = DE[0], [CE, IE] = (0, pE.useState)(50);
+       return (0, pE.useEffect)((() => {
+         const EE = requestAnimationFrame((() => {
+           IE(qE)
+         }));
+         return () => {
+           cancelAnimationFrame(EE)
+         }
+       }), [qE]), (0, RE.jsxs)("div", {
+         className: "TeamRaceVersus",
+         children: [(0, RE.jsx)("div", {
+ ... (56 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L122-L134` → after: `L148-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L148-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L148-L165) · [Before (L122-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L122-L134)

```diff
-       const Rk = document.createTreeWalker(kk, NodeFilter.SHOW_TEXT, {
-         acceptNode: kk => {
-           var Rk, jk;
-           return uk.has(null !== (Rk = null === (jk = kk.parentElement) || void 0 === jk ? void 0 : jk.tagName.toUpperCase()) && void 0 !== Rk ? Rk : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
-         }
-       });
-       for (let Qk = Rk.nextNode(); null !== Qk; Qk = Rk.nextNode()) {
-         var jk;
-         const kk = (null !== (jk = Qk.textContent) && void 0 !== jk ? jk : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
-         if ("" !== kk) {
-           var rk, Yk;
-           return (null !== (rk = null === (Yk = kk.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === Yk ? void 0 : Yk[0]) && void 0 !== rk ? rk : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
-         }
+       let {
+         race: mE
+       } = EE;
+       const {
+         t: XE,
+         selectedLanguage: uE
+       } = (0, lE.F)();
+       if (Date.now() >= mE.endsAtMs) {
+         const EE = (0, lE.e)(uE.code, "teamRace:raceOver", mE.fixAtMs, {
+           day: "numeric",
+           month: "short"
+         });
+         return (0, RE.jsx)("span", {
+           className: "TeamRaceOver SmallTextBold",
+           children: XE("teamRace:raceOver", {
+             date: EE
+ ... (2 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L136-L141` → after: `L167-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L167-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L167-L175) · [Before (L136-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L136-L141)

```diff
-       return ""
-     }
- 
-     function mk(kk, Rk) {
-       const jk = sk(Rk).slice(0, 40) || "blank";
-       return `${(sk(kk.toLowerCase())||"none").slice(0,Math.max(23,Xk.kb-1-jk.length))}:${jk}`.slice(0, Xk.kb)
+       return (0, RE.jsxs)("span", {
+         className: "TeamRaceClock",
+         children: [(0, RE.jsx)(LE.d, {
+           name: "hourglass"
+         }), (0, RE.jsx)(SE.g, {
+           toTime: mE.endsAtMs,
+           short: !0
+         })]
+       })
```

#### 12. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L143-L170` → after: `L177-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L177-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L177-L178) · [Before (L143-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L143-L170)

```diff
-     const hk = ["bug", "feedback"],
-       gk = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
-       ek = ["idea", "balance", "like", "dislike", "other"],
-       Wk = {
-         bug: gk,
-         feedback: ek
-       },
-       Ok = ["minor", "moderate", "urgent"];
-     const Mk = ["image/png", "image/jpeg", "image/webp"],
-       kR = [...Mk, "video/mp4", "video/webm"];
-     const RR = {
-         stringLength: 200,
-         userAgentLength: 500,
-         routeLength: 300,
-         deviceLines: 12,
-         deviceLineLength: 200,
- ... (12 more removed lines; see GitHub link above)
+     const NE = "nova",
+       FE = "hands_0";
```

#### 13. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L174` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L182) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L174)

```diff
-       return (new TextEncoder).encode(null !== (Rk = JSON.stringify(kk)) && void 0 !== Rk ? Rk : "").length
+       return null !== (mE = EE.hyperPack) && void 0 !== mE ? mE : null
```

#### 14. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L177-L215` → after: `L185-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L185-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L185-L194) · [Before (L177-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L177-L215)

```diff
-     function AR(kk) {
-       let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
-           var kk, Rk;
-           const jk = null !== (kk = null === (Rk = TR.userContextManager.peekCurrentUserContext()) || void 0 === Rk ? void 0 : Rk.getMetricsCookies()) && void 0 !== kk ? kk : null;
-           return cR - (null === jk ? 4096 : UR(jk) + 512)
-         }(),
-         jk = kk;
-       for (const rk of yR) {
-         if (UR(jk) <= Rk) break;
-         const kk = {
-           ...jk.context
-         };
-         delete kk[rk], jk = {
-           ...jk,
-           context: kk
-         }
- ... (23 more removed lines; see GitHub link above)
+     function GE(EE, mE) {
+       return "gloves" === mE ? {
+         pack: wE(EE),
+         cut: !1
+       } : "boots" === mE && null !== EE.restPack ? {
+         pack: EE.restPack,
+         cut: !1
+       } : {
+         pack: EE.topPack,
+         cut: "boots" === mE
```

#### 15. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L223-L224` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L199) · [Before (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L223-L224)

```diff
-       const jk = 10 ** Rk;
-       return Math.round(kk * jk) / jk
+       return null === GE(EE, mE).pack
```

#### 16. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L237-L342` → after: `L204-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L204-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L204-L209) · [Before (L237-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L237-L342)

```diff
-       const jk = [`inner ${aR(window.innerWidth,window.innerHeight)}`, `screen ${aR(window.screen.width,window.screen.height)}`],
-         rk = window.visualViewport;
-       rk && jk.push(`visual ${pR(rk.width,rk.height,rk.offsetLeft,rk.offsetTop)}@${KR(rk.scale,2)}`), jk.push(`dpr ${KR(window.devicePixelRatio,2)}`, "fullscreen " + ((0, nR.w)() ? "yes" : "no"));
-       const Yk = null === (kk = window.screen.orientation) || void 0 === kk ? void 0 : kk.type;
-       Yk && jk.push(`orientation ${Yk}`);
-       const Qk = null !== (Rk = document.getElementById("wasm-game-canvas")) && void 0 !== Rk ? Rk : document.getElementById("noa-canvas");
-       if (Qk) {
-         const kk = Qk.getBoundingClientRect(),
-           Rk = "hidden" === getComputedStyle(Qk).visibility ? " hidden" : "";
-         jk.push(`canvas ${pR(kk.width,kk.height,kk.left,kk.top)}${Rk}`)
-       } else jk.push("canvas none");
-       return jk.join(" ")
-     }
-     let FR = null;
-     var HR = jk(2440);
-     async function ZR(kk) {
- ... (90 more removed lines; see GitHub link above)
+       if ("gloves" === mE) {
+         var OE, pE;
+         const mE = wE(EE);
+         return null !== (OE = null === mE ? null : null === (pE = (0, DE.l)(mE)) || void 0 === pE ? void 0 : pE.cosmetics) && void 0 !== OE ? OE : {
+           hands: FE
+         }
```

#### 17. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L344-L352` → after: `L211-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L211-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L211-L217) · [Before (L344-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L344-L352)

```diff
-     }
- 
-     function sR() {
-       return null !== NR || null !== XR || performance.now() < vR || (NR = (0, tR.i)(oR.P).catch((kk => (console.warn("The player reports flag couldn't be read", kk), null))).then((kk => {
-         NR = null;
-         const Rk = iR();
-         var jk;
-         null === kk || kk.DA ? (vR = performance.now() + 6e4, xR = null !== (jk = null === kk || void 0 === kk ? void 0 : kk.on) && void 0 !== jk ? jk : null) : XR = kk.on, iR() !== Rk && VR()
-       }))), iR()
+       const {
+         pack: lE,
+         cut: UE
+       } = GE(EE, mE), qE = null !== (XE = null === lE ? null : null === (uE = (0, DE.l)(lE)) || void 0 === uE ? void 0 : uE.cosmetics) && void 0 !== XE ? XE : yE.d[NE].cosmetics;
+       return UE ? {
+         shoes: qE.shoes
+       } : qE
```

#### 18. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L357-L374` → after: `L229-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L229-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L229-L256) · [Before (L357-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L357-L374)

```diff
-         maxAttachments: Rk,
-         contentTypes: jk
-       } = function(kk) {
-         return kk ? {
-           maxAttachments: 2,
-           contentTypes: Mk
-         } : {
-           maxAttachments: 5,
-           contentTypes: kR
-         }
-       }(kk);
-       return {
-         maxFiles: Rk,
-         contentTypes: jk,
-         maxFileBytes: 10485760,
-         minTextLength: 10,
- ... (2 more removed lines; see GitHub link above)
+         t: DE
+       } = (0, lE.F)(), {
+         pack: qE,
+         cut: CE
+       } = GE(XE, uE), IE = "gloves" === uE ? function(EE) {
+         var mE, XE;
+         const uE = wE(EE);
+         return null !== (mE = null !== (XE = null === uE ? null : (0, HE.c)(uE)) && void 0 !== XE ? XE : (0, HE.e)("hands", FE)) && void 0 !== mE ? mE : (0, QE.i)(NE)
+       }(XE) : null !== (mE = null === qE ? null : (0, HE.c)(qE)) && void 0 !== mE ? mE : (0, QE.i)(NE), cE = OE()("TeamRaceArt", pE, {
+         TeamRaceArtFeet: CE
+       }), ME = (0, RE.jsx)("img", {
+         src: IE,
+         alt: "",
+         draggable: !1
+       });
+       return void 0 === UE ? (0, RE.jsx)("div", {
+ ... (12 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L377-L382` → after: `L259-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L259-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L259-L271) · [Before (L377-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L377-L382)

```diff
-     function PR() {
-       return uR(function() {
-         var kk;
-         const Rk = null === (kk = TR.userContextManager.peekCurrentUserContext()) || void 0 === kk ? void 0 : kk.signedInAccountId();
-         return void 0 === Rk || null === Rk
-       }())
+     function YE(EE, mE) {
+       const {
+         topPack: XE,
+         restPack: uE
+       } = EE, OE = wE(EE);
+       return (0, pE.useMemo)((() => ({
+         cosmetics: nE({
+           topPack: XE,
+           restPack: uE,
+           hyperPack: OE
+         }, mE),
+         emote: null
+       })), [XE, uE, OE, mE])
```

#### 20. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L385` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L274) · [Before (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L385)

```diff
-     function mR(kk, Rk) {
+     function kE(EE) {
```

#### 21. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L387-L391` → after: `L276-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L276-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L276-L278) · [Before (L387-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L387-L391)

```diff
-         kind: jk,
-         category: rk,
-         severity: Yk,
-         text: Qk,
-         files: wk
+         prizes: mE,
+         piece: XE,
+         name: uE
```

#### 22. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L393-L429` → after: `L280-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L280-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L280-L293) · [Before (L393-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L393-L429)

```diff
-       if (!(jk in Wk)) return "invalid";
-       if (!Wk[jk].includes(rk)) return "badCategory";
-       if (! function(kk, Rk) {
-           return void 0 === Rk || null === Rk ? "bug" !== kk : Ok.includes(Rk)
-         }(jk, Yk)) return "badSeverity";
-       if (Qk.length < Rk.minTextLength) return "textTooShort";
-       if (Qk.length > Rk.maxTextLength) return "textTooLong";
-       if (wk.length > Rk.maxFiles) return "tooManyAttachments";
-       for (const Tk of wk) {
-         if (!Rk.contentTypes.includes(Tk.type)) return "attachmentTypeNotAllowed";
-         if (Tk.size < 1) return "invalid";
-         if (Tk.size > Rk.maxFileBytes) return "attachmentTooLarge"
-       }
-       return null
-     }
-     async function hR(kk, Rk) {
- ... (21 more removed lines; see GitHub link above)
+       const OE = YE(mE, XE);
+       return (0, RE.jsx)("div", {
+         className: "TeamRaceArt TeamRaceHeroArt TeamRaceHeroWorn",
+         role: "img",
+         "aria-label": uE,
+         children: (0, RE.jsx)(zE.d, {
+           outfit: OE,
+           fallback: (0, RE.jsx)(VE, {
+             prizes: mE,
+             piece: XE,
+             className: "TeamRaceHeroWornFallback"
+           })
+         })
+       })
```

#### 23. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L432-L467` → after: `L296-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L296-L297) · [Before (L432-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L432-L467)

```diff
-     function gR(kk) {
-       if (!(kk instanceof YR.d)) return {
-         ok: !1,
-         reason: "failed"
-       };
-       if (435 === kk.httpCode) {
-         const Rk = kk.responseBody,
-           jk = function(kk) {
-             return "string" === typeof kk && jR.includes(kk)
-           }(null === Rk || void 0 === Rk ? void 0 : Rk.reason) ? Rk.reason : "invalid";
-         return "disabled" === jk ? (function() {
-           const kk = iR();
-           JR = !0, kk && VR()
-         }(), {
-           ok: !1,
-           reason: jk
- ... (20 more removed lines; see GitHub link above)
+     function rE(EE, mE) {
+       return "gloves" === mE || "boots" === mE && (null !== EE.restPack || null === EE.topPack)
```

#### 24. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L471-L472` → after: `L301-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L301-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L301-L335) · [Before (L471-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L471-L472)

```diff
-       return (0, TR.postJsonWithMetricsCookiesAndJsonResponse)(`${wR.clientSideServerUrls.indexUrl}/index/player-report/submit`, kk, {
-         retries: 0
+       let {
+         prizes: mE,
+         piece: XE,
+         reveal: uE = !1,
+         onOpen: UE,
+         name: DE = "",
+         children: qE
+       } = EE;
+       const {
+         t: CE
+       } = (0, lE.F)(), IE = (0, pE.useRef)(null);
+       return (0, iE.d)(IE), (0, RE.jsxs)("div", {
+         className: OE()("TeamRaceHero", {
+           TeamRaceHeroReveal: uE
+         }),
+         children: [(0, RE.jsx)("div", {
+ ... (19 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L537-L546` → after: `L340-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L340-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L340-L350) · [Before (L537-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L537-L546)

```diff
-       const [kk, Rk] = (0, rk.useState)(sR);
-       return (0, rk.useEffect)((() => {
-         const kk = () => {
-           Rk(sR())
-         };
-         return kk(), jk = kk, fR.add(jk), () => {
-           fR.delete(jk)
-         };
-         var jk
-       }), []), kk
+       return (0, RE.jsx)("div", {
+         className: "TeamRaceBurst",
+         "aria-hidden": !0,
+         children: Array.from({
+           length: 8
+         }, ((EE, mE) => (0, RE.jsx)("span", {
+           style: {
+             transform: `rotate(${45*mE}deg)`
+           }
+         }, mE)))
+       })
```

#### 26. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L561` → after: `L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L355) · [Before (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L561)

```diff
-         setApplySettingsCallback: Rk
+         team: mE
```

#### 27. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L564-L696` → after: `L358-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L358-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L358-L364) · [Before (L564-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L564-L696)

```diff
-         clientEscMenuOptions: jk
-       } = (0, Ek.p)(["clientEscMenuOptions"]), [Yk, Qk] = (0, rk.useState)(!1), [wk, Tk] = (0, rk.useState)(!1), [ck, yk] = (0, rk.useState)(6400), [Uk, Ak] = (0, rk.useState)(3600), [Ck, Gk] = (0, rk.useState)(!1), [Lk, Dk] = (0, rk.useState)(!1);
- 
-       function bk(kk) {
-         const Rk = "screenshot" === kk ? Tk : Qk;
-         Rk(!0);
-         const jk = Ck ? "normals" : Lk ? "depth" : null;
-         wj.devTools.downloadScene(kk, {
-           width: ck,
-           height: Uk,
-           colouring: jk
-         }).catch((kk => {
-           console.error("Couldn't download the scene", kk)
-         })).finally((() => {
-           Rk(!1)
-         }))
- ... (117 more removed lines; see GitHub link above)
+         t: XE
+       } = (0, lE.F)();
+       return (0, RE.jsxs)("span", {
+         className: OE()("TeamRaceBadge", fE(mE)),
+         children: [(0, RE.jsx)(LE.d, {
+           name: "award"
+         }), XE("teamRace:profileBadge")]
```

#### 28. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L699-L719` → after: `L367-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L367-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L367-L381) · [Before (L699-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L699-L719)

```diff
-     var Uj = jk(4009),
-       Aj = jk(5680),
-       Cj = jk(38932),
-       Ej = jk(4867),
-       Gj = jk(4886),
-       Lj = jk(2034),
-       Dj = jk(787),
-       bj = jk(2814),
-       Bj = jk(2973),
-       Ij = jk(38939),
-       dj = jk(2015),
-       lj = jk(472),
-       Sj = jk(745),
-       qj = jk(4203),
-       nj = jk(2731),
-       Kj = jk(6783),
- ... (5 more removed lines; see GitHub link above)
+ 
+     function tE(EE, mE) {
+       return "rest" !== EE && (0, bE.k)(mE) ? "skin" : "boots"
+     }
+ 
+     function Em(EE, mE, XE) {
+       return "gloves" === XE ? function(EE, mE) {
+         return null === mE ? EE("teamRace:skinGloves") : (0, jE.e)(mE)
+       }(EE, wE(mE)) : "boots" === XE ? function(EE, mE) {
+         return null === mE ? EE("teamRace:skinBoots") : (0, jE.e)(mE)
+       }(EE, mE.restPack) : function(EE, mE) {
+         return null === mE ? EE("teamRace:fullSkin") : (0, jE.e)(mE)
+       }(EE, mE.topPack)
+     }
+     const mm = "\0";
```

#### 29. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L723` → after: `L385-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L385-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L385-L387) · [Before (L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L723)

```diff
-         preview: Rk
+         labelKey: mE,
+         gems: XE,
+         options: uE
```

#### 30. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L727-L734` → after: `L391-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L391-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L391-L398) · [Before (L727-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L727-L734)

```diff
-       } = (0, yk.D)(), rk = (0, Hj.i)(Rk, "store:retiredRankRefundText"), Yk = Rk.premiumCurrency.toLocaleString();
-       return (0, cj.jsx)(cj.Fragment, {
-         children: jk("store:retiredRankRefundText", {
-           time: rk,
-           amount: Yk,
-           superFriendLimit: (0, aj.c)([Sj.s.rank]),
-           friendLimit: (0, aj.c)([])
-         })
+       } = (0, lE.F)(), [pE, UE = ""] = OE(mE, {
+         ...uE,
+         gems: mm
+       }).split(mm).map((EE => EE.replace(/^ | $/g, "\xa0")));
+       return (0, RE.jsxs)(RE.Fragment, {
+         children: [pE, void 0 === XE ? (0, RE.jsx)(hE.g, {}) : (0, RE.jsx)(hE.f, {
+           amount: XE
+         }), UE]
```

#### 31. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L739-L749` → after: `L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L403) · [Before (L739-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L739-L749)

```diff
-       zj.NotificationProvider.showAlertPopup({
-         title: kk,
-         textOpts: Rk,
-         confirmText: "general:ok",
-         unlockPointerKey: "retiredRankRefund"
-       })
-     }
- 
-     function tj(kk, Rk, jk) {
-       const rk = Rk instanceof YR.d ? Rk.errorMessageForUser : null;
-       null === rk && console.error(`Retired rank refund: ${kk} failed:`, Rk), oj(null !== rk && void 0 !== rk ? rk : jk)
+       return null !== mE && mE <= EE.topPlaces ? "top" : null !== mE && mE <= EE.prizePlaces ? "skin" : "rest"
```

#### 32. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L754` → after: `L409-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L409-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L409-L411) · [Before (L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L754)

```diff
-         className: Rk
+         race: uE,
+         team: OE,
+         openPrize: pE
```

#### 33. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L758-L792` → after: `L415-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L415-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L415-L465) · [Before (L758-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L758-L792)

```diff
-       } = (0, yk.D)(), [Yk, Qk] = (0, rk.useState)(!1);
-       return (0, cj.jsx)(Rj.e, {
-         className: Rk,
-         loading: Yk,
-         analyticsClick: {
-           id: "store.retired_rank_refund"
-         },
-         onClick: () => {
-           Qk(!0), async function() {
-             let kk;
-             try {
-               kk = await (0, pj.h)()
-             } catch (Rk) {
-               return void tj("loading the preview", Rk, "store:rankCheckFailed")
-             }
-             if (!0 === await zj.NotificationProvider.showPromptPopup({
- ... (19 more removed lines; see GitHub link above)
+       } = (0, lE.F)(), DE = uE.prizes[OE], qE = BE(UE, OE), CE = null === uE.result && uE.own.team === OE && uE.own.superGems > 0 ? tE(um(uE, uE.own.place), DE) : null, IE = (0, bE.k)(DE), cE = IE ? [{
+         piece: "skin",
+         title: UE("teamRace:topPlayers", {
+           places: uE.prizePlaces
+         })
+       }, {
+         piece: "boots",
+         title: UE("teamRace:everyoneElse", {
+           places: uE.prizePlaces
+         })
+       }] : [{
+         piece: "boots",
+         title: UE("teamRace:everyoneOnTeam", {
+           places: uE.prizePlaces
+         })
+       }];
+ ... (35 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L794-L795` → after: `L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L467) · [Before (L794-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L794-L795)

```diff
-         },
-         children: jk("store:retiredRankRefund")
+         })]
```

#### 35. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L808` → after: `L473-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L473-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L473-L478) · [Before (L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L808)

```diff
-         className: Rk
+         prizes: mE,
+         piece: XE,
+         title: uE,
+         own: pE = !1,
+         className: UE,
+         onOpen: DE
```

#### 36. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L812-L829` → after: `L482-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L482-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L482-L510) · [Before (L812-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L812-L829)

```diff
-       } = (0, yk.D)(), rk = function() {
-         const {
-           userContext: kk
-         } = (0, Qk.d)(), {
-           superRankInfo: Rk
-         } = kk, jk = (0, lj.Lc)(Rk) ? Rk.tier : null, rk = null === jk ? null : (0, Sj.l)(jk), Yk = null === rk ? null : {
-           entitlementId: rk,
-           placementId: (0, qj.o)(Sj.g.id).placementId
-         }, wk = (0, ij.b)(Yk, null !== jk || kk.ranksMayChange);
-         return {
-           ...wk,
-           tierId: null === wk.subscription ? null : jk
-         }
-       }();
-       return (0, cj.jsx)(Vj.c, {
-         management: rk,
- ... (2 more removed lines; see GitHub link above)
+       } = (0, lE.F)(), CE = Em(qE, mE, XE);
+       return (0, RE.jsxs)("button", {
+         type: "button",
+         className: OE()("TeamRaceTier", `TeamRaceTier-${XE}`, UE, {
+           TeamRaceTierOwn: pE
+         }),
+         "aria-label": `${uE}: ${CE}. ${qE("teamRace:seePrize")}`,
+         onClick: () => {
+           DE(XE)
+         },
+         children: [(0, RE.jsx)(VE, {
+           prizes: mE,
+           piece: XE
+         }), (0, RE.jsxs)("div", {
+           className: "TeamRaceTierText",
+           children: [(0, RE.jsx)("span", {
+ ... (13 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L843-L873` → after: `L515-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L515-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L515-L540) · [Before (L843-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L843-L873)

```diff
-       const {
-         t: Rk,
-         selectedLanguage: jk
-       } = (0, yk.D)(), {
-         userContext: Yk
-       } = (0, Qk.d)(), {
-         superRankInfo: wk
-       } = Yk, Tk = (0, mj.usePurchasesAllowed)(), ck = kk && ((0, lj.Lc)(wk) || Yk.ranksMayChange) && Tk, {
-         accountId: Uk,
-         data: Ak
-       } = (0, gj.m)(Wj.d, ck);
-       if ((0, rk.useEffect)((() => {
-           if (ck) return Wj.d.watchAccount(), Wj.d.refreshOnPush(ej.d, "billing")
-         }), [ck]), !ck || !(0, lj.Lc)(wk) || null === Ak || Uk !== Yk.whamm) return null;
-       const Ck = (0, Sj.l)(wk.tier),
-         Ek = null === Ck ? null : (0, Mj.e)(Ak, Ck, Date.now());
- ... (15 more removed lines; see GitHub link above)
+       var mE;
+       let {
+         race: XE,
+         close: uE
+       } = EE;
+       (0, PE.usePurchasesAllowed)(), (0, JE.i)();
+       const OE = null !== (mE = XE.hyperBonus) && void 0 !== mE ? mE : null;
+       return null === OE || Date.now() >= XE.endsAtMs ? null : OE.subscribed ? (0, RE.jsx)("div", {
+         className: "TeamRaceHyperLine",
+         children: (0, RE.jsx)(Xm, {
+           labelKey: "teamRace:hyperYours",
+           gems: OE.dailySuperGems
+         })
+       }) : (0, oE.i)() && (0, PE.subscriptionsSold)() ? (0, RE.jsx)(TE.e, {
+         className: "HyperRankOneOff TeamRaceHyperLine",
+         analyticsClick: {
+ ... (10 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L882-L886` → after: `L545-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L545-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L545-L546) · [Before (L882-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L882-L886)

```diff
-         subscribable: Rk,
-         days: jk,
-         price: Yk,
-         buying: Qk,
-         onBuyDays: wk
+         prizes: mE,
+         openPrize: XE
```

#### 39. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L890-L913` → after: `L550-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L550-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L550-L556) · [Before (L890-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L890-L913)

```diff
-       } = (0, yk.D)(), [ck, Uk] = (0, rk.useState)(mj.subscriptionsSold), Ak = (0, Rr.e)(Rk && ck), Ck = Rk && ck && !Ak;
-       return (0, cj.jsxs)(cj.Fragment, {
-         children: [Rk && (0, cj.jsx)("div", {
-           className: "AccountSettingsHyperRankSubscribe",
-           children: (0, cj.jsx)(jr.b, {
-             onOfferedChange: Uk,
-             source: "accountSettings"
-           })
-         }), Ck && (0, cj.jsx)(Rr.c, {
-           days: jk,
-           price: Yk,
-           disabled: Qk,
-           onClick: wk
-         }), !Ck && (0, cj.jsxs)(Rj.j, {
-           className: Yr()("AccountSettingsHyperRankProlong", {
-             GemSalientB: Ak
- ... (8 more removed lines; see GitHub link above)
+       } = (0, lE.F)();
+       return (0, RE.jsx)(pm, {
+         prizes: mE,
+         piece: "gloves",
+         title: uE("teamRace:hyperPiece"),
+         className: "TeamRaceHyperPiece",
+         onOpen: XE
```

#### 40. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L916-L919` → after: `L559-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L559-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L559-L561) · [Before (L916-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L916-L919)

```diff
-     var wr = jk(1606),
-       Tr = jk(38951),
-       cr = jk(5591),
-       yr = jk(4268);
+     var Dm = XE(2001),
+       qm = XE(4915),
+       Cm = XE(5044);
```

#### 41. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L921` → after: `L563-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L563-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L563-L569) · [Before (L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L921)

```diff
-     function Ur() {
+     function Im(EE) {
+       let {
+         race: mE,
+         team: XE,
+         piece: uE,
+         back: pE
+       } = EE;
```

#### 42. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L924-L929` → after: `L572-L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L572-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L572-L574) · [Before (L924-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L924-L929)

```diff
-       } = (0, yk.D)(), {
-         data: Rk,
-         failed: jk
-       } = (0, gj.m)(cr.e, !0);
-       return 0 === (null === Rk || void 0 === Rk ? void 0 : Rk.length) || null === Rk && !jk ? null : (0, cj.jsxs)("div", {
-         className: "SettingBox AccountSettingsPaymentHistory",
+       } = (0, lE.F)(), DE = mE.prizes[XE], qE = BE(UE, XE), CE = YE(DE, uE), IE = (0, bE.k)(DE), cE = uE === (IE ? "skin" : "boots");
+       return (0, RE.jsxs)("div", {
+         className: "PremiumCurrencyPurchase TeamRace TeamRacePrizeDetail",
```

#### 43. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L931-L948` → after: `L576-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L576-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L576-L613) · [Before (L931-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L931-L948)

```diff
-           className: "AccountSettingsLabel",
-           children: kk("paymentHistory:title")
-         }), null === Rk && jk && (0, cj.jsx)("div", {
-           className: "AccountSettingsPaymentHistoryError",
-           children: kk("paymentHistory:loadFailed")
-         }), null !== Rk && (0, cj.jsx)("ul", {
-           className: "PaymentHistoryList",
-           children: Rk.map((Rk => (0, cj.jsxs)("li", {
-             className: "PaymentHistoryEntry",
-             children: [(0, cj.jsx)(yr.c, {
-               entry: Rk
-             }), (0, cj.jsxs)("div", {
-               className: "PaymentHistoryEntryText",
-               children: [(0, cj.jsx)("div", {
-                 children: (0, yr.i)(kk, Rk)
-               }), (0, cj.jsxs)("div", {
- ... (2 more removed lines; see GitHub link above)
+           className: "PremiumCurrencyPurchaseTitle SmallTextBold",
+           children: Em(UE, DE, uE)
+         }), (0, RE.jsxs)("div", {
+           className: "TeamRacePrizeDetailStage",
+           children: [(0, RE.jsx)(zE.d, {
+             outfit: CE
+           }), vE(DE, uE) && (0, RE.jsx)("div", {
+             className: "TeamRaceArtComing SmallTextBold",
+             children: UE("teamRace:artComingSoon")
+           })]
+         }), null === mE.result && (0, RE.jsxs)("div", {
+           className: "TeamRacePrizeDetailWho SmallTextBold",
+           children: ["boots" === uE && UE(IE ? "teamRace:bootsGoTo" : "teamRace:bootsGoToAll", {
+             team: qE
+           }), "boots" === uE && (0, RE.jsx)("span", {
+             children: UE("teamRace:bootsLosingTop", {
+ ... (22 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L951` → after: `L616-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L616-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L616-L620) · [Before (L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L951)

```diff
-           }, (0, cr.c)(Rk))))
+           })]
+         }), (0, RE.jsx)(eE.V, {
+           className: "TeamRaceAction",
+           onClick: pE,
+           children: UE("teamRace:back")
```

#### 45. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L965-L966` → after: `L625-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L625-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L625-L639) · [Before (L965-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L965-L966)

```diff
-     function dr() {
-       return Ar.e ? (0, cj.jsx)(lr, {}) : null
+     function cm(EE, mE) {
+       const [XE, uE] = (0, pE.useState)(null);
+       return [null === XE ? null : (0, RE.jsx)(Im, {
+         race: EE,
+         team: XE.team,
+         piece: XE.piece,
+         back: () => {
+           uE(null)
+         }
+       }), function(EE) {
+         uE({
+           team: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mE,
+           piece: EE
+         })
+       }]
```

#### 46. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L969-L970` → after: `L642-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L642-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L642-L645) · [Before (L969-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L969-L970)

```diff
-     function lr() {
-       var kk;
+     function Lm(EE) {
+       let {
+         race: mE
+       } = EE;
```

#### 47. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L973-L1051` → after: `L648-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L648-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L648-L664) · [Before (L973-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L973-L1051)

```diff
-       } = (0, yk.D)(), {
-         data: jk,
-         failed: rk
-       } = (0, Cr.i)(), Yk = (0, ij.b)(Er.i, !0), Qk = null !== (kk = null === jk || void 0 === jk ? void 0 : jk.active) && void 0 !== kk ? kk : [], wk = null !== jk && (jk.ownedCores > 0 || Qk.length > 0) || null !== Yk.subscription && (null !== jk || rk), Tk = null !== jk && Yk. … [truncated]
-       return wk || null !== ck ? (0, cj.jsxs)("div", {
-         className: "SettingBox AccountSettingsMemberCores",
-         children: [(0, cj.jsxs)("div", {
-           className: "AccountSettingsLabel AccountSettingsLabelMemberCores",
-           children: [(0, cj.jsx)(Br.f, {}), Rk("memberCores:planName"), null !== jk && jk.ownedCores > 0 && (0, cj.jsxs)("div", {
-             className: "AccountSettingsMemberCoresFree",
-             children: ["(", Rk("memberCores:freeCount", {
-               free: String(jk.freeCores),
-               owned: String(jk.ownedCores)
-             }), ")"]
-           })]
-         }), null !== ck && (0, cj.jsxs)(cj.Fragment, {
- ... (63 more removed lines; see GitHub link above)
+       } = (0, lE.F)(), {
+         team: uE,
+         place: OE,
+         prizeCutoff: pE,
+         superGems: UE
+       } = mE.own, DE = BE(XE, uE);
+       if (null !== mE.result) return null;
+       if (UE > 0 && "rest" !== um(mE, OE) || null === pE) return null;
+       const qE = Math.max(pE - UE + 1, 1);
+       return (0, RE.jsx)("span", {
+         className: "TeamRaceStanding",
+         children: (0, RE.jsx)(Xm, {
+           labelKey: "teamRace:gemsToTopPlayers",
+           gems: qE,
+           options: {
+             team: DE,
+ ... (1 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1053-L1056` → after: `L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L666) · [Before (L1053-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L1053-L1056)

```diff
-         }),
-         middleScreenPopupClassName: "GiftCardRedeemPopup",
-         ignoreBackgroundPress: !0,
-         unlockPointerKey: "GiftCardRedeemPopup"
+         })
```

#### 49. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1059-L1096` → after: `L669-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L669-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L669-L670) · [Before (L1059-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L1059-L1096)

```diff
- 
-     function ar() {
-       const {
-         t: kk
-       } = (0, yk.D)();
-       return (0, qr.e)() ? (0, cj.jsxs)("div", {
-         className: "SettingBox",
-         children: [(0, cj.jsx)("div", {
-           className: "AccountSettingsLabel",
-           children: kk("giftCardRedeem:settingsLabel")
-         }), (0, cj.jsx)(Sr.e, {
-           onClick: Kr,
-           children: kk("giftCardRedeem:link")
-         })]
-       }) : null
-     }
- ... (22 more removed lines; see GitHub link above)
+     const Mm = -1,
+       em = ["gold", "silver", "bronze"];
```

#### 50. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1100-L1101` → after: `L674-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L674-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L674-L681) · [Before (L1100-L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L1100-L1101)

```diff
-         warnings: Rk,
-         subscriptions: jk
+         race: mE,
+         team: XE,
+         row: uE,
+         rowKey: pE,
+         open: UE,
+         toggle: DE,
+         openPrize: qE,
+         rowRef: CE
```

#### 51. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1105-L1127` → after: `L685-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L685-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L685-L708) · [Before (L1105-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L1105-L1127)

```diff
-       } = (0, yk.D)();
-       return (0, cj.jsxs)("div", {
-         className: "DeleteAccountSubtitle",
-         children: [Rk.map((kk => (0, cj.jsx)("div", {
-           className: "DeleteAccountSubtitleWarning",
-           children: rk(kk)
-         }, kk))), null === jk && (0, cj.jsx)("div", {
-           className: "DeleteAccountSubtitleNote",
-           children: rk("auth:deleteAccountSubscriptionsLoadFailed")
-         }), null !== jk && jk.length > 0 && (0, cj.jsxs)(cj.Fragment, {
-           children: [(0, cj.jsx)("div", {
-             className: "DeleteAccountSubtitleNote",
-             children: rk("auth:deleteAccountStoreSubscriptions")
-           }), (0, cj.jsx)(Xr.e, {
-             className: "DeleteAccountSubtitleLinks",
-             links: jk.map((kk => {
- ... (7 more removed lines; see GitHub link above)
+       } = (0, lE.F)(), {
+         place: cE,
+         superGems: ME,
+         isOwn: eE,
+         player: AE
+       } = uE, PE = um(mE, cE), oE = null !== cE && cE <= em.length ? em[cE - 1] : null, JE = null === mE.result, TE = mE.prizes[XE], yE = tE(PE, TE), bE = BE(IE, XE), HE = OE()("SeasonGiftingRow", {
+         SeasonGiftingRowOwn: eE,
+         SeasonGiftingOwnRow: null === AE
+       }), jE = (0, RE.jsxs)(RE.Fragment, {
+         children: [(0, RE.jsx)("span", {
+           className: OE()("SeasonGiftingRank", {
+             TeamRaceMedal: null !== oE
+           }, null !== oE && `TeamRaceMedal-${oE}`),
+           children: null === cE ? "-" : cE.toLocaleString()
+         }), null === AE ? (0, RE.jsx)("span", {
+           className: "SeasonGiftingPlayer",
+ ... (8 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1129` → after: `L710-L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L710-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L710-L779) · [Before (L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L1129)

```diff
-             }))
+             },
+             showLocation: !1,
+             opensProfileCard: !JE
+           })
+         }), (0, RE.jsx)(hE.f, {
+           className: "SeasonGiftingRowGems SmallTextBold",
+           amount: ME
+         })]
+       });
+       return (0, RE.jsxs)("li", {
+         ref: CE,
+         className: OE()("TeamRaceRow", {
+           TeamRaceRowOpen: UE,
+           TeamRaceRowBadgePlace: "top" === PE,
+           TeamRaceRowLastBadgePlace: cE === mE.topPlaces
+         }),
+ ... (54 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1137` → after: `L787-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L787-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L787-L795) · [Before (L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L1137)

```diff
-         deletion: Rk
+         race: mE,
+         teamState: XE,
+         share: uE,
+         lists: UE,
+         shown: DE,
+         openPrize: qE,
+         openKey: CE,
+         setOpenKey: IE,
+         scrollMemory: cE
```

#### 54. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1165-L1225` → after: `L799-L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L799-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L799-L833) · [Before (L1165-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L1165-L1225)

```diff
-       } = (0, yk.D)(), [Yk, wk] = (0, rk.useState)(!1), [Tk, Uk] = (0, rk.useState)(null), [Ak, Ck] = (0, rk.useState)(null), Gk = (0, tr.e)(), Lk = Rk || Yk, Dk = Yk || Rk && (null === Ak || void 0 === Ak ? void 0 : Ak.account) === kk.whamm;
-       return (0, cj.jsxs)("div", {
-         className: "AccountSettingsDeleteAccount",
-         children: [(0, cj.jsxs)(Sr.e, {
-           onClick: async function() {
-             if (!Yk) {
-               wk(!0);
-               try {
-                 const Rk = await async function() {
-                   const [Rk, rk] = await Promise.all([(0, Oj.b)(), Vr(kk)]);
-                   if (!Gk.current) return zr.b.ok();
-                   const Yk = (0, Fr.d)(kk.getPlayerName(), !ck.featureFlags.canSeeRealPlayerNames);
-                   if (!0 !== await zj.NotificationProvider.showPromptPopup({
-                       title: "auth:deleteAccountPopupTitleNamed",
-                       textOpts: {
-                         title: {
- ... (45 more removed lines; see GitHub link above)
+       } = (0, lE.F)(), {
+         team: ME,
+         top: eE
+       } = XE, AE = EE => {
+         IE(ME, CE === EE ? null : EE)
+       }, PE = "loaded" === UE, oE = PE && eE.some((EE => EE.isOwn)), JE = PE && mE.own.team === ME && !oE && mE.own.superGems > 0, TE = (0, pE.useRef)(null), yE = (0, pE.useRef)(null), bE = (0, pE.useRef)(!1);
+       return (0, pE.useEffect)((() => {
+         const EE = TE.current,
+           mE = yE.current;
+         if (bE.current || null === EE || 0 === EE.clientHeight) return;
+         const XE = cE[ME];
+         null !== XE ? (EE.scrollTop = XE, bE.current = !0) : null !== mE && (EE.scrollTop = mE.offsetTop - EE.offsetTop - EE.clientHeight / 2, bE.current = !0)
+       }), [oE, DE, PE, cE, ME]), (0, RE.jsxs)("section", {
+         className: OE()("SeasonGiftingCard SeasonGiftingLeaderboard TeamRaceList", fE(ME)),
+         children: [(0, RE.jsxs)("h2", {
+           className: "SeasonGiftingCardTitle",
+ ... (19 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1227-L1233` → after: `L835-L869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L835-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L835-L869) · [Before (L1227-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L1227-L1233)

```diff
-           className: "AccountSettingsDeleteAccountLink",
-           disabled: Lk,
-           children: [jk("auth:deleteAccount"), Dk ? (0, cj.jsx)("span", {
-             className: "DeletingAccountLoader",
-             children: (0, cj.jsx)(rj.c, {})
-           }) : (0, cj.jsx)(jj.e, {
-             name: "arrow-up-right-from-square"
+           children: eE.map((EE => (0, RE.jsx)(Am, {
+             race: mE,
+             team: ME,
+             row: {
+               place: EE.place,
+               superGems: EE.superGems,
+               isOwn: EE.isOwn,
+               player: EE.player
+             },
+             rowKey: EE.place,
+             open: CE === EE.place,
+             toggle: AE,
+             openPrize: qE,
+             rowRef: EE.isOwn ? yE : void 0
+           }, EE.place)))
+         }), JE && (0, RE.jsxs)("div", {
+ ... (19 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1242-L1262` → after: `L875-L879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L875-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L875-L879) · [Before (L1242-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L1242-L1262)

```diff
-     function ir(kk, Rk) {
-       const jk = kk ? ["auth:deleteAccountPromptWarning"] : [Rk ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"];
-       return (0, Ik.isDiscordClient)() ? [...jk, "auth:discordActivityKickWarning"] : jk
-     }
-     async function Vr(kk) {
-       try {
-         const {
-           accountCreatedAt: Rk
-         } = await (0, Zr.g)(dj.d.getPlayerProfile(kk, {
-           lowerCaseName: kk.getPlayerName().toLowerCase()
-         }), 5e3, "The player's profile got no answer in 5 s");
-         return null !== Rk && Date.now() - Rk >= 7 * lj.m
-       } catch (Rk) {
-         return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", Rk), !0
-       }
-     }
- ... (5 more removed lines; see GitHub link above)
+     function om(EE) {
+       let {
+         race: mE,
+         lists: XE
+       } = EE;
```

#### 57. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1265-L1281` → after: `L882-L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L882-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L882-L902) · [Before (L1265-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L1265-L1281)

```diff
-       } = (0, yk.D)(), {
-         data: Rk,
-         failed: jk
-       } = (0, gj.m)(sr.e, !0), rk = null === Rk ? null : (0, sr.f)(Rk);
-       return (0, cj.jsxs)("div", {
-         className: "SettingBox BlockedAndIgnoredPlayers",
-         children: [(0, cj.jsx)("div", {
-           className: "AccountSettingsLabel",
-           children: kk("settingsMenu:blockedAndIgnoredPlayers")
-         }), null === rk && !jk && (0, cj.jsx)(rj.c, {}), null === rk && jk && (0, cj.jsxs)("div", {
-           className: "BlockedAndIgnoredPlayersError",
-           children: [kk("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, cj.jsx)(Rj.d, {
-             className: "SmallTextLight",
-             onClick: () => {
-               sr.e.refresh()
-             },
- ... (1 more removed lines; see GitHub link above)
+       } = (0, lE.F)(), [UE, DE] = (0, pE.useState)(mE.own.team), [qE, CE] = cm(mE, mE.own.team), [IE, cE] = (0, pE.useState)({
+         sun: null,
+         moon: null
+       }), LE = (EE, mE) => {
+         cE((XE => ({
+           ...XE,
+           [EE]: mE
+         })))
+       }, ME = (0, pE.useRef)({
+         sun: null,
+         moon: null
+       }), eE = gE(mE);
+       return null !== qE ? qE : (0, RE.jsxs)("div", {
+         className: "PremiumCurrencyPurchase TeamRace TeamRaceLeaderboard",
+         children: [(0, RE.jsxs)("div", {
+           className: "TeamRaceHead",
+ ... (5 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1283-L1288` → after: `L904-L909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L904-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L904-L909) · [Before (L1283-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L1283-L1288)

```diff
-         }), 0 === (null === rk || void 0 === rk ? void 0 : rk.length) && (0, cj.jsx)("div", {
-           className: "BlockedAndIgnoredPlayersEmpty",
-           children: kk("settingsMenu:noBlockedOrIgnoredPlayers")
-         }), null !== rk && rk.length > 0 && (0, cj.jsx)("ul", {
-           className: "BlockedAndIgnoredPlayersList",
-           children: rk.map((Rk => {
+         }), (0, RE.jsx)(Cm.c, {
+           className: "TeamRaceTabs",
+           ariaLabel: uE("teamRace:teamTabs"),
+           value: UE,
+           onChange: DE,
+           options: mE.teams.map(((EE, mE) => {
```

#### 59. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1290-L1291` → after: `L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L911) · [Before (L1290-L1291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L1290-L1291)

```diff
-               name: jk,
-               exclusion: rk
+               team: XE
```

#### 60. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1293-L1308` → after: `L913-L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L913-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L913-L922) · [Before (L1293-L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L1293-L1308)

```diff
-             const Yk = Pr.d[rk];
-             return (0, cj.jsxs)("li", {
-               className: "BlockedAndIgnoredPlayer",
-               children: [(0, cj.jsx)("div", {
-                 className: "BlockedAndIgnoredPlayerName",
-                 children: jk
-               }), (0, cj.jsx)(Rj.e, {
-                 className: "SmallTextLight",
-                 onClick: () => {
-                   (0, ur.i)(Yk, jk, {
-                     chatMessage: null
-                   })
-                 },
-                 children: kk(Pr.f[Yk].text)
-               })]
-             }, jk)
+             return {
+               value: XE,
+               label: (0, RE.jsxs)(RE.Fragment, {
+                 children: [(0, RE.jsx)(KE, {
+                   team: XE
+                 }), " ", uE("teamRace:share", {
+                   share: eE[mE]
+                 })]
+               })
+             }
```

#### 61. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1313-L1382` → after: `L945-L948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L945-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L945-L948) · [Before (L1313-L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L1313-L1382)

```diff
-     const hr = (0, rk.memo)((function(kk) {
-       var Rk;
-       let {
-         inGame: jk
-       } = kk;
-       const {
-         t: Yk,
-         selectedLanguage: wk
-       } = (0, yk.D)(), {
-         hideSocialLocationFrom: Tk
-       } = (0, Ek.p)(["hideSocialLocationFrom"]), Uk = (0, mj.usePurchasesAllowed)(), Ak = (0, pr.g)();
-       (0, fj.i)();
-       const Ck = (0, Uj.b)(),
-         {
-           userContext: Lk,
-           isUserContextUpdating: Dk
- ... (54 more removed lines; see GitHub link above)
+     var Jm = XE(7172),
+       Tm = XE(7180);
+ 
+     function ym(EE) {
```

#### 62. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1384-L1560` → after: `L950-L952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L950-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L950-L952) · [Before (L1384-L1560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L1384-L1560)

```diff
-         const kk = setInterval(Ck, 1e3);
-         return () => {
-           clearInterval(kk)
-         }
-       }), [Ck]), (0, rk.useEffect)((() => {
-         if (!hk || Dk) return;
-         let kk = !1;
-         return mk(!0), uk([]), dj.d.getPlayerProfile(Lk, {
-           lowerCaseName: Lk.getPlayerName().toLowerCase()
-         }).then((Rk => {
-           kk || uk(Rk.socialLinks)
-         })).catch((kk => {
-           console.error("Failed to load social links", kk)
-         })).finally((() => {
-           kk || mk(!1)
-         })), () => {
- ... (161 more removed lines; see GitHub link above)
+         EE && qE.soundManager.play("exp_levelup", .6)
+       }), [EE])
+     }
```

#### 63. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1562-L1571` → after: `L954-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L954-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L954-L962) · [Before (L1562-L1571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L1562-L1571)

```diff
-     function RY() {
-       const {
-         t: kk
-       } = (0, yk.D)();
-       return (0, Or.i)("localPlayerAlive") ? (0, cj.jsx)(Mr.c, {
-         icon: "camera-alt",
-         title: kk("screenshotMode:title"),
-         sub: kk("screenshotMode:entrySub"),
-         onClick: kY.e
-       }) : null
+     function bm(EE) {
+       let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       UE.NotificationProvider.showCustomPopup({
+         body: EE,
+         middleScreenPopupClassName: OE()("PremiumCurrencyPurchasePopup TeamRacePopup", {
+           TeamRacePopupWide: mE
+         }),
+         unlockPointerKey: "teamRace"
+       })
```

#### 64. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1577-L1594` → after: `L965-L969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L965-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L965-L969) · [Before (L1577-L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L1577-L1594)

```diff
-     function QY() {
-       const {
-         state: kk
-       } = (0, rY.A)();
-       return (0, YY.i)() && (0, rY.g)(kk) ? (0, cj.jsxs)("div", {
-         className: "SettingBox SettingsGamePicks",
-         children: [(0, cj.jsx)("span", {
-           className: "SliderText",
-           children: "Your game picks"
-         }), (0, cj.jsx)(Rj.d, {
-           onClick: () => {
-             var kk, Rk;
-             Gk.g.close();
-             (null !== (kk = null === (Rk = (0, YY.n)()) || void 0 === Rk ? void 0 : Rk.changePicks) && void 0 !== kk ? kk : rY.h)()
-           },
-           children: "Change"
- ... (2 more removed lines; see GitHub link above)
+     function Hm(EE, mE) {
+       null !== EE.result ? ((0, Jm.g)("result", EE.raceId, mE), hm(EE, EE.result, !0)) : (0, Jm.e)("intro", EE.raceId, mE) ? jm(EE) : ((0, Jm.g)("intro", EE.raceId, mE), bm((mE => (0, RE.jsx)(Qm, {
+         race: EE,
+         close: mE
+       }))))
```

#### 65. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1599` → after: `L973-L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L973-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L973-L998) · [Before (L1599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L1599)

```diff
-       if (null !== kk && "site" !== kk) return Rk("disableChat" === kk ? "settingsMenu:chatOffOnCrazyGames" : "settingsMenu:chatUnavailable")
+       let XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       bm((uE => (0, RE.jsx)(Bm, {
+         race: EE,
+         result: mE,
+         close: uE,
+         sting: XE
+       })))
+     }
+ 
+     function jm(EE) {
+       bm((mE => (0, RE.jsx)(sm, {
+         opened: EE,
+         close: mE
+       })))
+     }
+ 
+ ... (10 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1601` → after: `L1000-L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1000-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L1000-L1001) · [Before (L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L1601)

```diff
-     const cY = (0, rk.memo)((function(kk) {
+ 
+     function Qm(EE) {
```

#### 67. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1603` → after: `L1003-L1004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1003-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L1003-L1004) · [Before (L1603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L1603)

```diff
-         inGame: Rk
+         race: mE,
+         close: XE
```

#### 68. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1608-L1629` → after: `L1009-L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1009-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L1009-L1022) · [Before (L1608-L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L1608-L1629)

```diff
-       } = (0, yk.D)(), {
-         clientEscMenuOptions: Yk,
-         showDebugOverlay: Qk,
-         isTouchScreen: wk
-       } = (0, Ek.p)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), Uk = (0, Tk.i)("hideCoordinates"), Ak = (0, Wr.g)();
-       let Ck = "settingsMenu:showCoordinates",
-         Gk = "settingsMenu:showChunkCoordinates";
- 
-       function Lk(kk) {
-         const Rk = new Intl.DisplayNames([kk], {
-           type: "language"
-         }).of(kk);
-         return Rk.charAt(0).toUpperCase() + Rk.slice(1)
-       }
-       return Uk && (Ck = "settingsMenu:showCoordinatesHidden", Gk = "settingsMenu:showChunkCoordinatesHidden"), (0, cj.jsxs)("div", {
-         className: "SettingsMenuRightInner",
- ... (6 more removed lines; see GitHub link above)
+       } = (0, lE.F)(), UE = mE.own.team, DE = BE(uE, UE), [qE, CE] = cm(mE, UE);
+       if (ym(!0), null !== qE) return qE;
+       const IE = EE => (0, lE.e)(pE.code, "teamRace:dates", EE, {
+         day: "numeric",
+         month: "short"
+       });
+       return (0, RE.jsxs)("div", {
+         className: "PremiumCurrencyPurchase TeamRace",
+         children: [(0, RE.jsx)("div", {
+           className: "TeamRaceKicker SmallTextBold",
+           children: uE("teamRace:dates", {
+             from: IE(mE.startsAtMs),
+             to: IE(mE.endsAtMs)
+           })
```

#### 69. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1631-L1677` → after: `L1024-L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1024-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L1024-L1034) · [Before (L1631-L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L1631-L1677)

```diff
-           className: "SettingBox",
-           children: [(0, cj.jsx)("div", {
-             className: "SliderText SettingsMenuLanguageLabel",
-             children: jk("settingsMenu:language")
-           }), (0, cj.jsx)(er.c, {
-             options: Object.entries(yk.j).map((kk => {
-               let [Rk, jk] = kk;
-               return {
-                 label: (0, cj.jsxs)("div", {
-                   className: "SettingsMenuLanguageOption",
-                   children: [(0, cj.jsx)("img", {
-                     src: jk.flagImg,
-                     alt: "flag"
-                   }), (0, cj.jsxs)("span", {
-                     children: [Lk(Rk), " ", (0, cj.jsxs)("span", {
-                       className: "SettingsMenuLanguageOptionCode",
- ... (31 more removed lines; see GitHub link above)
+           className: OE()("TeamRaceReveal", fE(UE)),
+           children: [(0, RE.jsxs)("div", {
+             className: "TeamRaceRevealEmblem",
+             children: [(0, RE.jsx)(dE, {}), (0, RE.jsx)(sE.c, {
+               team: UE,
+               large: !0
+             })]
+           }), (0, RE.jsx)("div", {
+             className: "PremiumCurrencyPurchaseTitle SmallTextBold TeamRaceOwnTeam",
+             children: uE("teamRace:yourTeam", {
+               team: DE
```

#### 70. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1744-L1750` → after: `L1037-L1056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1037-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L1037-L1056) · [Before (L1744-L1750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L1744-L1750)

```diff
-         }), (0, cj.jsx)(Qj.d, {
-           label: jk("settingsMenu:legacyNavigationBar"),
-           checked: Yk.legacyNavigationBar,
-           onClick: kk => {
-             Ek.c.setClientEscMenuOptions({
-               legacyNavigationBar: kk
-             })
+         }), (0, RE.jsx)(WE, {
+           race: mE
+         }), (0, RE.jsx)("div", {
+           className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
+           children: (0, RE.jsx)(Xm, {
+             labelKey: "teamRace:mostWins"
+           })
+         }), (0, RE.jsx)("div", {
+           className: "TeamRaceLine",
+           children: uE("teamRace:howItScores", {
+             team: DE
+           })
+         }), (0, RE.jsx)(Om, {
+           race: mE,
+           team: UE,
+           openPrize: CE
+ ... (4 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1752` → after: `L1058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L1058) · [Before (L1752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L1752)

```diff
-           circleInfoText: jk("settingsMenu:legacyNavigationBarInfo")
+           children: uE("teamRace:letsGo")
```

#### 72. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1755` → after: `L1061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L1061) · [Before (L1755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L1755)

```diff
-     }));
+     }
```

#### 73. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1758-L1760` → after: `L1064-L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1064-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L1064-L1068) · [Before (L1758-L1760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L1758-L1760)

```diff
-       return `${Math.round(100*kk)}%`
-     }
-     const UY = (0, rk.memo)((function() {
+       let {
+         race: mE,
+         close: XE,
+         from: uE
+       } = EE;
```

#### 74. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1763-L1806` → after: `L1071-L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1071-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L1071-L1088) · [Before (L1763-L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L1763-L1806)

```diff
-       } = (0, yk.D)(), {
-         soundVolume: Rk,
-         musicVolume: jk,
-         clientEscMenuOptions: rk
-       } = (0, Ek.p)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
-       return (0, cj.jsxs)("div", {
-         className: "SettingsMenuRightInner",
-         children: [(0, cj.jsxs)("div", {
-           className: "SettingBoxGroup",
-           children: [(0, cj.jsx)(Qj.g, {
-             name: kk("settingsMenu:musicVolume"),
-             min: 0,
-             max: 1,
-             step: .01,
-             initValue: jk,
-             onChange: kk => {
- ... (28 more removed lines; see GitHub link above)
+       } = (0, lE.F)();
+       return (0, RE.jsxs)(eE.V, {
+         className: "TeamRaceLeaderboardLink",
+         analyticsClick: {
+           id: "team_race.leaderboard",
+           value: uE
+         },
+         onClick: () => {
+           XE(),
+             function(EE) {
+               bm((() => (0, RE.jsx)(zm, {
+                 opened: EE
+               })), !0)
+             }(mE)
+         },
+         children: [(0, RE.jsx)(LE.d, {
+ ... (2 more added lines; see GitHub link above)
```

#### 75. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1808-L1816` → after: `L1090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L1090) · [Before (L1808-L1816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L1808-L1816)

```diff
-     }));
-     var AY = jk(1128),
-       CY = jk(3192),
-       EY = jk(3182);
-     const GY = {
-       app: "notificationSettings:pushTargetsApp",
-       browser: "notificationSettings:pushTargetsBrowser",
-       msnPlay: "notificationSettings:pushTargetsMsnPlay"
-     };
+     }
```

#### 76. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1818` → after: `L1092-L1096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1092-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L1092-L1096) · [Before (L1818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L1818)

```diff
-     function LY() {
+     function im(EE) {
+       let {
+         race: mE,
+         close: XE
+       } = EE;
```

#### 77. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1821-L1839` → after: `L1099-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1099-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L1099-L1103) · [Before (L1821-L1839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L1821-L1839)

```diff
-       } = (0, yk.D)(), Rk = (0, tr.e)(), {
-         mobilePushNotificationsCanAsk: jk
-       } = (0, Ek.p)(["mobilePushNotificationsCanAsk"]), [Yk, Qk] = (0, rk.useState)(null), [wk, Tk] = (0, rk.useState)(!1), [ck, Uk] = (0, rk.useState)(null), [Ak, Ck] = (0, rk.useState)(!1), Gk = (0, rk.useCallback)((() => {
-         (0, CY.c)().then((kk => {
-           Rk.current && (Qk(kk), Tk(!1))
-         })).catch((kk => {
-           console.error("Failed to load push notification targets:", kk), Rk.current && Tk(!0)
-         }))
-       }), [Rk]), Lk = (0, rk.useCallback)((() => {
-         (0, EY.i)().then((kk => {
-           Rk.current && Uk((() => kk))
-         }))
-       }), [Rk]);
-       (0, rk.useEffect)((() => {
-         Gk()
-       }), [Gk]), (0, rk.useEffect)((() => {
- ... (3 more removed lines; see GitHub link above)
+       } = (0, lE.F)(), {
+         team: pE,
+         superGems: UE,
+         place: DE
+       } = mE.own, qE = BE(uE, pE);
```

#### 78. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1841-L1857` → after: `L1105-L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1105-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L1105-L1120) · [Before (L1841-L1857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L1841-L1857)

```diff
-         className: "SettingBox PushNotificationSettings",
-         children: [(0, cj.jsx)("div", {
-           className: "SliderText",
-           children: kk("notificationSettings:pushNotifications")
-         }), null === Yk && wk && (0, cj.jsx)("div", {
-           className: "PushNotificationSettingsText",
-           children: kk("notificationSettings:pushTargetsLoadFailed")
-         }), null !== Yk && 0 === bk.length && (0, cj.jsx)("div", {
-           className: "PushNotificationSettingsText",
-           children: kk("notificationSettings:pushTargetsNone")
-         }), bk.length > 0 && (0, cj.jsx)("ul", {
-           className: "PushNotificationSettingsTargets",
-           children: bk.map((Rk => {
-             var jk;
-             return (0, cj.jsx)("li", {
-               children: kk(GY[Rk], {
- ... (1 more removed lines; see GitHub link above)
+         className: OE()("TeamRaceYou SmallTextBold", fE(pE)),
+         children: [(0, RE.jsxs)("span", {
+           className: "TeamRaceYouScore",
+           children: [(0, RE.jsx)(sE.c, {
+             team: pE
+           }), 0 === UE && uE("teamRace:yourTeam", {
+             team: qE
+           }), UE > 0 && (0, RE.jsxs)(RE.Fragment, {
+             children: [(0, RE.jsx)(Xm, {
+               labelKey: "teamRace:yourScore",
+               gems: UE
+             }), null !== DE && (0, RE.jsx)("span", {
+               className: "TeamRacePlace",
+               children: uE("teamRace:placeOnTeam", {
+                 place: DE.toLocaleString(),
+                 team: qE
```

#### 79. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1859-L1871` → after: `L1122-L1129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1122-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L1122-L1129) · [Before (L1859-L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L1859-L1871)

```diff
-             }, Rk)
-           }))
-         }), null !== ck && (0, cj.jsx)(Rj.d, {
-           className: "PushNotificationSettingsButton",
-           loading: Ak,
-           onClick: () => {
-             Ck(!0), ck().catch((kk => {
-               console.error("Failed to turn on push notifications:", kk)
-             })).finally((() => {
-               Rk.current && (Ck(!1), Lk())
-             }))
-           },
-           children: kk("notificationSettings:pushTurnOn")
+             })]
+           })]
+         }), (0, RE.jsx)(Sm, {
+           race: mE,
+           close: XE,
+           from: "panel"
+         }), (0, RE.jsx)(Lm, {
+           race: mE
```

#### 80. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1937-L1938` → after: `L1136-L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1136-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L1136-L1137) · [Before (L1937-L1938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L1937-L1938)

```diff
-         setting: Rk,
-         value: jk
+         opened: mE,
+         close: XE
```

#### 81. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1942-L2016` → after: `L1141-L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1141-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L1141-L1151) · [Before (L1942-L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L1942-L2016)

```diff
-       } = (0, yk.D)(), Qk = (0, tr.e)(), [wk, Tk] = (0, rk.useState)(null), [ck, Uk] = (0, rk.useState)(!1), [Ak, Ck] = (0, rk.useState)(null);
-       return (0, rk.useEffect)((() => {
-         "remindersOn" === Rk && (0, EY.i)().then((kk => {
-           Qk.current && Ck((() => kk))
-         }), (kk => {
-           console.error("Couldn't tell whether this device can take push notifications:", kk)
-         }))
-       }), [Rk, Qk]), (0, cj.jsx)(Qj.d, {
-         className: Yr()({
-           DailyDropSettingFailed: ck
-         }),
-         label: Yk(nY[Rk].label),
-         checked: null !== wk && void 0 !== wk ? wk : jk,
-         note: ck ? Yk("dailyDrop:settingFailed") : void 0,
-         onClick: kk => {
-           null === wk && (Tk(kk), Uk(!1), kk && null !== Ak && Ak().catch((kk => {
- ... (59 more removed lines; see GitHub link above)
+       } = (0, lE.F)(), OE = function(EE) {
+         const mE = (0, Tm.e)(!0);
+         return "loaded" === mE.status && mE.race.raceId === EE.raceId ? mE.race : EE
+       }(mE), [pE, UE] = cm(OE, OE.own.team);
+       return null !== pE ? pE : (0, RE.jsxs)("div", {
+         className: "PremiumCurrencyPurchase TeamRace",
+         children: [(0, RE.jsxs)("div", {
+           className: "TeamRaceHead",
+           children: [(0, RE.jsx)("div", {
+             className: "PremiumCurrencyPurchaseTitle SmallTextBold",
+             children: uE("teamRace:title")
```

#### 82. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2018-L2019` → after: `L1153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L1153) · [Before (L2018-L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L2018-L2019)

```diff
-             setting: "hidden",
-             value: rk.hidden
+             race: OE
```

#### 83. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2021-L2103` → after: `L1155-L1184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1155-L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L1155-L1184) · [Before (L2021-L2103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L2021-L2103)

```diff
-         }), (0, cj.jsx)(LY, {})]
-       })
-     }));
-     var pY = jk(933),
-       zY = jk(1032),
-       FY = jk(1082),
-       HY = jk(5775),
-       ZY = jk(5769),
-       oY = jk(29),
-       tY = jk(1175),
-       XY = jk(1192),
-       xY = jk(1178);
- 
-     function JY() {
-       const {
-         t: kk
- ... (67 more removed lines; see GitHub link above)
+         }), (0, RE.jsx)(WE, {
+           race: OE
+         }), (0, RE.jsx)("div", {
+           className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
+           children: (0, RE.jsx)(Xm, {
+             labelKey: "teamRace:mostWins"
+           })
+         }), (0, RE.jsx)(im, {
+           race: OE,
+           close: XE
+         }), (0, RE.jsx)(Om, {
+           race: OE,
+           team: OE.own.team,
+           openPrize: UE
+         }), Date.now() < OE.endsAtMs && (0, RE.jsx)(eE.o, {
+           className: "TeamRaceAction",
+ ... (14 more added lines; see GitHub link above)
```

#### 84. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2109` → after: `L1190-L1192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1190-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L1190-L1192) · [Before (L2109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L2109)

```diff
-         on: Rk
+         race: mE,
+         result: XE,
+         className: uE
```

#### 85. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2113-L2123` → after: `L1196-L1212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1196-L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L1196-L1212) · [Before (L2113-L2123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L2113-L2123)

```diff
-       } = (0, yk.D)();
-       return (0, cj.jsx)(Rj._, {
-         ariaLabel: jk("settingsMenu:pixelScaleAutoLabel"),
-         active: Rk,
-         pressed: Rk,
-         onClick: () => {
-           Rk ? (0, vY.j)("pixelScale") : ((0, vY.e)("pixelScale"), Ek.c.setClientEscMenuOptions({
-             pixelScale: (0, ck.getDeviceDefaultPixelScale)()
-           })), (0, fY.f)()
-         },
-         children: jk("settingsMenu:pixelScaleAuto")
+       } = (0, lE.F)(), {
+         team: UE,
+         superGems: DE,
+         place: qE
+       } = mE.own, CE = !(XE.winningTeam === UE ? "top" === XE.ownPrize || "skin" === XE.ownPrize : "rest" === XE.ownPrize) && null !== qE && qE <= mE.prizePlaces, IE = null !== qE && !CE;
+       return (0, RE.jsxs)("span", {
+         className: OE()("TeamRaceFinalScore", uE, fE(UE)),
+         children: [(0, RE.jsx)(Xm, {
+           labelKey: "teamRace:yourScore",
+           gems: DE
+         }), IE && (0, RE.jsx)("span", {
+           className: "TeamRacePlace",
+           children: pE("teamRace:placeOnTeam", {
+             place: qE.toLocaleString(),
+             team: BE(pE, UE)
+           })
+ ... (1 more added lines; see GitHub link above)
```

#### 86. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2133-L2136` → after: `L1218-L1221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1218-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L1218-L1221) · [Before (L2133-L2136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L2133-L2136)

```diff
-         minChunkAddDist: wk,
-         getValue: Uk,
-         onChange: Ak,
-         setApplySettingsCallback: Ck
+         race: mE,
+         result: XE,
+         close: uE,
+         sting: pE
```

#### 87. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2140-L13994` → after: `L1225-L1237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1225-L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L1225-L1237) · [Before (L2140-L13994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L2140-L13994)

```diff
-       } = (0, yk.D)(), {
-         clientEscMenuOptions: Lk
-       } = (0, Ek.p)(["clientEscMenuOptions", "showDistantNametags"]), [, Ik] = (0, rk.useReducer)((kk => kk + 1), 0);
-       (0, Dk.e)("updatedChunkLoadDist", Ik);
-       const lk = (0, rk.useRef)(Lk.antiAliasing),
-         Sk = (0, rk.useRef)(Lk.useWebGpu),
-         [qk, Kk] = (0, rk.useState)(null),
-         [ak, pk] = (0, rk.useState)(!1),
-         [zk, Fk] = (0, rk.useState)((() => (0, ZY.g)(ck.featureFlags.settings.canUseShaderPacks))),
-         [tk] = (0, rk.useState)((() => Ek.c.isWebGpuDefaultOff())),
-         [Xk] = (0, rk.useState)(zY.m),
-         [xk] = (0, rk.useState)(FY.p),
-         [Jk] = (0, rk.useState)((() => !0 === nk.k.getItem(bk.wc)));
-       (0, rk.useEffect)((() => {
-         let kk = !1;
-         return (0, ck.hasUsableWebGpuAdapter)().then((async Rk => {
- ... (11839 more removed lines; see GitHub link above)
+       } = (0, lE.F)(), {
+         winningTeam: qE,
+         ownPrize: ME,
+         restPrizeTo: PE
+       } = XE, {
+         team: oE,
+         superGems: JE
+       } = mE.own, TE = qE === oE, yE = mE.prizes[oE], bE = BE(UE, oE), HE = tE(null !== ME && void 0 !== ME ? ME : "skin", yE), hE = Em(UE, yE, HE), jE = null === ME ? null : "boots" === HE ? yE.restPack : yE.topPack, zE = TE && "rest" === ME && !0 === XE.ownHyperPiece, {
+         userContext: QE
+       } = (0, AE.d)(), [SE, iE] = cm(mE, oE);
+       return ym(pE && null !== ME), null !== SE ? SE : (0, RE.jsxs)("div", {
+         className: OE()("PremiumCurrencyPurchase TeamRace", {
+           TeamRaceLost: !TE
```

#### 88. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L13997-L14008` → after: `L1240-L1245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1240-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L1240-L1245) · [Before (L13997-L14008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L13997-L14008)

```diff
-           className: "NewPlayerDealPackArt",
-           children: [yk && (0, Gk.jsxs)("span", {
-             className: "NewPlayerDealPackLight",
-             "aria-hidden": !0,
-             children: [(0, Gk.jsx)("span", {
-               className: "NewPlayerDealPackRays"
-             }), (0, Gk.jsx)("i", {
-               className: "NewPlayerDealPackSparkle"
-             }), (0, Gk.jsx)("i", {
-               className: "NewPlayerDealPackSparkle"
-             }), (0, Gk.jsx)("i", {
-               className: "NewPlayerDealPackSparkle"
+           className: OE()("PremiumCurrencyPurchaseTitle SmallTextBold TeamRaceOwnTeam TeamRaceResultTitle", fE(qE)),
+           children: [TE && (0, RE.jsxs)(RE.Fragment, {
+             children: [(0, RE.jsx)(LE.d, {
+               name: "trophy"
+             }), " ", UE("teamRace:won", {
+               team: bE
```

#### 89. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L14010-L14427` → after: `L1247-L1251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1247-L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L1247-L1251) · [Before (L14010-L14427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L14010-L14427)

```diff
-           }), (0, Gk.jsx)("img", {
-             src: Ek.b[Rk.tier],
-             alt: "",
-             draggable: !1
-           }), (0, Gk.jsx)(Tk.b, {
-             level: 3,
-             as: "span",
-             className: "NewPlayerDealTag",
-             children: Lk("newPlayerDeal:tag")
-           })]
-         }), (0, Gk.jsxs)("div", {
-           className: "NewPlayerDealPackText",
-           children: [(0, Gk.jsx)(Ak.g, {
-             className: "NewPlayerDealPackAmount",
-             amount: Dk.gems
-           }), yk && (0, Gk.jsx)(Tk.b, {
- ... (402 more removed lines; see GitHub link above)
+           }), !TE && (0, RE.jsxs)(RE.Fragment, {
+             children: [(0, RE.jsx)(sE.c, {
+               team: qE
+             }), " ", UE("teamRace:otherTeamWon", {
+               team: BE(UE, qE)
```

#### 90. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L14445-L14696` → after: `L1254-L1273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1254-L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L1254-L1273) · [Before (L14445-L14696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L14445-L14696)

```diff
-         }), Ik && (0, Ck.jsx)("div", {
-           className: "ChooseAccNameError",
-           children: Ik
-         })]
-       })
-     }
-   },
-   39100: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       c: () => Ck
-     });
-     var rk = jk(1606),
-       Yk = jk(1383),
-       Qk = jk.n(Yk),
-       wk = jk(1995),
-       Tk = jk(1992),
- ... (236 more removed lines; see GitHub link above)
+         }), null !== ME && (0, RE.jsxs)(ZE, {
+           prizes: yE,
+           piece: HE,
+           reveal: !0,
+           name: hE,
+           onOpen: () => {
+             iE(HE)
+           },
+           children: [(0, RE.jsx)("div", {
+             className: "TeamRaceHeroLabel SmallTextBold",
+             children: UE("teamRace:youGot")
+           }), (0, RE.jsx)("div", {
+             className: "TeamRaceHeroName",
+             children: hE
+           }), "top" === ME && (0, RE.jsx)(aE, {
+             team: oE
+ ... (4 more added lines; see GitHub link above)
```

#### 91. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L14698-L14722` → after: `L1275-L1330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1275-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L1275-L1330) · [Before (L14698-L14722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L14698-L14722)

```diff
-         })
-       }
-       return (0, Ek.jsxs)(Ck.b, {
-         as: "button",
-         level: 3,
-         interactive: !0,
-         type: "button",
-         className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
-         style: {
-           "--boxBackground": bk.color
-         },
-         ...(0, ck.hb)(),
-         onClick: () => {
-           Bk()
-         },
-         children: [(0, Ek.jsx)(Lk, {
- ... (9 more removed lines; see GitHub link above)
+         }), zE && (0, RE.jsx)(Um, {
+           prizes: yE,
+           openPrize: iE
+         }), (0, RE.jsx)(WE, {
+           race: mE
+         }), TE && null === ME && (0, RE.jsx)("div", {
+           className: "TeamRaceLine",
+           children: UE("spentDuringRace" === PE ? "teamRace:notQualifiedScored" : "teamRace:notQualifiedOpened", {
+             team: bE
+           })
+         }), !TE && (0, RE.jsx)("div", {
+           className: "TeamRaceLine",
+           children: UE("teamRace:lostThanks", {
+             team: bE
+           })
+         }), !TE && null === ME && JE > 0 && (0, RE.jsx)(Rm, {
+ ... (40 more added lines; see GitHub link above)
```

#### 92. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L14779` → after: `L1336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L1336) · [Before (L14779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L14779)

```diff
-   38570: (kk, Rk, jk) => {
+   38393: (EE, mE, XE) => {
```

#### 93. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L14781-L14854` → after: `L1338-L1339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1338-L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L1338-L1339) · [Before (L14781-L14854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L14781-L14854)

```diff
-       prefetchStoreOffers: () => wk
-     });
-     var rk = jk(21),
-       Yk = jk(4738),
-       Qk = jk(9987);
- 
-     function wk() {
-       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "landingPage" === rk.c.get("gameState");
-       (0, Yk.k)(), kk && (0, Qk.d)()
-     }
-   },
-   39131: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       b: () => wk
-     });
-     var rk = jk(1383),
- ... (58 more removed lines; see GitHub link above)
+       soundManager: () => SE,
+       soundVolumes: () => jE
```

#### 94. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L14856-L14934` → after: `L1341-L1347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1341-L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L1341-L1347) · [Before (L14856-L14934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L14856-L14934)

```diff
-     var rk = jk(472);
-     const Yk = "bedwarsHud:",
-       Qk = ["Coal", "Iron Bar", "Diamond", "Moonstone"];
- 
-     function wk(kk) {
-       if ("" !== kk) return {
-         "--team": (0, rk.S)(kk),
-         "--teamText": (0, rk.U)(kk)
-       }
-     }
- 
-     function Tk(kk) {
-       return `${(0,rk.Q)(kk)} Bed`
-     }
- 
-     function ck(kk) {
- ... (63 more removed lines; see GitHub link above)
+     var uE = XE(13259),
+       OE = XE(939),
+       pE = XE(7917),
+       lE = XE(13256),
+       UE = XE(38398),
+       DE = XE(38456),
+       qE = XE(3359);
```

#### 95. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L14937-L14961` → after: `L1350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L1350) · [Before (L14937-L14961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L14937-L14961)

```diff
-       return kk.split(",").map(Number)
-     }
- 
-     function Bk(kk, Rk) {
-       const jk = null === Rk ? void 0 : bk(Rk);
-       return Object.fromEntries(Qk.map(((Rk, rk) => {
-         var Yk;
-         const Qk = kk[Rk],
-           wk = null !== (Yk = null === Qk || void 0 === Qk ? void 0 : Qk.amount) && void 0 !== Yk ? Yk : 0,
-           Tk = null === Qk || void 0 === Qk ? void 0 : Qk.inventoryAmount;
-         return [Rk, jk && void 0 !== Tk ? Math.max(0, wk + jk[rk] - Tk) : wk]
-       })))
-     }
- 
-     function Ik(kk, Rk) {
-       const jk = bk(Rk);
- ... (9 more removed lines; see GitHub link above)
+       return EE === (0, qE.h)().iG ? (0, qE.h)().sG : EE
```

#### 96. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L14963-L14978` → after: `L1352-L1372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1352-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L1352-L1372) · [Before (L14963-L14978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L14963-L14978)

```diff
-     jk.d(Rk, {
-       b: () => rk
-     })
-   },
-   38943: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => Bk,
-       i: () => yk,
-       l: () => Lk,
-       m: () => Gk
-     });
-     var rk = jk(761),
-       Yk = jk(1593),
-       Qk = jk(1543),
-       wk = jk(1463),
-       Tk = jk(2368);
+     var IE = XE(475),
+       cE = XE.n(IE),
+       LE = XE(38453),
+       ME = XE(33),
+       eE = XE(25),
+       AE = XE(38407),
+       PE = XE(38410),
+       oE = XE(38414),
+       JE = XE(38422),
+       TE = XE(38427),
+       yE = XE(38439),
+       bE = XE(38446),
+       HE = XE(38448);
+     const hE = new Set(["note"]),
+       jE = {
+         gunHeadshot: .96,
+ ... (5 more added lines; see GitHub link above)
```

#### 97. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L14980-L14983` → after: `L1374-L1385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1374-L1385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L1374-L1385) · [Before (L14980-L14983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L14980-L14983)

```diff
-       offline: "homePage:onboardingNameNoAccount",
-       outdated: "general:updatedReloading",
-       busy: "homePage:changeNameTooFast",
-       server: "homePage:changeNameFailed"
+       stop: () => zE,
+       fade: () => zE,
+       rate: () => zE,
+       stopsAtOnce: () => !1,
+       isAlive: () => !1,
+       getDurationMs: () => 0,
+       getVolume: () => 0,
+       getRelativeVolume: () => 0,
+       setRelativeVolume: () => zE,
+       setPannerAttr: () => zE,
+       setPosition: () => zE,
+       setMuffle: () => zE
```

#### 98. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L14985-L15010` → after: `L1387-L1394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1387-L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L1387-L1394) · [Before (L14985-L15010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L14985-L15010)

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
- ... (10 more removed lines; see GitHub link above)
+     class QE {
+       constructor(EE, mE) {
+         this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new DE.d, this._volumeMultiplier.setMultiplierType("globalVolume", mE), this._howl = (0, UE.countDecodesAs)(new pE.Howl({
+           src: [...(0, uE.k)(EE).src],
+           pool: 15
+         }), "sound"), this._howl.once("loaderror", (() => {
+           this._loadFailed = !0
+         }))
```

#### 99. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L15012-L15045` → after: `L1396-L1461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1396-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L1396-L1461) · [Before (L15012-L15045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L15012-L15045)

```diff
-     }
-     async function Gk(kk) {
-       const Rk = await Ak(kk, "/index/name/random", {});
-       return Ck(Rk) ? Rk : "err" in Rk ? Ek(Rk.err) : (kk.setPlayerName(Rk.name), {
-         outcome: "changed",
-         name: Rk.name
-       })
-     }
-     async function Lk(kk, Rk) {
-       const jk = await Ak(kk, "/index/name/update", {
-         name: Rk
-       });
-       return Ck(jk) ? jk : "err" in jk ? Ek(jk.err) : jk.nameExists ? {
-         outcome: "taken"
-       } : (kk.setPlayerName(Rk), {
-         outcome: "changed",
- ... (18 more removed lines; see GitHub link above)
+       play() {
+         let EE = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         const mE = this._howl.play(lE.b);
+         EE && this._howl.loop(!0, mE);
+         let XE = 1;
+         (0, lE.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), mE);
+         const uE = {
+           stop: () => {
+             var EE;
+             return null === (EE = this.liveHowl()) || void 0 === EE || EE.stop(mE), uE
+           },
+           fade: (EE, XE, OE) => {
+             var pE;
+             return null === (pE = this.liveHowl()) || void 0 === pE || pE.fade(EE, XE, OE, mE), uE
+           },
+           rate: EE => {
+ ... (50 more added lines; see GitHub link above)
```

#### 100. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L15047-L15048` → after: `L1463-L1464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1463-L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L1463-L1464) · [Before (L15047-L15048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L15047-L15048)

```diff
-       return {
-         outcome: "taken"
+       liveHowl() {
+         return this._unloaded ? null : this._howl
```

#### 101. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L15050-L15063` → after: `L1466-L1467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1466-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L1466-L1467) · [Before (L15050-L15063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L15050-L15063)

```diff
-     }
-   },
-   39026: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       c: () => Tk,
-       f: () => Qk,
-       g: () => wk
-     });
-     var rk = jk(38874);
-     let Yk = null;
- 
-     function Qk(kk) {
-       Yk = null === kk ? null : {
-         ...kk
+       loaded() {
+         return "loaded" === this._howl.state()
```

#### 102. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L15065-L15070` → after: `L1469-L1472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1469-L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L1469-L1472) · [Before (L15065-L15070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L15065-L15070)

```diff
-     }
- 
-     function wk(kk) {
-       return null === Yk ? kk : {
-         horizontal: Math.min(kk.horizontal, Yk.horizontal),
-         vertical: Math.min(kk.vertical, Yk.vertical)
+       unloadOnceIdle() {
+         (0, lE.h)(this._howl, (() => {
+           this._unloaded = !0
+         }))
```

#### 103. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L15072-L15122` → after: `L1474-L1475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1474-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L1474-L1475) · [Before (L15072-L15122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L15072-L15122)

```diff
-     }
- 
-     function Tk(kk) {
-       const [Rk, jk] = (0, rk.d)(kk);
-       return null === Yk ? [Rk, jk] : [Math.max(kk[0], Math.min(Rk, Yk.horizontal)), Math.max(kk[1], Math.min(jk, Yk.vertical))]
-     }
-   },
-   39019: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => Tk,
-       g: () => ck
-     });
-     var rk = jk(21);
-     const Yk = 24,
-       Qk = "farNametags",
-       wk = 1e5;
- ... (35 more removed lines; see GitHub link above)
+       setGlobalVolume(EE) {
+         this._volumeMultiplier.setMultiplierType("globalVolume", EE), this._howl.volume(EE)
```

#### 104. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L15124-L15142` → after: `L1477-L1504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1477-L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L1477-L1504) · [Before (L15124-L15142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L15124-L15142)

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
+       _setPannerAttr(EE) {
+         let {
+           id: mE,
+           coneInnerAngle: XE = 360,
+           coneOuterAngle: uE = 360,
+           coneOuterGain: OE = 0,
+           distanceModel: pE = "inverse",
+           maxDistance: lE = 1e3,
+           panningModel: UE = "HRTF",
+           refDistance: DE = LE.f,
+           rolloffFactor: qE = 1
+         } = EE;
+         const CE = this.liveHowl();
+         if (null === CE) return;
+         CE.pannerAttr({
+           coneOuterAngle: uE
+ ... (12 more added lines; see GitHub link above)
```

#### 105. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L15145-L15353` → after: `L1507-L1512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1507-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L1507-L1512) · [Before (L15145-L15353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L15145-L15353)

```diff
-   },
-   39137: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       c: () => Yk,
-       g: () => wk
-     });
-     const rk = [{
-       threshold: 10n ** 180n,
-       suffix: "NoQig"
-     }, {
-       threshold: 10n ** 177n,
-       suffix: "OcQig"
-     }, {
-       threshold: 10n ** 174n,
-       suffix: "SpQig"
-     }, {
- ... (193 more removed lines; see GitHub link above)
+     const SE = new class {
+       constructor() {
+         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new AE.b, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, ME.n.subscribe("appManagerUpdated|soundVolume", (EE => {
+           const mE = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
+           for (const XE of mE) XE.setGlobalVolume(EE)
+         }))
```

#### 106. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L15355-L15369` → after: `L1514-L1581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1514-L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L1514-L1581) · [Before (L15355-L15369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L15355-L15369)

```diff
-       const {
-         threshold: ck,
-         suffix: yk
-       } = rk[rk.length - Tk / 3], Uk = Yk / ck, Ak = Number(1000n * (Yk % ck) / ck), Ck = Number(Uk) + Ak / 1e3;
-       let Ek;
-       return Ek = Ck >= 100 ? Math.floor(Ck).toString() : Ck >= 10 ? Ck.toFixed(1).replace(/\.0$/, "") : Ck.toFixed(2).replace(/\.?0+$/, ""), `${Qk}${Ek}${yk}`
-     }
-     const Qk = rk.map((kk => {
-       let {
-         threshold: Rk,
-         suffix: jk
-       } = kk;
-       return {
-         threshold: Number(Rk),
-         suffix: jk
+       play(EE, mE) {
+         var XE;
+         let pE, lE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (XE = (0, qE.h)()) || void 0 === XE ? void 0 : XE.sG,
+           UE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : LE.d,
+           DE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : LE.f,
+           IE = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+         var ME;
+         (0, qE.h)() ? pE = !!Array.isArray(lE) || CE(lE) !== (null === (ME = (0, qE.h)()) || void 0 === ME ? void 0 : ME.sG): pE = !1;
+         const eE = (0, uE.d)(EE),
+           PE = this.loadSound(pE ? this.spatialSounds : this.stereoSounds, EE);
+         if (!pE) {
+           const EE = PE.play(IE);
+           return EE.setRelativeVolume(mE), EE
+         }
+         const oE = (0, qE.h)(),
+           JE = Array.isArray(lE) ? lE : oE.iW.Fy(lE),
+ ... (52 more added lines; see GitHub link above)
```

#### 107. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L15371-L15383` → after: `L1583-L1589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1583-L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L1583-L1589) · [Before (L15371-L15383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L15371-L15383)

```diff
-     })).filter((kk => {
-       let {
-         threshold: Rk
-       } = kk;
-       return Number.isFinite(Rk)
-     }));
- 
-     function wk(kk) {
-       const Rk = Math.abs(kk),
-         jk = kk < 0 ? "-" : "";
-       for (const {
-           threshold: rk,
-           suffix: Yk
+       loadSound(EE, mE) {
+         const XE = EE[mE];
+         if (XE) return XE;
+         const OE = this.makeSound(EE, mE);
+         for (const lE of null !== (pE = (0, uE.i)(mE)) && void 0 !== pE ? pE : []) {
+           var pE;
+           EE[lE] || this.makeSound(EE, lE)
```

#### 108. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L15385-L15445` → after: `L1591-L1604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1591-L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L1591-L1604) · [Before (L15385-L15445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L15385-L15445)

```diff
-         of Qk)
-         if (Rk >= rk) {
-           const kk = Rk / rk;
-           if (kk >= 1e3) return `${jk}${Rk.toExponential(2).replace("e+","e")}`;
-           let Qk;
-           return Qk = kk >= 100 ? Math.floor(kk).toString() : kk >= 10 ? kk.toFixed(1).replace(/\.0$/, "") : kk.toFixed(2).replace(/\.?0+$/, ""), `${jk}${Qk}${Yk}`
-         } return `${jk}${Rk}`
-     }
-   },
-   38874: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => Yk
-     });
-     var rk = jk(933);
- 
-     function Yk(kk) {
- ... (45 more removed lines; see GitHub link above)
+         return OE
+       }
+       makeSound(EE, mE) {
+         (0, TE.d)(mE);
+         const XE = new QE(mE, eE.e.get("soundVolume"));
+         return EE[mE] = XE, XE
+       }
+       freeSoundsAfterGame() {
+         (0, yE.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+       }
+       freeSounds() {
+         for (const EE of [this.stereoSounds, this.spatialSounds])
+           for (const [mE, XE] of Object.entries(EE)) !PE.c.has((0, uE.d)(mE)) && XE.loaded() && (XE.unloadOnceIdle(), delete EE[mE])
+       }
```

#### 109. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L15447-L15448` → after: `L1606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/266.js#L1606) · [Before (L15447-L15448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/266.js#L15447-L15448)

```diff
-   },
-   39231: () => {}
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/267.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/267.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8)

#### 1. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/267.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/267.js#L4-L7)

```diff
-   38576: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       getLatestPublishedUpdateLog: () => Tk,
-       updateLogsData: () => wk
+   38459: (EE, mE, XE) => {
+     XE.d(mE, {
+       encode: () => KE
```

#### 2. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L9-L2934` → after: `L8-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L8-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/267.js#L8-L319) · [Before (L9-L2934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/267.js#L9-L2934)

```diff
-     var rk = jk(216),
-       Yk = jk(460);
-     const Qk = "\xa0\xa0\xa0\xa0",
-       wk = [{
-         author: "Slushie",
-         date: new Date("2026-12-16T15:45:00Z"),
-         title: "SuperGem Gift Cards \ud83c\udf81",
-         description: "Give SuperGems to any Bloxd player with a gift card!\n\n\ud83c\udf81 Anyone can buy one at bloxd.io/gift-card, no account needed\n\u26a1 The code arrives in seconds\n\ud83d\udc8e Got a code? Redeem it from the Store",
-         image: "gift_cards.jpg",
-         onClickImage: {
-           type: "custom",
-           id: "giftCards"
-         },
-         callToAction: {
-           color: "gold",
-           label: "See gift cards",
- ... (2910 more removed lines; see GitHub link above)
+     var uE = (EE => (EE[EE.Border = -1] = "Border", EE[EE.Data = 0] = "Data", EE[EE.Function = 1] = "Function", EE[EE.Position = 2] = "Position", EE[EE.Timing = 3] = "Timing", EE[EE.Alignment = 4] = "Alignment", EE))(uE || {});
+     const OE = [1, 0],
+       pE = [2, 3],
+       lE = [3, 2],
+       UE = {
+         L: [0, 1],
+         M: OE,
+         Q: pE,
+         H: lE
+       },
+       DE = /^\d*$/,
+       qE = /^[A-Z0-9 $%*+./:-]*$/,
+       CE = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
+       IE = 1,
+       cE = 40,
+       LE = [
+ ... (296 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2937-L2939` → after: `L322-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L322-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/267.js#L322-L340) · [Before (L2937-L2939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/267.js#L2937-L2939)

```diff
-       const Rk = Date.now();
-       let jk = null;
-       for (const rk of wk) rk.date.getTime() > Rk || void 0 !== rk.showIf || kk && !kk(rk) || (!jk || rk.date.getTime() > jk.date.getTime()) && (jk = rk);
+       if (EE < IE || EE > cE) throw new RangeError("Version number out of range");
+       let mE = (16 * EE + 128) * EE + 64;
+       if (EE >= 2) {
+         const XE = Math.floor(EE / 7) + 2;
+         mE -= (25 * XE - 10) * XE - 55, EE >= 7 && (mE -= 36)
+       }
+       return mE
+     }
+ 
+     function RE(EE, mE) {
+       return Math.floor(sE(EE) / 8) - LE[mE[0]][EE] * ME[mE[0]][EE]
+     }
+ 
+     function BE(EE, mE) {
+       const XE = mE.map((EE => 0));
+       for (const uE of EE) {
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/268.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/268.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658)

#### 1. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/268.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/268.js#L2)

```diff
- export const ids = [268, 269];
+ export const ids = [267, 268];
```

#### 2. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L4` → after: `L4-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L4-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/268.js#L4-L45) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/268.js#L4)

```diff
-   38580: (kk, Rk, jk) => {
+   38681: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => DE
+     });
+     var uE = XE(5388),
+       OE = XE(1530),
+       pE = XE(5421),
+       lE = XE(1991),
+       UE = XE(1412);
+ 
+     function DE(EE) {
+       let {
+         text: mE,
+         shareLabel: XE
+       } = EE;
+       const {
+ ... (26 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L6` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/268.js#L47) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/268.js#L6)

```diff
-       logProfilePictureLayerFailure: () => Qk
+       DevPhoneTestOverlay: () => AE
```

#### 4. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L8-L18` → after: `L49-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L49-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/268.js#L49-L115) · [Before (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/268.js#L8-L18)

```diff
-     var rk = jk(1671),
-       Yk = jk(38587);
- 
-     function Qk(kk, Rk, jk, Qk) {
-       (0, rk.logClientLineFromEveryPage)("profile picture layer failed to load", {
-         site: "profilePicture",
-         layer: kk,
-         src: Rk,
-         outcome: jk,
-         failures: String(Qk),
-         ...(0, Yk.deviceLogFields)()
+     var uE = XE(86),
+       OE = XE(38459),
+       pE = XE(902),
+       lE = XE(426),
+       UE = XE(38681),
+       DE = XE(6131),
+       qE = XE(1649),
+       CE = XE(6169),
+       IE = XE(6177),
+       cE = XE(1412);
+     const LE = "DevPhoneTest";
+ 
+     function ME() {
+       const [EE, mE] = (0, uE.useState)((() => {
+         if ((0, IE.g)(window.location.hostname, (0, CE.r)())) return window.location.href;
+         const EE = (0, CE.v)();
+ ... (51 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L22-L24` → after: `L164-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L164-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/268.js#L164-L166) · [Before (L22-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/268.js#L22-L24)

```diff
-   38587: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       deviceLogFields: () => wk
+   38459: (EE, mE, XE) => {
+     XE.d(mE, {
+       encode: () => KE
```

#### 6. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L26-L33` → after: `L168-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L168-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/268.js#L168-L519) · [Before (L26-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/268.js#L26-L33)

```diff
-     var rk = jk(3125),
-       Yk = jk(975);
- 
-     function Qk(kk) {
-       return "number" === typeof kk && Number.isFinite(kk) && kk > 0 ? String(kk) : "unknown"
-     }
- 
-     function wk() {
+     var uE = (EE => (EE[EE.Border = -1] = "Border", EE[EE.Data = 0] = "Data", EE[EE.Function = 1] = "Function", EE[EE.Position = 2] = "Position", EE[EE.Timing = 3] = "Timing", EE[EE.Alignment = 4] = "Alignment", EE))(uE || {});
+     const OE = [1, 0],
+       pE = [2, 3],
+       lE = [3, 2],
+       UE = {
+         L: [0, 1],
+         M: OE,
+         Q: pE,
+         H: lE
+       },
+       DE = /^\d*$/,
+       qE = /^[A-Z0-9 $%*+./:-]*$/,
+       CE = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
+       IE = 1,
+       cE = 40,
+       LE = [
+ ... (336 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L35-L39` → after: `L521-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L521-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/268.js#L521-L582) · [Before (L35-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/268.js#L35-L39)

```diff
-       return {
-         gpu: null !== (kk = (0, Yk.w)()) && void 0 !== kk ? kk : "unknown",
-         deviceMemory: Qk((0, rk.q)()),
-         cores: Qk(navigator.hardwareConcurrency)
-       }
+       if (!PE) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof EE);
+       const JE = function(EE, mE) {
+           let XE, uE, UE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
+             DE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
+             qE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
+             CE = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+           if (!(IE <= UE && UE <= DE && DE <= cE) || qE < -1 || qE > 7) throw new RangeError("Invalid value");
+           for (XE = UE;; XE++) {
+             const OE = 8 * RE(XE, mE),
+               pE = SE(EE, XE);
+             if (pE <= OE) {
+               uE = pE;
+               break
+             }
+             if (XE >= DE) throw new RangeError("Data too long")
+           }
+ ... (46 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/269.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/269.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b)

#### 1. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L4-L22` → after: `L4-L9825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L4-L9825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/269.js#L4-L9825) · [Before (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/269.js#L4-L22)

```diff
-   38587: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       deviceLogFields: () => wk
-     });
-     var rk = jk(3125),
-       Yk = jk(975);
- 
-     function Qk(kk) {
-       return "number" === typeof kk && Number.isFinite(kk) && kk > 0 ? String(kk) : "unknown"
-     }
- 
-     function wk() {
-       var kk;
-       return {
-         gpu: null !== (kk = (0, Yk.w)()) && void 0 !== kk ? kk : "unknown",
-         deviceMemory: Qk((0, rk.q)()),
- ... (3 more removed lines; see GitHub link above)
+   38467: function(EE) {
+     var mE;
+     "undefined" !== typeof self && self, mE = function() {
+       return function(EE) {
+         var mE = {};
+ 
+         function XE(uE) {
+           if (mE[uE]) return mE[uE].exports;
+           var OE = mE[uE] = {
+             i: uE,
+             l: !1,
+             exports: {}
+           };
+           return EE[uE].call(OE.exports, OE, OE.exports, XE), OE.l = !0, OE.exports
+         }
+         return XE.m = EE, XE.c = mE, XE.d = function(EE, mE, uE) {
+ ... (9806 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/270.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/270.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3)

#### 1. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/270.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/270.js#L2)

```diff
- export const ids = [269, 270];
+ export const ids = [270];
```

#### 2. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/270.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/270.js#L4)

```diff
-   55243: (kk, Rk, jk) => {
+   38476: (EE, mE, XE) => {
```

#### 3. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/270.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/270.js#L6)

```diff
-       CharacterPreview: () => Sk
+       PRESET_SOURCES: () => uE
```

#### 4. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8-L39` → after: `L8-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/270.js#L8-L37) · [Before (L8-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/270.js#L8-L39)

```diff
-     var rk = jk(1383),
-       Yk = jk.n(rk),
-       Qk = jk(76),
-       wk = jk(5675),
-       Tk = jk(791),
-       ck = jk(4602),
-       yk = jk(4904),
-       Uk = jk(39173),
-       Ak = jk(5620),
-       Ck = jk(4824),
-       Ek = jk(1671),
-       Gk = jk(4899),
-       Lk = jk(4908),
-       Dk = jk(38587),
-       bk = jk(1413);
- 
- ... (16 more removed lines; see GitHub link above)
+     const uE = {
+       low: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\n// T … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which water builds on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's in its w … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "Low Preset", "author": "Bloxd" }\n',
+         "pack.wgsl": "// Low: shade under cover, and deep water with bright crests, without\n// reflections, glints or foam. Ice is lit like other blocks, and there are no\n// clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOW … [truncated]
+         "water.wgsl": "// Water: one deep colour, turning towards CREST_TINT on the crests of a\n// swell, a cross swell and chop, which each move their own way. One read of\n// the engine's noise bends the swells, shifts them in patches and makes the\n// chop, so no crest runs s … [truncated]
+       },
+       high: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
+         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
+         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "High Preset", "author": "Bloxd" }\n',
+ ... (14 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/271.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/271.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c)

#### 1. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L4-L11892` → after: `L4-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L4-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/271.js#L4-L68) · [Before (L4-L11892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/271.js#L4-L11892)

```diff
-   38589: function(module, __unused_webpack_exports, __webpack_require__) {
-     var n;
-     this || self, n = function() {
-       return function() {
-         var __webpack_modules__ = {
-             4264: function(kk, Rk, jk) {
-               kk.exports = jk(7588)
-             },
-             5036: function(kk, Rk, jk) {
-               jk(1719), jk(5677), jk(6394), jk(5334), jk(6969), jk(2021), jk(8328), jk(2129);
-               var rk = jk(1287);
-               kk.exports = rk.Promise
-             },
-             2582: function(kk, Rk, jk) {
-               jk(1646), jk(6394), jk(2004), jk(462), jk(8407), jk(2429), jk(1172), jk(8288), jk(1274), jk(8201), jk(6626), jk(3211), jk(9952), jk(15), jk(9831), jk(7521), jk(2972), jk(6956), jk(5222), jk(2257);
-               var rk = jk(1287);
- ... (11873 more removed lines; see GitHub link above)
+   38482: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       harnessPackFiles: () => lE,
+       harnessPresetPack: () => UE
+     });
+     const uE = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
+     async function OE(EE) {
+       return [{
+         path: "pack.wgsl",
+         source: (await EE).default
+       }]
+     }
+     const pE = {
+       water: () => OE(Promise.resolve().then((function() {
+         var EE = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
+         throw EE.code = "MODULE_NOT_FOUND", EE
+ ... (49 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/272.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/272.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf)

#### 1. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/272.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/272.js#L4-L6)

```diff
-   38617: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       b: () => yk
+   38491: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       checkShaderPackPreset: () => OE,
+       parseShaderPack: () => pE
```

#### 2. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L8-L13` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/272.js#L9) · [Before (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/272.js#L8-L13)

```diff
-     var rk = jk(1528),
-       Yk = jk(1867),
-       Qk = jk(5358),
-       wk = jk(5580),
-       Tk = jk(5503),
-       ck = jk(1413);
+     var uE = XE(5735);
```

#### 3. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L16-L141` → after: `L12-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L12-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/272.js#L12-L15) · [Before (L16-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/272.js#L16-L141)

```diff
-       let {
-         children: Rk
-       } = kk;
-       const {
-         t: jk
-       } = (0, rk.D)();
-       return (0, ck.jsxs)(wk.c, {
-         className: "SocialMenuBox SocialMenuParty",
-         children: [(0, ck.jsx)(Tk.f, {
-           label: (0, ck.jsxs)(ck.Fragment, {
-             children: [(0, ck.jsx)(Yk.e, {
-               name: "user-group"
-             }), " ", jk("socialBar:party")]
-           })
-         }), (0, ck.jsx)(Qk.c, {}), Rk]
-       })
- ... (110 more removed lines; see GitHub link above)
+       if (!EE.has("shaderPackPreset")) return;
+       if (null === (0, uE.r)(EE)) throw new Error(`Unknown shaderPackPreset "${EE.get("shaderPackPreset")}" - use ${uE.d.join(", ")}`);
+       const mE = (0, uE.k)(EE);
+       if (void 0 !== mE) throw new Error(`shaderPackPreset= runs its own pack: drop ${mE}`)
```
