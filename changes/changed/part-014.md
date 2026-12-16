# Changed — Bundle Modifications Report (Part 014 / 080)

- **Updated at**: `2026-12-17T01:00 JST`
- **Part**: `14 / 80` (**302** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 013](part-013.md) · [Part 015 →](part-015.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/291.js` (f5x29.8b65fa83 → kqlyxh.90a31328 · continued)

- **File**: `bundles/bloxd.io/chunks/js/291.js` (53 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4)

#### 36. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L233-L235` → after: `L1037-L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R1037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L1037-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/291.js#L1037-L1038) · [Before (L233-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/291.js#L233-L235)

```diff
-       resize() {
-         for (var DD, JD = arguments.length, FD = new Array(JD), kD = 0; kD < JD; kD++) FD[kD] = arguments[kD];
-         this.size = FD, null === (DD = this.opened) || void 0 === DD || DD.resize(...FD)
+       loaded(II) {
+         return this.module.fJI(EI[II])
```

#### 37. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L237-L239` → after: `L1040-L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L1040-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/291.js#L1040-L1049) · [Before (L237-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/291.js#L237-L239)

```diff
-       close() {
-         var DD;
-         this.closed = !0, null === (DD = this.opened) || void 0 === DD || DD.close(), this.opened = null
+       ensure(II) {
+         if (this.loaded(II)) return Promise.resolve();
+         const JI = this.loading[II] ??= eI(II).then((JI => {
+           var iI;
+           const rI = this.module.sJI(EI[II], JI);
+           if (rI !== gI) throw rI === MI && (0, pI.o)("bloxd_wasm_webgl", "optional"), new Error(`WebGL2's ${II} look's file was refused (${null!==(iI=xI[rI])&&void 0!==iI?iI:rI})`)
+         }));
+         return JI.catch((() => {
+           this.loading[II] === JI && delete this.loading[II]
+         })), JI
```

#### 38. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L242-L247` → after: `L1052-L1085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R1052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L1052-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/291.js#L1052-L1085) · [Before (L242-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/291.js#L242-L247)

```diff
-     const pD = new class {
-       constructor() {
-         this.host = null, this.makeDefault = null
-       }
-       setHost(DD) {
-         this.host = DD
+ 
+     function DI(II) {
+       const JI = II;
+       return "function" !== typeof JI.sJI || "function" !== typeof JI.fJI ? null : new PI(JI)
+     }
+   },
+   41815: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => pI,
+       g: () => EI,
+       h: () => rI,
+       l: () => mI
+     });
+     const pI = 1e4;
+ 
+     function rI(II) {
+ ... (18 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L249-L250` → after: `L1087-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R1087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L1087-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/291.js#L1087-L1103) · [Before (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/291.js#L249-L250)

```diff
-       setDefaultHost(DD) {
-         this.makeDefault = DD
+       waitForRestore() {
+         if (null === this.target) return Promise.resolve("no_loss_event");
+         const II = Date.now();
+         return new Promise((JI => {
+           let iI = null;
+           const rI = II => {
+               this.wake = null, null !== iI && clearTimeout(iI), JI(II)
+             },
+             mI = () => {
+               if (this.restoredSeen) return void rI("restored");
+               null !== iI && clearTimeout(iI);
+               const JI = Date.now() - II,
+                 EI = this.lossSeen ? pI : 1e3;
+               JI >= EI ? rI(this.lossSeen ? "not_restored" : "no_loss_event") : iI = setTimeout(mI, EI - JI)
+             };
+           this.wake = mI, mI()
+ ... (1 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L252-L257` → after: `L1105-L1107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L1105-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/291.js#L1105-L1107) · [Before (L252-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/291.js#L252-L257)

```diff
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
-           this.host = this.makeDefault()
-         }
-         return this.host
+       stop() {
+         var II, JI;
+         this.wake = null, null === (II = this.target) || void 0 === II || II.removeEventListener("webglcontextlost", this.onLost), null === (JI = this.target) || void 0 === JI || JI.removeEventListener("webglcontextrestored", this.onRestored)
```

#### 41. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L259-L260` → after: `L1109-L1236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R1109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L1109-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/291.js#L1109-L1236) · [Before (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/291.js#L259-L260)

```diff
-       openMob(DD) {
-         return new dD(this.current().openMob(DD))
+     }
+   },
+   41821: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => uI,
+       h: () => wI,
+       l: () => MI,
+       o: () => eI,
+       q: () => kI,
+       r: () => xI,
+       v: () => DI,
+       z: () => PI
+     });
+     var pI = iI(853),
+       rI = iI(114);
+     const mI = 1,
+ ... (112 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L262-L263` → after: `L1238-L1260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R1238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L1238-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/291.js#L1238-L1260) · [Before (L262-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/291.js#L262-L263)

```diff
-       openPet(DD) {
-         return new dD(this.current().openPet(DD))
+     }
+ 
+     function jI() {
+       let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
+           ...(0, eI.g)(),
+           override: () => (0, eI.N)(!1)
+         },
+         JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GI;
+       try {
+         const iI = JI();
+         if (null === iI) return !1;
+         const pI = (0, eI.zb)(II);
+         if (!("gpu" in pI) || pI.heldBack && (!II.windows() || !(0, eI.n)(iI.family))) return !1;
+         if ("windows" === iI.os && "qualcomm" === iI.vendor && void 0 === (0, eI.j)(II, pI)) return !1;
+         const rI = "windows" === iI.os && "intel_gen9" === iI.family,
+           mI = {
+ ... (7 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L265-L266` → after: `L1262-L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R1262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L1262-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/291.js#L1262-L1280) · [Before (L265-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/291.js#L265-L266)

```diff
-       openMobLineup(DD) {
-         return new dD(this.current().openMobLineup(DD))
+     }
+     var oI = iI(41883),
+       fI = iI(2322),
+       sI = iI(1076);
+ 
+     function tI(II, JI) {
+       let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
+       switch (II) {
+         case "override":
+           return `override:${null!==JI&&void 0!==JI?JI:"unknown"}`;
+         case "setting":
+           return `setting:${(0,sI.k)(!1,iI)}`;
+         case "claim":
+           return "claim:diag";
+         case "pack":
+         case "default":
+ ... (3 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L268-L269` → after: `L1282-L1351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L1282-L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/291.js#L1282-L1351) · [Before (L268-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/291.js#L268-L269)

```diff
-       client() {
-         return this.current().client
+     }
+     var SI = iI(41829);
+     const TI = "wasmJoinBuild";
+     let dI = null,
+       aI = null,
+       OI = null;
+ 
+     function YI(II) {
+       OI = II
+     }
+     let RI = !1;
+ 
+     function QI() {
+       RI = !0
+     }
+ 
+ ... (54 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L271-L272` → after: `L1353-L1480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R1353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L1353-L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/291.js#L1353-L1480) · [Before (L271-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/291.js#L271-L272)

```diff
-       sharesCharacter() {
-         return !0 === this.current().sharesCharacter
+       return dI
+     }
+ 
+     function wJ() {
+       return aI
+     }
+ 
+     function MJ(II) {
+       return II ? II.load() : Promise.resolve().then((function() {
+         var II = new Error("Cannot find module '@bloxd/wasm/client'");
+         throw II.code = "MODULE_NOT_FOUND", II
+       })).then((II => II.bloxdWasmClient))
+     }
+ 
+     function uJ(II) {
+       uI.g.setItem(TI, II)
+ ... (112 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L274-L275` → after: `L1482-L1506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R1482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L1482-L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/291.js#L1482-L1506) · [Before (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/291.js#L274-L275)

```diff
-       openCharacter(DD, JD) {
-         return new uD(this.current().openCharacter(DD, JD))
+     }
+   },
+   41831: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => MI,
+       e: () => gI,
+       i: () => uI,
+       l: () => EI
+     });
+     var pI = iI(1058),
+       rI = iI(1069);
+     let mI;
+ 
+     function EI(II) {
+       var JI;
+       const iI = mI;
+ ... (9 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L279` → after: `L1604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R1604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/291.js#L1604) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/291.js#L279)

```diff
-   38865: (DD, JD, FD) => {
+   38906: (II, JI, iI) => {
```

#### 48. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L281` → after: `L1606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R1606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/291.js#L1606) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/291.js#L281)

```diff
-       d: () => kD.e,
+       e: () => wI,
```

#### 49. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L283` → after: `L1608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R1608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/291.js#L1608) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/291.js#L283)

```diff
-       j: () => kD.i
+       k: () => MI
```

#### 50. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L285-L293` → after: `L1610-L1623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R1610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L1610-L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/291.js#L1610-L1623) · [Before (L285-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/291.js#L285-L293)

```diff
-     var kD = FD(38869);
-     class sD {
-       constructor(DD) {
-         this.load = DD, this.loaded = null, this.loading = null
-       }
-       run(DD) {
-         return null !== this.loaded ? DD(this.loaded) : (this.loading ??= this.load().then((DD => (this.loaded = DD, DD)), (DD => {
-           throw this.loading = null, DD
-         })), this.loading.then(DD))
+     var pI = iI(991),
+       rI = iI(114),
+       mI = iI(836),
+       EI = iI(1082);
+     const gI = new Set;
+ 
+     function wI() {
+       let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gI;
+       if (EI.g) return;
+       const JI = (0, rI.pageOperatingSystem)();
+       if ("android" !== JI && "windows" !== JI) return;
+       if ("windows" === JI) {
+         if ((0, EI.c)("webgl_default")) return;
+         return II => "qualcomm" === (0, rI.normaliseGpuVendor)((0, mI.c)(II).vendor)
```

#### 51. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L296-L307` → after: `L1628-L1643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R1628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L1628-L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/291.js#L1628-L1643) · [Before (L296-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/291.js#L296-L307)

```diff
-     class UD {
-       constructor() {
-         this.client = "js", this.sharesCharacter = !0, this.mobScene = new sD((() => Promise.all([FD.e(134), FD.e(100), FD.e(101), FD.e(104), FD.e(103), FD.e(105), FD.e(102), FD.e(359), FD.e(334), FD.e(333), FD.e(107), FD.e(247), FD.e(132), FD.e(319), FD.e(257), FD.e(164), FD.e(3 … [truncated]
-       }
-       openMob(DD) {
-         return this.mobScene.run((JD => JD.openMobPreview(DD)))
-       }
-       openPet(DD) {
-         return this.mobScene.run((JD => JD.openPetPreview(DD)))
-       }
-       openMobLineup(DD) {
-         return this.mobScene.run((JD => JD.openMobLineupPreview(DD)))
+ 
+     function MI(II, JI) {
+       return "override" === II ? () => !0 : JI()
+     }
+     async function uI() {
+       try {
+         const II = wI(),
+           JI = navigator.gpu;
+         if (void 0 === II || void 0 === JI) return !1;
+         const iI = await (0, mI.i)(JI, {
+           seed: !1,
+           compatibility: II
+         });
+         return "string" !== typeof iI && iI.compatibility && !(0, mI.g)(iI.adapter)
+       } catch (II) {
+         return console.error("WebGPU compatibility-mode adapter request failed.", II), !1
```

#### 52. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L309-L310` → after: `L1645-L1665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R1645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L1645-L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/291.js#L1645-L1665) · [Before (L309-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/291.js#L309-L310)

```diff
-       openCharacter(DD, JD) {
-         return this.characterScene.run((FD => FD.openCharacterPreview(DD, JD)))
+     }
+   },
+   41829: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => gI,
+       f: () => wI
+     });
+     var pI = iI(841);
+     let rI = !1;
+ 
+     function mI() {
+       let II = null;
+       try {
+         return II = document.createElement("canvas").getContext("webgl2"), null !== II
+       } catch {
+         return !1
+ ... (5 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L314-L315` → after: `L1669-L1678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R1669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L1669-L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/291.js#L1669-L1678) · [Before (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/291.js#L314-L315)

```diff
-     function xD(DD) {
-       return kD.i.openMobLineup(DD)
+     function EI() {
+       "hidden" === document.visibilityState && (rI = !1, document.removeEventListener("visibilitychange", EI))
+     }
+ 
+     function gI() {
+       rI || "visible" !== document.visibilityState || !(0, pI.m)() && !mI() || (rI = !0, document.addEventListener("visibilitychange", EI))
+     }
+ 
+     function wI() {
+       return rI || mI()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/292.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/292.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76)

#### 1. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/292.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/292.js#L4)

```diff
-   41723: (DD, JD, FD) => {
+   39084: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L6` → after: `L6-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L6-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/292.js#L6-L30) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/292.js#L6)

```diff
-       default: () => sJ
+       MAX_BLOCK_ID: () => pI,
+       armourReductionOf: () => dI,
+       clipSizeOf: () => TI,
+       creativeAltNames: () => wJ,
+       creativeCategoryOf: () => IJ,
+       creativeItemCategories: () => gI,
+       creativeItemCategoryIcons: () => wI,
+       creativeItemIds: () => BI,
+       dashImpulseOf: () => aI,
+       descriptionOf: () => sI,
+       displayNameOf: () => fI,
+       dropsNothing: () => RI,
+       enchantmentPerksOf: () => vI,
+       gunTypeOf: () => YI,
+       harvestsNullLevelOf: () => QI,
+       isDevOnlyItem: () => rJ,
+ ... (9 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L8-L12` → after: `L32-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L32-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/292.js#L32-L52) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/292.js#L8-L12)

```diff
-     var kD = FD(66);
-     const sD = "newPlayerDeal",
-       UD = 36e5,
-       xD = [4, 12, 20, 20, 30];
-     const dD = 12 * UD;
+     const pI = 8832,
+       rI = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
+       mI = "S-$SW$$R&$WX2$)$'$)$4$)$X*$I6$-$%$%$FU1$[U1$%%%$]5$b7$VY4$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$SP1$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$IY%$'%'$/%R_6$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$$S$&S$&S$$S$$S$$S$$S$$S$$S$$S$$^1$S$$]I($%$M/$+$N-$% … [truncated]
+       EI = "Crafting Table|Cauldron|Sign|Iron Nugget|Gold Nugget|Diamond Nugget|Moonstone Nugget|Iron Ingot|Gold Ingot|Draugr Knight Sword|Cooked Potato|Cooked Beef|Raw Lamb|Cooked Lamb|Gold Watermelon Stag Antlers|Bear Fur|Cave Golem Eye|Frost Golem Eye|Draugr Knight Heart|Fur B … [truncated]
+       gI = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
+       wI = {
+         building: "Stone Bricks",
+         colours: "Magenta Wool",
+         nature: "Grass Block",
+         decoration: "Lantern",
+         utility: "Workbench",
+         tools: "Iron Pickaxe",
+         combat: "Iron Sword",
+         food: "Apple",
+         mobs: "Pig Spawn Orb",
+         materials: "Iron Bar",
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L15` → after: `L55-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L55-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/292.js#L55-L59) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/292.js#L15)

```diff
-       return DD - dD
+       let JI = null;
+       return iI => {
+         var pI;
+         return JI ??= (0, uI.w)(II, 10405), null !== (pI = JI[iI]) && void 0 !== pI ? pI : 0
+       }
```

#### 5. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L20` → after: `L64-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L64-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/292.js#L64-L69) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/292.js#L20)

```diff
-       return JD >= kD && JD < FD && (null === DD.lastShownAt || DD.lastShownAt < kD)
+       let rI = null,
+         mI = [];
+       return II => {
+         const EI = pI(II);
+         if (0 !== EI) return null === rI && (rI = JI.split(uI.r), mI = new Array(rI.length)), mI[EI - 1] ??= iI(rI[EI - 1])
+       }
```

#### 6. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L23-L31` → after: `L72-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/292.js#L72-L73) · [Before (L23-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/292.js#L23-L31)

```diff
-     function zD(DD, JD) {
-       const {
-         arrival: FD,
-         now: kD,
-         endsAt: sD,
-         playedOnDevice: dD
-       } = JD;
-       return !(kD >= sD || !dD) && (!(!pD(DD, kD, sD) && 0 !== DD.shownCount && null !== DD.lastShownAt) || "open" === FD && kD - DD.lastShownAt >= (uD = DD.shownCount, xD[Math.min(Math.max(uD, 1), xD.length) - 1] * UD));
-       var uD
+     function PI(II) {
+       return II
```

#### 7. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L64-L129` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/292.js#L77) · [Before (L64-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/292.js#L64-L129)

```diff
-       let {
-         shownView: JD,
-         close: FD,
-         shownAt: sD
-       } = DD;
-       const {
-         t: UD
-       } = (0, mD.I)(), xD = (0, TD.Q)(), {
-         purchaseUnderWay: dD,
-         notice: uD,
-         needsLogin: pD,
-         buyPack: zD
-       } = (0, aD.i)("popup", (() => {
-         FD(!1)
-       })), jD = null === xD;
-       (0, kD.useEffect)((() => {
- ... (50 more removed lines; see GitHub link above)
+       return II === uI.g ? null : (0, uI.x)(II)
```

#### 8. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L133-L139` → after: `L106-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L106-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/292.js#L106-L110) · [Before (L133-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/292.js#L133-L139)

```diff
-       let {
-         arm: JD,
-         children: FD
-       } = DD;
-       return (0, kD.useEffect)((() => {
-         (0, TD.I)(!0)
-       }), []), (0, TD.T)(JD, "popup"), FD
+       const JI = LI(II);
+       return null !== JI ? JI : ZI(HI, II, (() => {
+         const JI = (0, MI.f)(II);
+         return void 0 === JI ? void 0 : (0, uI.D)(JI)
+       }))
```

#### 9. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L143-L166` → after: `L114-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L114-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/292.js#L114-L117) · [Before (L143-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/292.js#L143-L166)

```diff
-       let JD = null;
-       const FD = {
-         current: 1 / 0
-       };
-       let kD = () => {};
-       fD.NotificationProvider.showCustomPopup({
-         body: sD => (kD = sD, (0, RD.jsx)(oD, {
-           arm: DD.arm,
-           children: (0, RD.jsx)(HD, {
-             shownView: DD,
-             close: DD => {
-               JD ??= DD, sD()
-             },
-             shownAt: FD
-           })
-         })),
- ... (8 more removed lines; see GitHub link above)
+       const JI = XI(II);
+       return null !== JI ? JI : ZI(qI, II, (() => {
+         var JI;
+         return null !== (JI = (0, uI.z)(fI(II))) && void 0 !== JI ? JI : void 0
```

#### 10. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L175-L181` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/292.js#L122) · [Before (L175-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/292.js#L175-L181)

```diff
-       const JD = Date.now() + OD;
-       return new Promise((FD => {
-         const kD = () => {
-           DD() ? (0, CD.g)() || fD.NotificationProvider.hasPopup() || (0, cD.i)() || (0, TD.s)() || (0, yD.x)() ? Date.now() > JD ? FD(!1) : setTimeout(kD, lD) : FD(!0) : FD(!1)
-         };
-         kD()
-       }))
+       return KI(II)
```

#### 11. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L187-L189` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/292.js#L125-L126) · [Before (L187-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/292.js#L187-L189)

```diff
-     function AD(DD, JD) {
-       var FD;
-       return (null === (FD = WD) || void 0 === FD ? void 0 : FD.accountId) === JD && WD.shownCount === DD.shownCount
+     function SI(II) {
+       return yI(II)
```

#### 12. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L192-L193` → after: `L129-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/292.js#L129-L130) · [Before (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/292.js#L192-L193)

```diff
-     function DJ(DD, JD, FD) {
-       return !!AD(JD, FD) && (WD = null, (0, TD.x)(FD), gD(DD), !0)
+     function TI(II) {
+       return cI(II)
```

#### 13. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L195-L222` → after: `L132-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L132-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/292.js#L132-L134) · [Before (L195-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/292.js#L195-L222)

```diff
-     async function JJ(DD, JD, FD, kD) {
-       if (wD) return !1;
-       let sD;
-       wD = !0;
-       try {
-         sD = await async function(DD) {
-           const {
-             newPlayerDeal: JD,
-             counted: FD
-           } = await (0, SD.postJsonWithMetricsCookiesAndJsonResponse)(`${LD.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
-             shownCount: DD
-           }, {
-             retries: 1
-           });
-           return {
-             newPlayerDeal: JD,
- ... (12 more removed lines; see GitHub link above)
+ 
+     function dI(II) {
+       return nI(II)
```

#### 14. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L226-L302` → after: `L137-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/292.js#L137-L138) · [Before (L226-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/292.js#L226-L302)

```diff
-     function kJ(DD, JD, FD, sD, UD) {
-       var xD;
-       const {
-         gameState: dD
-       } = (0, eD.p)(["gameState"]), tD = "landingPage" === dD, {
-         pointing: yD
-       } = (0, ID.h)(), hD = (0, kD.useRef)(yD);
-       hD.current = yD;
-       const rD = (0, kD.useRef)(DD);
-       rD.current = DD;
-       const GD = (0, kD.useRef)(JD);
-       GD.current = JD;
-       const LD = (0, kD.useRef)(FD);
-       LD.current = FD;
-       const [SD, fD] = (0, kD.useState)(null), cD = (0, kD.useRef)(0), CD = (0, kD.useRef)(0), ZD = (0, kD.useRef)(!1), VD = (0, kD.useCallback)((DD => {
-         "open" === function(DD) {
- ... (61 more removed lines; see GitHub link above)
+     function aI(II) {
+       return CI(II)
```

#### 15. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L305-L394` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/292.js#L141-L142) · [Before (L305-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/292.js#L305-L394)

```diff
-     function sJ() {
-       const {
-         userContext: DD
-       } = (0, VD.b)(), JD = (0, hD.usePurchasesAllowed)(), [FD, UD] = (0, kD.useState)(iD.j);
-       (0, kD.useEffect)((() => (UD((0, iD.j)()), (0, iD.k)(UD))), []);
-       const xD = (0, TD.e)(DD);
-       ! function(DD, JD, FD) {
-         const [UD, xD] = (0, kD.useState)(0);
-         (0, kD.useEffect)((() => {
-           if (!JD || null === DD) return;
-           if (null !== FD) return void(0, TD.E)(DD, (0, iD.d)());
-           if (null !== (0, TD.h)(DD)) return;
-           let kD, UD = !1;
-           return (0, GD.getBillingClient)().getOfferings(sD).then((JD => {
-             let {
-               offering: FD
- ... (74 more removed lines; see GitHub link above)
+     function OI(II) {
+       return FI(II)
```

#### 16. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L417-L431` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/292.js#L146) · [Before (L417-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/292.js#L417-L431)

```diff
-       let {
-         endsAt: JD,
-         className: FD,
-         children: kD
-       } = DD;
-       return (0, yD.jsxs)(dD.e, {
-         level: 2,
-         as: "span",
-         className: UD()("NewPlayerDealClock", FD),
-         children: [(0, yD.jsx)(zD.e, {
-           name: "hourglass"
-         }), (0, yD.jsx)(pD.e, {
-           toTime: JD
-         }), kD]
-       })
+       return NI(II)
```

#### 17. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L435-L506` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/292.js#L150) · [Before (L435-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/292.js#L435-L506)

```diff
-       let {
-         offered: JD,
-         needsLogin: FD,
-         busy: kD,
-         highlight: sD,
-         lit: pD,
-         onBuy: zD
-       } = DD;
-       const {
-         t: hD
-       } = (0, xD.I)(), {
-         pack: rD
-       } = JD, GD = (0, tD.d)(JD.package), BD = hD("newPlayerDeal:split", {
-         usual: rD.usualGems.toLocaleString(),
-         bonus: (rD.gems - rD.usualGems).toLocaleString()
-       });
- ... (56 more removed lines; see GitHub link above)
+       return 0 !== VI(II)
```

#### 18. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L510-L548` → after: `L154-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L154-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/292.js#L154-L186) · [Before (L510-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/292.js#L510-L548)

```diff
-       let {
-         view: JD,
-         needsLogin: FD,
-         busy: sD,
-         highlight: uD,
-         lit: pD = !1,
-         limitBelow: zD = !0,
-         onBuy: jD
-       } = DD;
-       const {
-         t: tD
-       } = (0, xD.I)();
-       return (0, yD.jsxs)("div", {
-         className: UD()("NewPlayerDealPacks", JD.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
-         children: [JD.packs.map(((DD, JD) => (0, yD.jsxs)(kD.Fragment, {
-           children: [JD > 0 && (0, yD.jsx)("div", {
- ... (23 more removed lines; see GitHub link above)
+       return bI(II)
+     }
+ 
+     function UI(II) {
+       return 0 !== AI(II)
+     }
+ 
+     function lI(II) {
+       const JI = WI(II);
+       if (void 0 === JI || JI.startsWith(uI.o)) return null === JI || void 0 === JI ? void 0 : JI.slice(uI.o.length);
+       const iI = (0, MI.f)(II);
+       return void 0 === iI ? void 0 : `${iI}${uI.r}${JI}`
+     }
+ 
+     function vI(II) {
+       var JI;
+ ... (17 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L578-L581` → after: `L190-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L190-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/292.js#L190-L195) · [Before (L578-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/292.js#L578-L581)

```diff
-       return (null === DD || !(0, GD.q)(DD)) && ((0, sD.reportAnalyticsClick)({
-         id: "store.purchase_done",
-         value: `self:${JD.pack.packageId}`
-       }), null !== DD && (0, GD.u)(DD), (0, rD.t)() || qD(JD.pack.gems), !0)
+       var iI;
+       return 0 !== ((null !== (iI = oI(II)) && void 0 !== iI ? iI : 0) & JI)
+     }
+ 
+     function iJ(II) {
+       return JJ(II, uI.e.OnlyInSearch)
```

#### 20. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L585-L592` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/292.js#L199) · [Before (L585-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/292.js#L585-L592)

```diff
-       zD.NotificationProvider.showCustomPopup({
-         body: JD => (0, SD.jsx)(ID, {
-           gems: DD,
-           close: JD
-         }),
-         middleScreenPopupClassName: "NewPlayerDealAddedPopup",
-         disableExitButton: !0
-       })
+       return JJ(II, uI.e.OnlyInCategory)
```

#### 21. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L596-L619` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/292.js#L203) · [Before (L596-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/292.js#L596-L619)

```diff
-       let {
-         gems: JD,
-         close: FD
-       } = DD;
-       const {
-         t: kD
-       } = (0, pD.I)();
-       return (0, SD.jsxs)("div", {
-         className: "NewPlayerDealAdded",
-         children: [(0, SD.jsxs)("div", {
-           className: "NewPlayerDealAddedHead",
-           children: [(0, SD.jsx)(eD.e, {
-             name: "circle-check"
-           }), (0, SD.jsx)(yD.d, {
-             amount: JD
-           }), (0, SD.jsx)("span", {
- ... (8 more removed lines; see GitHub link above)
+       return JJ(II, uI.e.DevOnly)
```

#### 22. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L623-L677` → after: `L207-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L207-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/292.js#L207-L227) · [Before (L623-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/292.js#L623-L677)

```diff
-       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
-       const {
-         userContext: FD
-       } = (0, jD.b)(), sD = (DD, FD) => {
-         JD(), (0, UD.c)(DD, FD, {
-           newPlayerDeal: !0
-         })
-       }, {
-         purchaseUnderWay: dD,
-         notice: pD,
-         buy: zD
-       } = (0, xD.o)(sD), tD = (0, uD.usePageBillingEligible)(FD), eD = (0, BD.j)(), yD = null === eD ? !tD : eD.guest && !FD.isLoggedIn();
-       return {
-         purchaseUnderWay: dD,
-         notice: pD,
-         needsLogin: yD,
- ... (39 more removed lines; see GitHub link above)
+       return !JJ(II, uI.e.HiddenByDefault) && void 0
+     }
+ 
+     function EJ(II, JI, iI, pI) {
+       var rI;
+       const mI = null !== (rI = oI(II)) && void 0 !== rI ? rI : 0;
+       return 0 !== (mI & uI.e.DisabledInPublicLobbies) && JI || 0 !== (mI & uI.e.DisabledInProduction) && !0 || !iI || !pI && 0 !== (mI & uI.e.DevOnly)
+     }
+     let gJ = null;
+ 
+     function wJ() {
+       if (null === gJ) {
+         const II = EI.split(uI.r),
+           JI = new Map,
+           iI = new uI.t(mI);
+         let pI = 0,
+ ... (5 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L681-L682` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/292.js#L233) · [Before (L681-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/292.js#L681-L682)

```diff
-   },
-   38919: () => {}
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/293.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/293.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663)

#### 1. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/293.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/293.js#L4)

```diff
-   38950: (DD, JD, FD) => {
+   39416: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L8` → after: `L1835-L1982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1835-L1982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/293.js#L1835-L1982) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/293.js#L8)

```diff
-     const kD = 10
+     var pI = iI(468);
+     const rI = "bedwarsHud:",
+       mI = ["Coal", "Iron Bar", "Diamond", "Moonstone"];
+ 
+     function EI(II) {
+       if ("" !== II) return {
+         "--team": (0, pI.V)(II),
+         "--teamText": (0, pI.Z)(II)
+       }
+     }
+ 
+     function gI(II) {
+       return `${(0,pI.T)(II)} Bed`
+     }
+ 
+     function wI(II) {
+ ... (132 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/294.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/294.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b)

#### 1. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/294.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/294.js#L2)

```diff
- export const ids = [293, 294];
+ export const ids = [294];
```

#### 2. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L4-L241` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/294.js#L4) · [Before (L4-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/294.js#L4-L241)

```diff
-   41665: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => rD,
-       i: () => eD,
-       l: () => hD
-     });
-     var kD = FD(1319),
-       sD = FD.n(kD),
-       UD = FD(4316),
-       xD = FD(12639),
-       dD = FD(41676),
-       uD = FD(1447),
-       pD = FD(12636),
-       zD = FD(41669),
-       jD = FD(1349);
- 
- ... (222 more removed lines; see GitHub link above)
+   41613: (II, JI, iI) => {
```

#### 3. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L244-L245` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/294.js#L7-L8) · [Before (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/294.js#L244-L245)

```diff
-       f: () => yD,
-       j: () => jD
+       d: () => cI,
+       f: () => CI
```

#### 4. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L247-L272` → after: `L10-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L10-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/294.js#L10-L81) · [Before (L247-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/294.js#L247-L272)

```diff
-     var kD = FD(38950);
-     const sD = !1,
-       UD = 12e3,
-       xD = 101,
-       dD = kD.e,
-       uD = (() => {
-         const DD = (UD / 1e3) ** (1 / (xD - 2)),
-           JD = 1e3 / dD,
-           FD = [0, 0];
-         for (let kD = 2; kD <= xD; kD++) FD.push(FD[kD - 1] + Math.round(JD * DD ** (kD - 2)) * dD);
-         return FD
-       })();
- 
-     function pD(DD) {
-       return DD < xD ? uD[DD + 1] - uD[DD] : UD
-     }
- ... (10 more removed lines; see GitHub link above)
+     var pI = iI(41604),
+       rI = iI(6500),
+       mI = iI(41619),
+       EI = iI(6513);
+     const gI = new(iI(41625).d)(new URL(iI.p + iI.u(44), iI.b), {
+       name: "figurePictureWorker",
+       type: "module"
+     });
+     var wI = iI(1169),
+       MI = iI(114);
+     const uI = 3e4,
+       xI = 1e4;
+     let kI = null,
+       eI = !1,
+       PI = 0;
+     const DI = new Map;
+ ... (56 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L274-L307` → after: `L83-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L83-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/294.js#L83-L217) · [Before (L274-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/294.js#L274-L307)

```diff
-         level: JD,
-         xpIntoLevel: DD - zD(JD),
-         xpForNextLevel: pD(JD)
-       }
-     }
-     const tD = [
-         ["plain", 1],
-         ["bronze", 10],
-         ["silver", 20],
-         ["gold", 30],
-         ["diamond", 40],
-         ["emerald", 60],
-         ["amethyst", 80],
-         ["ruby", 100]
-       ],
-       eD = {
- ... (18 more removed lines; see GitHub link above)
+         canvas: II,
+         x: Math.round((II.width - JI) / 2),
+         width: JI,
+         y: 0,
+         height: II.height
+       }
+     }
+ 
+     function cI(II, JI, iI, rI) {
+       return new Promise((mI => {
+         let gI = !1;
+         const uI = rI => {
+           (0, pI.e)((() => {
+             if (!JI() || !II.isConnected) return void mI();
+             const pI = yI(II),
+               kI = nI(pI);
+ ... (119 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L310-L355` → after: `L220-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L220-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/294.js#L220-L225) · [Before (L310-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/294.js#L310-L355)

```diff
-   41676: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => uD,
-       h: () => dD,
-       i: () => tD,
-       m: () => pD,
-       o: () => eD
-     });
-     var kD = FD(132),
-       sD = FD(4316),
-       UD = FD(4323),
-       xD = FD(4307);
-     const dD = 3,
-       uD = 64,
-       pD = 20,
-       zD = 64,
- ... (30 more removed lines; see GitHub link above)
+   41619: (II, JI, iI) => {
+     function pI(II) {
+       for (let JI = 3; JI < II.length; JI += 4)
+         if (0 !== II[JI]) return !0;
+       return !1
+     }
```

#### 7. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L359` → after: `L235-L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L235-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/294.js#L235-L600) · [Before (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/294.js#L359)

```diff
-     const kD = 10
+     var pI = iI(2129),
+       rI = iI(4984),
+       mI = iI(5007);
+ 
+     function EI(II) {
+       var JI;
+       return {
+         ...rI.e.store,
+         yaw: rI.e.store.yaw + (null !== (JI = pI.d[II].previewYaw) && void 0 !== JI ? JI : 0)
+       }
+     }
+ 
+     function gI(II, JI) {
+       II instanceof Promise ? II.then(JI).catch((II => {
+         console.error("Couldn't open the preview", II)
+       })) : JI(II)
+ ... (350 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/295.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/295.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617)

#### 1. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/295.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/295.js#L2)

```diff
- export const ids = [293, 295];
+ export const ids = [295];
```

#### 2. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L4` → after: `L4-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L4-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/295.js#L4-L303) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/295.js#L4)

```diff
-   55352: (DD, JD, FD) => {
+   42162: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => mI
+     });
+     var pI = iI(66),
+       rI = iI(5779);
+ 
+     function mI(II, JI, iI) {
+       const mI = (0, pI.useRef)(null),
+         {
+           width: EI,
+           height: gI
+         } = (0, rI.c)(II);
+       (0, pI.useEffect)((() => {
+         const iI = JI(II.current);
+         return mI.current = iI, () => {
+ ... (284 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L6-L9` → after: `L305-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/295.js#L305-L306) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/295.js#L6-L9)

```diff
-       GameAchievementsPanel: () => TD,
-       default: () => bD
-     });
-     FD(41656);
+       FrontlineMvpLineup: () => uI
+     });
```

#### 4. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L11` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/295.js#L308) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/295.js#L11)

```diff
-       sD = FD(1319),
+       rI = iI(1427),
```

#### 5. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L13-L31` → after: `L310-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L310-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/295.js#L310-L314) · [Before (L13-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/295.js#L13-L31)

```diff
-       xD = FD(1299),
-       dD = FD(12639),
-       uD = FD(44587),
-       pD = FD(1447),
-       zD = FD(44573),
-       jD = FD(1530),
-       tD = FD(1862),
-       eD = FD(1788),
-       yD = FD(44600),
-       hD = FD(44657),
-       rD = (FD(44679), FD(4323)),
-       GD = FD(12636),
-       BD = FD(44634),
-       LD = FD(44647),
-       SD = FD(44665),
-       fD = FD(41669),
- ... (3 more removed lines; see GitHub link above)
+       EI = iI(39196),
+       gI = iI(42143),
+       wI = iI(42162),
+       MI = iI(1453);
+     const uI = (0, pI.memo)((function(II) {
```

#### 6. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L33` → after: `L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/295.js#L316) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/295.js#L33)

```diff
-         view: JD,
+         players: JI,
```

#### 7. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L36-L42` → after: `L319-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L319-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/295.js#L319-L356) · [Before (L36-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/295.js#L36-L42)

```diff
-       const {
-         t: kD
-       } = (0, pD.I)(), sD = (0, fD.q)(kD, JD);
-       return null !== sD && (0, nD.jsx)("span", {
-         className: UD()("AchievementProgressNote", FD),
-         title: kD("achievements:progressLimitDetail"),
-         children: sD
+       const rI = (0, pI.useRef)(null),
+         uI = (0, pI.useMemo)((() => JI.map((II => {
+           let {
+             cosmetics: JI,
+             size: iI,
+             heldGun: pI
+           } = II;
+           return {
+             cosmetics: JI,
+             size: iI,
+             fn: pI.name,
+             animation: pI.aimed ? gI.e : gI.f
+           }
+         }))), [JI]),
+         xI = function(II) {
+           const [JI, iI] = (0, pI.useState)([]);
+ ... (22 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L44-L266` → after: `L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/295.js#L358) · [Before (L44-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/295.js#L44-L266)

```diff
-     }
-     var ID = FD(44625);
- 
-     function cD(DD) {
-       let {
-         view: JD,
-         context: FD
-       } = DD;
-       const {
-         t: kD,
-         selectedLanguage: sD
-       } = (0, pD.I)(), xD = null === JD.unlockedAt, dD = (0, fD.k)(kD, JD), uD = xD || JD.toClaim ? (0, fD.S)(kD, sD.code, JD.xp) : null, zD = FD.rarities.get(JD.key), tD = (0, LD.l)(kD, sD.code, JD, Date.now()), yD = null === FD.claims && JD.scope !== rD.W ? kD("achievements:cla … [truncated]
-         game: (0, fD.u)(kD, JD.scope)
-       }) : kD("achievements:toClaimTag");
-       return (0, nD.jsxs)(jD.e, {
-         level: 2,
- ... (207 more removed lines; see GitHub link above)
+     }))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/296.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/296.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486)

#### 1. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L4` → after: `L4-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L4-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/296.js#L4-L38) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/296.js#L4)

```diff
-   38972: (DD, JD, FD) => {
+   69286: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       MobPreview: () => xI
+     });
+     var pI = iI(66),
+       rI = iI(1427),
+       mI = iI.n(rI),
+       EI = iI(42162),
+       gI = iI(39196),
+       wI = iI(42143),
+       MI = iI(1453);
+ 
+     function uI(II) {
+       return gI.g.openMob(II)
+     }
+     const xI = (0, pI.memo)((function(II) {
+ ... (19 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L6-L117` → after: `L40-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L40-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/296.js#L40-L60) · [Before (L6-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/296.js#L6-L117)

```diff
-       b: () => SD,
-       e: () => fD,
-       h: () => LD
-     });
-     var kD = FD(1319),
-       sD = FD.n(kD),
-       UD = FD(1988),
-       xD = FD(693),
-       dD = FD(4090),
-       uD = FD(1447),
-       pD = FD(2227),
-       zD = FD(1862),
-       jD = FD(2845),
-       tD = FD(2342),
-       eD = FD(2445),
-       yD = FD(4494),
- ... (96 more removed lines; see GitHub link above)
+       d: () => mI
+     });
+     var pI = iI(66),
+       rI = iI(5779);
+ 
+     function mI(II, JI, iI) {
+       const mI = (0, pI.useRef)(null),
+         {
+           width: EI,
+           height: gI
+         } = (0, rI.c)(II);
+       (0, pI.useEffect)((() => {
+         const iI = JI(II.current);
+         return mI.current = iI, () => {
+           iI.close(), mI.current = null
+         }
+ ... (5 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L120` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/296.js#L63) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/296.js#L120)

```diff
-   38955: (DD, JD, FD) => {
+   42143: (II, JI, iI) => {
```

#### 4. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L123-L281` → after: `L66-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L66-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/296.js#L66-L95) · [Before (L123-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/296.js#L123-L281)

```diff
-       h: () => lD,
-       l: () => PD,
-       m: () => vD
-     });
-     var kD = FD(66),
-       sD = FD(1319),
-       UD = FD.n(sD),
-       xD = FD(4956),
-       dD = FD(4706),
-       uD = FD(702);
-     var pD = FD(1447),
-       zD = FD(1748),
-       jD = FD(4915),
-       tD = FD(5123),
-       eD = FD(5147),
-       yD = FD(4987),
- ... (143 more removed lines; see GitHub link above)
+       f: () => xI,
+       j: () => wI
+     });
+     var pI = iI(42152),
+       rI = iI(42145);
+ 
+     function mI(II, JI) {
+       let [iI, pI, rI] = II;
+       return [0, .5, 1].map((II => ({
+         timeFraction: II,
+         rotation: {
+           ci: "catmull-rom-spline",
+           point: [iI, pI, rI + (.5 === II ? JI : 0)]
+         }
+       })))
+     }
+ ... (14 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L283-L324` → after: `L97-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L97-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/296.js#L97-L129) · [Before (L283-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/296.js#L283-L324)

```diff
-           children: [(0, ED.jsx)(bD.b, {}), yD("seasonPass:saveForLater")]
-         }), null !== SD && (0, ED.jsxs)("div", {
-           className: "SeasonPassRewardPreviewError SmallTextBold",
-           children: [(0, ED.jsx)(hD.e, {
-             name: "triangle-exclamation"
-           }), " ", yD(SD)]
-         })]
-       })
-     }
-     var HD = FD(5141),
-       oD = FD(4632);
-     let gD = null;
- 
-     function vD(DD, JD) {
-       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       PD((0, ED.jsx)(QD, {
- ... (26 more removed lines; see GitHub link above)
+           HeadMesh: {
+             timeline: [0, .25, .75, 1].map((II => ({
+               timeFraction: II,
+               rotation: {
+                 ci: "catmull-rom-spline",
+                 point: [0, .25 === II ? .12 : .75 === II ? -.12 : 0, 0]
+               }
+             })))
+           },
+           ArmLeftMesh: {
+             timeline: mI(II, iI)
+           },
+           ArmRightMesh: {
+             timeline: mI(JI, -iI)
+           }
+         }
+ ... (17 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L328-L533` → after: `L133-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L133-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/296.js#L133-L242) · [Before (L328-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/296.js#L328-L533)

```diff
-       let {
-         reward: FD,
-         rewardKey: sD,
-         confirmedSkipPrice: dD
-       } = DD;
-       const {
-         t: uD,
-         selectedLanguage: zD
-       } = (0, pD.I)(), {
-         userContext: GD
-       } = (0, SD.b)(), BD = (0, eD.d)("listen"), fD = "loaded" === BD.status ? BD.view : null, ID = (0, jD.v)(FD), cD = (0, kD.useMemo)((() => null === ID ? (0, jD.p)(FD) : null), [FD, ID]), {
-         tier: CD,
-         track: ZD
-       } = sD, VD = null !== fD && CD === fD.config.tierCount, bD = null !== (JD = null === fD || void 0 === fD ? void 0 : fD.tileState(sD)) && void 0 !== JD ? JD : null, TD = (0, yD.e)((0, jD.k)(FD)), iD = (0, HD.y)(), mD = "superGemBonus" === FD.kind && "claimed" === bD ? FD.bun … [truncated]
-         bonuses: KD,
-         loading: YD
- ... (190 more removed lines; see GitHub link above)
+       return {
+         ...rI.e.store,
+         yaw: rI.e.store.yaw + (null !== (JI = pI.d[II].previewYaw) && void 0 !== JI ? JI : 0)
+       }
+     }
+ 
+     function gI(II, JI) {
+       II instanceof Promise ? II.then(JI).catch((II => {
+         console.error("Couldn't open the preview", II)
+       })) : JI(II)
+     }
+     class wI {
+       constructor(II) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, gI(II, (II => {
+           this.closed ? II.close() : (this.opened = II, null !== this.size && II.resize(this.size.width, this.size.height), null !== this.view && II.show(this.view))
+         }))
+ ... (94 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L536-L575` → after: `L245-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L245-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/296.js#L245-L276) · [Before (L536-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/296.js#L536-L575)

```diff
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
-       }
-       sendHeld() {
-         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
-       }
- ... (24 more removed lines; see GitHub link above)
+         this.host = null, this.makeDefault = null
+       }
+       setHost(II) {
+         this.host = II
+       }
+       setDefaultHost(II) {
+         this.makeDefault = II
+       }
+       current() {
+         if (null === this.host) {
+           if (null === this.makeDefault) throw new Error("no preview host");
+           this.host = this.makeDefault()
+         }
+         return this.host
+       }
+       openMob(II) {
+ ... (16 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L578-L591` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/296.js#L279) · [Before (L578-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/296.js#L578-L591)

```diff
- 
-     function xD() {
-       return UD.whenSaved()
-     }
- 
-     function dD(DD, JD) {
-       for (const [FD, kD] of JD) DD.setPlayerCosmetics(FD, kD);
-       if (null === kD.gameBridge.latest("connectedGame").websocketUrl) UD.save(DD, JD);
-       else
-         for (const [FD, sD] of JD) kD.gameBridge.send("updateMyCosmetic", {
-           BD: FD,
-           LD: sD
-         })
-     }
+     (0, mI.e)((() => uI.client()))
```

#### 9. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L593-L594` → after: `L281-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L281-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/296.js#L281-L320) · [Before (L593-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/296.js#L593-L594)

```diff
-   38993: () => {},
-   39001: () => {}
+   39196: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => pI.c,
+       c: () => EI,
+       g: () => pI.f
+     });
+     var pI = iI(39205);
+     class rI {
+       constructor(II) {
+         this.load = II, this.loaded = null, this.loading = null
+       }
+       run(II) {
+         return null !== this.loaded ? II(this.loaded) : (this.loading ??= this.load().then((II => (this.loaded = II, II)), (II => {
+           throw this.loading = null, II
+         })), this.loading.then(II))
+       }
+ ... (24 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/297.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/297.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3)

#### 1. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/297.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/297.js#L4)

```diff
-   55379: (DD, JD, FD) => {
+   42112: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/297.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/297.js#L6)

```diff
-       CharacterCustomisationUI: () => fJ
+       default: () => rJ
```

#### 3. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L8-L61` → after: `L8-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/297.js#L8-L15) · [Before (L8-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/297.js#L8-L61)

```diff
-     var kD = FD(66),
-       sD = FD(3876),
-       UD = FD(6261),
-       xD = FD(6225),
-       dD = FD(1385),
-       uD = FD(1393),
-       pD = FD(1319),
-       zD = FD.n(pD),
-       jD = FD(757),
-       tD = FD(702),
-       eD = FD(693),
-       yD = FD(414),
-       hD = FD(1447),
-       rD = FD(2428),
-       GD = FD(1984),
-       BD = FD(4429),
- ... (38 more removed lines; see GitHub link above)
+     var pI = iI(66);
+     const rI = "newPlayerDeal",
+       mI = 36e5,
+       EI = [4, 12, 20, 20, 30];
+     const gI = 12 * mI;
+ 
+     function wI(II) {
+       return II - gI
```

#### 4. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L63-L127` → after: `L17-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L17-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/297.js#L17-L31) · [Before (L63-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/297.js#L63-L127)

```diff
-     class aD extends ED.c {
-       constructor() {
-         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new ND;
-         super("saved outfits", (async JD => {
-           const FD = DD.isFor(JD.whamm),
-             kD = new Map(DD.slots),
-             sD = await YD.b.getSavedOutfits(JD);
-           return FD ? DD.overlay(sD, kD) : sD
-         })), this.unsaved = DD, this.started = !1, this.sending = !1
-       }
-       ensureLoaded() {
-         if (this.started) {
-           if (!this.getState().failed) return
-         } else this.started = !0, this.watchAccount();
-         this.refresh()
-       }
- ... (49 more removed lines; see GitHub link above)
+ 
+     function MI(II, JI, iI) {
+       const pI = wI(iI);
+       return JI >= pI && JI < iI && (null === II.lastShownAt || II.lastShownAt < pI)
+     }
+ 
+     function uI(II, JI) {
+       const {
+         arrival: iI,
+         now: pI,
+         endsAt: rI,
+         playedOnDevice: gI
+       } = JI;
+       return !(pI >= rI || !gI) && (!(!MI(II, pI, rI) && 0 !== II.shownCount && null !== II.lastShownAt) || "open" === iI && pI - II.lastShownAt >= (wI = II.shownCount, EI[Math.min(Math.max(wI, 1), EI.length) - 1] * mI));
+       var wI
```

#### 5. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L129-L131` → after: `L33-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L33-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/297.js#L33-L61) · [Before (L129-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/297.js#L129-L131)

```diff
-     const RD = new aD;
-     var HD = FD(1748),
-       oD = FD(1349);
+     var xI = iI(453),
+       kI = iI(2048),
+       eI = iI(12),
+       PI = iI(2228),
+       DI = iI(2771),
+       LI = iI(4836),
+       XI = iI(4841),
+       HI = iI(2704),
+       qI = iI(1574),
+       hI = iI(1488);
+     var ZI = iI(1857),
+       KI = iI(32),
+       yI = iI(1259),
+       cI = iI(4651),
+       nI = iI(1866),
+       CI = iI(4659),
+ ... (13 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L135-L136` → after: `L65-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L65-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/297.js#L65-L67) · [Before (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/297.js#L135-L136)

```diff
-         wornOutfit: JD,
-         onApply: FD
+         shownView: JI,
+         close: iI,
+         shownAt: rI
```

#### 7. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L140-L159` → after: `L71-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L71-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/297.js#L71-L92) · [Before (L140-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/297.js#L140-L159)

```diff
-       } = (0, hD.I)(), {
-         accountId: UD,
-         data: xD
-       } = (0, ED.e)(RD, !1), {
-         userContext: uD
-       } = (0, dD.b)();
- 
-       function pD(DD) {
-         var FD;
-         (0, LD.e)(null !== (FD = RD.getState().data) && void 0 !== FD ? FD : [], JD, DD) ? MD.h.showMessage({
-           translationKey: "homePage:outfitAlreadySaved"
-         }): RD.save(DD, JD)
-       }
-       return (0, kD.useEffect)((() => {
-         RD.ensureLoaded()
-       }), []), null === xD || UD !== uD.whamm ? null : (0, oD.jsxs)("div", {
- ... (4 more removed lines; see GitHub link above)
+       } = (0, WI.D)(), EI = (0, VI.J)(), {
+         purchaseUnderWay: gI,
+         notice: wI,
+         needsLogin: MI,
+         buyPack: uI
+       } = (0, tI.g)("popup", (() => {
+         iI(!1)
+       })), xI = null === EI;
+       (0, pI.useEffect)((() => {
+         xI && iI(!1)
+       }), [xI, iI]);
+       const kI = null !== EI && void 0 !== EI ? EI : JI;
+       (0, pI.useLayoutEffect)((() => {
+         rI.current = performance.now()
+       }), [rI]);
+       const eI = II => {
+ ... (6 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L161-L224` → after: `L94-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L94-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/297.js#L94-L127) · [Before (L161-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/297.js#L161-L224)

```diff
-           className: "CharacterPresetsGrid SavedOutfitsGrid",
-           children: xD.map(((DD, kD) => {
-             const xD = (0, LD.n)(DD);
-             return (0, oD.jsxs)("div", {
-               className: zD()("SavedOutfitSlot", {
-                 SavedOutfitSlotFilled: !xD
-               }),
-               children: [(0, oD.jsxs)("div", {
-                 ...(0, nD.gb)(),
-                 role: xD ? "button" : "link",
-                 "data-pad-focusable": !0,
-                 className: zD()("CharacterPresetCard SavedOutfitCard", {
-                   SavedOutfitCardEmpty: xD,
-                   CharacterPresetCardActive: !xD && (0, LD.i)(DD, JD)
-                 }),
-                 onClick: () => {
- ... (48 more removed lines; see GitHub link above)
+           className: "NewPlayerDealPopupSub",
+           children: mI("newPlayerDeal:samePrice")
+         }), (0, SI.jsx)(fI.e, {
+           className: "NewPlayerDealClockBig",
+           endsAt: kI.endsAt,
+           children: (0, SI.jsx)("span", {
+             className: "NewPlayerDealClockLimit",
+             children: mI("newPlayerDeal:limit")
+           })
+         }), (0, SI.jsx)(fI.f, {
+           view: kI,
+           needsLogin: MI,
+           busy: gI,
+           highlight: null,
+           lit: !0,
+           limitBelow: !1,
+ ... (18 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L242-L247` → after: `L134-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/297.js#L134-L135) · [Before (L242-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/297.js#L242-L247)

```diff
-         BD: JD,
-         LD: FD,
-         missingRanks: kD,
-         playerRanks: sD,
-         canBuy: UD,
-         closePopup: xD
+         arm: JI,
+         children: iI
```

#### 10. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L249-L313` → after: `L137-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L137-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/297.js#L137-L139) · [Before (L249-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/297.js#L249-L313)

```diff
-       const {
-         t: dD
-       } = (0, hD.I)(), uD = (0, qD.o)(Date.now()), pD = eD.o.find((DD => sD.includes(DD.rank))), zD = dD((void 0 === pD ? uD : (0, qD.j)(pD.id)).nameKey), {
-         title: jD,
-         subtitle: yD,
-         textOpts: rD,
-         soldRankUnlocks: GD
-       } = function(DD, JD, FD, kD) {
-         const sD = DD.find((DD => !(0, eD.g)(eD.o, DD)));
-         if (void 0 === sD) return {
-           title: FD.unlockWithKey,
-           soldRankUnlocks: !0
-         };
-         if ("youtuber" === sD) return {
-           title: "homePage:youtuberCape",
-           subtitle: "homePage:youtuberCapeHow",
- ... (49 more removed lines; see GitHub link above)
+       return (0, pI.useEffect)((() => {
+         (0, VI.B)(!0)
+       }), []), (0, VI.N)(JI, "popup"), iI
```

#### 11. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L318-L320` → after: `L142-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L142-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/297.js#L142-L167) · [Before (L318-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/297.js#L318-L320)

```diff
-     function WD(DD, JD) {
-       const FD = (0, rD.m)(DD, JD);
-       return void 0 === (null === FD || void 0 === FD ? void 0 : FD.colourGroup) ? null : `${FD.cosmeticPack}_${DD}_${FD.colourGroup}`
+     function aI(II) {
+       let JI = null;
+       const iI = {
+         current: 1 / 0
+       };
+       let pI = () => {};
+       ZI.NotificationProvider.showCustomPopup({
+         body: rI => (pI = rI, (0, SI.jsx)(dI, {
+           arm: II.arm,
+           children: (0, SI.jsx)(TI, {
+             shownView: II,
+             close: II => {
+               JI ??= II, rI()
+             },
+             shownAt: iI
+           })
+ ... (10 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L323-L332` → after: `L174-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L174-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/297.js#L174-L181) · [Before (L323-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/297.js#L323-L332)

```diff
-     function AD(DD, JD) {
-       const FD = new Set,
-         kD = new Set,
-         sD = new Set;
-       for (const UD of Object.keys(rD.h[DD])) {
-         const xD = WD(DD, UD);
-         null !== xD && ((0, wD.B)(DD, UD, JD) ? (kD.add(xD), (0, wD.G)((0, rD.m)(DD, UD).cosmeticPack, JD) || sD.add(xD)) : FD.add(xD))
-       }
-       for (const UD of FD) kD.has(UD) && sD.add(UD);
-       return sD
+     function UI(II) {
+       const JI = Date.now() + QI;
+       return new Promise((iI => {
+         const pI = () => {
+           II() ? (0, CI.e)() || ZI.NotificationProvider.hasPopup() || (0, nI.i)() || (0, VI.r)() || (0, PI.w)() ? Date.now() > JI ? iI(!1) : setTimeout(pI, RI) : iI(!0) : iI(!1)
+         };
+         pI()
+       }))
```

#### 13. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L335` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/297.js#L187) · [Before (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/297.js#L335)

```diff
-     function DJ(DD, JD, FD) {
+     function BI(II, JI) {
```

#### 14. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L337-L340` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/297.js#L189) · [Before (L337-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/297.js#L337-L340)

```diff
-       const sD = (0, rD.m)(DD, JD);
-       if (void 0 === (null === sD || void 0 === sD ? void 0 : sD.colourGroup)) return null;
-       const UD = null === (kD = CD.e[sD.cosmeticPack].colourGroups) || void 0 === kD ? void 0 : kD[sD.colourGroup];
-       return !0 !== (null === UD || void 0 === UD ? void 0 : UD.showSwatchSelector) || FD.has(WD(DD, JD)) ? null : UD
+       return (null === (iI = zI) || void 0 === iI ? void 0 : iI.accountId) === JI && zI.shownCount === II.shownCount
```

#### 15. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L343-L344` → after: `L192-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/297.js#L192-L193) · [Before (L343-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/297.js#L343-L344)

```diff
-     function JJ(DD, JD, FD, kD) {
-       return !(0, wD.B)(DD, JD, FD) || kD && null !== (0, wD.p)(DD, JD, FD)
+     function IJ(II, JI, iI) {
+       return !!BI(JI, iI) && (zI = null, (0, VI.v)(iI), aI(II), !0)
```

#### 16. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L346-L362` → after: `L195-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L195-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/297.js#L195-L207) · [Before (L346-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/297.js#L346-L362)

```diff
- 
-     function FJ(DD, JD, FD, kD) {
-       const sD = AD(DD, JD),
-         UD = [],
-         xD = Object.keys(rD.h[DD]).sort(((JD, FD) => {
-           var kD, sD, UD, xD;
-           return (null !== (kD = null === (sD = (0, rD.m)(DD, JD)) || void 0 === sD ? void 0 : sD.clientIdx) && void 0 !== kD ? kD : 0) - (null !== (UD = null === (xD = (0, rD.m)(DD, FD)) || void 0 === xD ? void 0 : xD.clientIdx) && void 0 !== UD ? UD : 0)
-         }));
-       for (const uD of xD) {
-         var dD;
-         if (!JJ(DD, uD, JD, FD)) continue;
-         const xD = DJ(DD, uD, sD),
-           pD = (0, rD.j)(uD);
-         if (null === xD || !pD) {
-           UD.push({
-             LD: uD,
- ... (1 more removed lines; see GitHub link above)
+     async function JJ(II, JI, iI, pI) {
+       if (vI) return !1;
+       let rI;
+       vI = !0;
+       try {
+         rI = await async function(II) {
+           const {
+             newPlayerDeal: JI,
+             counted: iI
+           } = await (0, hI.postJsonWithMetricsCookiesAndJsonResponse)(`${qI.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
+             shownCount: II
+           }, {
+             retries: 1
```

#### 17. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L364-L371` → after: `L209-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L209-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/297.js#L209-L217) · [Before (L364-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/297.js#L364-L371)

```diff
-           continue
-         }
-         const zD = (0, CD.j)(xD.colours),
-           jD = null !== (dD = kD[WD(DD, uD)]) && void 0 !== dD ? dD : zD;
-         (null === (0, rD.m)(DD, `${DD}_${pD[0]}_${jD}`) ? zD : jD).toString() === pD[1].toString() && UD.push({
-           LD: uD,
-           hasColours: !0
-         })
+           return {
+             newPlayerDeal: JI,
+             counted: !0 === iI
+           }
+         }(JI.shownCount)
+       } catch (mI) {
+         return console.error("New player deal: counting a showing of its popup failed", mI), !1
+       } finally {
+         vI = !1
```

#### 18. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L373` → after: `L219-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L219-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/297.js#L219-L222) · [Before (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/297.js#L373)

```diff
-       return UD
+       return (0, VI.F)(iI, rI.newPlayerDeal), rI.counted && null !== rI.newPlayerDeal && (zI = {
+         accountId: pI,
+         shownCount: rI.newPlayerDeal.shownCount
+       }, "landingPage" === eI.d.get("gameState") && IJ(II, rI.newPlayerDeal, pI)), !0
```

#### 19. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L375-L386` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/297.js#L224) · [Before (L375-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/297.js#L375-L386)

```diff
-     const kJ = CSS.supports("content-visibility", "auto");
- 
-     function sJ(DD, JD, FD) {
-       const sD = (0, kD.useRef)(null),
-         UD = (0, kD.useRef)(new Map),
-         xD = (0, kD.useRef)(null),
-         dD = (0, kD.useRef)(null),
-         [uD, pD] = (0, kD.useState)(new Set);
- 
-       function zD() {
-         null !== dD.current && (cancelAnimationFrame(dD.current), dD.current = null)
-       }
+     let iJ = null;
```

#### 20. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L388-L413` → after: `L226-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L226-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/297.js#L226-L267) · [Before (L388-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/297.js#L388-L413)

```diff
-       function jD(DD, JD, FD) {
-         if (0 === FD) return void(dD.current = null);
-         const kD = sD.current,
-           UD = kD.scrollTop;
-         kD.scrollTop += DD.getBoundingClientRect().top - kD.getBoundingClientRect().top;
-         const xD = kD.scrollTop === UD ? JD + 1 : 0;
-         dD.current = xD > 2 ? null : requestAnimationFrame((() => {
-           jD(DD, xD, FD - 1)
-         }))
-       }
-       return (0, kD.useEffect)((() => {
-         if (kJ) return;
-         const DD = new Map;
-         for (const [FD, kD] of UD.current) DD.set(kD, FD);
-         const JD = new IntersectionObserver((JD => {
-           const FD = JD.filter((DD => DD.isIntersecting));
- ... (10 more removed lines; see GitHub link above)
+     function pJ(II, JI, iI, rI, mI) {
+       var EI;
+       const {
+         gameState: gI
+       } = (0, eI.o)(["gameState"]), kI = "landingPage" === gI, {
+         pointing: PI
+       } = (0, cI.f)(), DI = (0, pI.useRef)(PI);
+       DI.current = PI;
+       const LI = (0, pI.useRef)(II);
+       LI.current = II;
+       const XI = (0, pI.useRef)(JI);
+       XI.current = JI;
+       const qI = (0, pI.useRef)(iI);
+       qI.current = iI;
+       const [hI, ZI] = (0, pI.useState)(null), nI = (0, pI.useRef)(0), CI = (0, pI.useRef)(0), FI = (0, pI.useRef)(!1), NI = (0, pI.useCallback)((II => {
+         "open" === function(II) {
+ ... (26 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L415` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/297.js#L269) · [Before (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/297.js#L415)

```diff
-           JD.disconnect()
+           clearTimeout(JI)
```

#### 22. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L417-L427` → after: `L271-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L271-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/297.js#L271-L276) · [Before (L417-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/297.js#L417-L427)

```diff
-       }), [DD]), (0, kD.useLayoutEffect)((() => {
-         var kD;
-         const sD = 0 === JD.seq ? DD[0] : DD.includes(JD.tab) ? JD.tab : null !== (kD = xD.current) && void 0 !== kD ? kD : DD[0];
-         xD.current = sD, FD(sD);
-         const dD = UD.current.get(JD.tab);
-         return 0 !== JD.seq && dD && jD(dD, 0, 30), zD
-       }), [JD]), {
-         listRef: sD,
-         listProps: {
-           onScroll: function() {
-             if (null !== dD.current) return;
+       }), [kI, AI, NI]);
+       const VI = null !== II && null !== rI && null === mI;
+       (0, pI.useEffect)((() => {
+         if (null === hI || !VI || CI.current >= hI.seq) return;
+         const II = () => nI.current === hI.seq && "landingPage" === eI.d.get("gameState"),
+           JI = setTimeout((() => {
```

#### 23. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L429-L445` → after: `L278-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L278-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/297.js#L278-L300) · [Before (L429-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/297.js#L429-L445)

```diff
-               kD = JD.getBoundingClientRect().top,
-               uD = JD.scrollTop + JD.clientHeight >= JD.scrollHeight - 2;
-             let pD = DD[0];
-             for (const FD of DD) {
-               const DD = UD.current.get(FD);
-               DD && (uD || DD.getBoundingClientRect().top <= kD + 48) && (pD = FD)
-             }
-             pD !== xD.current && (xD.current = pD, FD(pD))
-           },
-           onWheel: zD,
-           onTouchStart: zD,
-           onPointerDown: zD,
-           onKeyDown: zD
-         },
-         isSectionDrawn: DD => kJ || uD.has(DD),
-         sectionRef: DD => JD => {
- ... (1 more removed lines; see GitHub link above)
+               iI = XI.current;
+             if (null === JI || null === iI || !II()) return;
+             CI.current = hI.seq;
+             const pI = Date.now(),
+               mI = BI(iI, rI);
+             if (!(mI || uI(iI, {
+                 arrival: hI.kind,
+                 now: pI,
+                 endsAt: JI.endsAt,
+                 playedOnDevice: KI.g.getItem(xI.ec) > 0
+               }))) return void(FI.current = !1);
+             const EI = MI(iI, pI, JI.endsAt);
+             UI(II).then((async II => {
+               const JI = LI.current;
+               II && null !== JI && XI.current === iI && (!DI.current || EI || function(II, JI) {
+                 return KI.g.getItem(lI + II) === JI
+ ... (7 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L447` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/297.js#L302) · [Before (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/297.js#L447)

```diff
-       }
+       }), [hI, VI, rI])
```

#### 25. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L453-L461` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/297.js#L305) · [Before (L453-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/297.js#L453-L461)

```diff
-     function uJ(DD) {
-       let {
-         emotes: JD,
-         equippedEmoteIds: FD,
-         ownedPacks: kD,
-         onUpdateLoadout: sD,
-         onEmoteSelected: UD,
-         onEquipPreviewSkin: xD
-       } = DD;
+     function rJ() {
```

#### 26. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L463-L481` → after: `L307-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L307-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/297.js#L307-L318) · [Before (L463-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/297.js#L463-L481)

```diff
-         t: dD
-       } = (0, hD.I)(), uD = new Set(FD), pD = FD.length >= jD.n;
-       return (0, oD.jsxs)(oD.Fragment, {
-         children: [!1, (0, oD.jsxs)("div", {
-           className: "EmoteLoadoutSummary",
-           children: [(0, oD.jsx)("span", {
-             className: "EmoteLoadoutSummaryText SmallTextBold",
-             children: dD("emotes:equippedCount", {
-               count: FD.length,
-               max: jD.n
-             })
-           }), (0, oD.jsx)("span", {
-             className: "EmoteLoadoutSummaryHint SmallTextLight",
-             children: dD("emotes:loadoutHint")
-           })]
-         }), (0, oD.jsx)("div", {
- ... (3 more removed lines; see GitHub link above)
+         userContext: II
+       } = (0, NI.b)(), JI = (0, DI.usePurchasesAllowed)(), [iI, mI] = (0, pI.useState)(bI.h);
+       (0, pI.useEffect)((() => (mI((0, bI.h)()), (0, bI.j)(mI))), []);
+       const EI = (0, VI.b)(II);
+       ! function(II, JI, iI) {
+         const [mI, EI] = (0, pI.useState)(0);
+         (0, pI.useEffect)((() => {
+           if (!JI || null === II) return;
+           if (null !== iI) return void(0, VI.A)(II, (0, bI.d)());
+           if (null !== (0, VI.e)(II)) return;
+           let pI, mI = !1;
+           return (0, XI.getBillingClient)().getOfferings(rI).then((JI => {
```

#### 27. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L483` → after: `L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/297.js#L320) · [Before (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/297.js#L483)

```diff
-               LD: jD
+               offering: iI
```

#### 28. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L485-L543` → after: `L322-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L322-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/297.js#L322-L394) · [Before (L485-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/297.js#L485-L543)

```diff
-             const tD = jD,
-               eD = FD.indexOf(tD),
-               yD = -1 !== eD,
-               hD = (0, wD.B)("emote", tD, kD),
-               rD = hD || !yD && pD;
-             return (0, oD.jsxs)("div", {
-               className: zD()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
-                 SelectedCharCustomPartWrapper: yD
-               }),
-               onClick: () => {
-                 UD(tD)
-               },
-               children: [(0, oD.jsxs)("div", {
-                 className: "CharCustomPart EmoteCustomPart",
-                 children: [(0, oD.jsx)("div", {
-                   className: "EmoteCustomPartIcon",
- ... (43 more removed lines; see GitHub link above)
+             (0, VI.A)(II, null === iI ? [] : iI.packages.filter(LI.isPricedPackage))
+           }), (II => {
+             console.error("New player deal: loading its prices failed", II), mI || (pI = setTimeout((() => {
+               EI((II => II + 1))
+             }), YI))
+           })), () => {
+             mI = !0, clearTimeout(pI)
+           }
+         }), [II, JI, iI, mI])
+       }(EI, null !== (0, VI.g)(II) && (JI || null !== iI), iI);
+       const gI = (0, VI.J)();
+       return pJ(gI, (0, VI.g)(II), II, EI, iI),
+         function() {
+           const {
+             userContext: II
+           } = (0, NI.b)(), {
+ ... (57 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L545` → after: `L396-L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L396-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/297.js#L396-L414) · [Before (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/297.js#L545)

```diff
-     var pJ = FD(1530);
+   },
+   39291: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => DI,
+       f: () => XI
+     });
+     iI(39300);
+     var pI = iI(66),
+       rI = iI(1427),
+       mI = iI.n(rI),
+       EI = iI(1566),
+       gI = iI(1639),
+       wI = iI(2008),
+       MI = iI(4742),
+       uI = iI(1908),
+       xI = iI(4334),
+ ... (3 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L550-L553` → after: `L418-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L418-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/297.js#L418-L420) · [Before (L550-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/297.js#L550-L553)

```diff
-         BD: FD,
-         LD: kD,
-         colourGroup: sD,
-         onPickColour: UD
+         endsAt: JI,
+         className: iI,
+         children: pI
```

#### 31. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L555-L590` → after: `L422-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L422-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/297.js#L422-L430) · [Before (L555-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/297.js#L555-L590)

```diff
-       const xD = null === (JD = (0, rD.j)(kD)) || void 0 === JD ? void 0 : JD[1].toString(),
-         dD = sD.colours.map(((DD, JD) => ({
-           colour: DD,
-           index: JD
-         }))).sort(((DD, JD) => DD.colour.order - JD.colour.order));
-       return (0, oD.jsxs)(pJ.e, {
-         level: 3,
-         size: "medium",
-         surface: "panel",
-         className: "CharCustomisationPiecePanel",
-         children: [(0, oD.jsx)(TD.e, {
-           className: "CharCustomisationPiecePanelIcon",
-           name: yD.D[FD]
-         }), (0, oD.jsx)("div", {
-           className: "CharCustomisationPiecePanelColours",
-           children: dD.map((DD => {
- ... (20 more removed lines; see GitHub link above)
+       return (0, PI.jsxs)(gI.d, {
+         level: 2,
+         as: "span",
+         className: mI()("NewPlayerDealClock", iI),
+         children: [(0, PI.jsx)(uI.d, {
+           name: "hourglass"
+         }), (0, PI.jsx)(MI.i, {
+           toTime: JI
+         }), pI]
```

#### 32. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L598` → after: `L436-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L436-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/297.js#L436-L441) · [Before (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/297.js#L598)

```diff
-         name: JD
+         offered: JI,
+         needsLogin: iI,
+         busy: pI,
+         highlight: rI,
+         lit: MI,
+         onBuy: uI
```

#### 33. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L602-L616` → after: `L445-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L445-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/297.js#L445-L504) · [Before (L602-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/297.js#L602-L616)

```diff
-       } = (0, hD.I)(), {
-         clientEscMenuOptions: kD
-       } = (0, ID.p)(["clientEscMenuOptions"]), sD = kD.ownCosmeticsInFirstPerson;
-       return (0, oD.jsxs)("label", {
-         className: "CharCustomisationFirstPersonToggle",
-         children: [FD("general:showInFirstPerson"), (0, oD.jsx)(tJ.d, {
-           checked: (0, jJ.e)(sD, JD),
-           onChange: DD => {
-             ID.e.setClientEscMenuOptions({
-               ownCosmeticsInFirstPerson: {
-                 ...sD,
-                 [JD]: DD.target.checked
-               }
-             })
-           }
+       } = (0, EI.D)(), {
+         pack: LI
+       } = JI, XI = (0, kI.e)(JI.package), HI = DI("newPlayerDeal:split", {
+         usual: LI.usualGems.toLocaleString(),
+         bonus: (LI.gems - LI.usualGems).toLocaleString()
+       });
+       return (0, PI.jsxs)(gI.d, {
+         level: 2,
+         className: mI()("NewPlayerDealPack", {
+           NewPlayerDealPackHighlight: rI
+         }),
+         children: [(0, PI.jsxs)("div", {
+           className: "NewPlayerDealPackArt",
+           children: [MI && (0, PI.jsxs)("span", {
+             className: "NewPlayerDealPackLight",
+             "aria-hidden": !0,
+ ... (44 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L644-L647` → after: `L511-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L511-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/297.js#L511-L517) · [Before (L644-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/297.js#L644-L647)

```diff
-         get: {
-           kind: JD,
-           pack: FD
-         }
+         view: JI,
+         needsLogin: iI,
+         busy: rI,
+         highlight: wI,
+         lit: MI = !1,
+         limitBelow: uI = !0,
+         onBuy: xI
```

#### 35. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L651-L661` → after: `L521-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L521-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/297.js#L521-L547) · [Before (L651-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/297.js#L651-L661)

```diff
-       } = (0, hD.I)();
-       return (0, oD.jsxs)(nD.P, {
-         className: "CharCustomisationGet",
-         onClick: () => {
-           (0, yJ.f)(FD, "triedOnGet")
-         },
-         children: [(0, oD.jsx)(TD.e, {
-           name: "store"
-         }), "characters" === JD ? kD("homePage:getPack", {
-           name: (0, hJ.j)(FD)
-         }) : kD(rJ[JD])]
+       } = (0, EI.D)();
+       return (0, PI.jsxs)("div", {
+         className: mI()("NewPlayerDealPacks", JI.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
+         children: [JI.packs.map(((II, JI) => (0, PI.jsxs)(pI.Fragment, {
+           children: [JI > 0 && (0, PI.jsx)("div", {
+             className: "NewPlayerDealDivider",
+             "aria-hidden": !0,
+             children: (0, PI.jsx)("i", {})
+           }), (0, PI.jsx)(LI, {
+             offered: II,
+             needsLogin: iI,
+             busy: rI,
+             highlight: wI === II.pack.packageId,
+             lit: MI,
+             onBuy: () => {
+               xI(II)
+ ... (11 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L664` → after: `L550-L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L550-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/297.js#L550-L575) · [Before (L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/297.js#L664)

```diff
-     var BJ = FD(4407);
+   },
+   39306: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => yI,
+       g: () => nI
+     });
+     iI(39300);
+     var pI = iI(4824),
+       rI = iI(2048),
+       mI = iI(4811),
+       EI = iI(4861),
+       gI = iI(4897),
+       wI = iI(4841),
+       MI = iI(1566),
+       uI = iI(1857),
+       xI = iI(1481),
+ ... (10 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L666-L673` → after: `L577-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L577-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/297.js#L577-L581) · [Before (L666-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/297.js#L666-L673)

```diff
-     function LJ(DD) {
-       let {
-         locked: JD,
-         children: FD
-       } = DD;
-       return JD ? (0, oD.jsx)(SJ, {
-         children: FD
-       }) : FD
+     function KI(II, JI) {
+       return (null === II || !(0, XI.n)(II)) && ((0, rI.reportAnalyticsClick)({
+         id: "store.purchase_done",
+         value: `self:${JI.pack.packageId}`
+       }), null !== II && (0, XI.s)(II), (0, LI.w)() || yI(JI.pack.gems), !0)
```

#### 38. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L677-L688` → after: `L585-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L585-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/297.js#L585-L588) · [Before (L677-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/297.js#L677-L688)

```diff
-       var JD;
-       let {
-         children: FD
-       } = DD;
-       const {
-         t: kD
-       } = (0, hD.I)(), {
-         userContext: sD
-       } = (0, dD.b)(), UD = null !== (JD = sD.dailyDrop) && void 0 !== JD && JD.hidden ? kD("dailyDrop:lockedFromHidden") : kD("dailyDrop:lockedFrom");
-       return (0, oD.jsx)(dJ.f, {
-         tooltipInner: (0, oD.jsx)(oD.Fragment, {
-           children: UD
+       uI.NotificationProvider.showCustomPopup({
+         body: JI => (0, hI.jsx)(cI, {
+           gems: II,
+           close: JI
```

#### 39. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L690` → after: `L590-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L590-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/297.js#L590-L591) · [Before (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/297.js#L690)

```diff
-         children: FD
+         middleScreenPopupClassName: "NewPlayerDealAddedPopup",
+         disableExitButton: !0
```

#### 40. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L693-L694` → after: `L594-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L594-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/297.js#L594-L595) · [Before (L693-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/297.js#L693-L694)

```diff
-     const fJ = (0, kD.memo)((function(DD) {
-       var JD, FD;
+ 
+     function cI(II) {
```

#### 41. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L696-L698` → after: `L597-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L597-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/297.js#L597-L598) · [Before (L696-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/297.js#L696-L698)

```diff
-         sections: pD,
-         jump: ED,
-         onSectionShown: YD
+         gems: JI,
+         close: iI
```

#### 42. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L702-L1105` → after: `L602-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L602-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/297.js#L602-L612) · [Before (L702-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/297.js#L702-L1105)

```diff
-       } = (0, hD.I)(), {
-         userContext: ND,
-         isUserContextUpdating: aD
-       } = (0, dD.b)(), RD = (0, sD.d)(), {
-         gameState: PD
-       } = (0, ID.p)(["gameState"]), [lD, JJ] = (0, kD.useState)({}), kJ = (0, kD.useRef)(lD);
-       kJ.current = lD;
-       const [UJ, xJ] = (0, kD.useState)({}), [dJ, pJ] = (0, kD.useState)(null), {
-         previewEmote: tJ,
-         triggerEmote: yJ
-       } = (0, SD.e)(), hJ = (0, kD.useRef)(jD.s.reduce(((DD, JD) => (DD[JD] = (0, BD.b)(JD), DD)), {})), rJ = (0, kD.useRef)(!1), SJ = (0, kD.useRef)(null), {
-         listRef: fJ,
-         listProps: nJ,
-         isSectionDrawn: qJ,
-         sectionRef: IJ
-       } = sJ(pD, ED, YD), [cJ, CJ] = (0, kD.useState)(!1), ZJ = (0, kD.useRef)(tJ);
- ... (388 more removed lines; see GitHub link above)
+       } = (0, MI.D)();
+       return (0, hI.jsxs)("div", {
+         className: "NewPlayerDealAdded",
+         children: [(0, hI.jsxs)("div", {
+           className: "NewPlayerDealAddedHead",
+           children: [(0, hI.jsx)(eI.d, {
+             name: "circle-check"
+           }), (0, hI.jsx)(PI.b, {
+             amount: JI
+           }), (0, hI.jsx)("span", {
+             children: pI("newPlayerDeal:added")
```

#### 43. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1107` → after: `L614-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L614-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/297.js#L614-L618) · [Before (L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/297.js#L1107)

```diff
-         })
+         }), (0, hI.jsx)(kI.p, {
+           className: "NewPlayerDealAddedOk",
+           onClick: iI,
+           children: pI("general:ok")
+         })]
```

#### 44. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1195-L1201` → after: `L623-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L623-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/297.js#L623-L679) · [Before (L1195-L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/297.js#L1195-L1201)

```diff
-       var JD;
-       return null !== (JD = (0, kD.b)(xD, DD)) && void 0 !== JD ? JD : null
-     }
- 
-     function pD(DD, JD) {
-       const FD = DD[JD];
-       return void 0 === FD || null === ("pet" === JD ? dD(FD) : uD(FD)) ? null : FD
+       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
+       const {
+         userContext: iI
+       } = (0, xI.b)(), rI = (II, iI) => {
+         JI(), (0, mI.d)(II, iI, {
+           newPlayerDeal: !0
+         })
+       }, {
+         purchaseUnderWay: gI,
+         notice: MI,
+         buy: uI
+       } = (0, EI.o)(rI), kI = (0, wI.usePageBillingEligible)(iI), eI = (0, HI.h)(), PI = null === eI ? !kI : eI.guest && !iI.isLoggedIn();
+       return {
+         purchaseUnderWay: gI,
+         notice: MI,
+         needsLogin: PI,
+ ... (41 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1204-L1220` → after: `L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/297.js#L682) · [Before (L1204-L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/297.js#L1204-L1220)

```diff
-   46524: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => UD,
-       e: () => xD
-     });
-     var kD = FD(132),
-       sD = FD(44955);
- 
-     function UD(DD, JD) {
-       return "pet" === DD || "aura" === DD ? (0, sD.d)(JD, DD) : null
-     }
- 
-     function xD(DD, JD) {
-       var FD, UD, xD;
-       return null !== (FD = null !== (UD = (0, kD.b)(DD, JD)) && void 0 !== UD ? UD : null === (xD = (0, sD.f)(JD)) || void 0 === xD ? void 0 : xD.ownInFirstPerson) && void 0 !== FD && FD
-     }
- ... (1 more removed lines; see GitHub link above)
+   39300: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/298.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/298.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89)

#### 1. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/298.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/298.js#L4)

```diff
-   39089: (DD, JD, FD) => {
+   39331: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L9-L458` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/298.js#L8) · [Before (L9-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/298.js#L9-L458)

```diff
-     var kD = FD(6005);
- 
-     function sD() {
-       if ("undefined" === typeof BroadcastChannel) return null;
-       const DD = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
-       try {
-         const JD = new BroadcastChannel(kD.g);
-         JD.postMessage({
-           stored: DD
-         }), JD.close()
-       } catch {
-         return null
-       }
-       return DD
-     }
- 
- ... (434 more removed lines; see GitHub link above)
+     const pI = 10
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/299.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/299.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8)

#### 1. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/299.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/299.js#L2)

```diff
- export const ids = [299];
+ export const ids = [298, 299];
```

#### 2. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4` → after: `L4-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/299.js#L4-L447) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/299.js#L4)

```diff
-   39107: (DD, JD, FD) => {
+   42069: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => LI,
+       g: () => eI,
+       j: () => DI
+     });
+     var pI = iI(1427),
+       rI = iI.n(pI),
+       mI = iI(4566),
+       EI = iI(38357),
+       gI = iI(42073),
+       wI = iI(1566),
+       MI = iI(38350),
+       uI = iI(42071),
+       xI = iI(1453);
+ 
+ ... (428 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8-L22` → after: `L451-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L451-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/299.js#L451-L479) · [Before (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/299.js#L8-L22)

```diff
-       i: () => GD,
-       k: () => xD,
-       m: () => dD,
-       n: () => UD,
-       q: () => rD,
-       s: () => tD,
-       u: () => eD,
-       w: () => uD,
-       y: () => jD
-     });
-     const kD = 1179937895,
-       sD = 1313821514;
-     class UD extends Error {
-       constructor(DD) {
-         super(`GLB refused: it ${DD}`), this.reason = DD, this.name = "GlbRefused"
+       f: () => kI,
+       h: () => MI,
+       k: () => eI
+     });
+     var pI = iI(139),
+       rI = iI(4566),
+       mI = iI(4572),
+       EI = iI(4557);
+     const gI = 3,
+       wI = 64,
+       MI = 20,
+       uI = 64,
+       xI = 1;
+     new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);
+ 
+     function kI() {
+ ... (13 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L25-L148` → after: `L482-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L482-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/299.js#L482-L490) · [Before (L25-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/299.js#L25-L148)

```diff
-     class xD extends Error {
-       constructor(DD) {
-         super(DD), this.name = "GlbError"
-       }
-     }
-     class dD extends xD {
-       constructor(DD, JD, FD) {
-         super(`fetching ${DD} failed: ${0===JD?FD:`${JD} ${FD}`}`), this.status = JD
-       }
-     }
- 
-     function uD(DD) {
-       return Reflect.get(DD, "scene")
-     }
-     const pD = 5130562,
-       zD = "is not a binary glTF 2.0 file";
- ... (108 more removed lines; see GitHub link above)
+ 
+     function eI(II) {
+       const JI = new Set(II.filter((II => {
+           var JI;
+           return "string" === typeof II && (null === (JI = (0, rI.j)(II)) || void 0 === JI ? void 0 : JI.scope) === mI.mb
+         }))),
+         iI = EI.d.filter((II => JI.has(II)));
+       return [...new Set([...iI, ...JI])].slice(0, uI)
+     }
```

#### 5. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L150-L308` → after: `L492-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L492-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/299.js#L492-L496) · [Before (L150-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/299.js#L150-L308)

```diff
-   39096: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       packDisplayName: () => hD,
-       packModelMessage: () => rD,
-       packModelSummary: () => BD,
-       refusedPackModels: () => GD
-     });
-     var kD = FD(39102),
-       sD = FD(39107);
-     const UD = "DRACO",
-       xD = 0,
-       dD = 1,
-       uD = 0,
-       pD = 1,
-       zD = 32768;
- 
- ... (143 more removed lines; see GitHub link above)
+   39331: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => pI
+     });
+     const pI = 10
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/300.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/300.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008)

#### 1. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/300.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/300.js#L2)

```diff
- export const ids = [300];
+ export const ids = [298, 300];
```

#### 2. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/300.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/300.js#L4)

```diff
-   39102: (DD, JD, FD) => {
+   45082: (II, JI, iI) => {
```

#### 3. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7` → after: `L7-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/300.js#L7-L687) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/300.js#L7)

```diff
-       h: () => TD,
+       h: () => eI
+     });
+     iI(45089);
+     var pI = iI(66),
+       rI = iI(1427),
+       mI = iI.n(rI),
+       EI = iI(1566),
+       gI = iI(1639),
+       wI = iI(38350),
+       MI = iI(45066),
+       uI = iI(42071),
+       xI = iI(45091),
+       kI = iI(1453);
+ 
+     function eI() {
+       const {
+ ... (665 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L10-L22` → after: `L690-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L690-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/300.js#L690-L693) · [Before (L10-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/300.js#L10-L22)

```diff
-     var kD = FD(39107);
-     const sD = {
-         fileBytes: 4194304,
-         vertices: 65535,
-         indices: 196608,
-         accessorElements: 196608,
-         primitives: 64,
-         nodes: 128,
-         meshes: 64,
-         materials: 8,
-         images: 8,
-         imageSide: 1024
-       },
+     const pI = 5e3;
+     let rI = null;
+ 
+     function mI(II) {
```

#### 5. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L24-L75` → after: `L695-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L695-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/300.js#L695-L713) · [Before (L24-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/300.js#L24-L75)

```diff
-         items: 1024,
-         perFile: 1024,
-         surfaces: 256,
-         few: 64,
-         bounds: 16,
-         attributeMembers: 32
-       },
-       xD = 1048576,
-       dD = "is not a binary glTF 2.0 file",
-       uD = "loads data from outside the file",
-       pD = new Set(["KHR_draco_mesh_compression", "KHR_materials_unlit", "KHR_texture_transform", "KHR_materials_specular", "KHR_materials_ior", "KHR_materials_anisotropy"]),
-       zD = {
-         POSITION: "VEC3",
-         NORMAL: "VEC3",
-         TEXCOORD_0: "VEC2",
-         COLOR_0: "VEC4"
- ... (36 more removed lines; see GitHub link above)
+         key: II,
+         atMs: performance.now()
+       }
+     }
+ 
+     function EI() {
+       return rI && performance.now() - rI.atMs < pI ? rI.key : null
+     }
+ 
+     function gI() {
+       rI = null
+     }
+   },
+   45091: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => EI,
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L78-L82` → after: `L716-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L716-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/300.js#L716-L766) · [Before (L78-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/300.js#L78-L82)

```diff
-       return Number.isInteger(DD) && DD >= 0 && DD < (null !== JD && void 0 !== JD ? JD : 0)
-     }
- 
-     function LD(DD) {
-       return Number.isInteger(DD) && DD >= 0
+       let iI = 0;
+       for (const mI in II.unlocks) {
+         var rI;
+         (null === (rI = (0, pI.j)(mI)) || void 0 === rI ? void 0 : rI.scope) === JI && iI++
+       }
+       return iI
+     }
+ 
+     function mI(II) {
+       const {
+         creatorSet: JI
+       } = II, iI = [];
+       if (JI) {
+         const {
+           scope: mI,
+           name: EI
+ ... (35 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L86-L397` → after: `L770-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L770-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/300.js#L770-L785) · [Before (L86-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/300.js#L86-L397)

```diff
-       return void 0 !== DD && (!Array.isArray(DD) || DD.length > JD)
-     }
- 
-     function fD(DD, JD) {
-       return "object" === typeof DD && null !== DD && Object.keys(DD).length > JD
-     }
- 
-     function nD(DD) {
-       var JD;
-       return `${DD.normalized?"normalized ":""}${null!==(JD=kD.e[DD.componentType])&&void 0!==JD?JD:DD.componentType} ${DD.type}`
-     }
- 
-     function qD(DD) {
-       const JD = JD => {
-         var FD;
-         return null !== (FD = DD[JD]) && void 0 !== FD ? FD : -1
- ... (296 more removed lines; see GitHub link above)
+       const iI = (0, pI.j)(JI);
+       if (!iI || !(0, pI.i)(iI.scope)) return null;
+       const [rI] = mI(II), EI = null !== rI && void 0 !== rI && rI.current && rI.scope === iI.scope ? rI.achievements.find((II => II.key === JI)) : void 0;
+       return EI ? {
+         ...EI,
+         gameName: rI.name
+       } : null
+     }
+   },
+   39331: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => pI
+     });
+     const pI = 10
+   },
+   45089: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/301.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/301.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad)

#### 1. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/301.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/301.js#L3)

```diff
- export const ids = [301];
+ export const ids = [298, 301];
```

#### 2. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L5-L8` → after: `L4-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/301.js#L4-L29) · [Before (L5-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/301.js#L5-L8)

```diff
-   42493: (DD, JD, FD) => {
-     function kD() {
-       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
-     }
+   56049: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       GameAchievementsPanel: () => VI,
+       default: () => AI
+     });
+     iI(42060);
+     var pI = iI(66),
+       rI = iI(1427),
+       mI = iI.n(rI),
+       EI = iI(1395),
+       gI = iI(38357),
+       wI = iI(44995),
+       MI = iI(1566),
+       uI = iI(44983),
+       xI = iI(1639),
+       kI = iI(2008),
+ ... (10 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L11` → after: `L32-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L32-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/301.js#L32-L43) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/301.js#L11)

```diff
-       return DD instanceof Uint8Array && (!kD() || !Buffer.isBuffer(DD))
+       let {
+         view: JI,
+         className: iI
+       } = II;
+       const {
+         t: pI
+       } = (0, MI.D)(), rI = (0, ZI.t)(pI, JI);
+       return null !== rI && (0, KI.jsx)("span", {
+         className: mI()("AchievementProgressNote", iI),
+         title: pI("achievements:progressLimitDetail"),
+         children: rI
+       })
```

#### 4. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L15` → after: `L48-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L48-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/301.js#L48-L118) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/301.js#L15)

```diff
-       return DD instanceof ArrayBuffer
+       let {
+         view: JI,
+         context: iI
+       } = II;
+       const {
+         t: pI,
+         selectedLanguage: rI
+       } = (0, MI.D)(), EI = null === JI.unlockedAt, gI = (0, ZI.l)(pI, JI), wI = EI || JI.toClaim ? (0, ZI.M)(pI, rI.code, JI.xp) : null, uI = iI.rarities.get(JI.key), kI = (0, qI.i)(pI, rI.code, JI, Date.now()), PI = null === iI.claims && JI.scope !== LI.mb ? pI("achievements:cl … [truncated]
+         game: (0, ZI.A)(pI, JI.scope)
+       }) : pI("achievements:toClaimTag");
+       return (0, KI.jsxs)(xI.d, {
+         level: 2,
+         surface: EI ? "panel" : "card",
+         className: mI()("AchievementRow", (0, HI.h)(JI.difficulty), {
+           Locked: EI
+         }),
+ ... (55 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L19-L105` → after: `L122-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L122-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/301.js#L122-L159) · [Before (L19-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/301.js#L19-L105)

```diff
-       return !!kD() && Buffer.isBuffer(DD)
-     }
-     var dD = FD(42501).c,
-       uD = FD(42503).e,
-       pD = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
-     JD.c = function(DD) {
-       if (!sD(DD) && !UD(DD) && !xD(DD)) throw new TypeError(pD);
-       var JD = !1,
-         FD = !1;
-       sD(DD) ? JD = !0 : UD(DD) && (FD = !0, DD = new Uint8Array(DD));
-       var kD, dD, zD, jD = new uD(DD),
-         tD = jD.maxCompressedLength();
-       if (JD ? (kD = new Uint8Array(tD), zD = jD.compressToBuffer(kD)) : FD ? (kD = new ArrayBuffer(tD), dD = new Uint8Array(kD), zD = jD.compressToBuffer(dD)) : (kD = Buffer.alloc(tD), zD = jD.compressToBuffer(kD)), !kD.slice) {
-         var eD = new Uint8Array(Array.prototype.slice.call(kD, 0, zD));
-         if (JD) return eD;
-         if (FD) return eD.buffer;
- ... (71 more removed lines; see GitHub link above)
+       let {
+         secrets: JI
+       } = II;
+       const {
+         t: iI,
+         selectedLanguage: pI
+       } = (0, MI.D)();
+       return (0, KI.jsxs)(xI.d, {
+         level: 2,
+         surface: "panel",
+         className: "AchievementRow Locked AchievementSecretsRow",
+         children: [(0, KI.jsx)(XI.b, {
+           className: "AchievementRowIcon",
+           scope: JI[0].scope,
+           id: JI[0].id,
+           locked: !0,
+ ... (22 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L133-L138` → after: `L166-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L166-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/301.js#L166-L182) · [Before (L133-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/301.js#L133-L138)

```diff
-       for (UD = 0; UD < sD; UD++) FD[kD + UD] = DD[JD + UD]
-     }
- 
-     function sD(DD, JD, FD, kD) {
-       var sD;
-       for (sD = 0; sD < kD; sD++) DD[JD + sD] = DD[JD - FD + sD]
+       let {
+         gameNameWithVariation: iI,
+         inEventPanel: pI
+       } = II;
+       const rI = function(II) {
+           var JI;
+           return null !== (JI = gI.d.getAchievementSetsForGame((0, EI.g)(II, !0))[0]) && void 0 !== JI ? JI : null
+         }(iI),
+         mI = (0, FI.g)(rI && {
+           achScope: rI.scope
+         }),
+         MI = "loaded" === mI.status ? mI.response : null;
+       return rI && null !== (null === MI || void 0 === MI ? void 0 : MI.achView) && (0, wI.k)(null !== (JI = null === MI || void 0 === MI ? void 0 : MI.achReleasedScopes) && void 0 !== JI ? JI : wI.c.releasedSets, rI.scope) ? (0, KI.jsx)(VI, {
+         set: rI,
+         response: MI,
+         inEventPanel: pI
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L142-L421` → after: `L186-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L186-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/301.js#L186-L207) · [Before (L142-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/301.js#L142-L421)

```diff
-       this.array = DD, this.pos = 0
-     }
-     UD.prototype.readUncompressedLength = function() {
-       for (var DD, JD, FD = 0, kD = 0; kD < 32 && this.pos < this.array.length;) {
-         if (DD = this.array[this.pos], this.pos += 1, (JD = 127 & DD) << kD >>> kD !== JD) return -1;
-         if (FD |= JD << kD, DD < 128) return FD;
-         kD += 7
-       }
-       return -1
-     }, UD.prototype.uncompressToBuffer = function(DD) {
-       for (var JD, UD, xD, dD, uD = this.array, pD = uD.length, zD = this.pos, jD = 0; zD < uD.length;)
-         if (JD = uD[zD], zD += 1, 0 === (3 & JD)) {
-           if ((UD = 1 + (JD >>> 2)) > 60) {
-             if (zD + 3 >= pD) return !1;
-             xD = UD - 60, UD = 1 + ((UD = uD[zD] + (uD[zD + 1] << 8) + (uD[zD + 2] << 16) + (uD[zD + 3] << 24)) & FD[xD]), zD += xD
-           }
- ... (264 more removed lines; see GitHub link above)
+       let {
+         set: JI,
+         response: iI,
+         inEventPanel: rI
+       } = II;
+       const {
+         t: EI,
+         selectedLanguage: gI
+       } = (0, MI.D)(), [LI, XI] = (0, pI.useState)(!1), HI = (0, pI.useMemo)((() => function(II) {
+         var JI, iI, pI, rI, mI, EI, gI, MI;
+         return (0, uI.b)({
+           hasRecord: null !== II,
+           releasedScopes: null !== (JI = null === II || void 0 === II ? void 0 : II.achReleasedScopes) && void 0 !== JI ? JI : wI.c.releasedSets,
+           scopes: [],
+           rewardScopes: [],
+           unlocks: null !== (iI = null === II || void 0 === II || null === (pI = II.achOwnSet) || void 0 === pI ? void 0 : pI.achUnlocks) && void 0 !== iI ? iI : {},
+ ... (6 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L423-L4184` → after: `L209-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L209-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/301.js#L209-L238) · [Before (L423-L4184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/301.js#L423-L4184)

```diff
-       },
-       eD = function*(DD, JD) {
-         let FD = 0;
-         const kD = new DataView(DD.buffer, DD.byteOffset, DD.byteLength);
-         for (; FD + JD <= DD.length;) {
-           let DD;
-           1 === JD ? DD = kD.getUint8(FD) : 2 === JD ? DD = kD.getUint16(FD, !1) : 3 === JD ? DD = (0, sD.pb)(kD, FD, !1) : ((0, sD.N)(4 === JD), DD = kD.getUint32(FD, !1)), FD += JD, yield {
-             offset: FD,
-             length: DD
-           }, FD += DD
-         }
-       },
-       yD = DD => 31 & DD,
-       hD = DD => {
-         const JD = [],
-           FD = DD.length;
- ... (3746 more removed lines; see GitHub link above)
+       }(iI)), [iI]), qI = (0, cI.o)(HI, JI), hI = qI.filter((II => !II.hidden)), ZI = qI.filter((II => II.hidden)), yI = (0, cI.w)(HI, JI), FI = {
+         claims: null,
+         saveShowcase: null,
+         rarities: (0, PI.b)(),
+         friends: null
+       }, AI = hI.length > NI || ZI.length > 0;
+       return 0 === qI.length ? null : (0, KI.jsx)("section", {
+         className: mI()("GameAchievementsPanel", {
+           InEventPanel: rI
+         }),
+         children: (0, KI.jsxs)(xI.d, {
+           level: 3,
+           size: "medium",
+           surface: "panel",
+           className: "GameAchievementsPanelCard",
+           children: [(0, KI.jsxs)("div", {
+ ... (14 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4186-L4534` → after: `L240-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L240-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/301.js#L240-L252) · [Before (L4186-L4534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/301.js#L4186-L4534)

```diff
-             } else FD.push({
-               key: "trkn",
-               value: MD("data", [CD(0), CD(0), qD(0), qD(sD), qD(DD.tracksTotal ?? 0), qD(0)])
-             });
-             break;
-           case "discNumber":
-             JD || FD.push({
-               key: "disc",
-               value: MD("data", [CD(0), CD(0), qD(0), qD(sD), qD(DD.discsTotal ?? 0), qD(0)])
-             });
-             break;
-           case "tracksTotal":
-           case "discsTotal":
-           case "raw":
-             break;
-           default:
- ... (333 more removed lines; see GitHub link above)
+             })]
+           }), (0, KI.jsxs)("div", {
+             className: "GameAchievementsPanelList",
+             children: [(LI ? hI : hI.slice(0, NI)).map((II => (0, KI.jsx)(nI, {
+               view: II,
+               context: FI
+             }, II.key))), LI && ZI.length > 0 && (0, KI.jsx)(CI, {
+               secrets: ZI
+             })]
+           }), AI && (0, KI.jsx)(kI.V, {
+             className: "GameAchievementsPanelMore SmallTextLight",
+             onClick: () => {
+               XI(!LI)
```

#### 10. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4536-L5087` → after: `L254-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L254-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/301.js#L254-L255) · [Before (L4536-L5087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/301.js#L4536-L5087)

```diff
-             timescale: uD,
-             samples: [],
-             sampleQueue: [],
-             timestampProcessingQueue: [],
-             timeToSampleTable: [],
-             compositionTimeOffsetTable: [],
-             lastTimescaleUnits: null,
-             lastSample: null,
-             startTimestampOffset: null,
-             finalizedChunks: [],
-             currentChunk: null,
-             compactlyCodedChunkTable: [],
-             closed: !1,
-             avgBitrate: DD.source._nominalBitrate ?? DD.metadata.averageBitrate ?? 0,
-             maxBitrate: DD.source._nominalBitrate ?? DD.metadata.bitrate ?? 0
-           };
- ... (536 more removed lines; see GitHub link above)
+             children: LI ? EI("achievements:showLess") : EI("achievements:showAll", {
+               count: qI.length.toLocaleString(gI.code)
```

#### 11. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L5089-L5769` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/301.js#L257) · [Before (L5089-L5769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/301.js#L5089-L5769)

```diff
-           } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(FD);
-           if (this.formatOptions.onMoov) {
-             const {
-               data: DD,
-               start: JD
-             } = this.writer.stopTrackingWrites();
-             this.formatOptions.onMoov(DD, JD)
-           }
-         }
-         var JD;
-         DD()
-       }
-     }
-     class hF {
-       constructor(DD) {
-         this.value = DD
- ... (665 more removed lines; see GitHub link above)
+           })]
```

#### 12. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L5771-L6611` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/301.js#L259) · [Before (L5771-L6611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/301.js#L5771-L6611)

```diff
-       }
-       getVideoTrackData(DD, JD, FD) {
-         const kD = this.trackDatas.find((JD => JD.track === DD));
-         if (kD) return kD;
-         (0, sD.Y)(FD, DD.source._codec), (0, dD.N)(FD), (0, dD.N)(FD.decoderConfig), (0, dD.N)(void 0 !== FD.decoderConfig.codedWidth), (0, dD.N)(void 0 !== FD.decoderConfig.codedHeight);
-         const UD = FD.decoderConfig.displayAspectWidth,
-           xD = FD.decoderConfig.displayAspectHeight,
-           uD = void 0 === UD || void 0 === xD ? null : (0, dD.Zc)({
-             num: UD,
-             den: xD
-           }),
-           pD = {
-             track: DD,
-             type: "video",
-             info: {
-               width: FD.decoderConfig.codedWidth,
- ... (825 more removed lines; see GitHub link above)
+       })
```

#### 13. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L6614-L8242` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/301.js#L262) · [Before (L6614-L8242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/301.js#L6614-L8242)

```diff
-   42714: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => UD,
-       h: () => sD
-     });
-     var kD = FD(42635);
-     const sD = new Uint8Array(0);
-     class UD {
-       constructor(DD, JD, FD, kD) {
-         let UD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
-           xD = arguments.length > 5 ? arguments[5] : void 0,
-           dD = arguments.length > 6 ? arguments[6] : void 0;
-         if (this.data = DD, this.type = JD, this.timestamp = FD, this.duration = kD, this.sequenceNumber = UD, DD === sD && void 0 === xD) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
-         if (void 0 === xD && (xD = DD.byteLength), !(DD instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
-         if ("key" !== JD && "delta" !== JD) throw new TypeError('type must be either "key" or "delta".');
-         if (!Number.isFinite(FD)) throw new TypeError("timestamp must be a number.");
- ... (1613 more removed lines; see GitHub link above)
+   39331: (II, JI, iI) => {
```

#### 14. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L8246-L8304` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/301.js#L266) · [Before (L8246-L8304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/301.js#L8246-L8304)

```diff
-     const kD = "Mediabunny v1.61.3"
-   },
-   42691: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => sD
-     });
-     var kD = FD(42635);
-     class sD {
-       constructor(DD, JD) {
-         if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, DD._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
-         this.target = DD, DD._setMonotonicity(JD), DD._writerAcquired = !0
-       }
-       start() {
-         (0, kD.N)(!this.started), this.target._start(), this.started = !0
-       }
-       write(DD) {
- ... (43 more removed lines; see GitHub link above)
+     const pI = 10
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/302.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/302.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a)

#### 1. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/302.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/302.js#L4-L6)

```diff
-   45781: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       default: () => UD
+   39357: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => hI,
+       i: () => ZI,
+       l: () => qI
```

#### 2. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L8-L9` → after: `L10-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L10-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/302.js#L10-L311) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/302.js#L8-L9)

```diff
-     var kD = FD(41146),
-       sD = FD.n(kD);
+     var pI = iI(1427),
+       rI = iI.n(pI),
+       mI = iI(2135),
+       EI = iI(749),
+       gI = iI(4268),
+       wI = iI(1566),
+       MI = iI(2771),
+       uI = iI(2008),
+       xI = iI(2845),
+       kI = iI(3274),
+       eI = iI(3386),
+       PI = iI(4797),
+       DI = iI(4063),
+       LI = iI(4961),
+       XI = iI(5396),
+       HI = iI(1453);
+ ... (286 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L12` → after: `L314-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L314-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/302.js#L314-L517) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/302.js#L12)

```diff
-       return sD()('/*! For license information please see replayMoments.worker.03ecca4b.worker.js.LICENSE.txt */\n(()=>{var DD={13:(DD,JD,FD)=>{var kD=FD(15),sD=FD(28);DD.exports={Protocol:kD.Service,assemble:kD.assembleProtocol},sD.copyOwnProperties(kD,DD.exports)},15:(DD,JD,FD) … [truncated]
+       var II;
+       null === (II = dI) || void 0 === II || II.tearDownNotification()
+     }
+     const RI = {
+       held: "gift",
+       claimed: "check",
+       claimable: "gift",
+       needsHyper: "lock",
+       locked: "lock"
+     };
+ 
+     function QI(II) {
+       var JI;
+       let {
+         reward: iI,
+         rewardKey: rI,
+ ... (188 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L15-L24` → after: `L520-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L520-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/302.js#L520-L550) · [Before (L15-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/302.js#L15-L24)

```diff
-   41146: DD => {
-     DD.exports = function(DD, JD, FD, kD) {
-       var sD = self || window;
-       try {
-         try {
-           var UD;
-           try {
-             UD = new sD.Blob([DD])
-           } catch (pD) {
-             (UD = new(sD.BlobBuilder || sD.WebKitBlobBuilder || sD.MozBlobBuilder || sD.MSBlobBuilder)).append(DD), UD = UD.getBlob()
+   39341: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => gI,
+       h: () => EI
+     });
+     var pI = iI(2679),
+       rI = iI(2066);
+     const mI = new class {
+       constructor() {
+         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = []
+       }
+       save(II, JI) {
+         II !== this.userContext && this.sendHeld(), this.userContext = II;
+         for (const [pI, rI] of JI) this.pending.set(pI, rI);
+         if (null !== this.timer) return;
+         const iI = this.lastSentAt + 1100 - Date.now();
+ ... (15 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L26-L35` → after: `L552-L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L552-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/302.js#L552-L568) · [Before (L26-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/302.js#L26-L35)

```diff
-           var xD = sD.URL || sD.webkitURL,
-             dD = xD.createObjectURL(UD),
-             uD = new sD[JD](dD, FD);
-           return xD.revokeObjectURL(dD), uD
-         } catch (pD) {
-           return new sD[JD]("data:application/javascript,".concat(encodeURIComponent(DD)), FD)
-         }
-       } catch (pD) {
-         if (!kD) throw Error("Inline worker is not supported");
-         return new sD[JD](kD, FD)
+         }));
+         this.pending.clear(), this.lastSentAt = Date.now();
+         const iI = this.heldWaiters;
+         this.heldWaiters = [];
+         const pI = rI.e.updateCosmetics(II, JI).then((() => !0), (II => (console.error("Failed to update cosmetics", II), !1))),
+           mI = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
+         this.sendsInFlight++, this.inFlight = Promise.all([mI, pI]).then((II => {
+           let [JI, iI] = II;
+           return this.sendsInFlight--, JI && iI
+         })), this.inFlight.then((II => {
+           for (const JI of iI) JI(II)
+         }))
+       }
+       whenSaved() {
+         return null === this.timer ? this.inFlight : new Promise((II => {
+           this.heldWaiters.push(II)
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L38` → after: `L575-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L575-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/302.js#L575-L587) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/302.js#L38)

```diff
-   }
+ 
+     function gI(II, JI) {
+       for (const [iI, pI] of JI) II.setPlayerCosmetics(iI, pI);
+       if (null === pI.gameBridge.latest("connectedGame").websocketUrl) mI.save(II, JI);
+       else
+         for (const [iI, rI] of JI) pI.gameBridge.send("updateMyCosmetic", {
+           EI: iI,
+           gI: rI
+         })
+     }
+   },
+   39393: () => {},
+   39401: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/303.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/303.js` (57 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a)

#### 1. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L4)

```diff
-   66154: (DD, JD, FD) => {
+   56094: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L6-L7)

```diff
-       loadGlbAsset: () => CJ,
-       loadGlbTree: () => cJ
+       CharacterCustomisationUI: () => ZJ
```

#### 3. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L9-L11` → after: `L8-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L8-L131) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L9-L11)

```diff
-     var kD = FD(43318),
-       sD = FD(791),
-       UD = FD(1459);
+     var pI = iI(66),
+       rI = iI(4056),
+       mI = iI(6541),
+       EI = iI(6505),
+       gI = iI(1481),
+       wI = iI(1488),
+       MI = iI(1427),
+       uI = iI.n(MI),
+       xI = iI(813),
+       kI = iI(756),
+       eI = iI(749),
+       PI = iI(453),
+       DI = iI(1566),
+       LI = iI(3366),
+       XI = iI(2129),
+       HI = iI(4702),
+ ... (108 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L14-L22` → after: `L134-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L134-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L134-L145) · [Before (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L14-L22)

```diff
-       return (0, sD.isThroughDiscordProxy)() ? `https://${UD.e.discordDomain}/${DD.href}` : DD.href
-     }
-     const dD = {
-       scriptUrl: xD(new FD.U(FD(66158))),
-       wasmBinaryUrl: xD(new FD.U(FD(66163)))
-     };
-     var uD = FD(3297),
-       pD = FD(41146),
-       zD = FD.n(pD);
+       let {
+         wornOutfit: JI,
+         onApply: iI
+       } = II;
+       const {
+         t: rI
+       } = (0, DI.D)(), {
+         accountId: mI,
+         data: EI
+       } = (0, jI.h)(SI, !1), {
+         userContext: wI
+       } = (0, gI.b)();
```

#### 5. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L24-L25` → after: `L147-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L147-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L147-L226) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L24-L25)

```diff
-     function jD() {
-       return zD()('(()=>{class DD extends Error{}function JD(JD,FD){const kD=JD._malloc(FD);if(0===kD)throw new DD(`Draco: the decoder\'s heap refused ${FD} bytes`);return kD}function FD(FD,kD,sD,UD){let xD=null,dD=null,uD=null;try{xD=new FD.Decoder,dD=new FD.DecoderBuffer,dD.Ini … [truncated]
+       function MI(II) {
+         var iI;
+         (0, qI.c)(null !== (iI = SI.getState().data) && void 0 !== iI ? iI : [], JI, II) ? fI.k.showMessage({
+           translationKey: "homePage:outfitAlreadySaved"
+         }): SI.save(II, JI)
+       }
+       return (0, pI.useEffect)((() => {
+         SI.ensureLoaded()
+       }), []), null === EI || mI !== wI.whamm ? null : (0, dI.jsxs)("div", {
+         className: "CharCustomisationGroup SavedOutfits",
+         children: [(0, dI.jsx)("div", {
+           className: "CharCustomisationGroupLabel",
+           children: rI("homePage:myOutfits")
+         }), (0, dI.jsx)("div", {
+           className: "CharacterPresetsGrid SavedOutfitsGrid",
+           children: EI.map(((II, pI) => {
+ ... (64 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L27-L42` → after: `L228-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L228-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L228-L230) · [Before (L27-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L27-L42)

```diff
-     var tD = FD(105),
-       eD = FD(6623),
-       yD = FD(977);
-     const hD = 2;
-     const rD = 1e3;
-     let GD = null,
-       BD = null;
-     const LD = [],
-       SD = [];
-     let fD = 0;
-     const nD = {
-       decodes: 0,
-       workersStarted: 0,
-       mostWorkers: 0
-     };
-     let qD = null;
+     var OI = iI(468),
+       YI = iI(1866),
+       RI = iI(3274);
```

#### 7. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L45-L72` → after: `L233-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L233-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L233-L237) · [Before (L45-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L45-L72)

```diff
-       if (!GD) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
-       const {
-         scriptUrl: DD,
-         wasmBinaryUrl: JD
-       } = GD;
-       return BD ??= (0, uD.y)(JD), BD.catch((() => {
-         BD = null
-       })), nD.workersStarted++, Promise.all([BD, (0, yD.l)()]).then((JD => {
-         let [FD] = JD;
-         return new Promise(((JD, kD) => {
-           const sD = new jD;
-           sD.onerror = DD => {
-             sD.onmessage = null, sD.onerror = null, sD.terminate(), kD(new Error("Draco: the decode worker failed to start" + (DD.message ? `: ${DD.message}` : " (its script did not load)")))
-           }, sD.onmessage = DD => {
-             let {
-               data: FD
- ... (12 more removed lines; see GitHub link above)
+       (0, RI.j)({
+         mode: "self",
+         source: "characterCustomisation",
+         openItem: "superRank"
+       })
```

#### 8. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L76-L105` → after: `L241-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L241-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L241-L270) · [Before (L76-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L76-L105)

```diff
-       const JD = LD.indexOf(DD); - 1 !== JD && LD.splice(JD, 1);
-       const FD = SD.shift();
-       FD && ZD(FD)
-     }
- 
-     function CD(DD, JD) {
-       DD.busy = !0, DD.releaseTimer && (clearTimeout(DD.releaseTimer), DD.releaseTimer = null);
-       DD.worker.then((FD => {
-         const kD = fD++;
-         FD.onmessage = sD => {
-           let {
-             data: UD
-           } = sD;
-           if (("decoded" === UD.id || "decodeError" === UD.id) && UD.seq === kD) {
-             if (FD.onmessage = null, FD.onerror = null, "decoded" === UD.id) return nD.decodes++, JD.resolve({
-               indices: UD.indices,
- ... (14 more removed lines; see GitHub link above)
+       let {
+         EI: JI,
+         gI: iI,
+         missingRanks: pI,
+         playerRanks: rI,
+         canBuy: mI,
+         closePopup: EI
+       } = II;
+       const {
+         t: gI
+       } = (0, DI.D)(), wI = (0, yI.q)(Date.now()), MI = eI.p.find((II => rI.includes(II.rank))), uI = gI((void 0 === MI ? wI : (0, yI.n)(MI.id)).nameKey), {
+         title: xI,
+         subtitle: PI,
+         textOpts: LI,
+         soldRankUnlocks: XI
+       } = function(II, JI, iI, pI) {
+ ... (14 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L108-L112` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L273) · [Before (L108-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L108-L112)

```diff
-           id: "decode",
-           seq: kD,
-           data: JD.data,
-           attributeIds: JD.attributeIds,
-           expected: JD.expected
+           rank: kI.l[rI].chatTag[0].str
```

#### 10. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L114-L133` → after: `L275-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L275-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L275-L285) · [Before (L114-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L114-L133)

```diff
-         FD.postMessage(sD, [JD.data.buffer])
-       }), (FD => {
-         JD.reject(FD instanceof Error ? FD : new Error(String(FD))), cD(DD)
-       }))
-     }
- 
-     function ZD(DD) {
-       const JD = LD.find((DD => !DD.busy));
-       if (JD) CD(JD, DD);
-       else {
-         if (qD ??= (0, eD.g)() ? 1 : function(DD, JD) {
-             const FD = DD ? Math.max(1, Math.min(Math.floor(.5 * DD), 4)) : 1;
-             return JD ? Math.min(FD, hD) : FD
-           }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, tD.isMobile)()), LD.length < qD) {
-           const JD = {
-             worker: ID(),
- ... (4 more removed lines; see GitHub link above)
+         return {
+           title: "homePage:creatorCape",
+           subtitle: JI.some(kI.s) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
+           textOpts: {
+             title: mI,
+             subtitle: {
+               ...mI,
+               tierRank: pI
+             }
+           },
+           soldRankUnlocks: !1
```

#### 11. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L135-L146` → after: `L287-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L287-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L287-L311) · [Before (L135-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L135-L146)

```diff
-         SD.push(DD)
-       }
-     }
- 
-     function VD(DD, JD, FD) {
-       return new Promise(((kD, sD) => {
-         ZD({
-           data: new Int8Array(DD.buffer, DD.byteOffset, DD.byteLength).slice(),
-           attributeIds: JD,
-           expected: FD,
-           resolve: kD,
-           reject: sD
+       }(pI, rI, wI, uI), HI = mI && XI;
+       return (0, dI.jsx)(YI.f, {
+         className: "RankLockedCosmeticPopup",
+         title: xI,
+         subtitle: PI,
+         textOpts: LI,
+         confirm: HI ? {
+           text: "general:getItNow",
+           onClick: () => {
+             EI(), QI()
+           }
+         } : {
+           text: "general:ok",
+           onClick: EI
+         },
+         cancel: HI ? {
+ ... (9 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L148` → after: `L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L313) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L148)

```diff
-       }))
+       })
```

#### 13. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L150-L160` → after: `L315-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L315-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L315-L316) · [Before (L150-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L150-L160)

```diff
-     var bD = FD(45057),
-       TD = FD(45067),
-       iD = FD(39107),
-       mD = FD(39102);
-     const KD = {
-       index: -1,
-       magFilter: void 0,
-       minFilter: void 0,
-       wrapS: void 0,
-       wrapT: void 0
-     };
+     var lI = iI(39341),
+       vI = iI(4672);
```

#### 14. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L162-L339` → after: `L318-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L318-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L318-L320) · [Before (L162-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L162-L339)

```diff
-     function ED(DD) {
-       const JD = (0, mD.i)(DD.byteLength);
-       if (JD) throw new iD.n(JD);
-       const {
-         json: FD,
-         bin: kD
-       } = (0, iD.y)(DD), sD = (0, mD.h)(FD, kD);
-       if (sD) throw new iD.n(sD);
-       try {
-         return function(DD, JD) {
-           var FD, kD, sD, UD, xD, dD, uD, pD, zD, jD, tD, eD, yD, hD, rD;
-           const GD = new Map,
-             BD = FD => {
-               let kD = GD.get(FD);
-               if (!kD) {
-                 var sD;
- ... (162 more removed lines; see GitHub link above)
+     function zI(II, JI) {
+       const iI = (0, LI.k)(II, JI);
+       return void 0 === (null === iI || void 0 === iI ? void 0 : iI.colourGroup) ? null : `${iI.cosmeticPack}_${II}_${iI.colourGroup}`
```

#### 15. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L341-L359` → after: `L322-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L322-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L322-L329) · [Before (L341-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L341-L359)

```diff
-     async function YD(DD, JD) {
-       var FD, kD;
-       const sD = DD.draco;
-       if (!sD) throw new iD.k("not a Draco primitive");
-       let UD;
-       try {
-         UD = await JD(sD.bufferView.bytes, sD.attributeIds, sD.expected)
-       } catch (pD) {
-         throw new iD.k(`Draco decoding failed: ${pD instanceof Error?pD.message:String(pD)}`)
-       }
-       const {
-         vertices: xD,
-         indices: dD,
-         components: uD
-       } = sD.expected;
-       if (UD.totalVertices !== xD || (null !== (FD = null === (kD = UD.indices) || void 0 === kD ? void 0 : kD.length) && void 0 !== FD ? FD : 0) !== dD || UD.attributes.some((DD => DD.size !== uD[DD.kind] || DD.data.length !== xD * DD.size))) throw new iD.k("Draco decoding gave  … [truncated]
- ... (3 more removed lines; see GitHub link above)
+ 
+     function BI(II, JI) {
+       const iI = new Set,
+         pI = new Set,
+         rI = new Set;
+       for (const mI of Object.keys(LI.e[II])) {
+         const EI = zI(II, mI);
+         null !== EI && ((0, vI.A)(II, mI, JI) ? (pI.add(EI), (0, vI.F)((0, LI.k)(II, mI).cosmeticPack, JI) || rI.add(EI)) : iI.add(EI))
```

#### 16. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L365` → after: `L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L335) · [Before (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L365)

```diff
-     function ND(DD, JD) {
+     function IJ(II, JI, iI) {
```

#### 17. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L367-L368` → after: `L337-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L337-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L337-L340) · [Before (L367-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L367-L368)

```diff
-       const kD = null !== (FD = MD.get(DD)) && void 0 !== FD ? FD : JD(DD);
-       return MD.set(DD, kD), kD
+       const rI = (0, LI.k)(II, JI);
+       if (void 0 === (null === rI || void 0 === rI ? void 0 : rI.colourGroup)) return null;
+       const mI = null === (pI = CI.d[rI.cosmeticPack].colourGroups) || void 0 === pI ? void 0 : pI[rI.colourGroup];
+       return !0 !== (null === mI || void 0 === mI ? void 0 : mI.showSwatchSelector) || iI.has(zI(II, JI)) ? null : mI
```

#### 18. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L371-L376` → after: `L343-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L343-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L343-L344) · [Before (L371-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L371-L376)

```diff
-     function aD(DD) {
-       const JD = DD.bufferView,
-         FD = 5125 === DD.componentType ? Uint32Array : Uint16Array,
-         kD = JD.bytes.buffer,
-         sD = JD.bytes.byteOffset + (DD.byteOffset || 0);
-       return sD % FD.BYTES_PER_ELEMENT !== 0 ? new FD(kD.slice(sD, sD + DD.count * FD.BYTES_PER_ELEMENT), 0) : new FD(kD, sD, DD.count)
+     function JJ(II, JI, iI, pI) {
+       return !(0, vI.A)(II, JI, iI) || pI && null !== (0, vI.q)(II, JI, iI)
```

#### 19. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L379-L388` → after: `L347-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L347-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L347-L373) · [Before (L379-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L379-L388)

```diff
-     function RD(DD, JD) {
-       if (DD.min && DD.max) return [new Float64Array(DD.min), new Float64Array(DD.max)];
-       const FD = JD.find((DD => {
-           let {
-             kind: JD
-           } = DD;
-           return "position" === JD
-         })),
-         kD = FD ? (0, TD.i)(FD, DD.count) : new Float32Array(0);
-       return (0, TD.u)(kD.length / 3, ((DD, JD) => kD[3 * DD + JD]))
+     function iJ(II, JI, iI, pI) {
+       const rI = BI(II, JI),
+         mI = [],
+         EI = Object.keys(LI.e[II]).sort(((JI, iI) => {
+           var pI, rI, mI, EI;
+           return (null !== (pI = null === (rI = (0, LI.k)(II, JI)) || void 0 === rI ? void 0 : rI.clientIdx) && void 0 !== pI ? pI : 0) - (null !== (mI = null === (EI = (0, LI.k)(II, iI)) || void 0 === EI ? void 0 : EI.clientIdx) && void 0 !== mI ? mI : 0)
+         }));
+       for (const wI of EI) {
+         var gI;
+         if (!JJ(II, wI, JI, iI)) continue;
+         const EI = IJ(II, wI, rI),
+           MI = (0, LI.h)(wI);
+         if (null === EI || !MI) {
+           mI.push({
+             gI: wI,
+             hasColours: !1
+ ... (11 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L391-L429` → after: `L377-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L377-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L377-L382) · [Before (L391-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L391-L429)

```diff
-     function HD(DD) {
-       const JD = DD.attributes.map((DD => {
-           var JD, FD;
-           let {
-             kind: kD,
-             accessor: sD
-           } = DD;
-           const {
-             bufferView: UD,
-             numComponents: xD
-           } = sD;
-           if (!UD) {
-             return {
-               kind: kD,
-               data: ND(sD, (() => new Float32Array(xD * sD.count))),
-               offset: 0,
- ... (23 more removed lines; see GitHub link above)
+     function rJ(II, JI, iI) {
+       const rI = (0, pI.useRef)(null),
+         mI = (0, pI.useRef)(new Map),
+         EI = (0, pI.useRef)(null),
+         gI = (0, pI.useRef)(null),
+         [wI, MI] = (0, pI.useState)(new Set);
```

#### 21. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L431-L452` → after: `L384-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L384-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L384-L386) · [Before (L431-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L431-L452)

```diff
-     function gD(DD, JD) {
-       const FD = JD.attributes.map((DD => {
-         let {
-           kind: JD,
-           data: FD,
-           size: kD,
-           byteOffset: sD,
-           byteStride: UD,
-           normalized: xD
-         } = DD;
-         return {
-           kind: JD,
-           data: FD,
-           offset: sD,
-           stride: UD,
-           components: kD,
- ... (6 more removed lines; see GitHub link above)
+       function uI() {
+         null !== gI.current && (cancelAnimationFrame(gI.current), gI.current = null)
+       }
```

#### 22. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L454-L456` → after: `L388-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L388-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L388-L447) · [Before (L454-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L454-L456)

```diff
-     function vD(DD) {
-       const JD = DD.lastIndexOf("/");
-       return JD < 0 ? DD : DD.substring(JD + 1)
+       function xI(II, JI, iI) {
+         if (0 === iI) return void(gI.current = null);
+         const pI = rI.current,
+           mI = pI.scrollTop;
+         pI.scrollTop += II.getBoundingClientRect().top - pI.getBoundingClientRect().top;
+         const EI = pI.scrollTop === mI ? JI + 1 : 0;
+         gI.current = EI > 2 ? null : requestAnimationFrame((() => {
+           xI(II, EI, iI - 1)
+         }))
+       }
+       return (0, pI.useEffect)((() => {
+         if (pJ) return;
+         const II = new Map;
+         for (const [iI, pI] of mI.current) II.set(pI, iI);
+         const JI = new IntersectionObserver((JI => {
+           const iI = JI.filter((II => II.isIntersecting));
+ ... (44 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L460-L461` → after: `L454-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L454-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L454-L543) · [Before (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L460-L461)

```diff
-       const JD = DD.lastIndexOf("/");
-       return JD < 0 ? "" : DD.substring(0, JD + 1)
+       let {
+         emotes: JI,
+         equippedEmoteIds: iI,
+         ownedPacks: pI,
+         onUpdateLoadout: rI,
+         onEmoteSelected: mI,
+         onEquipPreviewSkin: EI
+       } = II;
+       const {
+         t: gI
+       } = (0, DI.D)(), wI = new Set(iI), MI = iI.length >= xI.l;
+       return (0, dI.jsxs)(dI.Fragment, {
+         children: [!1, (0, dI.jsxs)("div", {
+           className: "EmoteLoadoutSummary",
+           children: [(0, dI.jsx)("span", {
+             className: "EmoteLoadoutSummaryText SmallTextBold",
+ ... (74 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L465` → after: `L548-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L548-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L548-L591) · [Before (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L465)

```diff
-       return DD.name || `node${DD.index}`
+       var JI;
+       let {
+         EI: iI,
+         gI: pI,
+         colourGroup: rI,
+         onPickColour: mI
+       } = II;
+       const EI = null === (JI = (0, LI.h)(pI)) || void 0 === JI ? void 0 : JI[1].toString(),
+         gI = rI.colours.map(((II, JI) => ({
+           colour: II,
+           index: JI
+         }))).sort(((II, JI) => II.colour.order - JI.colour.order));
+       return (0, dI.jsxs)(MJ.d, {
+         level: 3,
+         size: "medium",
+         surface: "panel",
+ ... (28 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L467-L485` → after: `L593-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L593-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L593-L594) · [Before (L467-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L467-L485)

```diff
-     const OD = {
-         rotation: [0, 1, 0, 0],
-         scale: [1, 1, -1]
-       },
-       QD = {
-         9728: 12,
-         9729: 2,
-         9984: 9,
-         9985: 11,
-         9986: 10
-       },
-       XD = {
-         9728: 1,
-         9729: 7,
-         9984: 4,
-         9985: 5,
- ... (3 more removed lines; see GitHub link above)
+     var xJ = iI(47006),
+       kJ = iI(6857);
```

#### 26. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L488-L490` → after: `L597-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L597-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L597-L618) · [Before (L488-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L488-L490)

```diff
-       var JD, FD, kD, sD;
-       const UD = null !== (JD = DD.minFilter) && void 0 !== JD ? JD : 9987;
-       return 9729 === (null !== (FD = DD.magFilter) && void 0 !== FD ? FD : 9729) ? null !== (kD = QD[UD]) && void 0 !== kD ? kD : 3 : null !== (sD = XD[UD]) && void 0 !== sD ? sD : 4
+       let {
+         name: JI
+       } = II;
+       const {
+         t: iI
+       } = (0, DI.D)(), {
+         clientEscMenuOptions: pI
+       } = (0, cI.o)(["clientEscMenuOptions"]), rI = pI.ownCosmeticsInFirstPerson;
+       return (0, dI.jsxs)("label", {
+         className: "CharCustomisationFirstPersonToggle",
+         children: [iI("general:showInFirstPerson"), (0, dI.jsx)(kJ.b, {
+           checked: (0, xJ.h)(rI, JI),
+           onChange: II => {
+             cI.d.setClientEscMenuOptions({
+               ownCosmeticsInFirstPerson: {
+                 ...rI,
+ ... (6 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L493-L494` → after: `L623-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L623-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L623-L639) · [Before (L493-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L493-L494)

```diff
-       33071: 0,
-       33648: 2
+       skin: "homePage:getTriedOnSkin",
+       hat: "homePage:getTriedOnHat",
+       head: "homePage:getTriedOnHead",
+       eyebrows: "homePage:getTriedOnEyebrows",
+       eyes: "homePage:getTriedOnEyes",
+       back: "homePage:getTriedOnBack",
+       body: "homePage:getTriedOnBody",
+       legs: "homePage:getTriedOnLegs",
+       shoes: "homePage:getTriedOnShoes",
+       cape: "homePage:getTriedOnCape",
+       nameColour: "homePage:getTriedOnNameColour",
+       profileEffect: "homePage:getTriedOnProfileEffect",
+       emote: "homePage:getTriedOnEmote",
+       pet: "homePage:getTriedOnPet",
+       aura: "homePage:getTriedOnAura",
+       hands: "homePage:getTriedOnHands",
+ ... (1 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L498-L499` → after: `L643-L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L643-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L643-L662) · [Before (L498-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L498-L499)

```diff
-       var JD;
-       return null !== (JD = WD[null !== DD && void 0 !== DD ? DD : 10497]) && void 0 !== JD ? JD : 1
+       let {
+         get: {
+           kind: JI,
+           pack: iI
+         }
+       } = II;
+       const {
+         t: pI
+       } = (0, DI.D)();
+       return (0, dI.jsxs)(KI.O, {
+         className: "CharCustomisationGet",
+         onClick: () => {
+           (0, PJ.g)(iI, "triedOnGet")
+         },
+         children: [(0, dI.jsx)(VI.d, {
+           name: "store"
+ ... (4 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L503` → after: `L667-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L667-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L667-L673) · [Before (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L503)

```diff
-       return 9728 === DD.minFilter || 9729 === DD.minFilter
+       let {
+         locked: JI,
+         children: iI
+       } = II;
+       return JI ? (0, dI.jsx)(hJ, {
+         children: iI
+       }) : iI
```

#### 30. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L507-L516` → after: `L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L677) · [Before (L507-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L507-L516)

```diff
-       var JD, FD, kD;
-       const sD = Float64Array.from(null !== (JD = DD.scale) && void 0 !== JD ? JD : [1, 1, 1]);
-       return DD.hasCamera && (sD[0] = -1), {
-         translation: Float64Array.from(null !== (FD = DD.translation) && void 0 !== FD ? FD : [0, 0, 0]),
-         rotation: Float64Array.from(null !== (kD = DD.rotation) && void 0 !== kD ? kD : [0, 0, 0, 1]),
-         scale: sD
-       }
-     }
- 
-     function FJ(DD, JD) {
+       var JI;
```

#### 31. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L518-L520` → after: `L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L679) · [Before (L518-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L518-L520)

```diff
-         translation: FD,
-         rotation: kD,
-         scale: sD
+         children: iI
```

#### 32. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L522-L523` → after: `L681-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L681-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L681-L691) · [Before (L522-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L522-L523)

```diff
-       const UD = new Float32Array(16);
-       return (0, bD.e)(sD, 0, kD, 0, FD, 0, UD), JD && (0, bD.n)(UD, JD, 0, UD), UD
+       const {
+         t: pI
+       } = (0, DI.D)(), {
+         userContext: rI
+       } = (0, gI.b)(), mI = null !== (JI = rI.dailyDrop) && void 0 !== JI && JI.hidden ? pI("dailyDrop:lockedFromHidden") : pI("dailyDrop:lockedFrom");
+       return (0, dI.jsx)(gJ.g, {
+         tooltipInner: (0, dI.jsx)(dI.Fragment, {
+           children: mI
+         }),
+         children: iI
+       })
```

#### 33. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L525-L563` → after: `L693-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L693-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L693-L727) · [Before (L525-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L525-L563)

```diff
-     class kJ {
-       constructor(DD, JD, FD, kD) {
-         this.model = DD, this.decode = JD, this.fileInfo = FD, this.uniqueRootUrl = kD, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
-         const sD = new Set,
-           UD = (JD, FD) => {
-             const kD = DD.nodes[JD];
-             if (this.parents.has(kD)) throw new iD.k(`/nodes/${JD}: Invalid recursive node hierarchy`);
-             this.parents.set(kD, FD);
-             const xD = null === kD.mesh ? [] : DD.meshes[kD.mesh].primitives,
-               dD = xD.map((DD => {
-                 const JD = xD.length > 1;
-                 return {
-                   name: JD ? `${lD(kD)}_primitive${DD.index}` : lD(kD),
-                   node: kD,
-                   primitive: DD,
-                   part: JD,
- ... (23 more removed lines; see GitHub link above)
+     const ZJ = (0, pI.memo)((function(II) {
+       var JI, iI;
+       let {
+         sections: MI,
+         jump: jI,
+         onSectionShown: oI
+       } = II;
+       const {
+         t: fI
+       } = (0, DI.D)(), {
+         userContext: sI,
+         isUserContextUpdating: tI
+       } = (0, gI.b)(), SI = (0, rI.b)(), {
+         gameState: YI
+       } = (0, cI.o)(["gameState"]), [RI, JJ] = (0, pI.useState)({}), pJ = (0, pI.useRef)(RI);
+       pJ.current = RI;
+ ... (19 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L565` → after: `L729-L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L729-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L729-L730) · [Before (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L565)

```diff
-       parentOf(DD) {
+ 
+       function bJ(II, JI, iI) {
```

#### 35. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L567-L580` → after: `L732-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L732-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L732-L743) · [Before (L567-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L567-L580)

```diff
-         return null !== (JD = this.parents.get(DD)) && void 0 !== JD ? JD : null
-       }
-       meshesUnder(DD) {
-         const JD = this.model.nodes.filter((DD => this.uses.has(DD)));
-         for (const kD of JD) {
-           const JD = this.uses.get(kD),
-             FD = JD.find((JD => JD.name === DD));
-           if (FD) return 1 === JD.length ? this.subtree(kD) : this.own.get(kD).includes(FD) ? [FD] : []
-         }
-         const FD = JD.find((JD => 1 !== this.uses.get(JD).length && lD(JD) === DD));
-         return FD ? this.subtree(FD) : null
-       }
-       subtree(DD) {
-         return [...this.own.get(DD), ...DD.children.flatMap((DD => this.subtree(this.model.nodes[DD])))]
+         DJ.current = {
+           ...DJ.current,
+           [II]: JI
+         }, SI(), iI && (0, lI.d)(sI, [
+           [II, JI]
+         ]);
+         const rI = (0, LI.h)(JI),
+           mI = zI(II, JI);
+         rI && null !== mI && EJ((II => ({
+           ...II,
+           [mI]: parseInt(rI[1])
+         }))), null !== (pI = hJ.current) && void 0 !== pI && pI.isReady() && hJ.current.updateCosmetic(II, JI)
```

#### 36. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L582-L603` → after: `L745-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L745-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L745-L752) · [Before (L582-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L582-L603)

```diff
-       worldMatrix(DD, JD, FD) {
-         let kD = FJ(JJ(JD ? OD : {}), null);
-         const sD = [];
-         for (let xD = DD.part ? DD.node : this.parentOf(DD.node); xD; xD = this.parentOf(xD)) sD.unshift(xD);
-         for (const xD of sD) kD = FJ(JJ(xD), kD);
-         const UD = JJ(DD.part ? {} : DD.node);
-         return void 0 !== FD && UD.scale.fill(FD), FJ(UD, kD)
-       }
-       floats(DD) {
-         const {
-           vertexAttributes: JD,
-           vertexCount: FD
-         } = DD.geometry;
-         return new Map(JD.map((DD => [DD.kind, (0, TD.i)(DD, FD)])))
-       }
-       imageUrl(DD) {
- ... (6 more removed lines; see GitHub link above)
+ 
+       function WJ(II) {
+         JJ((JI => {
+           const iI = {
+             ...JI
+           };
+           return delete iI[II], iI
+         }))
```

#### 37. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L605-L649` → after: `L754-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L754-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L754-L765) · [Before (L605-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L605-L649)

```diff
-       textureDesc(DD, JD) {
-         var FD;
-         let {
-           texture: kD,
-           transform: sD
-         } = DD;
-         const {
-           sampler: UD,
-           image: xD
-         } = this.model.textures[kD], {
-           bufferView: dD,
-           mimeType: uD,
-           name: pD
-         } = this.model.images[xD], zD = sD && {
-           ...sD.offset ? {
-             uOffset: sD.offset[0],
- ... (29 more removed lines; see GitHub link above)
+ 
+       function GJ(II) {
+         Object.keys(RI).length > 0 && JJ({});
+         const JI = (0, vI.n)(II, DJ.current, jJ, fJ);
+         for (const [iI, pI] of JI) bJ(iI, pI, !1);
+         JI.length > 0 && (0, lI.d)(sI, JI)
+       }(0, ZI.e)("cosmeticsUpdated", (II => {
+         let JI = !1;
+         for (const {
+             local: iI,
+             EI: pI,
+             gI: rI
```

#### 38. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L652-L730` → after: `L771-L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L771-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L771-L772) · [Before (L652-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L652-L730)

```diff
-       }
-     }
-     async function sJ(DD, JD, FD, kD, sD, UD) {
-       let xD = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
-       const dD = function(DD, JD, FD) {
-           return "string" !== typeof JD ? {
-             url: "",
-             rootUrl: DD,
-             name: FD()
-           } : JD ? JD.startsWith("data:") ? {
-             url: JD,
-             rootUrl: DD,
-             name: ""
-           } : DD ? {
-             url: DD + JD,
-             rootUrl: DD,
- ... (63 more removed lines; see GitHub link above)
+         JI && (LJ.current = !0)
+       })), (0, pI.useEffect)((() => {
```

#### 39. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L732-L733` → after: `L774-L775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L774-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L774-L775) · [Before (L732-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L732-L733)

```diff
-           const xD = DD.bufferView;
-           UD = xD ? this.viewBuffer(xD).then((DD => this.layoutVertexBuffer(DD, JD))) : Promise.resolve(kD).then((DD => new((0, UJ.e)().VertexBuffer)(this.OF.vG(), DD, FD, !1))), this.vertexBuffers.set(sD, UD)
+           for (const [II, JI] of Object.entries(sI.getPlayerCosmetics())) bJ(II, JI, !1);
+           SI()
```

#### 40. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L735-L737` → after: `L777-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L777-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L777-L813) · [Before (L735-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L735-L737)

```diff
-         return UD
-       }
-       layoutVertexBuffer(DD, JD) {
+       }), [tI]), (0, pI.useEffect)((() => () => {
+         VJ()
+       }), []);
+       const jJ = sI.getOwnedCosmeticPacks(),
+         oJ = (0, HJ.d)(sI.dailyDrop, jJ),
+         fJ = (II, JI) => (0, HJ.e)(oJ, II, JI),
+         sJ = (0, bI.usePurchasesAllowed)(),
+         tJ = (0, pI.useMemo)((() => {
+           const II = new Map;
+           for (const JI of MI) "characters" !== JI && II.set(JI, iJ(JI, jJ, sJ, mJ));
+           return II
+         }), [MI, jJ, sJ, mJ]),
+         SJ = sI.getPlayerRanks(),
+         TJ = sI === wI.NULL_USER_CONTEXT ? "" : sI.getPlayerName(),
+         dJ = null !== (JI = null !== (iI = RI.nameColour) && void 0 !== iI ? iI : sI.getPlayerCosmetics().nameColour) && void 0 !== JI ? JI : kI.e,
+         aJ = (0, pI.useMemo)((() => ({
+ ... (21 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L739-L744` → after: `L815-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L815-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L815-L816) · [Before (L739-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L739-L744)

```diff
-           kind: FD,
-           offset: kD,
-           stride: sD,
-           components: UD,
-           glType: xD,
-           isNormalized: dD
+           EI: iI,
+           gI: pI
```

#### 42. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L746-L747` → after: `L818-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L818-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L818-L829) · [Before (L746-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L746-L747)

```diff
-         const uD = this.OF.vG();
-         return new((0, UJ.e)().VertexBuffer)(uD, DD, FD, !1, void 0, sD, void 0, kD, UD, xD, dD, !0, void 0, !0)
+         const rI = `${iI}_${(0,LI.h)(pI)[0]}_${JI}`;
+         EJ((II => ({
+           ...II,
+           [zI(iI, pI)]: JI
+         }))), MJ({
+           kind: "piece",
+           EI: iI,
+           gI: rI
+         }), ((II, JI) => (0, vI.A)(II, JI, jJ) || fJ(II, JI))(iI, rI) ? JJ((II => ({
+           ...II,
+           [iI]: rI
+         }))) : (RI[iI] && WJ(iI), bJ(iI, rI, !0))
```

#### 43. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L749-L763` → after: `L831-L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L831-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L831-L845) · [Before (L749-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L749-L763)

```diff
-       load(DD, JD, FD) {
-         const kD = (0, xJ.f)(FD),
-           sD = DD => {
-             kD || (FD._delayInfo = FD._delayInfo || [], -1 === FD._delayInfo.indexOf(DD) && FD._delayInfo.push(DD))
-           },
-           UD = JD.draco;
-         if (UD) {
-           for (const DD in UD.attributeIds) sD(DD);
-           let xD = this.dracoGeometry.get(UD.bufferView.index);
-           return xD || (xD = this.viewBytes(UD.bufferView).then((async () => {
-             let sD;
-             try {
-               sD = await YD(JD, this.decode)
-             } catch (uD) {
-               throw new iD.k(`${DD}: ${uD instanceof Error?uD.message:String(uD)}`)
+ 
+       function BJ(II, JI) {
+         let iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         const pI = JI === DJ.current[II],
+           rI = RI[II] === JI,
+           mI = (0, vI.A)(II, JI, jJ),
+           EI = !mI && (0, HJ.e)(oJ, II, JI),
+           gI = mI || EI,
+           wI = gI || pI ? [] : function(II, JI, iI) {
+             if ("cape" === II) {
+               const {
+                 needsSuperRankPerks: II,
+                 rank: pI
+               } = kI.j[JI];
+               return [...II && !(0, eI.c)(iI) ? [eI.s.rank] : [], ...void 0 === pI || iI.includes(pI) ? [] : [pI]]
```

#### 44. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L765-L794` → after: `L847-L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L847-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L847-L912) · [Before (L765-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L765-L794)

```diff
-             const UD = gD(JD, sD);
-             if (kD) return UD;
-             const xD = uJ(JD.position),
-               dD = new((0, UJ.e)().MirroredGeometry)(FD.name, this.OF);
-             xD && (dD._boundingInfo = xD, dD.useBoundingInfoFromGeometry = !0), UD.indexData && dD.setIndices(UD.indexData);
-             for (const DD of UD.vertexAttributes) dD.setVerticesBuffer(this.layoutVertexBuffer(DD.data, DD), UD.vertexCount);
-             return dD.link(UD), dD
-           })), this.dracoGeometry.set(UD.bufferView.index, xD)), xD
-         }
-         const xD = [],
-           dD = HD(JD);
-         if (kD) return FD.isUnIndexed = !dD.indexData, FD.hasVertexAlpha = (0, dJ.d)(JD), Promise.resolve(dD);
-         const uD = new((0, UJ.e)().MirroredGeometry)(FD.name, this.OF),
-           {
-             indexData: pD
-           } = dD;
- ... (14 more removed lines; see GitHub link above)
+             return "nameColour" !== II || (0, OI.pd)(iI, JI) ? [] : [eI.s.rank]
+           }(II, JI, SJ),
+           MI = 0 === wI.length;
+         return (0, dI.jsx)(qJ, {
+           locked: EI,
+           children: (0, dI.jsxs)("div", {
+             "data-pad-focusable": !0,
+             className: uI()("CharCustomPartWrapper", {
+               SelectedCharCustomPartWrapper: pI && !rI,
+               TryingOnCharCustomPartWrapper: rI,
+               DisabledCharCustomPartWrapper: !MI,
+               CharCustomPartWrapperProfileEffect: "profileEffect" === II
+             }),
+             onClick: () => {
+               if (!MI) return iI = {
+                 EI: II,
+ ... (50 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L805-L815` → after: `L915-L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L915-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L915-L976) · [Before (L805-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L805-L815)

```diff
-     function LJ(DD, JD) {
-       DD.metadata = DD.metadata || {};
-       const FD = DD._internalMetadata = DD._internalMetadata || {},
-         kD = FD.OE = FD.OE || {};
-       (kD.pointers = kD.pointers || []).push(JD)
-     }
- 
-     function SJ(DD, JD) {
-       if (JD && Object.keys(JD).length > 0) {
-         const FD = DD.metadata = DD.metadata || {};
-         (FD.OE = FD.OE || {}).extras = JD
+       function Ii() {
+         return (0, dI.jsxs)(dI.Fragment, {
+           children: [!1, (0, dI.jsx)(aI, {
+             wornOutfit: (0, qI.k)(DJ.current),
+             onApply: II => {
+               GJ(II)
+             }
+           }), (0, dI.jsx)("div", {
+             className: "CharacterPresetsGrid",
+             children: OJ.map((II => {
+               let [JI, iI] = II;
+               const {
+                 cosmetics: pI
+               } = iI, rI = (0, XI.f)(iI), mI = (0, vI.B)(pI, jJ), EI = !mI && function(II, JI) {
+                 return Object.entries(JI).some((JI => {
+                   let [iI, pI] = JI;
+ ... (46 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L819-L875` → after: `L979-L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L979-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L979-L1029) · [Before (L819-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L819-L875)

```diff
-     function fJ(DD, JD) {
-       JD.position = DD.translation ? eJ.g.FromArray(DD.translation) : eJ.g.Zero(), JD.rotationQuaternion = DD.rotation ? eJ.e.FromArray(DD.rotation) : eJ.e.Identity(), JD.ij = DD.scale ? eJ.g.FromArray(DD.scale) : eJ.g.One()
-     }
-     class nJ {
-       constructor(DD, JD) {
-         if (this.OF = DD, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, JD) {
-           const JD = DD.vG(),
-             FD = DD.J9.add((() => {
-               this.dispose()
-             })),
-             kD = JD.IFD.add((() => {
-               for (const DD of [...this.geometries, ...this.meshes, ...this.textures]) DD._rebuild()
-             }));
-           this.release = () => {
-             DD.J9.remove(FD), JD.IFD.remove(kD)
-           }
- ... (41 more removed lines; see GitHub link above)
+       function Ji(II) {
+         return (0, dI.jsxs)(dI.Fragment, {
+           children: [("cape" === II || "nameColour" === II) && !(0, eI.c)(SJ) && (0, dI.jsxs)("div", {
+             className: "CharCustomisationBodyHeader",
+             children: [(0, dI.jsx)(yI.h, {}), fI((0, yI.q)(Date.now()).unlockWithKey), sJ && (0, dI.jsx)(KI.p, {
+               onClick: () => {
+                 QI()
+               },
+               children: fI("general:getItNow")
+             })]
+           }), "characters" === II && Ii(), "emote" === II && (0, dI.jsx)(wJ, {
+             emotes: tJ.get("emote"),
+             equippedEmoteIds: (0, vI.u)(DJ.current.emote, jJ, fJ),
+             ownedPacks: jJ,
+             onUpdateLoadout: II => {
+               const JI = (0, HI.m)(II);
+ ... (35 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L877-L904` → after: `L1031-L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1031-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L1031-L1121) · [Before (L877-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L877-L904)

```diff
-       async load() {
-         var DD;
-         this.asset.model.json.nodes && this.createRoot();
-         const JD = this.lite ? null : this.OF,
-           FD = null !== (DD = null === JD || void 0 === JD ? void 0 : JD.blockMaterialDirtyMechanism) && void 0 !== DD && DD;
-         let kD;
-         JD && (JD.blockMaterialDirtyMechanism = !0);
-         try {
-           kD = this.loadScene()
-         } finally {
-           null === JD || void 0 === JD || JD._forceBlockMaterialDirtyMechanism(FD)
-         }
-         await kD;
-         const {
-           root: sD,
-           tree: UD
- ... (12 more removed lines; see GitHub link above)
+       return (0, dI.jsx)("div", {
+         className: "CharCustomisationBody",
+         children: (0, dI.jsxs)("div", {
+           className: "CharCustomisationBodyInner",
+           children: [(0, dI.jsx)("div", {
+             ref: ZJ,
+             className: "CharCustomisPartSelectorWrapper",
+             ...KJ,
+             children: MI.map((II => {
+               const JI = (0, xJ.d)(II, DJ.current);
+               return (0, dI.jsxs)("section", {
+                 ref: cJ(II),
+                 className: uI()("CharCustomisationSection", {
+                   CharCustomisationSectionPending: !yJ(II)
+                 }),
+                 children: [(0, dI.jsxs)("h3", {
+ ... (75 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L906-L908` → after: `L1123-L1132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1123-L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L1123-L1132) · [Before (L906-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L906-L908)

```diff
-       createRoot() {
-         const DD = this.node("__root__", !0);
-         this.root = DD, DD.pI(!1), this.OF.useRightHandedSystem || fJ(OD, DD)
+       save(II, JI) {
+         II !== this.userContext && this.sendHeld(), this.userContext = II;
+         for (const [pI, rI] of JI) this.pending.set(pI, rI);
+         if (null !== this.timer) return;
+         const iI = this.lastSentAt + 1100 - Date.now();
+         iI <= 0 ? this.send(II) : (this.timer = setTimeout((() => {
+           this.sendHeld()
+         }), iI), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
+           "hidden" === document.visibilityState && this.sendHeld()
+         }))))
```

#### 49. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L910-L915` → after: `L1134-L1135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1134-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L1134-L1135) · [Before (L910-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L910-L915)

```diff
-       loadScene() {
-         const DD = [];
-         for (const JD of this.asset.model.rootNodes) DD.push(this.loadNode(this.asset.model.nodes[JD], (DD => {
-           DD.parent = this.root
-         })));
-         return DD.push(Promise.resolve()), Promise.all(DD).then((() => {}))
+       sendHeld() {
+         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
```

#### 50. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L917-L944` → after: `L1137-L1142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1137-L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L1137-L1142) · [Before (L917-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L917-L944)

```diff
-       loadNode(DD, JD) {
-         const FD = `/nodes/${DD.index}`,
-           kD = [],
-           sD = sD => {
-             if (LJ(sD, FD), fJ(DD, sD), DD.hasCamera && !this.OF.useRightHandedSystem) {
-               const {
-                 ij: DD
-               } = sD;
-               DD.set(-1, DD.y, DD.z)
-             }
-             for (const JD of DD.children) kD.push(this.loadNode(this.asset.model.nodes[JD], (DD => {
-               DD.parent = sD
-             })));
-             (FD => {
-               SJ(FD, DD.extras), JD(FD)
-             })(sD)
- ... (12 more removed lines; see GitHub link above)
+       send(II) {
+         const JI = Array.from(this.pending, (II => {
+           let [JI, iI] = II;
+           return {
+             EI: JI,
+             gI: iI
```

#### 51. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L946` → after: `L1144-L1154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1144-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L1144-L1154) · [Before (L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L946)

```diff
-           return this.nodeObjects.get(DD.index)
+         }));
+         this.pending.clear(), this.lastSentAt = Date.now();
+         const iI = this.heldWaiters;
+         this.heldWaiters = [];
+         const pI = rI.e.updateCosmetics(II, JI).then((() => !0), (II => (console.error("Failed to update cosmetics", II), !1))),
+           mI = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
+         this.sendsInFlight++, this.inFlight = Promise.all([mI, pI]).then((II => {
+           let [JI, iI] = II;
+           return this.sendsInFlight--, JI && iI
+         })), this.inFlight.then((II => {
+           for (const JI of iI) JI(II)
```

#### 52. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L949-L1026` → after: `L1157-L1160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1157-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L1157-L1160) · [Before (L949-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L949-L1026)

```diff
-       loadMesh(DD, JD, FD, kD) {
-         const sD = [],
-           UD = lD(JD);
-         if (1 === FD.primitives.length) {
-           const kD = FD.primitives[0];
-           sD.push(this.loadPrimitive(`${DD}/primitives/${kD.index}`, UD, kD, (DD => {
-             this.nodeObjects.set(JD.index, DD), this.nodePrimitives.set(JD.index, [DD])
-           })))
-         } else {
-           const kD = this.node(UD, !1);
-           this.nodeObjects.set(JD.index, kD);
-           const xD = [];
-           this.nodePrimitives.set(JD.index, xD);
-           for (const JD of FD.primitives) sD.push(this.loadPrimitive(`${DD}/primitives/${JD.index}`, `${UD}_primitive${JD.index}`, JD, (DD => {
-             DD.parent = kD, xD.push(DD)
-           })))
- ... (62 more removed lines; see GitHub link above)
+       whenSaved() {
+         return null === this.timer ? this.inFlight : new Promise((II => {
+           this.heldWaiters.push(II)
+         }))
```

#### 53. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1028` → after: `L1162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L1162) · [Before (L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L1028)

```diff
-     }
+     };
```

#### 54. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1031-L1045` → after: `L1165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L1165) · [Before (L1031-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L1031-L1045)

```diff
-       tJ.e.dracoDecodes = nD.decodes, tJ.e.dracoWorkersStarted = nD.workersStarted, tJ.e.dracoMostWorkers = nD.mostWorkers
-     }
-     async function cJ(DD, JD, FD, sD, UD) {
-       try {
-         return await async function(DD, JD, FD, sD, UD, xD) {
-           var dD;
-           let uD;
-           const pD = null === (dD = (0, GJ.e)()) || void 0 === dD ? void 0 : dD.Kj,
-             zD = null !== pD && void 0 !== pD && pD.oV && JD === pD.pW() ? pD : null,
-             jD = UD && !zD;
-           return await sJ(DD, JD, FD, sD, kD.b, (DD => (uD = new nJ(JD, jD), new qJ(DD, JD, uD, jD, new zJ(JD, sD), xD, zD).load())), !UD), uD
-         }(DD, JD, FD, VD, sD, UD)
-       } finally {
-         IJ()
-       }
+       return mI.whenSaved()
```

#### 55. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1047-L1052` → after: `L1167-L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1167-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L1167-L1175) · [Before (L1047-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L1047-L1052)

```diff
-     async function CJ(DD, JD, FD, sD) {
-       try {
-         return await sJ(DD, JD, FD, VD, kD.b, (DD => sD(DD, new zJ(JD, VD))))
-       } finally {
-         IJ()
-       }
+ 
+     function gI(II, JI) {
+       for (const [iI, pI] of JI) II.setPlayerCosmetics(iI, pI);
+       if (null === pI.gameBridge.latest("connectedGame").websocketUrl) mI.save(II, JI);
+       else
+         for (const [iI, rI] of JI) pI.gameBridge.send("updateMyCosmetic", {
+           EI: iI,
+           gI: rI
+         })
```

#### 56. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1059-L1080` → after: `L1178-L1202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1178-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L1178-L1202) · [Before (L1059-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L1059-L1080)

```diff
-   41146: DD => {
-     DD.exports = function(DD, JD, FD, kD) {
-       var sD = self || window;
-       try {
-         try {
-           var UD;
-           try {
-             UD = new sD.Blob([DD])
-           } catch (pD) {
-             (UD = new(sD.BlobBuilder || sD.WebKitBlobBuilder || sD.MozBlobBuilder || sD.MSBlobBuilder)).append(DD), UD = UD.getBlob()
-           }
-           var xD = sD.URL || sD.webkitURL,
-             dD = xD.createObjectURL(UD),
-             uD = new sD[JD](dD, FD);
-           return xD.revokeObjectURL(dD), uD
-         } catch (pD) {
- ... (6 more removed lines; see GitHub link above)
+   45392: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => MI,
+       h: () => wI,
+       k: () => gI
+     });
+     var pI = iI(139);
+     const rI = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2]," … [truncated]
+     let mI = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brow … [truncated]
+       EI = rI;
+     new Map, new Map, new Map;
+ 
+     function gI(II) {
+       var JI;
+       return null !== (JI = (0, pI.b)(mI, II)) && void 0 !== JI ? JI : null
+     }
+ ... (9 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1083-L1087` → after: `L1205-L1220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1205-L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/303.js#L1205-L1220) · [Before (L1083-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/303.js#L1083-L1087)

```diff
-   66163: (DD, JD, FD) => {
-     DD.exports = FD.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
-   },
-   66158: (DD, JD, FD) => {
-     DD.exports = FD.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
+   47006: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => mI,
+       h: () => EI
+     });
+     var pI = iI(139),
+       rI = iI(45392);
+ 
+     function mI(II, JI) {
+       return "pet" === II || "aura" === II ? (0, rI.d)(JI, II) : null
+     }
+ 
+     function EI(II, JI) {
+       var iI, mI, EI;
+       return null !== (iI = null !== (mI = (0, pI.b)(II, JI)) && void 0 !== mI ? mI : null === (EI = (0, rI.h)(JI)) || void 0 === EI ? void 0 : EI.ownInFirstPerson) && void 0 !== iI && iI
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/304.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/304.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc)

#### 1. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/304.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/304.js#L4-L6)

```diff
-   66172: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       default: () => UD
+   39503: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => rI,
+       e: () => mI
```

#### 2. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L8-L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/304.js#L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/304.js#L8-L9)

```diff
-     var kD = FD(41146),
-       sD = FD.n(kD);
+     var pI = iI(6305);
```

#### 3. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L12` → after: `L12-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L12-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/304.js#L12-L27) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/304.js#L12)

```diff
-       return sD()('/*! For license information please see f5x29.procGen.worker.99801c2e.worker.js.LICENSE.txt */\n(()=>{var DD={37:DD=>{const JD="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,FD=()=>JD.now(),kD=DD=>DD===1/0||(DD=> … [truncated]
+       if ("undefined" === typeof BroadcastChannel) return null;
+       const II = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
+       try {
+         const JI = new BroadcastChannel(pI.l);
+         JI.postMessage({
+           stored: II
+         }), JI.close()
+       } catch {
+         return null
+       }
+       return II
+     }
+ 
+     function mI(II) {
+       const JI = "object" === typeof II && null !== II ? II.stored : null;
+       return "string" === typeof JI ? JI : null
```

#### 4. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L15-L18` → after: `L30-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L30-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/304.js#L30-L253) · [Before (L15-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/304.js#L15-L18)

```diff
-   41146: DD => {
-     DD.exports = function(DD, JD, FD, kD) {
-       var sD = self || window;
-       try {
+   39496: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => EI,
+       g: () => rI,
+       j: () => mI
+     });
+     var pI = iI(6305);
+     async function rI(II, JI, iI) {
+       let rI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
+       const mI = EI(await II.getItem(pI.f, JI));
+       if (null === mI || rI()) return null;
+       const gI = await II.getItem(pI.j, JI);
+       return rI() ? null : (await async function(II) {
+         await Promise.all([II.removeItem(pI.f), II.removeItem(pI.j)])
+       }(II).catch(iI), {
+         pack: mI,
+ ... (208 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L20` → after: `L255-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L255-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/304.js#L255-L409) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/304.js#L20)

```diff
-           var UD;
+           const II = await Promise.race([JI.packKey(wI), PI.passed]);
+           if (null !== II && this.onGamePack && this.state.gameSource === II) return void gI();
+           if (null !== II && II === this.skippedKey) return void(this.De || this.picks !== mI || this.usePlayerPack());
+           xI = null === II ? null : await Promise.race([DI(wI, II, JI), PI.passed])
+         } catch (HI) {
+           const II = !this.De && this.picks === mI && this.holdsOtherGamePack(wI);
+           this.host.warn(`the texture pack of ${wI} didn't load: ${II?"the player's own shows":"the pack in play stays"}`, HI), II && this.usePlayerPack(), gI(), eI = {
+             error: HI
+           }
+         } finally {
+           PI.clear()
+         }
+         if (null !== eI) return void(EI() || this.isUsingCustomGameTexturePack(wI) || !await this.retryAfterFailure(wI, eI.error) || EI() || await this.packForGame(II, JI, void 0, rI));
+         if (EI()) return void gI();
+         null !== xI && (0, MI.k)(xI.pack) && (this.host.warn(`the texture pack of ${wI} names files on other sites: the player's own shows`, null), xI = null);
+         const LI = null !== xI && null !== this.playerPack && (0, kI.c)(xI.pack, this.playerPack),
+ ... (139 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L22` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/304.js#L411) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/304.js#L22)

```diff
-             UD = new sD.Blob([DD])
+             II(this.state)
```

#### 7. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L24` → after: `L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/304.js#L413) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/304.js#L24)

```diff
-             (UD = new(sD.BlobBuilder || sD.WebKitBlobBuilder || sD.MozBlobBuilder || sD.MSBlobBuilder)).append(DD), UD = UD.getBlob()
+             this.host.warn("a texture pack listener threw", JI)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/305.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/305.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e)

#### 1. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L4` → after: `L4-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L4-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/305.js#L4-L96) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/305.js#L4)

```diff
-   41240: (DD, JD, FD) => {
+   39511: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       packDisplayName: () => DI,
+       packModelMessage: () => LI,
+       packModelSummary: () => HI,
+       refusedPackModels: () => XI
+     });
+     var pI = iI(6230),
+       rI = iI(6238);
+     const mI = "DRACO",
+       EI = 0,
+       gI = 1,
+       wI = 0,
+       MI = 1,
+       uI = 32768;
+ 
+ ... (77 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L6-L8` → after: `L98-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L98-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/305.js#L98-L153) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/305.js#L6-L8)

```diff
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(DD, JD).getContext("2d", FD);
-       const kD = document.createElement("canvas");
-       return kD.width = DD, kD.height = JD, kD.getContext("2d", FD)
+       var pI, rI;
+       if (null === (pI = null === (rI = II.extensionsUsed) || void 0 === rI ? void 0 : rI.includes("KHR_draco_mesh_compression")) || void 0 === pI || !pI) return null;
+       for (const DI of null !== (mI = II.meshes) && void 0 !== mI ? mI : []) {
+         var mI;
+         for (const pI of DI.primitives) {
+           var EI, gI, wI, MI, uI, kI;
+           const rI = null === (EI = pI.extensions) || void 0 === EI ? void 0 : EI.KHR_draco_mesh_compression;
+           if ("object" !== typeof rI || null === rI) continue;
+           const mI = null === (gI = II.bufferViews) || void 0 === gI ? void 0 : gI[rI.bufferView];
+           if (null === JI || void 0 === mI) return eI;
+           const DI = null !== (wI = mI.byteOffset) && void 0 !== wI ? wI : 0,
+             LI = xI(JI.subarray(DI, DI + mI.byteLength));
+           if (null === LI && !iI) continue;
+           const XI = null !== (MI = II.accessors) && void 0 !== MI ? MI : [],
+             HI = null === (uI = XI[pI.attributes.POSITION]) || void 0 === uI ? void 0 : uI.count,
+             qI = void 0 === pI.indices ? 0 : null === (kI = XI[pI.indices]) || void 0 === kI ? void 0 : kI.count;
+ ... (40 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L12-L971` → after: `L157-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L157-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/305.js#L157-L161) · [Before (L12-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/305.js#L12-L971)

```diff
-       return DD.getContext("2d", JD)
-     }
-     FD.d(JD, {
-       c: () => sD,
-       f: () => kD
-     })
-   },
-   41519: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => dD
-     });
-     const kD = 1 << 20,
-       sD = 1 << 21,
-       UD = 1024,
-       xD = 2048;
- 
- ... (944 more removed lines; see GitHub link above)
+       const iI = Object.keys(JI);
+       if (0 === iI.length) return null;
+       if (1 === iI.length) return LI(II, iI[0], JI[iI[0]]);
+       const pI = iI.map((II => `"${II}" ${JI[II]}`)).join("; ");
+       return `Texture pack "${II}": ${iI.length} models were not loaded (${pI}). The default models are used instead.`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/306.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/306.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2)

#### 1. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L4-L16` → after: `L5-L8304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L5-L8304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/306.js#L5-L8304) · [Before (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/306.js#L4-L16)

```diff
-   41180: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       ITEM_FILES_WITHOUT_SPRITE: () => dD,
-       ITEM_SPRITES: () => UD,
-       ITEM_SPRITES_WITHOUT_FILE: () => xD,
-       ITEM_SPRITE_RUNS: () => sD,
-       MAX_SPRITE_ITEM_ID: () => kD
-     });
-     const kD = 10404,
-       sD = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
-       UD = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
-       xD = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
-       dD = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
+   42842: (II, JI, iI) => {
+     function pI() {
+       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
+     }
+ 
+     function rI(II) {
+       return II instanceof Uint8Array && (!pI() || !Buffer.isBuffer(II))
+     }
+ 
+     function mI(II) {
+       return II instanceof ArrayBuffer
+     }
+ 
+     function EI(II) {
+       return !!pI() && Buffer.isBuffer(II)
+     }
+ ... (8284 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/307.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/307.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a)

#### 1. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/307.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/307.js#L4)

```diff
-   41224: (DD, JD, FD) => {
+   46250: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/307.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/307.js#L6)

```diff
-       rasterNametag: () => xD
+       default: () => mI
```

#### 3. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L8-L56` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/307.js#L8-L9) · [Before (L8-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/307.js#L8-L56)

```diff
-     var kD = FD(41229),
-       sD = FD(41231),
-       UD = FD(41337);
-     async function xD(DD) {
-       var JD;
-       await UD.k.load();
-       const FD = {
-           name: DD.name,
-           info: null,
-           colour: null !== (JD = DD.nameColour) && void 0 !== JD ? JD : "default",
-           ranks: DD.ranks,
-           effects: [],
-           health: null,
-           Dp: null,
-           hideNameSeed: null,
-           player: !DD.isYou && void 0 === DD.relation
- ... (33 more removed lines; see GitHub link above)
+     var pI = iI(41562),
+       rI = iI.n(pI);
```

#### 4. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L58-L75` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/307.js#L11-L12) · [Before (L58-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/307.js#L58-L75)

```diff
-     function yD(DD, JD) {
-       let {
-         canvas: FD,
-         x: kD,
-         width: sD
-       } = DD;
-       if (0 === sD || 0 === FD.height) return null;
-       if (eD ??= document.createElement("canvas").getContext("2d", {
-           willReadFrequently: !0
-         }), null === eD) return null;
-       const UD = eD.canvas;
-       UD.height = Math.min(FD.height, JD), UD.width = Math.max(1, Math.round(sD * UD.height / FD.height));
-       const xD = eD;
-       return xD.imageSmoothingQuality = "high", xD.drawImage(FD, kD, 0, sD, FD.height, 0, 0, UD.width, UD.height), {
-         cols: UD.width,
-         rows: UD.height,
- ... (2 more removed lines; see GitHub link above)
+     function mI() {
+       return rI()('/*! For license information please see replayMoments.worker.d15934f3.worker.js.LICENSE.txt */\n(()=>{var II={10:(II,JI,iI)=>{var pI=iI(17),rI=iI(37);II.exports={Protocol:pI.Service,assemble:pI.assembleProtocol},rI.copyOwnProperties(pI,II.exports)},17:(II,JI,iI) … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L77-L187` → after: `L14-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L14-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/307.js#L14-L19) · [Before (L77-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/307.js#L77-L187)

```diff
-     var hD = FD(757),
-       rD = FD(4429);
-     const GD = 30,
-       BD = 1e4;
-     var LD = FD(41224),
-       SD = FD(41394);
-     const fD = !1,
-       nD = {
-         minGapMs: 250,
-         now: () => performance.now(),
-         skip: UD.B
-       },
-       qD = xD.d * uD.e / uD.d;
- 
-     function ID(DD, JD, FD, uD) {
-       const eD = sD.j.openCharacter(DD, "player");
- ... (95 more removed lines; see GitHub link above)
+   },
+   41562: II => {
+     II.exports = function(II, JI, iI, pI) {
+       var rI = self || window;
+       try {
+         try {
```

#### 6. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L189` → after: `L21-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L21-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/307.js#L21-L31) · [Before (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/307.js#L189)

```diff
-           LD = !0, null === (DD = CD) || void 0 === DD || DD(), eD.close()
+           try {
+             mI = new rI.Blob([II])
+           } catch (MI) {
+             (mI = new(rI.BlobBuilder || rI.WebKitBlobBuilder || rI.MozBlobBuilder || rI.MSBlobBuilder)).append(II), mI = mI.getBlob()
+           }
+           var EI = rI.URL || rI.webkitURL,
+             gI = EI.createObjectURL(mI),
+             wI = new rI[JI](gI, iI);
+           return EI.revokeObjectURL(gI), wI
+         } catch (MI) {
+           return new rI[JI]("data:application/javascript,".concat(encodeURIComponent(II)), iI)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/308.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/308.js` (60 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e)

#### 1. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4-L7` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L4-L7) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L4-L7)

```diff
-   44098: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => xD,
-       e: () => UD
+   66641: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       loadGlbAsset: () => CJ,
+       loadGlbTree: () => nJ
```

#### 2. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L9-L10` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L9-L11) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L9-L10)

```diff
-     var kD = FD(3047),
-       sD = FD(734);
+     var pI = iI(43657),
+       rI = iI(870),
+       mI = iI(1576);
```

#### 3. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L12-L13` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L13-L14) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L12-L13)

```diff
-     function UD(DD, JD) {
-       return null !== DD.gameSource && (0, kD.o)(JD, DD.gameSource)
+     function EI(II) {
+       return (0, rI.isThroughDiscordProxy)() ? `https://${mI.b.discordDomain}/${II.href}` : II.href
```

#### 4. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L16-L41` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L24-L25) · [Before (L16-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L16-L41)

```diff
-     function xD(DD, JD) {
-       if (null === DD.gameSource || "" === DD.gameSource || null === JD) return !0;
-       const FD = (0, sD.n)(JD) ? (0, sD.y)(JD) : null;
-       return null !== FD && UD(DD, FD)
-     }
-   },
-   44063: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => dD
-     });
-     var kD = FD(715),
-       sD = FD(44068),
-       UD = FD(41602);
-     async function xD(DD) {
-       const JD = await (0, sD.g)({
-         Helmet: FD(44070),
- ... (10 more removed lines; see GitHub link above)
+     function xI() {
+       return uI()('(()=>{class II extends Error{}function JI(JI,iI){const pI=JI._malloc(iI);if(0===pI)throw new II(`Draco: the decoder\'s heap refused ${iI} bytes`);return pI}function iI(iI,pI,rI,mI){let EI=null,gI=null,wI=null;try{EI=new iI.Decoder,gI=new iI.DecoderBuffer,gI.Ini … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L43-L51` → after: `L27-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L27-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L27-L70) · [Before (L43-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L43-L51)

```diff
-     const dD = new class {
-       constructor() {
-         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xD,
-           JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sD.n;
-         this.decode = DD, this.register = JD, this.decoded = new Map
-       }
-       warm() {
-         for (let DD = 0; DD < kD.b.length; DD++) this.part(DD).catch((JD => {
-           console.warn(`The grayscale armour ${kD.b[DD]} image didn't decode ahead of use`, JD)
+     var kI = iI(114),
+       eI = iI(6911),
+       PI = iI(1029);
+     const DI = 2;
+     const LI = 1e3;
+     let XI = null,
+       HI = null;
+     const qI = [],
+       hI = [];
+     let ZI = 0;
+     const KI = {
+       decodes: 0,
+       workersStarted: 0,
+       mostWorkers: 0
+     };
+     let yI = null;
+ ... (28 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L53-L92` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L72) · [Before (L53-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L53-L92)

```diff
-       }
-       async load(DD, JD) {
-         const {
-           width: FD,
-           height: UD,
-           pixels: xD
-         } = await this.part(DD), dD = new ImageData(function(DD, JD) {
-           const FD = new Uint8ClampedArray(DD.length);
-           for (let kD = 0; kD < DD.length; kD += 4) FD[kD] = Math.round(DD[kD] * JD[0] / 255), FD[kD + 1] = Math.round(DD[kD + 1] * JD[1] / 255), FD[kD + 2] = Math.round(DD[kD + 2] * JD[2] / 255), FD[kD + 3] = DD[kD + 3];
-           return FD
-         }(xD, function(DD) {
-           return [DD >>> 16 & 255, DD >>> 8 & 255, 255 & DD]
-         }(JD)), FD, UD);
-         let uD;
-         try {
-           uD = await createImageBitmap(dD, {
- ... (24 more removed lines; see GitHub link above)
+       }))
```

#### 7. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L163-L178` → after: `L76-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L76-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L76-L78) · [Before (L163-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L163-L178)

```diff
-       const JD = (0, kD.o)();
-       JD.catch((() => {}));
-       let sD = null;
-       return {
-         glbUrl: DD,
-         lifeformAtlasUrl: async DD => (await JD).lifeformAtlasUrl(DD),
-         armourAtlasUrl: async () => (await FD.e(10).then((() => FD(39111)))).armourAtlasUrl,
-         capeUrl: async DD => (await JD).capeUrl(DD),
-         attachmentImageUrl: async DD => (await JD).attachmentImageUrl(DD),
-         blockImageUrl: async DD => (await JD).blockImageUrl(DD),
-         groupAtlasUrl: async DD => (await JD).groupAtlasUrl(DD),
-         particleTextureUrl: async DD => (await JD).particleTextureUrl(DD),
-         particleItemUrl: async DD => (sD ??= FD.e(52).then((() => FD(56555))).catch((DD => {
-           throw sD = null, DD
-         })), (await sD).particleItemUrl(DD))
-       }
+       const JI = qI.indexOf(II); - 1 !== JI && qI.splice(JI, 1);
+       const iI = hI.shift();
+       iI && FI(iI)
```

#### 8. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L180-L255` → after: `L80-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L80-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L80-L102) · [Before (L180-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L180-L255)

```diff
-     class GD {
-       constructor(DD, JD) {
-         var FD, dD, uD, pD, zD;
-         let jD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         this.sources = DD, this.onFailure = JD, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.grey … [truncated]
-         const tD = null !== (FD = jD.pace) && void 0 !== FD ? FD : sD.f,
-           eD = null !== (dD = jD.load) && void 0 !== dD ? dD : (DD, JD, FD) => (0, xD.j)(this, DD, jD.fetchImage, JD, FD);
-         this.load = (DD, JD, FD) => tD((() => eD(DD, JD, FD))), this.release = null !== (uD = jD.release) && void 0 !== uD ? uD : DD => {
-           (0, xD.r)(this, DD)
-         }, this.fetchFile = null !== (pD = jD.fetchFile) && void 0 !== pD ? pD : DD => (0, kD.i)(DD), this.greyscaleArmour = null !== (zD = jD.greyscaleArmour) && void 0 !== zD ? zD : UD.e
-       }
-       get waiting() {
-         return this.ready.length
-       }
-       get inFlight() {
-         return this.loading.size
- ... (60 more removed lines; see GitHub link above)
+ 
+     function CI(II, JI) {
+       II.busy = !0, II.releaseTimer && (clearTimeout(II.releaseTimer), II.releaseTimer = null);
+       II.worker.then((iI => {
+         const pI = ZI++;
+         iI.onmessage = rI => {
+           let {
+             data: mI
+           } = rI;
+           if (("decoded" === mI.id || "decodeError" === mI.id) && mI.seq === pI) {
+             if (iI.onmessage = null, iI.onerror = null, "decoded" === mI.id) return KI.decodes++, JI.resolve({
+               indices: mI.indices,
+               attributes: mI.attributes,
+               totalVertices: mI.totalVertices
+             }), void(() => {
+               const JI = hI.shift();
+ ... (7 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L257-L265` → after: `L104-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L104-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L104-L106) · [Before (L257-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L257-L265)

```diff
-       }
-       dispose() {
-         this.ue = !0, this.loading.clear(), this.ready.length = 0;
-         for (const DD of this.answered.keys()) this.release(DD);
-         this.answered.clear()
-       }
-       want(DD) {
-         const JD = BD(DD);
-         if (this.loading.has(JD)) return;
+         }, iI.onerror = pI => {
+           iI.onmessage = null, iI.onerror = null, iI.terminate(), JI.reject(new Error(`Draco: the decode worker failed: ${pI.message}`)), nI(II)
+         };
```

#### 10. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L267` → after: `L108-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L108-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L108-L112) · [Before (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L267)

```diff
-           key: DD
+           id: "decode",
+           seq: pI,
+           data: JI.data,
+           attributeIds: JI.attributeIds,
+           expected: JI.expected
```

#### 11. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L269-L337` → after: `L114-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L114-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L114-L117) · [Before (L269-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L269-L337)

```diff
-         this.loading.set(JD, FD), this.loadKey(DD).then((kD => {
-           this.ue || this.loading.get(JD) !== FD ? this.release(kD.id) : (this.loading.delete(JD), this.answered.set(kD.id, DD), this.ready.push({
-             record: SD(DD, eD, kD),
-             key: DD,
-             id: kD.id
-           }))
-         }), (kD => {
-           if (this.ue || this.loading.get(JD) !== FD) return;
-           this.loading.delete(JD), this.onFailure({
-             key: DD,
-             error: kD
-           });
-           const sD = kD instanceof xD.b && "decode" === kD.stage ? yD : hD;
-           this.ready.push({
-             record: SD(DD, sD, null),
-             key: DD,
- ... (53 more removed lines; see GitHub link above)
+         iI.postMessage(rI, [JI.data.buffer])
+       }), (iI => {
+         JI.reject(iI instanceof Error ? iI : new Error(String(iI))), nI(II)
+       }))
```

#### 12. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L341-L353` → after: `L121-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L121-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L121-L136) · [Before (L341-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L341-L353)

```diff
-       let {
-         kind: JD,
-         index: FD,
-         word: kD
-       } = DD;
-       return `${JD}:${FD}:${kD}`
-     }
- 
-     function LD(DD, JD) {
-       if (null === DD) throw new xD.b("fetch", `no URL for image ${BD(JD)}`, {
-         cause: null
-       });
-       return DD
+       const JI = qI.find((II => !II.busy));
+       if (JI) CI(JI, II);
+       else {
+         if (yI ??= (0, eI.e)() ? 1 : function(II, JI) {
+             const iI = II ? Math.max(1, Math.min(Math.floor(.5 * II), 4)) : 1;
+             return JI ? Math.min(iI, DI) : iI
+           }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, kI.isMobile)()), qI.length < yI) {
+           const JI = {
+             worker: cI(),
+             busy: !0,
+             releaseTimer: null
+           };
+           return qI.push(JI), KI.mostWorkers = Math.max(KI.mostWorkers, qI.length), void CI(JI, II)
+         }
+         hI.push(II)
+       }
```

#### 13. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L357-L360` → after: `L140-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L140-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L140-L148) · [Before (L357-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L357-L360)

```diff
-       var kD, sD, UD;
-       const xD = new Uint8Array(16),
-         dD = new DataView(xD.buffer);
-       return dD.setUint8(0, DD.kind), dD.setUint8(1, DD.index), dD.setUint8(2, JD), dD.setUint32(4, DD.word, !0), dD.setUint32(8, null !== (kD = null === FD || void 0 === FD ? void 0 : FD.id) && void 0 !== kD ? kD : 0, !0), dD.setUint16(12, Math.min(null !== (sD = null === FD ||  … [truncated]
+       return new Promise(((pI, rI) => {
+         FI({
+           data: new Int8Array(II.buffer, II.byteOffset, II.byteLength).slice(),
+           attributeIds: JI,
+           expected: iI,
+           resolve: pI,
+           reject: rI
+         })
+       }))
```

#### 14. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L362-L364` → after: `L150-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L150-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L150-L160) · [Before (L362-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L362-L364)

```diff
-     const fD = 1179937895,
-       nD = 1313821514,
-       qD = 5130562;
+     var AI = iI(45511),
+       VI = iI(45520),
+       bI = iI(6238),
+       WI = iI(6230);
+     const GI = {
+       index: -1,
+       magFilter: void 0,
+       minFilter: void 0,
+       wrapS: void 0,
+       wrapT: void 0
+     };
```

#### 15. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L367-L370` → after: `L163-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L163-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L163-L169) · [Before (L367-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L367-L370)

```diff
-       var JD;
-       const FD = new DataView(DD.buffer, DD.byteOffset, DD.byteLength);
-       if (DD.byteLength < 20 || FD.getUint32(0, !0) !== fD || FD.getUint32(16, !0) !== nD) return [];
-       let kD, sD = 20 + FD.getUint32(12, !0);
+       const JI = (0, WI.i)(II.byteLength);
+       if (JI) throw new bI.t(JI);
+       const {
+         json: iI,
+         bin: pI
+       } = (0, bI.H)(II), rI = (0, WI.e)(iI, pI);
+       if (rI) throw new bI.t(rI);
```

#### 16. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L372-L448` → after: `L171-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L171-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L171-L338) · [Before (L372-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L372-L448)

```diff
-         kD = JSON.parse((new TextDecoder).decode(DD.subarray(20, sD)))
-       } catch {
-         return []
-       }
-       for (; sD + 8 <= DD.byteLength && FD.getUint32(sD + 4, !0) !== qD;) sD += 8 + FD.getUint32(sD, !0);
-       const UD = null !== (JD = kD.images) && void 0 !== JD ? JD : [];
-       if (0 === UD.length || sD + 8 > DD.byteLength) return UD.map((() => null));
-       const xD = DD.subarray(sD + 8, Math.min(DD.byteLength, sD + 8 + FD.getUint32(sD, !0)));
-       return UD.map((DD => {
-         var JD, FD, sD;
-         const UD = void 0 === DD.bufferView || null === (JD = kD.bufferViews) || void 0 === JD ? void 0 : JD[DD.bufferView];
-         if (!UD || 0 !== (null !== (FD = UD.buffer) && void 0 !== FD ? FD : 0) || void 0 === UD.byteLength) return null;
-         const dD = null !== (sD = UD.byteOffset) && void 0 !== sD ? sD : 0,
-           uD = dD + UD.byteLength;
-         return uD <= xD.byteLength ? xD.slice(dD, uD) : null
-       }))
- ... (61 more removed lines; see GitHub link above)
+         return function(II, JI) {
+           var iI, pI, rI, mI, EI, gI, wI, MI, uI, xI, kI, eI, PI, DI, LI;
+           const XI = new Map,
+             HI = iI => {
+               let pI = XI.get(iI);
+               if (!pI) {
+                 var rI;
+                 const mI = II.bufferViews[iI],
+                   EI = null !== (rI = mI.byteOffset) && void 0 !== rI ? rI : 0;
+                 pI = {
+                   index: iI,
+                   bytes: JI.subarray(EI, EI + mI.byteLength),
+                   byteStride: mI.byteStride
+                 }, XI.set(iI, pI)
+               }
+               return pI
+ ... (152 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L450-L453` → after: `L340-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L340-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L340-L349) · [Before (L450-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L450-L453)

```diff
-       change(DD) {
-         const JD = this.current;
-         if (DD(), this.current !== JD)
-           for (const FD of this.listeners) FD()
+     }
+     async function oI(II, JI) {
+       var iI, pI;
+       const rI = II.draco;
+       if (!rI) throw new bI.o("not a Draco primitive");
+       let mI;
+       try {
+         mI = await JI(rI.bufferView.bytes, rI.attributeIds, rI.expected)
+       } catch (MI) {
+         throw new bI.o(`Draco decoding failed: ${MI instanceof Error?MI.message:String(MI)}`)
```

#### 18. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L455-L473` → after: `L351-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L351-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L351-L359) · [Before (L455-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L455-L473)

```diff
-     };
- 
-     function xD(DD, JD) {
-       return {
-         ...DD,
-         armourAtlasUrl: () => {
-           var FD, kD;
-           return null !== (FD = null === (kD = JD()) || void 0 === kD ? void 0 : kD.armourAtlasUrl()) && void 0 !== FD ? FD : DD.armourAtlasUrl()
-         },
-         lifeformAtlasUrl: FD => uD(JD(), (DD => DD.LIFEFORM_ATLAS_PATHS[FD]), (() => DD.lifeformAtlasUrl(FD))),
-         groupAtlasUrl: FD => uD(JD(), (DD => DD.GROUP_ATLAS_PATHS[FD]), (() => DD.groupAtlasUrl(FD))),
-         particleItemUrl: kD => pD(JD(), (async () => {
-           const DD = await FD.e(52).then((() => FD(56555))).catch((() => null));
-           return (null === DD || void 0 === DD ? void 0 : DD.particleItemSprite(kD)) || null
-         }), (() => DD.particleItemUrl(kD))),
-         blockImageUrl: FD => pD(JD(), (async () => {
- ... (3 more removed lines; see GitHub link above)
+       const {
+         vertices: EI,
+         indices: gI,
+         components: wI
+       } = rI.expected;
+       if (mI.totalVertices !== EI || (null !== (iI = null === (pI = mI.indices) || void 0 === pI ? void 0 : pI.length) && void 0 !== iI ? iI : 0) !== gI || mI.attributes.some((II => II.size !== wI[II.kind] || II.data.length !== EI * II.size))) throw new bI.o("Draco decoding gave  … [truncated]
+       for (const uI of mI.attributes) {
+         const II = rI.normalized[uI.kind];
+         void 0 !== II && (uI.normalized = II)
```

#### 19. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L477-L496` → after: `L365-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L365-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L365-L368) · [Before (L477-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L477-L496)

```diff
-     function dD() {
-       return (0, sD.o)().catch((() => null))
-     }
- 
-     function uD(DD, JD, FD) {
-       return pD(DD, (async () => {
-         var DD;
-         const FD = await dD(),
-           kD = null === FD ? null : JD(FD),
-           sD = null !== (DD = null === kD || void 0 === kD ? void 0 : kD.slice(kD.lastIndexOf("/") + 1)) && void 0 !== DD ? DD : null;
-         return "Player_Atlas" === sD ? null : sD
-       }), FD)
-     }
-     async function pD(DD, JD, FD) {
-       if (null !== DD) {
-         const FD = await JD(),
- ... (4 more removed lines; see GitHub link above)
+     function sI(II, JI) {
+       var iI;
+       const pI = null !== (iI = fI.get(II)) && void 0 !== iI ? iI : JI(II);
+       return fI.set(II, pI), pI
```

#### 20. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L501-L526` → after: `L372-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L372-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L372-L376) · [Before (L501-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L501-L526)

```diff
-       const JD = [kD.h.ArmourAtlas, kD.h.LifeformAtlas, kD.h.GroupAtlas, kD.h.BlockImage, kD.h.Particle];
-       DD.reload(JD, (DD => {
-         switch (DD.kind) {
-           case kD.h.Particle:
-             return DD.index === kD.l.Item;
-           case kD.h.LifeformAtlas:
-             return DD.word !== zD;
-           default:
-             return !0
-         }
-       }))
-     }
-   },
-   43989: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => kD,
- ... (10 more removed lines; see GitHub link above)
+       const JI = II.bufferView,
+         iI = 5125 === II.componentType ? Uint32Array : Uint16Array,
+         pI = JI.bytes.buffer,
+         rI = JI.bytes.byteOffset + (II.byteOffset || 0);
+       return rI % iI.BYTES_PER_ELEMENT !== 0 ? new iI(pI.slice(rI, rI + II.count * iI.BYTES_PER_ELEMENT), 0) : new iI(pI, rI, II.count)
```

#### 21. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L529-L536` → after: `L379-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L379-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L379-L388) · [Before (L529-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L529-L536)

```diff
-     function UD() {
-       return new Promise((() => {}))
-     }
- 
-     function xD(DD) {
-       uD((() => {
-         window.location.replace(DD(window.location.href))
-       }))
+     function SI(II, JI) {
+       if (II.min && II.max) return [new Float64Array(II.min), new Float64Array(II.max)];
+       const iI = JI.find((II => {
+           let {
+             kind: JI
+           } = II;
+           return "position" === JI
+         })),
+         pI = iI ? (0, VI.f)(iI, II.count) : new Float32Array(0);
+       return (0, VI.v)(pI.length / 3, ((II, JI) => pI[3 * II + JI]))
```

#### 22. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L540-L547` → after: `L392-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L392-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L392-L427) · [Before (L540-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L540-L547)

```diff
-       Promise.resolve().then((() => FD(121))).then((JD => {
-         let {
-           currentUrl: FD
-         } = JD;
-         xD((() => FD.mergeSearchParamsInto(DD)))
-       }), (() => {
-         xD((() => DD))
-       }))
+       const JI = II.attributes.map((II => {
+           var JI, iI;
+           let {
+             kind: pI,
+             accessor: rI
+           } = II;
+           const {
+             bufferView: mI,
+             numComponents: EI
+           } = rI;
+           if (!mI) {
+             return {
+               kind: pI,
+               data: sI(rI, (() => new Float32Array(EI * rI.count))),
+               offset: 0,
+               stride: 4 * EI,
+ ... (20 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L550-L551` → after: `L431-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L431-L432) · [Before (L550-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L550-L551)

```diff
-     function uD(DD) {
-       null !== window.onbeforeunload ? Promise.resolve().then((() => FD(2481))).then((JD => {
+     function aI(II, JI) {
+       const iI = JI.attributes.map((II => {
```

#### 24. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L553` → after: `L434-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L434-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L434-L439) · [Before (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L553)

```diff
-           prepareForUnloadWithoutConfirmation: FD
+           kind: JI,
+           data: iI,
+           size: pI,
+           byteOffset: rI,
+           byteStride: mI,
+           normalized: EI
```

#### 25. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L555-L558` → after: `L441-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L441-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L441-L448) · [Before (L555-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L555-L558)

```diff
-         try {
-           FD()
-         } catch (kD) {
-           console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", kD), window.onbeforeunload = null
+         return {
+           kind: JI,
+           data: iI,
+           offset: rI,
+           stride: mI,
+           components: pI,
+           glType: 5120 + dI.indexOf(iI.constructor),
+           isNormalized: EI
```

#### 26. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L560-L593` → after: `L450-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L450-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L450-L451) · [Before (L560-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L560-L593)

```diff
-         DD()
-       }), (() => {
-         window.onbeforeunload = null, DD()
-       })) : DD()
-     }
-   },
-   41196: (DD, JD, FD) => {
-     FD.d(JD, {
-       A: () => BD,
-       B: () => hD,
-       d: () => LD,
-       g: () => tD,
-       j: () => rD,
-       n: () => yD,
-       r: () => eD,
-       v: () => SD,
- ... (18 more removed lines; see GitHub link above)
+       }));
+       return new VI.e(iI, JI.indices, JI.totalVertices, ...SI(II.position, iI))
```

#### 27. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L596-L605` → after: `L454-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L454-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L454-L456) · [Before (L596-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L596-L605)

```diff
-     function eD() {
-       let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sD;
-       xD + dD.length === 0 && (uD = !1);
-       const JD = {
-         fps: DD
-       };
-       return dD.push(JD), () => {
-         const DD = dD.indexOf(JD);
-         DD >= 0 && dD.splice(DD, 1)
-       }
+     function OI(II) {
+       const JI = II.lastIndexOf("/");
+       return JI < 0 ? II : II.substring(JI + 1)
```

#### 28. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L609` → after: `L460-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L460-L461) · [Before (L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L609)

```diff
-       DD && (pD = !0)
+       const JI = II.lastIndexOf("/");
+       return JI < 0 ? "" : II.substring(0, JI + 1)
```

#### 29. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L612-L613` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L464-L465) · [Before (L612-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L612-L613)

```diff
-     function hD() {
-       return pD
+     function RI(II) {
+       return II.name || `node${II.index}`
```

#### 30. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L617` → after: `L488-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L488-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L488-L490) · [Before (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L617)

```diff
-       uD = DD
+       var JI, iI, pI, rI;
+       const mI = null !== (JI = II.minFilter) && void 0 !== JI ? JI : 9987;
+       return 9729 === (null !== (iI = II.magFilter) && void 0 !== iI ? iI : 9729) ? null !== (pI = UI[mI]) && void 0 !== pI ? pI : 3 : null !== (rI = lI[mI]) && void 0 !== rI ? rI : 4
```

#### 31. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L620-L621` → after: `L497-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L497-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L497-L499) · [Before (L620-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L620-L621)

```diff
-     function GD() {
-       return xD > 0
+     function BI(II) {
+       var JI;
+       return null !== (JI = zI[null !== II && void 0 !== II ? II : 10497]) && void 0 !== JI ? JI : 1
```

#### 32. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L625` → after: `L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L503) · [Before (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L625)

```diff
-       return (0, kD.d)(DD), !(xD + dD.length > 0 && (uD || DD - zD < 1e3 / Math.min(xD > 0 ? sD : 1 / 0, ...dD.map((DD => DD.fps))) - UD)) && (zD = DD, !0)
+       return 9728 === II.minFilter || 9729 === II.minFilter
```

#### 33. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L629-L630` → after: `L507-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L507-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L507-L512) · [Before (L629-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L629-L630)

```diff
-       return jD.push(DD), () => {
-         jD = jD.filter((JD => JD !== DD))
+       var JI, iI, pI;
+       const rI = Float64Array.from(null !== (JI = II.scale) && void 0 !== JI ? JI : [1, 1, 1]);
+       return II.hasCamera && (rI[0] = -1), {
+         translation: Float64Array.from(null !== (iI = II.translation) && void 0 !== iI ? iI : [0, 0, 0]),
+         rotation: Float64Array.from(null !== (pI = II.rotation) && void 0 !== pI ? pI : [0, 0, 0, 1]),
+         scale: rI
```

#### 34. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L634-L642` → after: `L516-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L516-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L516-L523) · [Before (L634-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L634-L642)

```diff
-     function SD() {
-       if (0 === jD.length) return;
-       const DD = jD;
-       jD = [];
-       for (const FD of DD) try {
-         FD()
-       } catch (JD) {
-         console.warn("[bloxd-previews] an after-draw callback threw", JD)
-       }
+     function iJ(II, JI) {
+       let {
+         translation: iI,
+         rotation: pI,
+         scale: rI
+       } = II;
+       const mI = new Float32Array(16);
+       return (0, AI.d)(rI, 0, pI, 0, iI, 0, mI), JI && (0, AI.k)(mI, JI, 0, mI), mI
```

#### 35. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L644-L671` → after: `L525-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L525-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L525-L649) · [Before (L644-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L644-L671)

```diff
-   },
-   44005: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => nD,
-       h: () => tD,
-       i: () => LD,
-       l: () => fD,
-       n: () => SD,
-       q: () => qD
-     });
-     var kD = FD(850),
-       sD = FD(18),
-       UD = FD(22),
-       xD = FD(5689),
-       dD = FD(1578),
-       uD = FD(38553),
- ... (12 more removed lines; see GitHub link above)
+     class pJ {
+       constructor(II, JI, iI, pI) {
+         this.model = II, this.decode = JI, this.fileInfo = iI, this.uniqueRootUrl = pI, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
+         const rI = new Set,
+           mI = (JI, iI) => {
+             const pI = II.nodes[JI];
+             if (this.parents.has(pI)) throw new bI.o(`/nodes/${JI}: Invalid recursive node hierarchy`);
+             this.parents.set(pI, iI);
+             const EI = null === pI.mesh ? [] : II.meshes[pI.mesh].primitives,
+               gI = EI.map((II => {
+                 const JI = EI.length > 1;
+                 return {
+                   name: JI ? `${RI(pI)}_primitive${II.index}` : RI(pI),
+                   node: pI,
+                   primitive: II,
+                   part: JI,
+ ... (109 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L673-L682` → after: `L651-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L651-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L651-L652) · [Before (L673-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L673-L682)

```diff
-         }(sD.e.get("clientEscMenuOptions"), JD);
-       return FD.sampleCount > 1 && (0, uD.b)() && (FD.sampleCount = 1), FD.n = null !== (DD = (0, uD.m)()) && void 0 !== DD ? DD : FD.n, kD.j.includes((0, zD.getSoftwareRenderer)()) && (FD.sampleCount = 1, FD.n = Math.max(FD.n, (0, xD.s)(jD.t.pixelScale, JD))), FD
-     }
-     let eD = null,
-       yD = null;
-     const hD = new Set;
-     let rD = null;
- 
-     function GD() {
-       for (const DD of hD) DD()
+         }
+       }
```

#### 37. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L684-L688` → after: `L654-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L654-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L654-L694) · [Before (L684-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L684-L688)

```diff
- 
-     function BD() {
-       if (null === eD) {
-         const DD = document.createElement("div");
-         DD.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", DD.setAttribute("aria-hidden", "true"), document.body.append(DD), yD = DD, eD = new xD.c(DD, GD)
+     async function rJ(II, JI, iI, pI, rI, mI) {
+       let EI = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
+       const gI = function(II, JI, iI) {
+           return "string" !== typeof JI ? {
+             url: "",
+             rootUrl: II,
+             name: iI()
+           } : JI ? JI.startsWith("data:") ? {
+             url: JI,
+             rootUrl: II,
+             name: ""
+           } : II ? {
+             url: II + JI,
+             rootUrl: II,
+             name: JI
+           } : {
+ ... (25 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L694-L696` → after: `L702-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L702-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L702-L707) · [Before (L694-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L694-L696)

```diff
-       const JD = (0, xD.l)(),
-         [FD, kD] = BD().size(JD);
-       return (0, xD.k)(FD, kD, JD, DD.n)
+       if (null === II || void 0 === II || !II.min || !II.max) return null;
+       const [JI, iI, pI] = II.min, [rI, mI, EI] = II.max, {
+         BoundingInfo: gI,
+         pC: wI
+       } = (0, mJ.d)();
+       return new gI(new wI(JI, iI, pI), new wI(rI, mI, EI))
```

#### 39. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L700-L705` → after: `L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L711) · [Before (L700-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L700-L705)

```diff
-       var JD, FD, kD, sD;
-       const UD = (0, xD.l)(),
-         [uD, pD] = BD().size(UD);
-       if (uD <= 0 || pD <= 0) return null;
-       const zD = (0, xD.k)(uD, pD, UD, tD().n);
-       return (0, xD.g)(DD, zD), DD.style.left = `${null!==(JD=null===(FD=rD)||void 0===FD?void 0:FD.rect.left)&&void 0!==JD?JD:0}px`, DD.style.top = `${null!==(kD=null===(sD=rD)||void 0===sD?void 0:sD.rect.top)&&void 0!==kD?kD:0}px`, (0, dD.nb)(DD.style, rD), zD
+       (0, EJ.e)(II) || (II.geometry && II.geometry.useBoundingInfoFromGeometry ? II._updateBoundingInfo() : II.refreshBoundingInfo(!0, !0))
```

#### 40. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L707-L709` → after: `L713-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L713-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L713-L795) · [Before (L707-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L707-L709)

```diff
- 
-     function fD(DD) {
-       rD = DD, BD(), (0, dD.db)(yD.style, DD, ""), GD()
+     class uJ {
+       constructor(II, JI) {
+         this.ip = II, this.decode = JI, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
+       }
+       viewBytes(II) {
+         let JI = this.viewData.get(II.index);
+         return JI || (JI = this.bufferData.then((() => II.bytes)), this.viewData.set(II.index, JI)), JI
+       }
+       viewBuffer(II) {
+         let JI = this.viewBuffers.get(II.index);
+         return JI || (JI = this.viewBytes(II).then((II => new((0, mJ.d)().ux)(this.ip.DH(), II, !1))), this.viewBuffers.set(II.index, JI)), JI
+       }
+       vertexBuffer(II, JI) {
+         const {
+           kind: iI,
+           data: pI
+ ... (67 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L713` → after: `L806-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L806-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L806-L809) · [Before (L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L713)

```diff
-       DD.style.imageRendering = (0, xD.E)(JD.pixelated)
+       II.metadata = II.metadata || {};
+       const iI = II._internalMetadata = II._internalMetadata || {},
+         pI = iI.rV = iI.rV || {};
+       (pI.pointers = pI.pointers || []).push(JI)
```

#### 42. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L717-L723` → after: `L813-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L813-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L813-L815) · [Before (L717-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L717-L723)

```diff
-       const FD = (0, UD.j)("appManagerUpdated|clientEscMenuOptions", (() => {
-           nD(DD, tD()), JD()
-         })),
-         kD = (0, uD.B)(JD),
-         sD = (0, pD.u)(JD);
-       return BD(), hD.add(JD), () => {
-         FD(), kD(), sD(), hD.delete(JD)
+       if (JI && Object.keys(JI).length > 0) {
+         const iI = II.metadata = II.metadata || {};
+         (iI.rV = iI.rV || {}).extras = JI
```

#### 43. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L726-L737` → after: `L818-L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L818-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L818-L835) · [Before (L726-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L726-L737)

```diff
-   },
-   44095: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => UD
-     });
-     var kD = FD(44098),
-       sD = FD(44091);
-     const UD = new class {
-       constructor(DD) {
-         this.pack = DD, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, DD.onWanted((() => {
-           this.release()
-         }))
+ 
+     function ZJ(II, JI) {
+       JI.position = II.translation ? eJ.j.FromArray(II.translation) : eJ.j.Zero(), JI.rotationQuaternion = II.rotation ? eJ.e.FromArray(II.rotation) : eJ.e.Identity(), JI.Gx = II.scale ? eJ.j.FromArray(II.scale) : eJ.j.One()
+     }
+     class KJ {
+       constructor(II, JI) {
+         if (this.ip = II, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, JI) {
+           const JI = II.DH(),
+             iI = II.y_.add((() => {
+               this.dispose()
+             })),
+             pI = JI.siI.add((() => {
+               for (const II of [...this.geometries, ...this.meshes, ...this.textures]) II._rebuild()
+             }));
+           this.release = () => {
+             II.y_.remove(iI), JI.siI.remove(pI)
+ ... (2 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L739-L744` → after: `L837-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L837-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L837-L838) · [Before (L739-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L739-L744)

```diff
-       setGame(DD) {
-         if (void 0 === DD && null !== this.hold) return void(this.endedWhileHeld = !0);
-         this.hold = null, this.endedWhileHeld = !1;
-         const JD = this.inGame();
-         if (this.game = DD, this.update(), this.inGame() !== JD)
-           for (const FD of this.gameListeners) FD()
+       getNodes() {
+         return [...this.meshes, ...this.transformNodes]
```

#### 45. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L746-L747` → after: `L840-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L840-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L840-L848) · [Before (L746-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L746-L747)

```diff
-       inGame() {
-         return void 0 !== this.game
+       addAllToScene() {
+         if (this.release) {
+           this.release(), this.release = null;
+           for (const II of this.meshes) this.ip.TiI(II);
+           for (const II of this.materials) this.ip.addMaterial(II);
+           for (const II of this.geometries) this.ip.addGeometry(II);
+           for (const II of this.transformNodes) this.ip.addTransformNode(II);
+           for (const II of this.textures) this.ip.addTexture(II)
+         }
```

#### 46. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L749-L751` → after: `L850-L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L850-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L850-L854) · [Before (L749-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L749-L751)

```diff
-       onGameChange(DD) {
-         return this.gameListeners.add(DD), () => {
-           this.gameListeners.delete(DD)
+       dispose() {
+         var II;
+         for (const JI of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
+           for (const II of JI.slice()) II.dispose();
+           JI.length = 0
```

#### 47. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L754-L757` → after: `L863-L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L863-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L863-L872) · [Before (L754-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L754-L757)

```diff
-       unwantedLeave(DD) {
-         DD && void 0 !== this.game ? this.hold = {
-           game: this.game
-         } : this.release()
+       create(II) {
+         if (this.lite) return II();
+         const JI = this.ip;
+         JI._blockEntityCollection = !!this.container;
+         try {
+           const JI = II();
+           return this.container && (JI._parentContainer = this.container), JI
+         } finally {
+           JI._blockEntityCollection = !1
+         }
```

#### 48. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L759-L760` → after: `L874-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L874-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L874-L875) · [Before (L759-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L759-L760)

```diff
-       rejoinHold() {
-         return this.hold
+       node(II, JI) {
+         return this.create((() => this.lite ? JI ? (0, PJ.b)(this.lite, II) : (0, PJ.k)(this.lite, II) : JI ? new((0, mJ.d)().Mesh)(II, this.ip) : new((0, mJ.d)().TransformNode)(II, this.ip)))
```

#### 49. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L762-L763` → after: `L877-L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L877-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L877-L904) · [Before (L762-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L762-L763)

```diff
-       releaseHold(DD) {
-         null !== DD && DD === this.hold && this.release()
+       async load() {
+         var II;
+         this.asset.model.json.nodes && this.createRoot();
+         const JI = this.lite ? null : this.ip,
+           iI = null !== (II = null === JI || void 0 === JI ? void 0 : JI.blockMaterialDirtyMechanism) && void 0 !== II && II;
+         let pI;
+         JI && (JI.blockMaterialDirtyMechanism = !0);
+         try {
+           pI = this.loadScene()
+         } finally {
+           null === JI || void 0 === JI || JI._forceBlockMaterialDirtyMechanism(iI)
+         }
+         await pI;
+         const {
+           root: rI,
+           tree: mI
+ ... (12 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L765-L768` → after: `L906-L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L906-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L906-L908) · [Before (L765-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L765-L768)

```diff
-       release() {
-         if (null === this.hold) return;
-         const DD = this.endedWhileHeld;
-         this.hold = null, this.endedWhileHeld = !1, DD && this.setGame(void 0)
+       createRoot() {
+         const II = this.node("__root__", !0);
+         this.root = II, II.Iy(!1), this.ip.useRightHandedSystem || ZJ(QI, II)
```

#### 51. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L770-L771` → after: `L910-L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L910-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L910-L915) · [Before (L770-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L770-L771)

```diff
-       setSettled(DD) {
-         this.settle = DD, this.update()
+       loadScene() {
+         const II = [];
+         for (const JI of this.asset.model.rootNodes) II.push(this.loadNode(this.asset.model.nodes[JI], (II => {
+           II.parent = this.root
+         })));
+         return II.push(Promise.resolve()), Promise.all(II).then((() => {}))
```

#### 52. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L773-L774` → after: `L917-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L917-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L917-L947) · [Before (L773-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L773-L774)

```diff
-       update() {
-         void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, kD.c)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
+       loadNode(II, JI) {
+         const iI = `/nodes/${II.index}`,
+           pI = [],
+           rI = rI => {
+             if (qJ(rI, iI), ZJ(II, rI), II.hasCamera && !this.ip.useRightHandedSystem) {
+               const {
+                 Gx: II
+               } = rI;
+               II.set(-1, II.y, II.z)
+             }
+             for (const JI of II.children) pI.push(this.loadNode(this.asset.model.nodes[JI], (II => {
+               II.parent = rI
+             })));
+             (iI => {
+               hJ(iI, II.extras), JI(iI)
+             })(rI)
+ ... (15 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L776-L814` → after: `L949-L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L949-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L949-L967) · [Before (L776-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L776-L814)

```diff
-     }(sD.f)
-   },
-   44068: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => pD,
-       f: () => nD,
-       g: () => zD,
-       j: () => bD,
-       k: () => eD,
-       n: () => VD,
-       p: () => ZD,
-       r: () => iD,
-       u: () => mD,
-       x: () => CD
-     });
-     var kD = FD(3297),
- ... (23 more removed lines; see GitHub link above)
+       loadMesh(II, JI, iI, pI) {
+         const rI = [],
+           mI = RI(JI);
+         if (1 === iI.primitives.length) {
+           const pI = iI.primitives[0];
+           rI.push(this.loadPrimitive(`${II}/primitives/${pI.index}`, mI, pI, (II => {
+             this.nodeObjects.set(JI.index, II), this.nodePrimitives.set(JI.index, [II])
+           })))
+         } else {
+           const pI = this.node(mI, !1);
+           this.nodeObjects.set(JI.index, pI);
+           const EI = [];
+           this.nodePrimitives.set(JI.index, EI);
+           for (const JI of iI.primitives) rI.push(this.loadPrimitive(`${II}/primitives/${JI.index}`, `${mI}_primitive${JI.index}`, JI, (II => {
+             II.parent = pI, EI.push(II)
+           })))
+ ... (3 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L816-L839` → after: `L969-L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L969-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L969-L985) · [Before (L816-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L816-L839)

```diff
-     }
-     let tD = null;
- 
-     function eD(DD) {
-       tD = DD
-     }
-     async function yD(DD, JD, FD) {
-       const kD = tD,
-         sD = null === kD ? 0 : performance.now();
-       let UD, xD = 0;
-       try {
-         const JD = new Blob([DD.slice()], {
-             type: "image/png"
-           }),
-           sD = createImageBitmap(JD, {
-             premultiplyAlpha: "none",
- ... (8 more removed lines; see GitHub link above)
+       loadPrimitive(II, JI, iI, pI) {
+         const rI = [],
+           mI = this.node(JI, !0);
+         if (mI.sideOrientation = this.ip.useRightHandedSystem ? DJ.e.CounterClockWiseSideOrientation : DJ.e.ClockWiseSideOrientation, rI.push(this.geometryData.load(II, iI, mI).then((II => {
+             if ((0, EJ.e)(mI)) {
+               var JI, iI;
+               const pI = II;
+               mI.replaceModel(pI, Int32Array.of(0, null !== (JI = null === (iI = pI.indexData) || void 0 === iI ? void 0 : iI.length) && void 0 !== JI ? JI : pI.vertexCount, 0, pI.vertexCount))
+             } else this.create((() => (II.applyToMesh(mI), II)))
+           }))), this.materials) {
+           const II = 0 === iI.mode ? DJ.e.PointListDrawMode : DJ.e.TriangleFillMode,
+             JI = null === iI.material ? null : this.asset.model.materials[iI.material];
+           rI.push(this.loadMaterial(JI, II, (II => {
+             mI.material = II
+           })))
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L841-L852` → after: `L987-L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L987-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L987-L991) · [Before (L841-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L841-L852)

```diff
-       if (null !== kD) try {
-         kD({
-           url: JD,
-           bytes: DD.byteLength,
-           width: UD.width,
-           height: UD.height,
-           startMs: sD,
-           returnedMs: xD,
-           resolvedMs: performance.now()
-         })
-       } catch (uD) {
-         console.warn("an image decode listener threw", uD)
+       loadMaterial(II, JI, iI) {
+         var pI;
+         const rI = `${null!==(pI=null===II||void 0===II?void 0:II.index)&&void 0!==pI?pI:"default"}:${JI}`;
+         let mI = this.materialData.get(rI);
+         return mI || (mI = this.createMaterial(II, JI), this.materialData.set(rI, mI)), iI(mI.material), mI.promise
```

#### 56. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L854-L869` → after: `L993-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L993-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L993-L1026) · [Before (L854-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L854-L869)

```diff
-       return UD
-     }
-     let hD = null;
-     const rD = new Map;
-     let GD = 1;
-     const BD = new Map,
-       LD = new Map,
-       SD = new Map;
-     let fD = null;
- 
-     function nD(DD) {
-       var JD;
-       if (hD = DD, null !== DD) {
-         null === (JD = DD.o4) || void 0 === JD || JD.call(DD, cD);
-         for (const [JD, FD] of rD) qD(DD, JD, FD);
-         rD.clear()
+       createMaterial(II, JI) {
+         const iI = II ? II.name || `material${II.index}` : "__GLTFLoader._default",
+           {
+             style: pI,
+             unlit: rI
+           } = this.materials;
+         let mI;
+         const EI = this.create((() => {
+           const EI = (0, HJ.f)({
+             name: iI,
+             ip: this.ip,
+             sets: {
+               ...(0, gJ.d)(this.asset, II, pI, rI),
+               fillMode: JI
+             },
+             unrendered: !0
+ ... (18 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L893-L894` → after: `L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L1031) · [Before (L893-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L893-L894)

```diff
-       var DD;
-       return "function" === typeof(null === (DD = hD) || void 0 === DD ? void 0 : DD.IJD)
+       kJ.d.dracoDecodes = KI.decodes, kJ.d.dracoWorkersStarted = KI.workersStarted, kJ.d.dracoMostWorkers = KI.mostWorkers
```

#### 58. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L896-L941` → after: `L1033-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1033-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L1033-L1044) · [Before (L896-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L896-L941)

```diff
- 
-     function ZD(DD, JD, FD) {
-       const kD = hD;
-       if (void 0 === (null === kD || void 0 === kD ? void 0 : kD.IJD)) return null;
-       const sD = GD++;
-       return kD.IJD(sD, JD, FD, DD), sD
-     }
- 
-     function VD(DD) {
-       const JD = GD++;
-       return ID(JD, DD), JD
-     }
-     async function bD(DD, JD) {
-       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kD.y,
-         sD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
-         UD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
- ... (30 more removed lines; see GitHub link above)
+     async function nJ(II, JI, iI, rI, mI) {
+       try {
+         return await async function(II, JI, iI, rI, mI, EI) {
+           var gI;
+           let wI;
+           const MI = null === (gI = (0, XJ.h)()) || void 0 === gI ? void 0 : gI.ox,
+             uI = null !== MI && void 0 !== MI && MI.lF && JI === MI.k_() ? MI : null,
+             xI = mI && !uI;
+           return await rJ(II, JI, iI, rI, pI.b, (II => (wI = new KJ(JI, xI), new yJ(II, JI, wI, xI, new uJ(JI, rI), EI, uI).load())), !mI), wI
+         }(II, JI, iI, NI, rI, mI)
+       } finally {
+         cJ()
```

#### 59. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L946-L963` → after: `L1048-L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1048-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L1048-L1051) · [Before (L946-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L946-L963)

```diff
-       const dD = "string" === typeof DD ? DD : null,
-         uD = await jD(DD, JD),
-         pD = await yD(uD, dD, FD),
-         {
-           width: zD,
-           height: tD
-         } = pD,
-         eD = GD++;
-       return kD && zD * tD * 4 >= ((0, sD.m)() ? xD : UD) && BD.set(eD, {
-         bytes: uD.slice(),
-         url: dD,
-         orientation: FD,
-         decoding: !1,
-         failures: 0
-       }), ID(eD, pD), {
-         id: eD,
- ... (2 more removed lines; see GitHub link above)
+       try {
+         return await rJ(II, JI, iI, NI, pI.b, (II => rI(II, new uJ(JI, NI))))
+       } finally {
+         cJ()
```

#### 60. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L966-L983` → after: `L1054-L1080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1054-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/308.js#L1054-L1080) · [Before (L966-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/308.js#L966-L983)

```diff
- 
-     function iD(DD, JD) {
-       const FD = SD.get(JD);
-       void 0 !== FD && (!FD.holders.delete(DD) || FD.holders.size > 0) || KD(JD)
-     }
- 
-     function mD(DD) {
-       const JD = SD.get(DD);
-       void 0 !== JD && JD.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${DD} is shared: releaseHeldImage releases it once its last holder does`) : KD(DD)
-     }
- 
-     function KD(DD) {
-       var JD;
-       const FD = SD.get(DD);
-       void 0 !== FD && (SD.delete(DD), LD.get(FD.key) === FD && LD.delete(FD.key)), BD.delete(DD);
-       const kD = rD.get(DD);
- ... (2 more removed lines; see GitHub link above)
+     xJ = gI, XI || (XI = {
+       scriptUrl: new URL(xJ.scriptUrl, location.href).href,
+       wasmBinaryUrl: new URL(xJ.wasmBinaryUrl, location.href).href
+     })
+   },
+   41562: II => {
+     II.exports = function(II, JI, iI, pI) {
+       var rI = self || window;
+       try {
+         try {
+           var mI;
+           try {
+             mI = new rI.Blob([II])
+           } catch (MI) {
+             (mI = new(rI.BlobBuilder || rI.WebKitBlobBuilder || rI.MozBlobBuilder || rI.MSBlobBuilder)).append(II), mI = mI.getBlob()
+           }
+ ... (11 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/309.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/309.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868)

#### 1. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/309.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/309.js#L4)

```diff
-   41224: (DD, JD, FD) => {
+   66665: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/309.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/309.js#L6)

```diff
-       rasterNametag: () => xD
+       default: () => mI
```

#### 3. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L8-L34` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/309.js#L8-L12) · [Before (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/309.js#L8-L34)

```diff
-     var kD = FD(41229),
-       sD = FD(41231),
-       UD = FD(41337);
-     async function xD(DD) {
-       var JD;
-       await UD.k.load();
-       const FD = {
-           name: DD.name,
-           info: null,
-           colour: null !== (JD = DD.nameColour) && void 0 !== JD ? JD : "default",
-           ranks: DD.ranks,
-           effects: [],
-           health: null,
-           Dp: null,
-           hideNameSeed: null,
-           player: !DD.isYou && void 0 === DD.relation
- ... (11 more removed lines; see GitHub link above)
+     var pI = iI(41562),
+       rI = iI.n(pI);
+ 
+     function mI() {
+       return rI()('/*! For license information please see kqlyxh.procGen.worker.a5cb766c.worker.js.LICENSE.txt */\n(()=>{var II={74:II=>{const JI="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,iI=()=>JI.now(),pI=II=>II===1/0||(II= … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L37-L45` → after: `L15-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L15-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/309.js#L15-L36) · [Before (L37-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/309.js#L37-L45)

```diff
-   41240: (DD, JD, FD) => {
-     function kD(DD, JD, FD) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(DD, JD).getContext("2d", FD);
-       const kD = document.createElement("canvas");
-       return kD.width = DD, kD.height = JD, kD.getContext("2d", FD)
-     }
- 
-     function sD(DD, JD) {
-       return DD.getContext("2d", JD)
+   41562: II => {
+     II.exports = function(II, JI, iI, pI) {
+       var rI = self || window;
+       try {
+         try {
+           var mI;
+           try {
+             mI = new rI.Blob([II])
+           } catch (MI) {
+             (mI = new(rI.BlobBuilder || rI.WebKitBlobBuilder || rI.MozBlobBuilder || rI.MSBlobBuilder)).append(II), mI = mI.getBlob()
+           }
+           var EI = rI.URL || rI.webkitURL,
+             gI = EI.createObjectURL(mI),
+             wI = new rI[JI](gI, iI);
+           return EI.revokeObjectURL(gI), wI
+         } catch (MI) {
+ ... (6 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/310.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/310.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d)

#### 1. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4-L15` → after: `L4-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/310.js#L4-L35) · [Before (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/310.js#L4-L15)

```diff
-   41351: (DD, JD, FD) => {
-     function kD() {
-       return FD(41357)
-     }
- 
-     function sD() {
-       return FD(41363)
-     }
- 
-     function UD(DD) {
-       return ["pl", "ru", "tr", "uk", "vi"].includes(DD)
-     }
+   41645: (II, JI, iI) => {
+     function pI(II, JI, iI) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(II, JI).getContext("2d", iI);
+       const pI = document.createElement("canvas");
+       return pI.width = II, pI.height = JI, pI.getContext("2d", iI)
+     }
+ 
+     function rI(II, JI) {
+       return II.getContext("2d", JI)
+     }
+     iI.d(JI, {
+       d: () => rI,
+       g: () => pI
+     })
+   },
+   41907: (II, JI, iI) => {
+ ... (16 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L19-L20` → after: `L40-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L40-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/310.js#L40-L63) · [Before (L19-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/310.js#L19-L20)

```diff
-       m: () => sD
-     })
+       l: () => mI,
+       p: () => uI,
+       s: () => MI,
+       u: () => wI,
+       w: () => gI
+     });
+     iI(5807);
+     iI(41907);
+ 
+     function pI(II) {}
+ 
+     function rI(II) {}
+ 
+     function mI(II) {}
+ 
+     function EI(II) {}
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L22-L23` → after: `L65-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L65-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/310.js#L65-L853) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/310.js#L22-L23)

```diff
-   41357: (DD, JD, FD) => {
-     DD.exports = FD.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
+   41890: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => ZI,
+       d: () => LI,
+       g: () => vI,
+       k: () => AI,
+       m: () => QI,
+       q: () => WI,
+       s: () => GI,
+       w: () => hI,
+       A: () => HI,
+       C: () => qI,
+       G: () => NI,
+       H: () => aI,
+       L: () => cI,
+       P: () => tI,
+ ... (773 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L25-L26` → after: `L855-L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L855-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/310.js#L855-L972) · [Before (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/310.js#L25-L26)

```diff
-   41363: (DD, JD, FD) => {
-     DD.exports = FD.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
+   41913: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => EI,
+       f: () => mI
+     });
+     var pI = iI(7672);
+     let rI = null;
+ 
+     function mI(II) {
+       rI = {
+         scanned: !1
+       };
+       try {
+         return II()
+       } finally {
+         rI = null
+ ... (102 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/311.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/311.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab)

#### 1. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/311.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/311.js#L4)

```diff
-   44802: (DD, JD, FD) => {
+   41596: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L6-L8` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/311.js#L6-L10) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/311.js#L6-L8)

```diff
-       openMobLineupPreview: () => vD,
-       openMobPreview: () => gD,
-       openPetPreview: () => PD
+       ITEM_FILES_WITHOUT_SPRITE: () => gI,
+       ITEM_SPRITES: () => mI,
+       ITEM_SPRITES_WITHOUT_FILE: () => EI,
+       ITEM_SPRITE_RUNS: () => rI,
+       MAX_SPRITE_ITEM_ID: () => pI
```

#### 3. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L10-L356` → after: `L12-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/311.js#L12-L16) · [Before (L10-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/311.js#L10-L356)

```diff
-     var kD = FD(43101),
-       sD = FD(43382),
-       UD = FD(44809),
-       xD = FD(43680),
-       dD = FD(43682),
-       uD = FD(43555),
-       pD = FD(44820),
-       zD = FD(45655),
-       jD = FD(45660),
-       tD = FD(41799),
-       eD = FD(44823),
-       yD = FD(44841),
-       hD = FD(44855),
-       rD = FD(44858),
-       GD = FD(44978),
-       BD = FD(44868),
- ... (331 more removed lines; see GitHub link above)
+     const pI = 10404,
+       rI = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
+       mI = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
+       EI = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
+       gI = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/312.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/312.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986)

#### 1. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L4-L12` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/312.js#L4-L6) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/312.js#L4-L12)

```diff
-   41450: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => bD,
-       h: () => OD,
-       k: () => lD,
-       m: () => PD,
-       o: () => ND,
-       p: () => vD,
-       r: () => oD
+   41627: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       rasterNametag: () => EI
```

#### 2. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L14-L36` → after: `L8-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L8-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/312.js#L8-L56) · [Before (L14-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/312.js#L14-L36)

```diff
-     var kD = FD(870),
-       sD = FD(105),
-       UD = FD(791),
-       xD = FD(938),
-       dD = FD(5759),
-       uD = FD(6612),
-       pD = FD(1183),
-       zD = FD(1600),
-       jD = FD(6615),
-       tD = FD(3138),
-       eD = FD(6623),
-       yD = FD(41453),
-       hD = FD(41458),
-       rD = FD(41463);
-     const GD = 1048576,
-       BD = 1024 * GD,
- ... (7 more removed lines; see GitHub link above)
+     var pI = iI(41634),
+       rI = iI(41638),
+       mI = iI(41732);
+     async function EI(II) {
+       var JI;
+       await mI.l.load();
+       const iI = {
+           name: II.name,
+           info: null,
+           colour: null !== (JI = II.nameColour) && void 0 !== JI ? JI : "default",
+           ranks: II.ranks,
+           effects: [],
+           health: null,
+           Ru: null,
+           hideNameSeed: null,
+           player: !II.isYou && void 0 === II.relation
+ ... (33 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L39-L41` → after: `L59-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L59-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/312.js#L59-L62) · [Before (L39-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/312.js#L39-L41)

```diff
-       const {
-         os: FD,
-         deviceMemory: kD
+       let {
+         canvas: iI,
+         x: pI,
+         width: rI
```

#### 4. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L43-L46` → after: `L64-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L64-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/312.js#L64-L131) · [Before (L43-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/312.js#L43-L46)

```diff
-       if (DD.oldIosLowMem) return {
-         footprintBytes: cD,
-         basis: "ios-old",
-         namesLimit: !0
+       if (0 === rI || 0 === iI.height) return null;
+       if (eI ??= document.createElement("canvas").getContext("2d", {
+           willReadFrequently: !0
+         }), null === eI) return null;
+       const mI = eI.canvas;
+       mI.height = Math.min(iI.height, JI), mI.width = Math.max(1, Math.round(rI * mI.height / iI.height));
+       const EI = eI;
+       return EI.imageSmoothingQuality = "high", EI.drawImage(iI, pI, 0, rI, iI.height, 0, 0, mI.width, mI.height), {
+         cols: mI.width,
+         rows: mI.height,
+         pixels: EI.getImageData(0, 0, mI.width, mI.height).data
+       }
+     }
+     var DI = iI(813),
+       LI = iI(4702);
+     const XI = 30,
+ ... (52 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L48-L51` → after: `L133-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L133-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/312.js#L133-L188) · [Before (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/312.js#L48-L51)

```diff
-       if ("ios" === FD) switch ((0, xD.f)(DD)) {
-         case "ipad_m":
-           return {
-             footprintBytes: VD(yD.c, JD), basis: "ipad-m", namesLimit: !1
+       return eI.ready.then((() => !qI && function(II, JI, iI) {
+         for (const EI of DI.s) {
+           var pI;
+           II.setCosmetic(EI, null !== (pI = JI.cosmetics[EI]) && void 0 !== pI ? pI : (0, LI.e)(EI))
+         }
+         const rI = Promise.all(DI.s.map((JI => II.untilDrawn(JI)))).then((() => !0)),
+           mI = new Promise((II => {
+             setTimeout((() => {
+               iI((() => {
+                 II(!1)
+               }))
+             }), HI)
+           }));
+         return Promise.race([rI, mI])
+       }(eI, JI, mI.e))).then((async II => {
+         if (!qI && eI.isReady() && await FI() && II) return (0, MI.d)(eI.dev.canvas(), (() => !qI && eI.isReady()), wI, XI)
+ ... (40 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L53-L297` → after: `L190-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L190-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/312.js#L190-L195) · [Before (L53-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/312.js#L53-L297)

```diff
-         case "ipad":
-           return {
-             footprintBytes: ID, basis: "ipad", namesLimit: !0
-           };
-         case "iphone_6gb":
-           return {
-             footprintBytes: qD, basis: "iphone-6gb", namesLimit: !0
-           };
-         case "iphone":
-           return {
-             footprintBytes: ID, basis: "iphone", namesLimit: !0
-           }
-       }
-       return "number" === typeof kD && Number.isFinite(kD) && kD > 0 ? {
-         footprintBytes: kD * BD * fD,
-         basis: `memory-${kD}`,
- ... (229 more removed lines; see GitHub link above)
+           JI(XI)
+         },
+         hitMask: () => cI,
+         close: () => {
+           var II;
+           qI = !0, null === (II = CI) || void 0 === II || II(), eI.close()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/313.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/313.js` (65 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333)

#### 1. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L4)

```diff
-   43890: (DD, JD, FD) => {
+   44482: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L6-L7)

```diff
-       b: () => kD,
-       f: () => sD
+       d: () => EI,
+       g: () => mI
```

#### 3. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L9-L10` → after: `L9-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L9-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L9-L20) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L9-L10)

```diff
-     const kD = "The world isn't loaded, so no blocks can be seen.",
-       sD = "The world isn't loaded, so nothing in it can be seen."
+     var pI = iI(3070),
+       rI = iI(792);
+ 
+     function mI(II, JI) {
+       return null !== II.gameSource && (0, pI.l)(JI, II.gameSource)
+     }
+ 
+     function EI(II, JI) {
+       if (null === II.gameSource || "" === II.gameSource || null === JI) return !0;
+       const iI = (0, rI.k)(JI) ? (0, rI.y)(JI) : null;
+       return null !== iI && mI(II, iI)
+     }
```

#### 4. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L12` → after: `L22-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L22-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L22-L127) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L12)

```diff
-   43844: (DD, JD, FD) => {
+   44431: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => gI
+     });
+     var pI = iI(773),
+       rI = iI(44437),
+       mI = iI(42008);
+     async function EI(II) {
+       const JI = await (0, rI.f)({
+         Helmet: iI(44443),
+         Chestplate: iI(44446),
+         Gauntlets: iI(44453),
+         Leggings: iI(44457),
+         Boots: iI(44462)
+       } [pI.b[II]]);
+       try {
+ ... (90 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L16-L17` → after: `L130-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L130-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L130-L133) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L16-L17)

```diff
-       f: () => BD,
-       h: () => rD
+       h: () => XI,
+       i: () => xI,
+       l: () => kI,
+       o: () => LI
```
