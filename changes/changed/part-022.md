# Changed — Bundle Modifications Report (Part 022 / 082)

- **Updated at**: `2026-12-09T00:42 JST`
- **Part**: `22 / 82` (**254** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 021](part-021.md) · [Part 023 →](part-023.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/315.js` (0b7cto.2022fe5f → i61msn.7a9e44af · continued)

- **File**: `bundles/bloxd.io/chunks/js/315.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b)

#### 23. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L1274-L1457` → after: `L205-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L205-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/315.js#L205-L212) · [Before (L1274-L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/315.js#L1274-L1457)

```diff
-     var Zp = gx(42150),
-       Pp = gx(42211);
-     const Up = {
-       frozenFriend: 0,
-       crate: 1,
-       present: 2,
-       streak: 3
-     };
-     class bp {
-       constructor(xx, px, gx) {
-         this.api = xx, this.localPlayerId = px, this.store = gx, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1 … [truncated]
-           width: window.innerWidth,
-           height: window.innerHeight
-         }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = Fp(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = xx => {
-           this.bar = xx ? {
-             root: xx,
- ... (168 more removed lines; see GitHub link above)
+ 
+     function YP(PP, JP, RP, AP) {
+       var fP = JP.isTrusted && "number" === typeof JP.buttons,
+         sP = PP._maskedPresses || (PP._maskedPresses = {});
+       if (AP && (sP["Mouse" + (RP + 1)] = fP && 0 !== (JP.buttons & aP(RP))), fP && (-1 === RP && 0 !== JP.buttons && (PP._wheelButtonsReported = !0), -1 !== RP || PP._wheelButtonsReported))
+         for (var SP = 0; SP < 5; SP++) {
+           var GP = "Mouse" + (SP + 1);
+           SP === RP || !sP[GP] || !PP._keyStates[GP] || JP.buttons & aP(SP) || (sP[GP] = !1, iP(PP, GP))
```

#### 24. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L1470-L1526` → after: `L215-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L215-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/315.js#L215-L227) · [Before (L1470-L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/315.js#L1470-L1526)

```diff
-     const Fp = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
-       fp = xx => `${Math.max(0,(100-xx)/100*1.5).toFixed(1)}s`,
-       zp = "FortsHudActive";
-     class kp {
-       constructor(xx, px, gx) {
-         this.api = xx, this.localPlayerId = px, this.store = gx, this.element = null, this.frostElement = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.timers = new Map, this.bindElement = xx => {
-           this.element = xx, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null
-         }, this.bindFrost = xx => {
-           this.frostElement = xx
-         }, document.body.classList.add(zp)
-       }
-       frame() {
-         const xx = this.element;
-         if (!xx) return;
-         const px = performance.now(),
-           {
- ... (41 more removed lines; see GitHub link above)
+ 
+     function iP(PP, JP) {
+       const RP = {
+           code: JP,
+           preventDefault: () => {},
+           stopPropagation: () => {}
+         },
+         AP = fP;
+       fP = RP;
+       try {
+         WP(JP, !1, PP, RP)
+       } finally {
+         fP = AP
```

#### 25. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L1529-L1601` → after: `L230-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L230-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/315.js#L230-L247) · [Before (L1529-L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/315.js#L1529-L1601)

```diff
-     var sp = gx(3595),
-       ap = gx(110);
-     const wp = [22, 7, 22],
-       Np = [6, 8],
-       lp = .35,
-       Ip = 1 / .6,
-       cp = {
-         light: 30,
-         heavy: 120
-       },
-       vp = {
-         light: 12,
-         heavy: 50
-       };
-     class dp {
-       constructor(xx) {
- ... (57 more removed lines; see GitHub link above)
+ 
+     function WP(PP, JP, RP, AP) {
+       var fP = RP._keyBindmap[PP];
+       fP && (mP(RP._keyStates[PP], JP) && (RP._keyStates[PP] = JP, fP.forEach((PP => {
+         (!RP.filterEvents || RP.filterEvents(AP, PP)) && function(PP, JP, RP, AP) {
+           var fP = JP ? RP.pressCount : RP.releaseCount;
+           fP[PP] = (fP[PP] || 0) + 1;
+           var sP = RP._bindPressCount[PP] || 0;
+           (sP += JP ? 1 : -1) < 0 && (sP = 0);
+           RP._bindPressCount[PP] = sP;
+           var SP = RP.state[PP];
+           if (mP(SP, sP)) {
+             RP.state[PP] = sP > 0;
+             var GP = JP ? RP.down : RP.up;
+             RP.disabled || GP.emit(PP, AP)
+           }
+ ... (2 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L1603-L1639` → after: `L249-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L249-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/315.js#L249-L251) · [Before (L1603-L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/315.js#L1603-L1639)

```diff
-     class Yp {
-       constructor(xx) {
-         this.api = xx, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
-       }
-       add(xx, px, gx) {
-         const Zx = document.createElement("div");
-         Zx.className = gx ? "FortsSplat Froze" : "FortsSplat", Zx.hidden = !0;
-         for (let Px = 0; Px < 8; Px++) {
-           const xx = document.createElement("i");
-           xx.style.rotate = 45 * Px + "deg", Zx.append(xx)
-         }
-         if (gx) {
-           const xx = document.createElement("b");
-           xx.textContent = "FROZEN!", Zx.append(xx)
-         }
-         this.root.append(Zx), this.splats.push({
- ... (21 more removed lines; see GitHub link above)
+ 
+     function mP(PP, JP) {
+       return PP ? !JP : JP
```

#### 27. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L1641-L1705` → after: `L253-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L253-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/315.js#L253-L274) · [Before (L1641-L1705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/315.js#L1641-L1705)

```diff
-     const qp = function(xx, px, gx, Zx) {
-       let {
-         localPlayerId: Px
-       } = Zx;
-       const Ux = new ox;
-       let fx = null,
-         zx = null,
-         kx = null;
-       const sx = new dp(Ux);
-       let ax = null,
-         wx = null;
-       return {
-         onCreate: xx => {
-           ax = xx, fx = new kp(xx, Px, Ux), zx = new bp(xx, Px, Ux), kx = new Yp(xx), wx = (0, Fx.W)((0, bx.createElement)(rx, {
-             store: Ux,
-             reticle: fx,
- ... (49 more removed lines; see GitHub link above)
+   },
+   43054: (PP, JP, RP) => {
+     function AP(PP, JP, RP, AP, fP) {
+       var sP = {};
+       return Object.keys(AP).forEach((function(PP) {
+         sP[PP] = AP[PP]
+       })), sP.enumerable = !!sP.enumerable, sP.configurable = !!sP.configurable, ("value" in sP || sP.initializer) && (sP.writable = !0), sP = RP.slice().reverse().reduce((function(RP, AP) {
+         return AP(PP, JP, RP) || RP
+       }), sP), fP && void 0 !== sP.initializer && (sP.value = sP.initializer ? sP.initializer.call(fP) : void 0, sP.initializer = void 0), void 0 === sP.initializer && (Object.defineProperty(PP, JP, sP), sP = null), sP
+     }
+     RP.d(JP, {
+       e: () => AP
+     })
+   },
+   43052: (PP, JP, RP) => {
+     function AP(PP, JP, RP, AP) {
+ ... (6 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/316.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/316.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064)

#### 1. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/316.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/316.js#L4)

```diff
-   43673: (xx, px, gx) => {
+   45387: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/316.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/316.js#L6)

```diff
-       b: () => zx
+       e: () => vP,
+       i: () => wP,
+       m: () => gP
```

#### 3. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L8-L16` → after: `L10-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L10-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/316.js#L10-L54) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/316.js#L8-L16)

```diff
-     var Zx = gx(6329);
-     const Px = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];
- 
-     function Ux(xx) {
-       return new Promise(((px, gx) => {
-         xx.onsuccess = () => {
-           px(xx.result)
-         }, xx.onerror = () => {
-           gx(xx.error)
+     var AP = RP(43070),
+       fP = RP(2412),
+       sP = RP(1551),
+       SP = RP(45149),
+       GP = RP(45156),
+       lP = RP(45168);
+     const wP = new AP.e;
+     let IP = {};
+ 
+     function gP(PP) {
+       return IP[PP]
+     }
+     const jP = new sP.e;
+ 
+     function vP(PP) {
+       return jP.add(PP)
+ ... (29 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L18-L27` → after: `L56-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L56-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/316.js#L56-L200) · [Before (L18-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/316.js#L18-L27)

```diff
-       }))
-     }
- 
-     function bx(xx) {
-       return new Promise(((px, gx) => {
-         xx.oncomplete = () => {
-           px()
-         }, xx.onerror = () => {
-           gx(xx.error)
-         }, xx.onabort = () => {
+         fP.b.replaceAll(PP)
+       }(), yP({
+         kind: "roster",
+         members: gP,
+         settings: IP
+       })
+     })), (0, lP.k)(SP.K, (PP => {
+       const JP = (0, GP.d)(SP.K, PP);
+       if (void 0 !== JP) {
+         for (const {
+             aA: PP,
+             YA: RP,
+             iA: AP
+           }
+           of JP) IP[PP] = {
+           ...IP[PP],
+ ... (129 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L29-L40` → after: `L202-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L202-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/316.js#L202-L225) · [Before (L29-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/316.js#L29-L40)

```diff
-           gx(null !== (px = xx.error) && void 0 !== px ? px : new Error("IndexedDB transaction aborted"))
-         }
-       }))
-     }
- 
-     function Fx(xx) {
-       return IDBKeyRange.bound([xx], [xx, []])
-     }
- 
-     function fx(xx, px) {
-       return IDBKeyRange.bound([xx, px], [xx, px, []])
-     }
+           const AP = JP();
+           return null !== (RP = null === AP || void 0 === AP ? void 0 : AP.padMove(PP.x, PP.y, PP.speed, PP.headingOffset, PP.padBits, 0)) && void 0 !== RP && RP
+         },
+         blockAt: (PP, RP, AP) => {
+           const fP = JP();
+           return fP ? fP.chunks.lG(PP, RP, AP) : null
+         },
+         roomPlayers: () => SP.i.ids().length,
+         otherPlayerNames: () => {
+           var PP;
+           const RP = null === (PP = JP()) || void 0 === PP ? void 0 : PP.api.localId;
+           return SP.i.ids().filter((PP => +PP !== RP)).map((PP => SP.i.getName(PP))).filter((PP => !!PP))
+         },
+         clientOption: PP => AP.b.values[PP],
+         onTicks: PP => (0, sP.y)((JP => {
+           JP > 0 && PP()
+ ... (8 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L43-L52` → after: `L228-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L228-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/316.js#L228-L249) · [Before (L43-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/316.js#L43-L52)

```diff
-         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
-       }
-       get working() {
-         return !this.failed
-       }
-       static get supported() {
-         try {
-           return "undefined" !== typeof indexedDB
-         } catch {
-           return !1
+         this.members = new Map
+       }
+       apply(PP) {
+         const JP = {
+           added: [],
+           removed: [],
+           settingChanges: []
+         };
+         for (const AP of PP.GP) {
+           let PP = this.members.get(AP.lP);
+           if (PP || (PP = {
+               name: null,
+               settings: {}
+             }, this.members.set(AP.lP, PP), JP.added.push(AP.lP)), null !== AP.wP && (PP.name = AP.wP), null !== AP.IP || AP.gP.length > 0) {
+             const RP = null === AP.IP ? {} : JSON.parse(AP.IP);
+             Object.assign(PP.settings, RP);
+ ... (6 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L54-L65` → after: `L251-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L251-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/316.js#L251-L256) · [Before (L54-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/316.js#L54-L65)

```diff
-       }
-       putRecording(xx) {
-         this.write(["recordings"], (px => {
-           px.objectStore("recordings").put(xx)
-         }))
-       }
-       putVideoSequence(xx, px, gx) {
-         this.write(["recordings", "videoSequences"], (Zx => {
-           Zx.objectStore("recordings").put(xx), Zx.objectStore("videoSequences").put({
-             recordingId: xx.recordingId,
-             segmentId: px,
-             sequence: gx
+         for (const AP of PP.jP) {
+           const PP = this.members.get(AP);
+           var RP;
+           if (PP) this.members.delete(AP), JP.removed.push({
+             playerId: AP,
+             name: null !== (RP = PP.name) && void 0 !== RP ? RP : void 0
```

#### 8. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L172-L388` → after: `L259-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L259-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/316.js#L259-L271) · [Before (L172-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/316.js#L172-L388)

```diff
-       }
-       async deleteRecording(xx) {
-         const px = (await this.open()).transaction([...Px], "readwrite");
-         px.objectStore("recordings").delete(xx);
-         for (const gx of Px.slice(1)) px.objectStore(gx).delete(Fx(xx));
-         await bx(px)
-       }
-       async forgetSent(xx, px) {
-         const gx = (await this.open()).transaction([...Px], "readwrite"),
-           {
-             recordingId: Zx
-           } = xx;
-         gx.objectStore("recordings").put(xx);
-         for (const Px of px.videoSegmentIds) gx.objectStore("videoHeaders").delete([Zx, Px]), gx.objectStore("videoChunks").delete(fx(Zx, Px)), gx.objectStore("videoSequences").delete([Zx, Px]), gx.objectStore("videoProgress").delete([Zx, Px]);
-         for (const Px of px.telemetrySequences) gx.objectStore("telemetry").delete([Zx, Px]);
-         for (const Px of px.domSequences) gx.objectStore("dom").delete([Zx, Px]);
- ... (201 more removed lines; see GitHub link above)
+         return JP
+       }
+       has(PP) {
+         return this.members.has(PP)
+       }
+       ids() {
+         return [...this.members.keys()]
+       }
+       getName(PP) {
+         var JP, RP;
+         return null !== (JP = null === (RP = this.members.get(PP)) || void 0 === RP ? void 0 : RP.name) && void 0 !== JP ? JP : void 0
+       }
+       getSettings(PP) {
```

#### 9. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L390-L557` → after: `L273-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L273-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/316.js#L273-L275) · [Before (L390-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/316.js#L390-L557)

```diff
-         let gx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         this.segmentUploadUrl = xx, this.deadline = void 0, this.relay = void 0, this.deadline = gx.deadline, this.relay = null !== (px = gx.relay) && void 0 !== px ? px : null
-       }
-       requestPutUrl(xx) {
-         return this.presign(xx)
-       }
-       requestPostTargets(xx) {
-         return this.presign(xx)
-       }
-       async presign(xx) {
-         const px = await fetch(this.segmentUploadUrl, {
-           method: "POST",
-           headers: {
-             "Content-Type": "application/json"
-           },
-           body: JSON.stringify(xx),
- ... (152 more removed lines; see GitHub link above)
+         return null === (JP = this.members.get(PP)) || void 0 === JP ? void 0 : JP.settings
+       }
+       getSetting(PP, JP) {
```

#### 10. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L559-L821` → after: `L277-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L277-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/316.js#L277-L282) · [Before (L559-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/316.js#L559-L821)

```diff
-         this.failure ??= xx, this.stopWatchdog(), null === (px = this.worker) || void 0 === px || px.terminate(), this.worker = null;
-         for (const {
-             reject: gx
-           }
-           of this.waiting.values()) gx(xx);
-         this.waiting.clear()
-       }
-     }
-   },
-   43588: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => Px
-     });
-     var Zx = gx(43596);
- 
-     function Px(xx) {
- ... (247 more removed lines; see GitHub link above)
+         return null === (RP = this.members.get(PP)) || void 0 === RP ? void 0 : RP.settings[JP]
+       }
+       clear() {
+         this.members.clear()
+       }
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/317.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/317.js` (57 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9)

#### 1. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L4-L7)

```diff
-   43693: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => vz,
-       g: () => mw
+   43822: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       default: () => nJ
```

#### 2. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L8-L9) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L9)

```diff
-     const Zx = "0.9.4",
+     const AP = 2.5,
+       fP = 1500,
```

#### 3. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L11-L14` → after: `L11-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L11-L14) · [Before (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L11-L14)

```diff
-         DEBUG: !1,
-         LIB_VERSION: "1.438.7",
-         LIB_NAME: "web",
-         JS_SDK_VERSION: Zx
+         jingle: 3,
+         scatter: 2,
+         reindeer: 0,
+         mistletoe: 0
```

#### 4. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L16-L131` → after: `L16-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L16-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L16-L22) · [Before (L16-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L16-L131)

```diff
-     var Ux = Px;
-     const bx = "$early_access_features",
-       Fx = "$active_feature_flags",
-       fx = "$feature_flag_details",
-       zx = "$feature_flag_errors",
-       kx = "$feature_flag_evaluated_at",
-       sx = "$feature_flag_request_id",
-       ax = "$minimal_flag_called_events",
-       wx = "$enabled_feature_flags",
-       Nx = "$stored_group_properties",
-       lx = "$stored_person_properties",
-       Ix = "$flag_call_reported",
-       cx = "$flag_call_reported_session_id",
-       vx = "$feature_flag_payloads",
-       dx = "$override_feature_flags",
-       Yx = "$override_feature_flag_payloads",
- ... (100 more removed lines; see GitHub link above)
+     var SP = RP(71),
+       GP = RP(3902),
+       lP = RP(1337),
+       wP = RP.n(lP),
+       IP = RP(40473),
+       gP = RP(1442),
+       jP = RP(1781);
```

#### 5. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L134-L188` → after: `L25-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L25-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L25-L132) · [Before (L134-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L134-L188)

```diff
-       return -1 !== xx.indexOf(px)
-     }
-     const Ng = function(xx) {
-         return xx.trim()
-       },
-       lg = function(xx) {
-         return xx.replace(/^\$/, "")
-       };
- 
-     function Ig(xx) {
-       var px;
-       const gx = [];
-       return null !== (px = JSON.stringify(xx, (function(xx, px) {
-         if ("bigint" == typeof px) return px.toString();
-         if ("function" != typeof px && "symbol" != typeof px) {
-           if (px instanceof Error) return {
- ... (39 more removed lines; see GitHub link above)
+       (0, SP.useLayoutEffect)((() => {
+         if (!JP) return;
+         const RP = document.documentElement.classList;
+         return RP.add(PP), () => {
+           RP.remove(PP)
+         }
+       }), [PP, JP])
+     }
+     var yP = RP(40511),
+       zP = RP(23);
+     const pP = "fortsRoundChanged",
+       xP = "fortsSelfChanged",
+       LP = "fortsToastChanged",
+       HP = "fortsMarkersChanged",
+       ZP = "fortsRoundEndChanged",
+       nP = "fortsFrozenByChanged",
+ ... (92 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L191-L195` → after: `L135-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L135-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L135-L161) · [Before (L191-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L191-L195)

```diff
-       return null === xx || "object" != typeof xx
-     }
- 
-     function Qg(xx, px) {
-       return {}.toString.call(xx) === `[object ${px}]`
+       let {
+         className: JP
+       } = PP;
+       return (0, aP.jsx)("svg", {
+         className: JP,
+         viewBox: "-12 -12 24 24",
+         "aria-hidden": !0,
+         children: (0, aP.jsx)("g", {
+           stroke: "currentColor",
+           strokeWidth: "2.2",
+           strokeLinecap: "round",
+           fill: "none",
+           children: [0, 60, 120].map((PP => (0, aP.jsxs)("g", {
+             transform: `rotate(${PP})`,
+             children: [(0, aP.jsx)("line", {
+               x1: "0",
+ ... (11 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L199-L208` → after: `L165-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L165-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L165-L208) · [Before (L199-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L199-L208)

```diff
-       switch ({}.toString.call(xx)) {
-         case "[object Error]":
-         case "[object Exception]":
-         case "[object DOMException]":
-         case "[object DOMError]":
-         case "[object WebAssembly.Exception]":
-           return !0;
-         default:
-           return tg(xx, Error)
-       }
+       let {
+         className: JP
+       } = PP;
+       return (0, aP.jsxs)("svg", {
+         className: JP,
+         viewBox: "0 0 24 28",
+         "aria-hidden": !0,
+         children: [(0, aP.jsx)("circle", {
+           cx: "12",
+           cy: "19",
+           r: "7.5",
+           fill: "currentColor"
+         }), (0, aP.jsx)("circle", {
+           cx: "12",
+           cy: "8.5",
+           r: "5",
+ ... (28 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L212-L233` → after: `L212-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L212-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L212-L241) · [Before (L212-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L212-L233)

```diff
-       return "u" > typeof Event && tg(xx, Event)
-     }
- 
-     function tg(xx, px) {
-       try {
-         return xx instanceof px
-       } catch (xx) {
-         return !1
-       }
-     }
-     const Og = [!0, "true", 1, "1", "yes"],
-       Vg = xx => wg(Og, xx),
-       Mg = [!1, "false", 0, "0", "no"];
- 
-     function Gg(xx, px, gx, Zx, Px, Ux, bx) {
-       try {
- ... (6 more removed lines; see GitHub link above)
+       let {
+         className: JP
+       } = PP;
+       return (0, aP.jsxs)("svg", {
+         className: JP,
+         viewBox: "0 0 24 24",
+         "aria-hidden": !0,
+         children: [(0, aP.jsx)("rect", {
+           x: "3",
+           y: "9",
+           width: "18",
+           height: "13",
+           fill: "#d7263d"
+         }), (0, aP.jsx)("rect", {
+           x: "2",
+           y: "6",
+ ... (14 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L237-L275` → after: `L245-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L245-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L245-L259) · [Before (L237-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L237-L275)

```diff
-       return function() {
-         var px = this,
-           gx = arguments;
-         return new Promise((function(Zx, Px) {
-           var Ux = xx.apply(px, gx);
- 
-           function bx(xx) {
-             Gg(Ux, Zx, Px, bx, Fx, "next", xx)
-           }
- 
-           function Fx(xx) {
-             Gg(Ux, Zx, Px, bx, Fx, "throw", xx)
-           }
-           bx(void 0)
-         }))
-       }
- ... (23 more removed lines; see GitHub link above)
+       let {
+         className: JP
+       } = PP;
+       return (0, aP.jsx)("svg", {
+         className: JP,
+         viewBox: "0 0 24 24",
+         "aria-hidden": !0,
+         children: (0, aP.jsx)("path", {
+           d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
+           fill: "#ffd23f",
+           stroke: "#12202e",
+           strokeWidth: "1.4",
+           strokeLinejoin: "round"
+         })
+       })
```

#### 10. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L277-L357` → after: `L261-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L261-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L261-L264) · [Before (L277-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L277-L357)

```diff
-     var Eg = class {
-       constructor(xx) {
-         this._buckets = {}, this._onBucketRateLimited = xx._onBucketRateLimited, this._bucketSize = mg(xx.bucketSize, 0, 100, xx._logger), this._refillRate = mg(xx.refillRate, 0, this._bucketSize, xx._logger), this._refillInterval = mg(xx.refillInterval, 0, 864e5, xx._logger)
-       }
-       _applyRefill(xx, px) {
-         const gx = Math.floor((px - xx.lastAccess) / this._refillInterval);
-         gx > 0 && (xx.tokens = Math.min(xx.tokens + gx * this._refillRate, this._bucketSize), xx.lastAccess = xx.lastAccess + gx * this._refillInterval)
-       }
-       consumeRateLimit(xx) {
-         var px;
-         const gx = Date.now(),
-           Zx = String(xx);
-         let Px = this._buckets[Zx];
-         return Px ? this._applyRefill(Px, gx) : (Px = {
-           tokens: this._bucketSize,
-           lastAccess: gx
- ... (65 more removed lines; see GitHub link above)
+     const OP = {
+       gift: {
+         Icon: WP,
+         fill: "Gold"
```

#### 11. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L359-L366` → after: `L266-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L266-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L266-L305) · [Before (L359-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L359-L366)

```diff
-       iZ = function(xx, px, gx, Zx) {
-         px = px || "";
-         const Px = function(xx) {
-           return (null == xx ? void 0 : xx.brave) ? DZ : null
-         }(gx);
-         return Px || ((null == Zx ? void 0 : Zx.detectGoogleSearchApp) && wg(xx, "GSA/") ? WZ : wg(xx, " OPR/") && wg(xx, "Mini") ? "Opera Mini" : wg(xx, " OPR/") ? kZ : SZ.test(xx) ? PZ : wg(xx, "IEMobile") || wg(xx, "WPDesktop") ? zZ : wg(xx, "OculusBrowser") ? TZ : wg(xx, "Sam … [truncated]
-           return wg(xx, ZZ) && !wg(xx, bZ) && !wg(xx, Rg)
-         }(xx))(xx, px) ? wg(xx, jg) ? vZ : ZZ : wg(xx, "PaleMoon/") ? XZ : wg(xx, "Waterfox/") ? yZ : wg(xx, aZ) ? aZ : wg(xx, "MSIE") || wg(xx, "Trident/") ? fZ : wg(xx, "Gecko") ? aZ : "")
+       crate: {
+         Icon: function(PP) {
+           let {
+             className: JP
+           } = PP;
+           return (0, aP.jsxs)("svg", {
+             className: JP,
+             viewBox: "0 0 24 24",
+             "aria-hidden": !0,
+             children: [(0, aP.jsx)("rect", {
+               x: "3",
+               y: "4",
+               width: "18",
+               height: "16",
+               fill: "#c98a4b",
+               stroke: "#12202e",
+ ... (24 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L368-L396` → after: `L307-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L307-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L307-L344) · [Before (L368-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L368-L396)

```diff
-       rZ = {
-         [zZ]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
-         [sZ]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
-         [bZ]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
-         [FZ]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
-         "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
-         [ZZ]: [tZ],
-         [vZ]: [tZ],
-         [kZ]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
-         [aZ]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
-         [wZ]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
-         [LZ]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
-         [PZ]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), tZ],
-         [cZ]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
-         [UZ]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
-         [TZ]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
- ... (13 more removed lines; see GitHub link above)
+       jingle: {
+         Icon: function(PP) {
+           let {
+             className: JP
+           } = PP;
+           return (0, aP.jsxs)("svg", {
+             className: JP,
+             viewBox: "0 0 24 24",
+             "aria-hidden": !0,
+             children: [(0, aP.jsx)("path", {
+               d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
+               fill: "#ffcc4d",
+               stroke: "#12202e",
+               strokeWidth: "1.4",
+               strokeLinejoin: "round"
+             }), (0, aP.jsx)("path", {
+ ... (22 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L398-L406` → after: `L346-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L346-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L346-L376) · [Before (L398-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L398-L406)

```diff
-       mZ = function(xx, px, gx, Zx) {
-         const Px = iZ(xx, px, gx, Zx),
-           Ux = rZ[Px];
-         if (og(Ux)) return null;
-         for (let bx = 0; Ux.length > bx; bx++) {
-           const px = xx.match(Ux[bx]);
-           if (px) return parseFloat(px[px.length - 2])
-         }
-         return null
+       scatter: {
+         Icon: function(PP) {
+           let {
+             className: JP
+           } = PP;
+           return (0, aP.jsxs)("svg", {
+             className: JP,
+             viewBox: "0 0 24 24",
+             "aria-hidden": !0,
+             children: [(0, aP.jsx)("path", {
+               d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
+               stroke: "#12202e",
+               strokeWidth: "5.6",
+               strokeLinecap: "round",
+               fill: "none"
+             }), (0, aP.jsx)("path", {
+ ... (15 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L408-L442` → after: `L378-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L378-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L378-L425) · [Before (L408-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L408-L442)

```diff
-       EZ = [
-         [new RegExp("Xbox; Xbox (.*?)[);]", "i"), xx => [IZ, xx && xx[1] || ""]],
-         [new RegExp(NZ, "i"), [NZ, ""]],
-         [new RegExp(lZ, "i"), [lZ, ""]],
-         [SZ, [PZ, ""]],
-         [new RegExp(dZ, "i"), (xx, px) => {
-           if (/Phone/.test(px) || /WPDesktop/.test(px)) return [YZ, ""];
-           if (new RegExp(jg).test(px) && !/IEMobile\b/.test(px)) return ["Windows Mobile", ""];
-           const gx = /Windows NT ([0-9.]+)/i.exec(px);
-           if (gx && gx[1]) {
-             let xx = uZ[gx[1]] || "";
-             return /arm/i.test(px) && (xx = "RT"), [dZ, xx]
-           }
-           return [dZ, ""]
-         }],
-         [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, xx => xx && xx[3] ? ["iOS", [xx[3], xx[4], xx[5] || "0"].join(".")] : ["iOS", ""]],
- ... (19 more removed lines; see GitHub link above)
+       reindeer: {
+         Icon: function(PP) {
+           let {
+             className: JP
+           } = PP;
+           return (0, aP.jsxs)("svg", {
+             className: JP,
+             viewBox: "0 0 24 24",
+             "aria-hidden": !0,
+             children: [(0, aP.jsxs)("g", {
+               stroke: "#b9773e",
+               strokeWidth: "2.2",
+               strokeLinecap: "round",
+               fill: "none",
+               children: [(0, aP.jsx)("path", {
+                 d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
+ ... (32 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L444-L445` → after: `L427-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L427-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L427-L476) · [Before (L444-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L444-L445)

```diff
-       RZ = function(xx) {
-         return GZ.test(xx) ? NZ : MZ.test(xx) ? lZ : VZ.test(xx) ? IZ : new RegExp(hZ, "i").test(xx) ? hZ : new RegExp("(Windows Phone|WPDesktop)", "i").test(xx) ? YZ : /iPad/.test(xx) ? pZ : /iPod/.test(xx) ? "iPod Touch" : /iPhone/.test(xx) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\ … [truncated]
+       mistletoe: {
+         Icon: function(PP) {
+           let {
+             className: JP
+           } = PP;
+           return (0, aP.jsxs)("svg", {
+             className: JP,
+             viewBox: "0 0 24 24",
+             "aria-hidden": !0,
+             children: [(0, aP.jsx)("path", {
+               d: "M12 2 L12 8",
+               stroke: "#c8102e",
+               strokeWidth: "2",
+               strokeLinecap: "round"
+             }), (0, aP.jsx)("path", {
+               d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
+ ... (34 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L447-L451` → after: `L478-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L478-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L478-L499) · [Before (L447-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L447-L451)

```diff
-       AZ = function(xx, px) {
-         var gx;
-         const Zx = RZ(xx);
-         return Zx === pZ || Zx === xZ || "Kobo" === Zx || "Kindle Fire" === Zx || Zx === oZ ? Ag : Zx === NZ || Zx === IZ || Zx === lZ || Zx === hZ ? "Console" : Zx === gZ ? "Wearable" : Zx ? jg : "Android" === (null == px ? void 0 : px.userAgentDataPlatform) && (null !== (gx = n … [truncated]
-         var Px, Ux, bx
+       warm: {
+         Icon: function(PP) {
+           let {
+             className: JP
+           } = PP;
+           return (0, aP.jsxs)("svg", {
+             className: JP,
+             viewBox: "0 0 24 24",
+             "aria-hidden": !0,
+             children: [(0, aP.jsx)("path", {
+               d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
+               fill: "#ff7a1a",
+               stroke: "#12202e",
+               strokeWidth: "1.4",
+               strokeLinejoin: "round"
+             }), (0, aP.jsx)("path", {
+ ... (6 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L453-L539` → after: `L501-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L501-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L501-L537) · [Before (L453-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L453-L539)

```diff
-       xP = /\bFBAV\/(\d+(?:\.\d+)*)/i,
-       pP = [
-         [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
-         [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
-         [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", xP],
-         [/\bFBAN\/EMA\b/i, "Facebook Lite", xP],
-         [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", xP],
-         [/\bLinkedInApp(?:\]?\/(\d+(?:\.\d+)*))?\b/i, "LinkedIn"],
-         [/\bTwitter(?:Android| for (?:iPhone|iPad|Android))(?:\/(\d+(?:\.\d+)*))?\b/i, "Twitter"],
-         [/\b(?:musical_ly|trill)(?:[_/](\d+\.\d+(?:\.\d+)*))?(?=\b|_)/i, "TikTok", /\bapp_version\/(\d+(?:\.\d+)*)/i],
-         [/\b(?:MicroMessenger|WeChat)\/(\d+(?:\.\d+)*)?/i, "WeChat"],
-         [/\bLine\/(\d+(?:\.\d+)*)?/i, "Line"],
-         [/\bGSA\/(\d+(?:\.\d+)*)?/i, "Google"],
-         [/\[Pinterest\/(?:iOS|Android)\b|\bPinterest(?: for (?:Android(?: Tablet)?|iOS))?\/(\d+(?:\.\d+)*)/i, "Pinterest"],
-         [/\b(?:WA4A|WAiOS)\/(\d+(?:\.\d+)*)?/i, "WhatsApp"],
-         [/\bSnapchat[ /](\d+(?:\.\d+)*)?/i, "Snapchat"],
- ... (71 more removed lines; see GitHub link above)
+       snowflake: {
+         Icon: YP,
+         fill: "Ice"
+       },
+       snowman: {
+         Icon: iP,
+         fill: "Ice"
+       },
+       star: {
+         Icon: mP,
+         fill: "Pine"
+       },
+       wall: {
+         Icon: function(PP) {
+           let {
+             className: JP
+ ... (21 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L544-L559` → after: `L541-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L541-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L541-L554) · [Before (L544-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L544-L559)

```diff
-     function zP(xx, px) {
-       return "string" == typeof(gx = xx) && fP.test(gx) ? xx : px();
-       var gx
-     }
- 
-     function kP(xx, px) {
-       const gx = new Error(px);
-       try {
-         Object.defineProperty(gx, "name", {
-           value: xx,
-           writable: !0,
-           enumerable: !0,
-           configurable: !0
-         })
-       } catch (xx) {}
-       return gx
+     function rP(PP) {
+       let {
+         icon: JP,
+         className: RP
+       } = PP;
+       if (!JP || !(JP in OP)) return null;
+       const {
+         Icon: AP,
+         fill: fP
+       } = OP[JP];
+       return (0, aP.jsx)("div", {
+         className: `FortsBadge Fill-${fP}${RP?` ${RP}`:""}`,
+         children: (0, aP.jsx)(AP, {})
+       })
```

#### 19. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L563` → after: `L559-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L559-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L559-L580) · [Before (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L563)

```diff
-       return xx ? xx.split("#")[0] : xx
+       const [JP, RP] = (0, SP.useState)(null);
+       return (0, SP.useLayoutEffect)((() => {
+         if (!PP) return;
+         const JP = [XP.h, XP.l].map((PP => document.querySelector(`.${PP}`))).filter((PP => null !== PP)),
+           AP = () => {
+             const AP = PP.getBoundingClientRect();
+             let fP = null;
+             for (const PP of JP) {
+               const JP = PP.getBoundingClientRect();
+               var sP;
+               if (JP.width > 0 && AP.left < JP.right + XP.e && AP.right > JP.left - XP.e) fP = Math.max(null !== (sP = fP) && void 0 !== sP ? sP : 0, Math.ceil(JP.bottom) + XP.e / 2)
+             }
+             RP(fP)
+           };
+         AP();
+         const fP = new ResizeObserver(AP);
+ ... (6 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L567-L571` → after: `L599-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L599-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L599-L653) · [Before (L567-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L567-L571)

```diff
-       try {
-         return xx()
-       } catch (xx) {
-         return
-       }
+       let {
+         toast: JP,
+         team: RP
+       } = PP;
+       const {
+         t: AP
+       } = (0, gP.A)(), fP = function(PP) {
+         const [, JP] = (0, SP.useState)(0);
+         return (0, SP.useEffect)((() => {
+           const RP = PP ? PP.until - performance.now() : 0;
+           if (RP <= 0) return;
+           const AP = window.setTimeout((() => {
+             JP((PP => PP + 1))
+           }), RP);
+           return () => {
+             window.clearTimeout(AP)
+ ... (39 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L574-L576` → after: `L656-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L656-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L656-L669) · [Before (L574-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L574-L576)

```diff
-     function wP(xx, px) {
-       const gx = setTimeout(xx, px);
-       return null != gx && gx.unref && (null == gx || gx.unref()), gx
+     function kP(PP) {
+       let {
+         icon: JP,
+         text: RP
+       } = PP;
+       return (0, aP.jsxs)("div", {
+         className: "FortsStep",
+         children: [(0, aP.jsx)(rP, {
+           icon: JP,
+           className: "FortsStepBadge"
+         }), (0, aP.jsx)("span", {
+           children: RP
+         })]
+       })
```

#### 22. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L579-L580` → after: `L748-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L748-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L748-L783) · [Before (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L579-L580)

```diff
-     function NP(xx, px, gx) {
-       return lP.apply(this, arguments)
+     function eP(PP) {
+       let {
+         store: JP
+       } = PP;
+       const {
+         t: RP
+       } = (0, gP.A)(), [AP, fP] = (0, jP.l)(TP, JP.board);
+       return AP || 0 !== fP.length ? (0, aP.jsxs)("div", {
+         className: "FortsStarBoard",
+         children: [AP && (0, aP.jsxs)("div", {
+           className: "FortsStarBoardNext",
+           children: [RP("snowballFortsHud:nextMapLabel"), (0, aP.jsx)("b", {
+             children: AP
+           })]
+         }), fP.length > 0 && (0, aP.jsxs)("div", {
+           className: "FortsStarBoardTitle",
+ ... (20 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L583-L592` → after: `L798-L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L798-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L798-L834) · [Before (L583-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L583-L592)

```diff
-     function lP() {
-       return (lP = Sg((function*(xx, px, gx) {
-         let Zx;
-         try {
-           return yield Promise.race([xx, new Promise(((xx, Px) => {
-             Zx = wP((() => {
-               try {
-                 null == gx || gx(), xx()
-               } catch (xx) {
-                 Px(xx)
+     function BP(PP) {
+       let {
+         store: JP
+       } = PP;
+       const {
+         t: RP
+       } = (0, gP.A)(), AP = (0, jP.l)(DP, JP.item), fP = (0, yP.e)(AP.endsAt);
+       if (!AP.item || fP <= 0) return null;
+       const SP = sP[AP.item];
+       return (0, aP.jsxs)("div", {
+         className: wP()("FortsItemChip", `Item-${AP.item}`),
+         children: [(0, aP.jsx)(rP, {
+           icon: AP.item,
+           className: "FortsItemBadge"
+         }), (0, aP.jsxs)("div", {
+           className: "FortsItemBody",
+ ... (21 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L594-L599` → after: `L836-L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L836-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L836-L839) · [Before (L594-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L594-L599)

```diff
-             }), px)
-           }))])
-         } finally {
-           clearTimeout(Zx)
-         }
-       }))).apply(this, arguments)
+             })
+           })]
+         })]
+       }, `${AP.item}${AP.endsAt}`)
```

#### 25. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L603-L607` → after: `L871-L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L871-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L871-L916) · [Before (L603-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L603-L607)

```diff
-       return IP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
-         return typeof xx
-       } : function(xx) {
-         return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
-       }, IP(xx)
+       let {
+         store: JP,
+         reticle: RP,
+         markers: AP
+       } = PP;
+       const fP = (0, jP.l)(pP, JP.round),
+         sP = (0, jP.l)(xP, JP.self),
+         SP = (0, jP.l)(LP, JP.toasts),
+         GP = (0, jP.l)(HP, JP.markers),
+         lP = (0, jP.l)(nP, JP.frozenBy),
+         wP = "roundEnd" === (0, jP.l)(ZP, JP.roundEnd).wire[0],
+         gP = "round" === fP.wire[0] ? fP.wire[1] : null;
+       return (0, aP.jsxs)(aP.Fragment, {
+         children: [(0, aP.jsx)(PJ, {
+           wire: GP,
+           markers: AP
+ ... (30 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L610-L628` → after: `L982-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L982-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L982-L1006) · [Before (L610-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L610-L628)

```diff
-     function cP(xx, px, gx) {
-       return (px = function(xx) {
-         var px = function(xx) {
-           if ("object" != IP(xx) || !xx) return xx;
-           var px = xx[Symbol.toPrimitive];
-           if (void 0 !== px) {
-             var gx = px.call(xx, "string");
-             if ("object" != IP(gx)) return gx;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return String(xx)
-         }(xx);
-         return "symbol" == IP(px) ? px : px + ""
-       }(px)) in xx ? Object.defineProperty(xx, px, {
-         value: gx,
-         enumerable: !0,
- ... (3 more removed lines; see GitHub link above)
+     function bP(PP) {
+       let {
+         round: JP
+       } = PP;
+       const {
+         t: RP
+       } = (0, gP.A)(), AP = Math.max(0, Math.ceil((0, yP.e)(JP.endsAt)));
+       if ("round" !== JP.wire[0]) return null;
+       const fP = JP.wire[5],
+         sP = "starting" === fP ? Math.ceil(JP.wire[4] / 1e3) : AP;
+       return (0, aP.jsxs)("div", {
+         className: wP()("FortsClock", {
+           Urgent: "starting" !== fP && AP <= 10
+         }),
+         children: ["blizzard" === fP && (0, aP.jsx)("span", {
+           className: "FortsClockTag",
+ ... (9 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L631-L639` → after: `L1042-L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1042-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L1042-L1069) · [Before (L631-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L631-L639)

```diff
-     function vP(xx, px) {
-       var gx = Object.keys(xx);
-       if (Object.getOwnPropertySymbols) {
-         var Zx = Object.getOwnPropertySymbols(xx);
-         px && (Zx = Zx.filter((function(px) {
-           return Object.getOwnPropertyDescriptor(xx, px).enumerable
-         }))), gx.push.apply(gx, Zx)
-       }
-       return gx
+     function EP(PP) {
+       let {
+         self: JP
+       } = PP;
+       const {
+         frost: RP,
+         frostMax: AP,
+         frozenEndsAt: fP
+       } = JP;
+       return RP <= 0 || 0 !== fP ? null : (0, aP.jsxs)(aP.Fragment, {
+         children: [(0, aP.jsx)("div", {
+           className: "FortsChill",
+           style: {
+             opacity: RP / AP
+           }
+         }), (0, aP.jsx)("div", {
+ ... (12 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L643-L653` → after: `L1073-L1225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1073-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L1073-L1225) · [Before (L643-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L643-L653)

```diff
-       for (var px = 1; arguments.length > px; px++) {
-         var gx = null != arguments[px] ? arguments[px] : {};
-         px % 2 ? vP(Object(gx), !0).forEach((function(px) {
-           cP(xx, px, gx[px])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(gx)) : vP(Object(gx)).forEach((function(px) {
-           Object.defineProperty(xx, px, Object.getOwnPropertyDescriptor(gx, px))
-         }))
-       }
-       return xx
-     }
-     let YP, qP, hP, nP;
+       let {
+         self: JP,
+         frozenByName: RP,
+         markers: AP
+       } = PP;
+       const {
+         t: fP
+       } = (0, gP.A)(), sP = (0, yP.e)(JP.frozenEndsAt), SP = 0 !== JP.frozenEndsAt && sP > 0, GP = (0, yP.e)(JP.protectedEndsAt) > 0 && 0 !== JP.protectedEndsAt;
+       return vP("FortsStateFrozen", SP), SP ? (0, aP.jsxs)("div", {
+         className: wP()("FortsFrozen", {
+           Thawing: JP.thawing
+         }),
+         children: [(0, aP.jsx)("div", {
+           className: "FortsFrost"
+         }), (0, aP.jsxs)("div", {
+           className: "FortsFrozenCard",
+ ... (137 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L656-L664` → after: `L1228-L1349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1228-L1349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L1228-L1349) · [Before (L656-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L656-L664)

```diff
-       var px;
-       const gx = globalThis._posthogChunkIds,
-         Zx = globalThis._debugIds;
-       if (!gx && !Zx) return;
-       const Px = gx ? Object.keys(gx) : [],
-         Ux = Zx ? Object.keys(Zx) : [];
-       if (nP && LP(gx, Px, qP) && LP(Zx, Ux, hP)) return nP;
-       qP = gx ? dP({}, gx) : void 0, hP = Zx ? dP({}, Zx) : void 0, nP = {}, null !== (px = YP) && void 0 !== px || (YP = {});
-       const bx = (px, gx) => {
+       let {
+         toast: JP,
+         className: RP
+       } = PP;
+       const AP = function(PP) {
+         const [, JP] = (0, SP.useState)(0);
+         (0, SP.useEffect)((() => {
+           if (!PP) return;
+           const RP = [PP.until, PP.until + JJ].map((PP => window.setTimeout((() => {
+             JP((PP => PP + 1))
+           }), Math.max(0, PP - performance.now()))));
+           return () => {
+             for (const PP of RP) window.clearTimeout(PP)
+           }
+         }), [PP]);
+         const RP = performance.now();
+ ... (106 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L666` → after: `L1351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L1351) · [Before (L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L666)

```diff
-           const px = gx[Px];
+           const [JP, wP, gP, jP, vP, yP] = this.store.markers[IP], zP = this.markers.get(IP);
```

#### 31. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L668-L671` → after: `L1353-L1365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1353-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L1353-L1365) · [Before (L668-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L668-L671)

```diff
-           const Ux = null == YP ? void 0 : YP[Px];
-           if (Ux) {
-             nP[Ux] = px;
-             continue
+           this.target[0] = wP, this.target[1] = gP + 3.3, this.target[2] = jP;
+           const pP = PP.projectWorldPosToViewport(this.target),
+             xP = null !== pP && void 0 !== pP ? pP : PP.projectWorldPosToScreenPos(this.target),
+             LP = (0, fJ.b)({
+               x: xP.x,
+               y: xP.y,
+               text: pP
+             }, RP, this.viewport),
+             HP = !pP || LP.x !== xP.x || LP.y !== xP.y;
+           if (HP && this.touch && LP.y > 55 && (LP.x = Math.min(LP.x, 78)), HP) {
+             this.spreadOnEdge(LP);
+             const PP = Math.round(180 * Math.atan2((LP.y - 50) / 100 * this.viewport.height, (LP.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
+             this.shownEdgeDeg.get(IP) !== PP && (this.shownEdgeDeg.set(IP, PP), zP.marker.style.setProperty("--edgeDeg", 5 * PP + "deg"))
```

#### 32. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L673-L680` → after: `L1367-L1372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1367-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L1367-L1372) · [Before (L673-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L673-L680)

```diff
-           const bx = xx(Px);
-           for (let xx = bx.length - 1; xx >= 0; xx--) {
-             var Zx;
-             const gx = null === (Zx = bx[xx]) || void 0 === Zx ? void 0 : Zx.filename;
-             if (gx) {
-               nP[gx] = px, YP[Px] = gx;
-               break
-             }
+           HP || this.spreadOnScreen(LP);
+           const ZP = !HP && Math.hypot((LP.x - 50) / 100 * this.viewport.width, (LP.y - 50) / 100 * this.viewport.height) < lP;
+           if (this.showFlags(IP, zP.marker, HP, ZP), (0, AJ.b)(zP.marker, Math.round(100 * LP.x) / 100, Math.round(100 * LP.y) / 100), "frozenFriend" === JP) {
+             const JP = fP && !SP ? Math.hypot(fP[0] - wP, fP[2] - jP) : 1 / 0,
+               RP = this.runThaw(IP, zP, JP <= AP, vP, yP, sP);
+             JP <= AP && (GP = Math.max(GP, RP)), this.drawRing(IP, PP, wP, gP, jP, JP)
```

#### 33. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L683-L693` → after: `L1375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L1375) · [Before (L683-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L683-L693)

```diff
-       };
-       return Zx && bx(Ux, Zx), gx && bx(Px, gx), nP
-     }
- 
-     function LP(xx, px, gx) {
-       return xx && gx ? px.length === Object.keys(gx).length && px.every((px => xx[px] === gx[px])) : xx === gx
-     }
-     var TP = class {
-       constructor(xx, px) {
-         let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-         this.coercers = xx, this.stackParser = px, this.modifiers = gx
+         this.showBar(GP), this.turnArrow(PP.cameraHeading)
```

#### 34. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L695-L707` → after: `L1377-L1393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1377-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L1377-L1393) · [Before (L695-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L695-L707)

```diff
-       buildFromUnknown(xx) {
-         let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         const gx = px && px.mechanism || {
-             handled: !0,
-             type: "generic"
-           },
-           Zx = this.buildCoercingContext(gx, px, 0).apply(xx),
-           Px = this.buildParsingContext(px),
-           Ux = this.parseStacktrace(Zx, Px);
-         return {
-           $exception_list: this.convertToExceptionList(Ux, gx),
-           $exception_level: "error"
-         }
+       dispose() {
+         window.removeEventListener("resize", this.ZH), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this … [truncated]
+       }
+       runThaw(PP, JP, RP, AP, sP, SP) {
+         let GP = this.thaw.get(PP);
+         GP || (GP = {
+           shownPct: 0,
+           enteredAt: 0,
+           inRange: !1,
+           seconds: ""
+         }, this.thaw.set(PP, GP)), RP && !GP.inRange && (GP.enteredAt = SP);
+         let lP = 0;
+         var wP;
+         (sP && (lP = AP + (SP - this.store.markersAt) / fP * 100), RP && (lP = Math.max(lP, (SP - GP.enteredAt) / fP * 100)), lP = RP || sP ? Math.min(100, Math.max(lP, GP.shownPct)) : 0, RP !== GP.inRange && (GP.inRange = RP, JP.marker.classList.toggle("InRange", RP)), Math.roun … [truncated]
+         GP.shownPct = lP;
+         const IP = lJ(lP);
+ ... (1 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L709-L714` → after: `L1395-L1397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1395-L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L1395-L1397) · [Before (L709-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L709-L714)

```diff
-       modifyFrames(xx) {
-         var px = this;
-         return Sg((function*() {
-           for (const gx of xx) gx.stacktrace && gx.stacktrace.frames && Yg(gx.stacktrace.frames) && (gx.stacktrace.frames = yield px.applyModifiers(gx.stacktrace.frames));
-           return xx
-         }))()
+       showFlags(PP, JP, RP, AP) {
+         const fP = (RP ? 1 : 0) | (AP ? 2 : 0);
+         this.shownFlags.get(PP) === fP && this.shownMarkerEls.get(PP) === JP || (this.shownFlags.set(PP, fP), this.shownMarkerEls.set(PP, JP), JP.classList.toggle("AtEdge", RP), JP.classList.toggle("NearCentre", AP))
```

#### 36. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L716-L722` → after: `L1399-L1408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1399-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L1399-L1408) · [Before (L716-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L716-L722)

```diff
-       coerceFallback(xx) {
-         var px;
-         return {
-           type: "Error",
-           value: "Unknown error",
-           stack: null === (px = xx.syntheticException) || void 0 === px ? void 0 : px.stack,
-           synthetic: !0
+       spreadOnScreen(PP) {
+         const {
+           width: JP,
+           height: RP
+         } = this.viewport;
+         for (let AP = 0; AP < 4; AP++) {
+           const AP = this.screenPlaced.find((AP => Math.hypot((AP.x - PP.x) / 100 * JP, (AP.y - PP.y) / 100 * RP) < 52));
+           if (!AP) break;
+           const fP = PP.x >= AP.x ? 1 : -1;
+           PP.x = Math.max(2, Math.min(98, AP.x + fP * (60 / JP) * 100))
```

#### 37. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L724-L734` → after: `L1410-L1412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1410-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L1410-L1412) · [Before (L724-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L724-L734)

```diff
-       }
-       parseStacktrace(xx, px) {
-         var gx;
-         let Zx, Px;
-         if (null != xx.cause && (Zx = this.parseStacktrace(xx.cause, px)), "" != xx.stack && null != xx.stack) try {
-           Px = this.applyChunkIds(this.stackParser(xx.stack, xx.synthetic ? px.skipFirstLines : 0), px.chunkIdMap)
-         } catch (xx) {}
-         return dP(dP({}, xx), {}, {
-           cause: Zx,
-           stack: Px,
-           errors: null === (gx = xx.errors) || void 0 === gx ? void 0 : gx.map((xx => this.parseStacktrace(xx, px)))
+         this.screenPlaced.push({
+           x: PP.x,
+           y: PP.y
```

#### 38. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L737-L743` → after: `L1415-L1427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1415-L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L1415-L1427) · [Before (L737-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L737-L743)

```diff
-       applyChunkIds(xx, px) {
-         return xx.map((xx => (xx.filename && px && (xx.chunk_id = px[xx.filename]), xx)))
-       }
-       applyCoercers(xx, px) {
-         for (const gx of this.coercers)
-           if (gx.match(xx)) return gx.coerce(xx, px);
-         return this.coerceFallback(px)
+       spreadOnEdge(PP) {
+         const {
+           width: JP,
+           height: RP
+         } = this.viewport, AP = Math.abs(PP.x - 50) / 100 >= Math.abs(PP.y - 50) / 100 - .001 && (PP.x < 10 || PP.x > 90);
+         for (let fP = 0; fP < 6; fP++) {
+           if (!this.edgePlaced.some((AP => Math.hypot((AP.x - PP.x) / 100 * JP, (AP.y - PP.y) / 100 * RP) < 48))) break;
+           AP ? PP.y = Math.min(90, PP.y + 48 / RP * 100) : PP.x = Math.min(90, PP.x + 48 / JP * 100)
+         }
+         this.edgePlaced.push({
+           x: PP.x,
+           y: PP.y
+         })
```

#### 39. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L745-L751` → after: `L1429-L1438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1429-L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L1429-L1438) · [Before (L745-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L745-L751)

```diff
-       applyModifiers(xx) {
-         var px = this;
-         return Sg((function*() {
-           let gx = xx;
-           for (const xx of px.modifiers) gx = yield xx(gx);
-           return gx
-         }))()
+       showBar(PP) {
+         var JP;
+         if (!this.bar) return;
+         const RP = Math.round(PP);
+         if (RP === this.barShownPct) return;
+         const AP = RP >= 0;
+         if (AP !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", AP), this.barShownPct = RP, RP < 0) return;
+         null === (JP = this.bar.fill) || void 0 === JP || JP.style.setProperty("transform", `scaleX(${RP/100})`);
+         const fP = lJ(PP);
+         this.bar.seconds && fP !== this.barSeconds && (this.barSeconds = fP, this.bar.seconds.textContent = fP)
```

#### 40. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L753-L785` → after: `L1440-L1441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1440-L1441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L1440-L1441) · [Before (L753-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L753-L785)

```diff
-       convertToExceptionList(xx, px) {
-         const gx = [],
-           Zx = (xx, Px, Ux) => {
-             var bx;
-             const Fx = gx.length,
-               fx = void 0 === Px ? dP(dP({
-                 type: "string" == typeof px.type && px.type.length > 0 ? px.type : "generic"
-               }, "boolean" == typeof px.handled ? {
-                 handled: px.handled
-               } : void 0 === px.handled ? {
-                 handled: !0
-               } : {}), {}, {
-                 synthetic: "boolean" == typeof px.synthetic ? px.synthetic : xx.synthetic,
-                 exception_id: Fx
-               }) : {
-                 type: "chained",
- ... (17 more removed lines; see GitHub link above)
+       keepThawFor(PP) {
+         PP !== this.shownCount && (this.shownCount = PP, this.thaw.clear())
```

#### 41. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L787` → after: `L1443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L1443) · [Before (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L787)

```diff
-       buildParsingContext(xx) {
+       drawRing(PP, JP, RP, fP, sP, SP) {
```

#### 42. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L789-L791` → after: `L1445-L1457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1445-L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L1445-L1457) · [Before (L789-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L789-L791)

```diff
-         return {
-           chunkIdMap: oP(this.stackParser),
-           skipFirstLines: null !== (px = xx.skipFirstLines) && void 0 !== px ? px : 1
+         const lP = this.rings.get(PP);
+         if (!lP) return;
+         const wP = SP <= AP;
+         lP.group.classList.contains("InRange") !== wP && lP.group.classList.toggle("InRange", wP);
+         let IP = "";
+         if (SP <= 24) {
+           let PP = !1;
+           for (let SP = 0; SP <= 40; SP++) {
+             const GP = SP / 40 * Math.PI * 2;
+             this.target[0] = RP + Math.cos(GP) * AP, this.target[1] = fP + .06, this.target[2] = sP + Math.sin(GP) * AP;
+             const lP = JP.projectWorldPosToViewport(this.target);
+             lP ? (IP += `${PP?"L":"M"}${lP.x.toFixed(2)} ${lP.y.toFixed(2)}`, PP = !0) : PP = !1
+           }
```

#### 43. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L794-L808` → after: `L1462-L1467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1462-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L1462-L1467) · [Before (L794-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L794-L808)

```diff
-       getAggregateErrors(xx) {
-         try {
-           if (Kg(xx)) {
-             let gx = Object.getPrototypeOf(xx);
-             for (let Zx = 0; gx && 100 > Zx; Zx++) {
-               var px;
-               const Zx = null === (px = Object.getOwnPropertyDescriptor(gx, "constructor")) || void 0 === px ? void 0 : px.value;
-               if ("function" == typeof Zx && "AggregateError" === Zx.name) {
-                 const px = xx.errors;
-                 return Yg(px) ? px : void 0
-               }
-               gx = Object.getPrototypeOf(gx)
-             }
-           }
-         } catch (xx) {}
+       turnArrow(PP) {
+         const [JP, RP, AP] = this.store.frozenBy;
+         if (!this.arrow || !JP || !this.api.checkValid(this.localPlayerId)) return;
+         const fP = this.api.YH(this.localPlayerId),
+           sP = Math.round(180 * (Math.atan2(RP - fP[0], AP - fP[2]) - PP) / Math.PI);
+         sP !== this.shownArrowDeg && (this.shownArrowDeg = sP, this.arrow.style.transform = `rotate(${sP}deg)`)
```

#### 44. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1003-L1120` → after: `L1470-L1516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1470-L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L1470-L1516) · [Before (L1003-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L1003-L1120)

```diff
-     var mP = class {
-         match(xx) {
-           return this.isDOMException(xx) || this.isDOMError(xx)
-         }
-         coerce(xx, px) {
-           const gx = Lg(xx.stack);
-           return {
-             type: this.getType(xx),
-             value: this.getValue(xx),
-             stack: gx ? xx.stack : void 0,
-             cause: xx.cause ? px.next(xx.cause) : void 0,
-             synthetic: !1
-           }
-         }
-         getType(xx) {
-           return this.isDOMError(xx) ? "DOMError" : "DOMException"
- ... (102 more removed lines; see GitHub link above)
+     const GJ = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
+       lJ = PP => `${Math.max(0,(100-PP)/100*1.5).toFixed(1)}s`,
+       wJ = "FortsHudActive";
+     class IJ {
+       constructor(PP, JP, RP) {
+         this.api = PP, this.localPlayerId = JP, this.store = RP, this.element = null, this.frostElement = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.timers = new Map, this.bindElement = PP => {
+           this.element = PP, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null
+         }, this.bindFrost = PP => {
+           this.frostElement = PP
+         }, document.body.classList.add(wJ)
+       }
+       frame() {
+         const PP = this.element;
+         if (!PP) return;
+         const JP = performance.now(),
+           {
+ ... (31 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1122-L1206` → after: `L1518-L1537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1518-L1537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L1518-L1537) · [Before (L1122-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L1122-L1206)

```diff
-       return ""
-     }
-     var gU = class {
-         match(xx) {
-           return "object" == typeof xx && null !== xx
-         }
-         coerce(xx, px) {
-           var gx, Zx;
-           const Px = this.getErrorPropertyFromObject(xx);
-           return Px ? px.apply(Px) : {
-             type: this.getType(xx),
-             value: this.getValue(xx),
-             stack: null !== (gx = this.getStack(xx)) && void 0 !== gx ? gx : null === (Zx = px.syntheticException) || void 0 === Zx ? void 0 : Zx.stack,
-             level: this.isSeverityLevel(xx.level) ? xx.level : "error",
-             synthetic: !0
-           }
- ... (69 more removed lines; see GitHub link above)
+       dispose() {
+         for (const PP of this.timers.values()) window.clearTimeout(PP);
+         document.body.classList.remove(wJ), this.element = null
+       }
+       flash(PP, JP) {
+         const RP = this.element;
+         RP && (RP.classList.remove(PP), RP.offsetWidth, RP.classList.add(PP), window.clearTimeout(this.timers.get(PP)), this.timers.set(PP, window.setTimeout((() => {
+           RP.classList.remove(PP)
+         }), JP)))
+       }
+     }
+     var gJ = RP(3587),
+       jJ = RP(115);
+     const vJ = [22, 7, 22],
+       yJ = [6, 8],
+       zJ = .35,
+ ... (4 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1243-L1244` → after: `L1540-L1541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1540-L1541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L1540-L1541) · [Before (L1243-L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L1243-L1244)

```diff
-         enabled: !0,
-         max_bytes: 32768
+         light: 12,
+         heavy: 50
```

#### 47. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1246-L1254` → after: `L1543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L1543) · [Before (L1246-L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L1246-L1254)

```diff
- 
-     function kU(xx) {
-       var px;
-       return xx ? {
-         enabled: null !== (px = xx.enabled) && void 0 !== px ? px : zU.enabled,
-         max_bytes: aU(xx.max_bytes, zU.max_bytes)
-       } : dP({}, zU)
-     }
-     var sU = class {
+     class HJ {
```

#### 48. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1256-L1299` → after: `L1545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L1545) · [Before (L1256-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L1256-L1299)

```diff
-         this._entries = [], this._totalBytes = 0, this._config = kU(xx)
-       }
-       setConfig(xx) {
-         this._config = kU(xx), this._trimToMaxBytes()
-       }
-       add(xx) {
-         const px = function(xx) {
-           let px;
-           try {
-             px = Ig(xx)
-           } catch (xx) {
-             return
-           }
-           try {
-             const xx = JSON.parse(px);
-             if (!hg(xx)) return;
- ... (28 more removed lines; see GitHub link above)
+         this.store = PP, this.tier = (0, jJ.isMobile)() ? LJ : xJ, this.system = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0]
```

#### 49. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1301-L1305` → after: `L1547-L1559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1547-L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L1547-L1559) · [Before (L1301-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L1301-L1305)

```diff
-       clear() {
-         this._entries = [], this._totalBytes = 0
-       }
-       size() {
-         return this._entries.length
+       onAfterRender(PP, JP) {
+         var RP;
+         const AP = performance.now(),
+           fP = 0 === this.lastMs ? 0 : Math.min(AP - this.lastMs, 250) / 1e3;
+         this.lastMs = AP;
+         const sP = this.perS();
+         if (sP <= 0 || !PP.particlesEnabled()) return void(this.budget = 0);
+         this.budget = Math.min(this.budget + sP * fP, sP / 4);
+         const SP = Math.floor(this.budget);
+         if (SP < 1) return;
+         this.budget -= SP, this.at[0] = JP[0], this.at[1] = JP[1] + 10, this.at[2] = JP[2];
+         const GP = null !== (RP = this.system) && void 0 !== RP ? RP : this.create(PP);
+         GP.moveTo(this.at, vJ), GP.emit(SP)
```

#### 50. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1307-L1311` → after: `L1561-L1600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1561-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L1561-L1600) · [Before (L1307-L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L1307-L1311)

```diff
-       _trimToMaxBytes() {
-         for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
-           const xx = this._entries.shift();
-           xx && (this._totalBytes -= xx.bytes)
-         }
+       dispose() {
+         var PP;
+         null === (PP = this.system) || void 0 === PP || PP.dispose(), this.system = null
+       }
+       perS() {
+         const PP = this.store.round.wire;
+         return "round" !== PP[0] ? 0 : "blizzard" === PP[5] || "suddenDeath" === PP[5] ? this.tier.heavy : this.tier.light
+       }
+       create(PP) {
+         return this.system = PP.createParticles({
+           texture: "square_particle",
+           capacity: Math.ceil(this.tier.heavy * yJ[1]),
+           minLifeTime: yJ[0] / pJ,
+           maxLifeTime: yJ[1] / pJ,
+           minEmitPower: 2 * pJ,
+           maxEmitPower: 2 * pJ * 1.3,
+ ... (24 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1320-L1325` → after: `L1603-L1605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1603-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L1603-L1605) · [Before (L1320-L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L1320-L1325)

```diff
-     const wU = xx => {
-       if ("string" != typeof xx) return xx;
-       try {
-         return JSON.parse(xx)
-       } catch (Px) {
-         return xx
+     class ZJ {
+       constructor(PP) {
+         this.api = PP, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
```

#### 52. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1327-L1393` → after: `L1607-L1612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1607-L1612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L1607-L1612) · [Before (L1327-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L1327-L1393)

```diff
-     };
- 
-     function NU(xx) {
-       return "string" == typeof xx || xx
-     }
- 
-     function lU(xx) {
-       return "string" == typeof xx ? xx : void 0
-     }
-     const IU = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$proce … [truncated]
-       cU = "NativeGzipValidationError",
-       vU = xx => xx.length >= 2 && 31 === xx[0] && 139 === xx[1],
-       dU = (xx, px) => xx === kg.GZipJS || px === kg.GZipJS || "gzip" === px,
-       YU = xx => !(!xx || "object" != typeof xx) && "NotReadableError" === ("name" in xx ? String(xx.name) : "");
-     let qU;
-     const hU = xx => {
- ... (51 more removed lines; see GitHub link above)
+       add(PP, JP, RP) {
+         const AP = document.createElement("div");
+         AP.className = RP ? "FortsSplat Froze" : "FortsSplat", AP.hidden = !0;
+         for (let fP = 0; fP < 8; fP++) {
+           const PP = document.createElement("i");
+           PP.style.rotate = 45 * fP + "deg", AP.append(PP)
```

#### 53. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1395-L1412` → after: `L1614-L1623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1614-L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L1614-L1623) · [Before (L1395-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L1395-L1412)

```diff
-         var Zx
-       })), LU.apply(this, arguments)
-     }
- 
-     function TU(xx, px) {
-       if (null == xx) return {};
-       var gx, Zx, Px = function(xx, px) {
-         if (null == xx) return {};
-         var gx = {};
-         for (var Zx in xx)
-           if ({}.hasOwnProperty.call(xx, Zx)) {
-             if (px.includes(Zx)) continue;
-             gx[Zx] = xx[Zx]
-           } return gx
-       }(xx, px);
-       if (Object.getOwnPropertySymbols) {
- ... (2 more removed lines; see GitHub link above)
+         if (RP) {
+           const PP = document.createElement("b");
+           PP.textContent = "FROZEN!", AP.append(PP)
+         }
+         this.root.append(AP), this.splats.push({
+           element: AP,
+           victimId: PP,
+           feet: JP,
+           until: performance.now() + (RP ? 800 : 450)
+         })
```

#### 54. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1414-L1470` → after: `L1625-L1635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1625-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L1625-L1635) · [Before (L1414-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L1414-L1470)

```diff
-       return Px
-     }
-     const CU = "[redacted]",
-       HU = /^[A-Za-z0-9+/\n\r]+=*$/,
-       BU = /^[A-Za-z0-9_-]+={0,2}$/,
-       eU = /[-_]/,
-       XU = /^data:[^,\s]*;base64,/i,
-       yU = /^[A-Za-z0-9+/_-]+={0,2}$/,
-       DU = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
-       JU = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
-       QU = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
-       KU = /[\s<>"]/,
-       WU = new RegExp(QU.source, "i"),
-       tU = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
-       OU = new RegExp(`^${tU.source}`, "i"),
-       VU = new RegExp(tU.source, "gi"),
- ... (41 more removed lines; see GitHub link above)
+       frame(PP) {
+         if (0 === this.splats.length) return;
+         const JP = performance.now();
+         this.splats = this.splats.filter((RP => {
+           var AP;
+           if (JP >= RP.until) return RP.element.remove(), !1;
+           const fP = null !== (AP = this.api.getPositionView(RP.victimId)) && void 0 !== AP ? AP : RP.feet;
+           this.target[0] = fP[0], this.target[1] = fP[1] + 1.1, this.target[2] = fP[2];
+           const sP = PP.projectWorldPosToViewport(this.target);
+           return (0, AJ.e)(RP.element, !sP), sP && (0, AJ.b)(RP.element, sP.x, sP.y), !0
+         }))
```

#### 55. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1472-L1475` → after: `L1637-L1638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1637-L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L1637-L1638) · [Before (L1472-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L1472-L1475)

```diff
-       return {
-         changed: Zx,
-         lastFieldSensitive: Px,
-         serialized: gx.toString()
+       dispose() {
+         this.root.remove(), this.splats = []
```

#### 56. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1478-L1484` → after: `L1641-L1651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1641-L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L1641-L1651) · [Before (L1478-L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L1478-L1484)

```diff
- 
-     function Pb(xx, px) {
-       if (!xx.includes("=")) return {
-         value: Ub(xx, px),
-         lastFieldSensitive: !1
-       };
-       const gx = Zb(xx, px);
+     const nJ = function(PP, JP, RP, AP) {
+       let {
+         localPlayerId: fP
+       } = AP;
+       const sP = new hP;
+       let lP = null,
+         wP = null,
+         IP = null;
+       const gP = new HJ(sP);
+       let jP = null,
+         vP = null;
```

#### 57. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1486-L1707` → after: `L1653-L1687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1653-L1687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/317.js#L1653-L1687) · [Before (L1486-L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/317.js#L1486-L1707)

```diff
-         value: gx.changed ? gx.serialized : xx,
-         lastFieldSensitive: gx.lastFieldSensitive
-       }
-     }
- 
-     function Ub(xx, px) {
-       return px ? fb(xx, {
-         allowNestedUrls: !1,
-         stripPunctuation: !0
-       }) : WU.test(xx) ? CU : xx
-     }
- 
-     function bb(xx, px, gx) {
-       return "#" === xx ? !px.fragment && (px.fragment = !0) : "?" === xx && (px.fragment ? "=" !== gx && !px.fragmentQuery && (px.fragmentQuery = !0) : !px.query && (px.query = !0))
-     }
- 
- ... (206 more removed lines; see GitHub link above)
+         onCreate: PP => {
+           jP = PP, lP = new IJ(PP, fP, sP), wP = new SJ(PP, fP, sP), IP = new ZJ(PP), vP = (0, GP.R)((0, SP.createElement)(UP, {
+             store: sP,
+             reticle: lP,
+             markers: wP
+           }))
+         },
+         onClose: () => {
+           var PP, JP, RP, AP;
+           null === (PP = vP) || void 0 === PP || PP(), null === (JP = lP) || void 0 === JP || JP.dispose(), lP = null, null === (RP = wP) || void 0 === RP || RP.dispose(), wP = null, null === (AP = IP) || void 0 === AP || AP.dispose(), IP = null, gP.dispose(), jP = null
+         },
+         onAfterRender: (PP, JP) => {
+           var RP, AP, sP;
+           null === (RP = lP) || void 0 === RP || RP.frame(), null === (AP = wP) || void 0 === AP || AP.frame(JP), null === (sP = IP) || void 0 === sP || sP.frame(JP), jP && gP.onAfterRender(jP, jP.getPositionView(fP))
+         },
+         onPlayerClick: PP => {
+ ... (19 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/318.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/318.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c)

#### 1. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L5-L36` → after: `L569-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L569-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/318.js#L569-L723) · [Before (L5-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/318.js#L5-L36)

```diff
-     gx.r(px), gx.d(px, {
-       playDocsSound: () => fx
-     });
-     var Zx = gx(6900),
-       Px = gx(39782),
-       Ux = gx(1444),
-       bx = gx(39788);
-     const Fx = new Map;
- 
-     function fx(xx, px, gx, fx, zx) {
-       let kx, sx = 0;
-       if (px) kx = new Zx.Howl({
-         src: [`${Ux.clientSideServerUrls.staticUrl}/sounds/music/${xx}.mp3`],
-         html5: !0,
-         volume: gx
-       });
- ... (16 more removed lines; see GitHub link above)
+     RP.d(JP, {
+       e: () => fP
+     });
+     var AP = RP(43952);
+ 
+     function fP(PP) {
+       const JP = (new TextEncoder).encode(PP);
+       return {
+         bytes: (0, AP.c)(JP),
+         inflatedBytes: JP.byteLength
+       }
+     }
+   },
+   43972: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => sP
+ ... (139 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L38-L39` → after: `L725-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L725-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/318.js#L725-L729) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/318.js#L38-L39)

```diff
-         Ix = () => {
-           zx.onPlay(wx())
+         creatorGrants: []
+       }), IP = (0, AP.i)(JSON.stringify(wP())), gP = [];
+       let jP = {
+           request: wP(),
+           items: []
```

#### 3. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L41-L42` → after: `L731-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L731-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/318.js#L731-L734) · [Before (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/318.js#L41-L42)

```diff
-         cx = () => {
-           lx(!1)
+         vP = IP;
+       const yP = (PP, JP) => {
+           var RP;
+           return "domSegments" === JP ? null !== (RP = PP.manifest.domSegments) && void 0 !== RP ? RP : [] : "creatorGrants" === JP ? PP.creatorGrants : PP.manifest[JP]
```

#### 4. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L44-L74` → after: `L736-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L736-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/318.js#L736-L821) · [Before (L44-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/318.js#L44-L74)

```diff
-         vx = (px, gx) => {
-           console.error(`Could not play docs sound ${xx}`, gx), lx(!0)
-         },
-         dx = (gx, Zx) => {
-           px || Fx.get(xx) !== kx || (Fx.delete(xx), kx.unload()), vx(gx, Zx)
-         };
-       return kx.on("play", Ix, ax), kx.once("end", cx, ax), kx.once("loaderror", dx), kx.once("playerror", vx, ax), {
-         pause: () => {
-           kx.pause(ax)
-         },
-         resume: () => {
-           kx.play(ax)
-         },
-         seek: xx => {
-           const px = wx(),
-             gx = Math.max(xx, 0);
- ... (15 more removed lines; see GitHub link above)
+         zP = (PP, JP, RP) => RP + (PP.length > 0 ? 1 : "domSegments" === JP.list ? SP : 0);
+       for (const fP of JP) {
+         const PP = (0, AP.i)(JSON.stringify(fP.value));
+         let JP = yP(jP.request, fP.list);
+         jP.items.length > 0 && (vP + zP(JP, fP, PP) > RP || JP.length >= sP) && (gP.push(jP), jP = {
+           request: wP(),
+           items: []
+         }, vP = IP, JP = yP(jP.request, fP.list)), vP += zP(JP, fP, PP), "domSegments" === fP.list && (jP.request.manifest.domSegments = JP), JP.push(fP.value), jP.items.push(fP)
+       }
+       return gP.push(jP), gP
+     }
+ 
+     function lP(PP) {
+       let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fP;
+       return GP(PP, function(PP) {
+         var JP;
+ ... (70 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/319.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/319.js` (349 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9)

#### 1. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L4)

```diff
-   44319: (xx, px, gx) => {
+   44074: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L6-L7)

```diff
-       b: () => Ix,
-       e: () => dx
+       d: () => Hw,
+       h: () => Mv
```

#### 3. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L9-L22` → after: `L9-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L9-L143) · [Before (L9-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L9-L22)

```diff
-     var Zx = gx(44117),
-       Px = gx(44122),
-       Ux = gx(44223),
-       bx = gx(40693),
-       Fx = gx(40666),
-       fx = gx(44328),
-       zx = gx(42401),
-       kx = gx(40711),
-       sx = gx(44002),
-       ax = gx(41721),
-       wx = gx(41373),
-       Nx = gx(44071),
-       lx = gx(44143);
-     let Ix = (() => {
+     const AP = "0.9.4",
+       fP = {
+         DEBUG: !1,
+         LIB_VERSION: "1.438.7",
+         LIB_NAME: "web",
+         JS_SDK_VERSION: AP
+       };
+     var sP = fP;
+     const SP = "$early_access_features",
+       GP = "$active_feature_flags",
+       lP = "$feature_flag_details",
+       wP = "$feature_flag_errors",
+       IP = "$feature_flag_evaluated_at",
+       gP = "$feature_flag_request_id",
+       jP = "$minimal_flag_called_events",
+       vP = "$enabled_feature_flags",
+ ... (119 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L24-L69` → after: `L145-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L145-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L145-L157) · [Before (L24-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L24-L69)

```diff
-       let px, gx, kx, Ix, cx, vx, dx, Yx, qx, hx, nx, ox, Lx, Tx, Cx, Hx, Bx, ex, Xx = fx.b,
-         yx = [],
-         Dx = [],
-         Jx = [],
-         Qx = [],
-         Kx = [],
-         Wx = [],
-         tx = [],
-         Ox = [],
-         Vx = [],
-         Mx = [],
-         Gx = [],
-         Sx = [],
-         ux = [],
-         ix = [],
-         rx = [],
- ... (30 more removed lines; see GitHub link above)
+       const RP = [];
+       return null !== (JP = JSON.stringify(PP, (function(PP, JP) {
+         if ("bigint" == typeof JP) return JP.toString();
+         if ("function" != typeof JP && "symbol" != typeof JP) {
+           if (JP instanceof Error) return {
+             name: JP.name,
+             message: JP.message,
+             stack: JP.stack
+           };
+           if (JP && "object" == typeof JP) {
+             for (; RP.length > 0 && RP[RP.length - 1] !== this;) RP.pop();
+             if (RP.includes(JP)) return "[Circular]";
+             RP.push(JP)
```

#### 5. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L146-L369` → after: `L161-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L161-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L161-L175) · [Before (L146-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L146-L369)

```diff
-         applyVerticalCorrection() {
-           const xx = this.absoluteRotation.toEulerAngles();
-           this.projectionPlaneTilt = this._scene.useRightHandedSystem ? -xx.x : xx.x
-         }
-         get globalPosition() {
-           return this._globalPosition
-         }
-         getActiveMeshes() {
-           return this._activeMeshes
-         }
-         isActiveMesh(xx) {
-           return -1 !== this._activeMeshes.indexOf(xx)
-         }
-         isReady() {
-           let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-           if (xx)
- ... (208 more removed lines; see GitHub link above)
+       }))) && void 0 !== JP ? JP : "null"
+     }
+     const pR = Object.prototype,
+       xR = pR.hasOwnProperty,
+       LR = pR.toString,
+       HR = Array.isArray || function(PP) {
+         return "[object Array]" === LR.call(PP)
+       },
+       ZR = PP => "function" == typeof PP,
+       nR = PP => PP === Object(PP) && !HR(PP),
+       DR = PP => {
+         if (nR(PP)) {
+           for (const JP in PP)
+             if (xR.call(PP, JP)) return !1;
+           return !0
```

#### 6. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L371-L614` → after: `L177-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L177-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L177-L192) · [Before (L371-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L371-L614)

```diff
-         static GetConstructorFromName(px, gx, Zx) {
-           let Px = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-             Ux = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
-           const bx = fx.b.Construct(px, gx, Zx, {
-             interaxial_distance: Px,
-             isStereoscopicSideBySide: Ux
-           });
-           return bx || (() => xx._CreateDefaultParsedCamera(gx, Zx))
-         }
-         computeWorldMatrix() {
-           return this.getWorldMatrix()
-         }
-         _calculateHandednessMultiplier() {
-           let xx = this.pG().useRightHandedSystem ? -1 : 1;
-           return this.parent && this.parent._getWorldMatrixDeterminant() < 0 && (xx *= -1), xx
-         }
- ... (228 more removed lines; see GitHub link above)
+         return !1
+       },
+       TR = PP => void 0 === PP,
+       hR = PP => "[object String]" == LR.call(PP),
+       aR = PP => hR(PP) && 0 === PP.trim().length,
+       YR = PP => null === PP,
+       iR = PP => TR(PP) || YR(PP),
+       WR = PP => "[object Number]" == LR.call(PP) && PP == PP,
+       mR = PP => WR(PP) && PP > 0,
+       OR = PP => "[object Boolean]" === LR.call(PP),
+       rR = PP => jR(IR, PP),
+       XR = PP => jR(gR, PP);
+ 
+     function oR(PP) {
+       return null === PP || "object" != typeof PP
+     }
```

#### 7. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L617-L632` → after: `L195-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L195-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L195-L207) · [Before (L617-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L617-L632)

```diff
-       const gx = xx.type,
-         Zx = Ix.GetConstructorFromName(gx, xx.name, px, xx.interaxial_distance, xx.isStereoscopicSideBySide),
-         Px = lx.e.Parse(Zx, xx, px);
-       if (void 0 !== xx.parentId && (Px._waitingParentId = xx.parentId), void 0 !== xx.parentInstanceIndex && (Px._waitingParentInstanceIndex = xx.parentInstanceIndex), Px.inputs && (Px.inputs.parse(xx), Px._setupInputs()), xx.upVector && (Px.upVector = Fx.o.FromArray(xx.upVector … [truncated]
-         const px = xx.interaxial_distance ? {
-           interaxialDistance: xx.interaxial_distance
-         } : {};
-         Px.setCameraRigMode(xx.cameraRigMode, px)
-       }
-       if (xx.animations) {
-         for (let px = 0; px < xx.animations.length; px++) {
-           const gx = xx.animations[px],
-             Zx = (0, kx.e)("BABYLON.Animation");
-           Zx && Px.animations.push(Zx.Parse(gx))
-         }
-         fx.b.ParseAnimationRanges(Px, xx, px)
+       return {}.toString.call(PP) === `[object ${JP}]`
+     }
+ 
+     function cR(PP) {
+       switch ({}.toString.call(PP)) {
+         case "[object Error]":
+         case "[object Exception]":
+         case "[object DOMException]":
+         case "[object DOMError]":
+         case "[object WebAssembly.Exception]":
+           return !0;
+         default:
+           return kR(PP, Error)
```

#### 8. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L638-L639` → after: `L211-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L211-L212) · [Before (L638-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L638-L639)

```diff
-     function dx() {
-       vx || (vx = !0, Ix.Parse = cx)
+     function FR(PP) {
+       return "u" > typeof Event && kR(PP, Event)
```

#### 9. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L641-L679` → after: `L214-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L214-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L214-L219) · [Before (L641-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L641-L679)

```diff
-   },
-   44336: (xx, px, gx) => {
-     gx.d(px, {
-       e: () => Px
-     });
-     var Zx = gx(40666);
-     class Px {
-       constructor(xx, px, gx) {
-         this._cameraPosition = px, this._behavior = gx, this.activeInput = !1, this.speed = 1, this.dxx = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia =  … [truncated]
-       }
-       computeCurrentFrameDeltas() {
-         const xx = this._scene.uN().getDeltaTime(),
-           px = this._getEffectiveDeltaMs(xx);
-         if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 ===  … [truncated]
-         this.panDeltaCurrentFrame.dgx(0), this.rotationDeltaCurrentFrame.dgx(0), this.zoomDeltaCurrentFrame = 0;
-         (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.Egx(this._calculateCurrentVelocity(this._p … [truncated]
- ... (23 more removed lines; see GitHub link above)
+ 
+     function kR(PP, JP) {
+       try {
+         return PP instanceof JP
+       } catch (PP) {
+         return !1
```

#### 10. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L681-L682` → after: `L221-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L221-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L221-L231) · [Before (L681-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L681-L682)

```diff
-       _getEffectiveDeltaMs(xx) {
-         return xx > 0 ? xx : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
+     }
+     const qR = [!0, "true", 1, "1", "yes"],
+       eR = PP => jR(qR, PP),
+       dR = [!1, "false", 0, "0", "no"];
+ 
+     function KR(PP, JP, RP, AP, fP, sP, SP) {
+       try {
+         var GP = PP[sP](SP),
+           lP = GP.value
+       } catch (PP) {
+         return void RP(PP)
```

#### 11. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L684-L694` → after: `L233-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L233-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L233-L251) · [Before (L684-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L684-L694)

```diff
-       _calculateCurrentVelocity(xx, px, gx) {
-         let Zx = xx;
-         const Px = this._scene.uN().getDeltaTime(),
-           Ux = this._getEffectiveDeltaMs(Px);
-         if (0 === Ux) return Zx;
-         const bx = this.getFrameIndependentDecay(gx);
-         if (Zx *= bx, 0 !== px || this.activeInput) {
-           const xx = 1 - gx;
-           Zx += px / Ux * (xx > 0 ? (1 - bx) / xx : 1)
-         } else Math.abs(Zx) < 1e-6 && (Zx = 0);
-         return Zx
+       GP.done ? JP(lP) : Promise.resolve(lP).then(AP, fP)
+     }
+ 
+     function BR(PP) {
+       return function() {
+         var JP = this,
+           RP = arguments;
+         return new Promise((function(AP, fP) {
+           var sP = PP.apply(JP, RP);
+ 
+           function SP(PP) {
+             KR(sP, AP, fP, SP, GP, "next", PP)
+           }
+ 
+           function GP(PP) {
+             KR(sP, AP, fP, SP, GP, "throw", PP)
+ ... (3 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L697-L704` → after: `L254-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L254-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L254-L279) · [Before (L697-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L697-L704)

```diff
-   },
-   44342: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => Zx
-     });
-     class Zx {
-       constructor(xx, px) {
-         this.inputMap = [], this.handlers = xx, this._createDefaultEntries = px, this.resetInputMap()
+     const QR = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatal … [truncated]
+       CR = new Map,
+       MR = function(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+         if (!PP) return !1;
+         const RP = function(PP, JP) {
+             let RP = "";
+             for (let AP = 0; JP.length > AP; AP++) {
+               const PP = JP[AP];
+               RP += PP.length + ":" + PP
+             }
+             return PP.length + ":" + PP + "|" + JP.length + ":" + RP
+           }(PP, JP),
+           AP = CR.get(RP);
+         if (void 0 !== AP) return AP;
+         const fP = PP.toLowerCase(),
+ ... (10 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L706-L709` → after: `L281-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L281-L283) · [Before (L706-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L706-L709)

```diff
-       resolveInteraction(xx, px) {
-         for (const gx of this.inputMap)
-           if (gx.source === xx && this._entryMatches(gx, px)) return gx;
-         return null
+       _applyRefill(PP, JP) {
+         const RP = Math.floor((JP - PP.lastAccess) / this._refillInterval);
+         RP > 0 && (PP.tokens = Math.min(PP.tokens + RP * this._refillRate, this._bucketSize), PP.lastAccess = PP.lastAccess + RP * this._refillInterval)
```

#### 14. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L711-L712` → after: `L285-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L285-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L285-L293) · [Before (L711-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L711-L712)

```diff
-       resetInputMap() {
-         this.inputMap = this._createDefaultEntries?.() ?? []
+       consumeRateLimit(PP) {
+         var JP;
+         const RP = Date.now(),
+           AP = String(PP);
+         let fP = this._buckets[AP];
+         return fP ? this._applyRefill(fP, RP) : (fP = {
+           tokens: this._bucketSize,
+           lastAccess: RP
+         }, this._buckets[AP] = fP), 0 === fP.tokens || (fP.tokens--, 0 === fP.tokens && (null === (JP = this._onBucketRateLimited) || void 0 === JP || JP.call(this, PP)), 0 === fP.tokens)
```

#### 15. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L714-L719` → after: `L295-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L295-L296) · [Before (L714-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L714-L719)

```diff
-       getEntry(xx, px, gx) {
-         const Zx = this.inputMap;
-         for (let Px = 0; Px < Zx.length; Px++) {
-           const Ux = Zx[Px];
-           if (Ux.source === xx && Ux.interaction === px && this._entryConditionsMatch(Ux, gx)) return Ux
-         }
+       stop() {
+         this._buckets = {}
```

#### 16. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L721-L726` → after: `L298-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L298-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L298-L404) · [Before (L721-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L721-L726)

```diff
-       getEntries(xx, px, gx) {
-         const Zx = [],
-           Px = this.inputMap;
-         for (let Ux = 0; Ux < Px.length; Ux++) {
-           const bx = Px[Ux];
-           bx.source === xx && bx.interaction === px && this._entryConditionsMatch(bx, gx) && Zx.push(bx)
+     };
+     const bR = "Mobile",
+       VR = "Android",
+       ER = "Tablet",
+       uR = "Android Tablet",
+       PA = "iPad",
+       JA = "Apple Watch",
+       RA = "Safari",
+       AA = "BlackBerry",
+       fA = "Samsung Internet",
+       sA = "Chrome",
+       SA = "Chrome iOS",
+       GA = "Internet Explorer",
+       lA = "Internet Explorer Mobile",
+       wA = "Opera",
+       IA = "Microsoft Edge",
+ ... (91 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L728-L757` → after: `L406-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L406-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L406-L483) · [Before (L728-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L728-L757)

```diff
-         return Zx
-       }
-       addEntry(xx) {
-         const px = this._entrySpecificity(xx);
-         let gx = this.inputMap.length;
-         for (let Zx = 0; Zx < this.inputMap.length; Zx++)
-           if (this._entrySpecificity(this.inputMap[Zx]) < px) {
-             gx = Zx;
-             break
-           } this.inputMap.splice(gx, 0, xx)
-       }
-       setInteraction(xx, px, gx) {
-         const Zx = this.resolveInteraction(xx, px);
-         return Zx && this._entryCoversAllConditionsOf(Zx, px) ? (Zx.interaction = gx, !0) : (this.addEntry({
-           source: xx,
-           ...px ?? {},
- ... (14 more removed lines; see GitHub link above)
+         return null
+       },
+       tA = [
+         [new RegExp("Xbox; Xbox (.*?)[);]", "i"), PP => [zA, PP && PP[1] || ""]],
+         [new RegExp(vA, "i"), [vA, ""]],
+         [new RegExp(yA, "i"), [yA, ""]],
+         [BA, [AA, ""]],
+         [new RegExp(LA, "i"), (PP, JP) => {
+           if (/Phone/.test(JP) || /WPDesktop/.test(JP)) return [HA, ""];
+           if (new RegExp(bR).test(JP) && !/IEMobile\b/.test(JP)) return ["Windows Mobile", ""];
+           const RP = /Windows NT ([0-9.]+)/i.exec(JP);
+           if (RP && RP[1]) {
+             let PP = QA[RP[1]] || "";
+             return /arm/i.test(JP) && (PP = "RT"), [LA, PP]
+           }
+           return [LA, ""]
+ ... (62 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L761-L768` → after: `L486-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L486-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L486-L495) · [Before (L761-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L761-L768)

```diff
-       setInteractions(xx, px, gx) {
-         let Zx = 0;
-         const Px = this.inputMap;
-         for (let Ux = 0; Ux < Px.length; Ux++) {
-           const bx = Px[Ux];
-           bx.source === xx && this._entryMatches(bx, px) && (bx.interaction = gx, Zx++)
-         }
-         return Zx
+       return JP
+     }
+ 
+     function ff(PP, JP) {
+       if (!JP) return PP;
+       let RP = [];
+       try {
+         RP = Object.keys(JP)
+       } catch (PP) {
+         RP = []
```

#### 19. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L770-L796` → after: `L497-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L497-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L497-L502) · [Before (L770-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L770-L796)

```diff
-       _entryMatches(xx, px) {
-         switch (xx.source) {
-           case "pointer":
-             return (void 0 === xx.button || xx.button === px?.button) && this._matchModifiers(xx.modifiers, px?.modifiers);
-           case "wheel":
-             return this._matchModifiers(xx.modifiers, px?.modifiers);
-           case "touch":
-             return void 0 === xx.touchCount || xx.touchCount === px?.touchCount;
-           case "keyboard":
-             return (void 0 === xx.key || (Array.isArray(xx.key) ? -1 !== xx.key.indexOf(px?.key ?? -1) : xx.key === px?.key)) && this._matchModifiers(xx.modifiers, px?.modifiers)
-         }
-       }
-       _entryConditionsMatch(xx, px) {
-         if (!px) return !0;
-         switch (xx.source) {
-           case "pointer":
- ... (11 more removed lines; see GitHub link above)
+       for (const AP of RP) {
+         let RP;
+         try {
+           RP = JP[AP]
+         } catch (PP) {
+           RP = Rf
```

#### 20. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L799-L809` → after: `L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L511) · [Before (L799-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L799-L809)

```diff
-       _entrySpecificity(xx) {
-         let px = 0;
-         return "button" in xx && void 0 !== xx.button && px++, "key" in xx && void 0 !== xx.key && px++, "touchCount" in xx && void 0 !== xx.touchCount && px++, "modifiers" in xx && xx.modifiers && px++, px
-       }
-       _matchModifiers(xx, px) {
-         return !xx || (void 0 === xx.ctrl || xx.ctrl === (px?.ctrl ?? !1)) && ((void 0 === xx.shift || xx.shift === (px?.shift ?? !1)) && (void 0 === xx.alt || xx.alt === (px?.alt ?? !1)))
-       }
-       _entryModifiersMatch(xx, px) {
-         if (!px) return !xx;
-         return void 0 !== px.ctrl || void 0 !== px.shift || void 0 !== px.alt ? (void 0 === px.ctrl || xx?.ctrl === px.ctrl) && ((void 0 === px.shift || xx?.shift === px.shift) && (void 0 === px.alt || xx?.alt === px.alt)) : !xx || void 0 === xx.ctrl && void 0 === xx.shift && voi … [truncated]
-       }
+       return PP
```

#### 21. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L811-L835` → after: `L513-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L513-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L513-L533) · [Before (L811-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L811-L835)

```diff
-   },
-   44314: (xx, px, gx) => {
-     gx.d(px, {
-       c: () => cx,
-       e: () => lx
-     });
-     var Zx = gx(44117),
-       Px = gx(44122),
-       Ux = gx(44319),
-       bx = gx(40666),
-       Fx = gx(40670),
-       fx = gx(44333),
-       zx = gx(44328),
-       kx = gx(44336),
-       sx = gx(44342);
-     class ax extends kx.e {
- ... (9 more removed lines; see GitHub link above)
+     Date, Date;
+     const sf = 3e5;
+     var Sf = class {
+       record(PP) {
+         if ("too-large" === PP.kind) return;
+         if ("retry-later" !== PP.kind) return void this.reset();
+         if (!PP.retryAfterMs) return;
+         const JP = this.isOpen(),
+           RP = Date.now(),
+           AP = Math.min(PP.retryAfterMs, sf);
+         if (!JP) return this._installedAt = RP, void(this._until = RP + AP);
+         this._until = Math.max(this._until, Math.min(RP + AP, this._installedAt + sf))
+       }
+       remainingMs() {
+         const PP = Date.now();
+         if (this._installedAt - 5e3 > PP) return this.reset(), 0;
+ ... (5 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L837-L853` → after: `L535-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L535-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L535-L539) · [Before (L837-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L837-L853)

```diff
-       _createDefaultInputMap() {
-         return [{
-           source: "pointer",
-           interaction: "rotate"
-         }, {
-           source: "keyboard",
-           interaction: "translate"
-         }, {
-           source: "keyboard",
-           interaction: "rotate"
-         }, {
-           source: "touch",
-           interaction: "rotate"
-         }, {
-           source: "touch",
-           interaction: "translate"
- ... (1 more removed lines; see GitHub link above)
+       reset() {
+         this._until = 0, this._installedAt = 0
+       }
+       constructor() {
+         this._until = 0, this._installedAt = 0
```

#### 23. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1070-L1071` → after: `L549-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L549-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L549-L559) · [Before (L1070-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L1070-L1071)

```diff
-     function cx() {
-       Ix || (Ix = !0, zx.b.AddNodeConstructor("TargetCamera", ((xx, px) => () => new lx(xx, bx.o.Zero(), px))))
+     function wf(PP, JP) {
+       const RP = new Error(JP);
+       try {
+         Object.defineProperty(RP, "name", {
+           value: PP,
+           writable: !0,
+           enumerable: !0,
+           configurable: !0
+         })
+       } catch (PP) {}
+       return RP
```

#### 24. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1081-L1096` → after: `L562-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L562-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L562-L580) · [Before (L1081-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L1081-L1096)

```diff
-     function Ux() {
-       Px || (Px = !0, Zx.c.prototype.getInputElement = function() {
-         return this._renderingCanvas
-       }, Zx.c.prototype.getRenderingCanvasClientRect = function() {
-         return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
-       }, Zx.c.prototype.getInputElementClientRect = function() {
-         return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
-       }, Zx.c.prototype.getAspectRatio = function(xx) {
-         let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         const gx = xx.viewport;
-         return this.getRenderWidth(px) * gx.width / (this.getRenderHeight(px) * gx.height)
-       }, Zx.c.prototype.getScreenAspectRatio = function() {
-         return this.getRenderWidth(!0) / this.getRenderHeight(!0)
-       }, Zx.c.prototype._verifyPointerLock = function() {
-         this._onPointerLockChange?.()
-       })
+     function If(PP) {
+       return PP ? PP.split("#")[0] : PP
+     }
+ 
+     function gf(PP) {
+       try {
+         return PP()
+       } catch (PP) {
+         return
+       }
+     }
+ 
+     function jf(PP, JP) {
+       const RP = setTimeout(PP, JP);
+       return null != RP && RP.unref && (null == RP || RP.unref()), RP
+     }
+ ... (3 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1124-L1139` → after: `L584-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L584-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L584-L592) · [Before (L1124-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L1124-L1139)

```diff
-       Px || (Px = !0, Zx.c.prototype.getRenderPassNames = function() {
-         return this._renderPassNames
-       }, Zx.c.prototype.getCurrentRenderPassName = function() {
-         return this._renderPassNames[this.currentRenderPassId]
-       }, Zx.c.prototype.createRenderPassId = function(xx) {
-         const px = ++Zx.c._RenderPassIdCounter;
-         return this._renderPassNames[px] = xx ?? "NONAME", px
-       }, Zx.c.prototype.releaseRenderPassId = function(xx) {
-         this._renderPassNames[xx] = void 0;
-         for (let px = 0; px < this.scenes.length; ++px) {
-           const gx = this.scenes[px];
-           for (let px = 0; px < gx.meshes.length; ++px) {
-             const Zx = gx.meshes[px];
-             if (Zx._releaseRenderPassId(xx), Zx.iH)
-               for (let px = 0; px < Zx.iH.length; ++px) {
-                 Zx.iH[px]._removeDrawWrapper(xx)
+       return (yf = BR((function*(PP, JP, RP) {
+         let AP;
+         try {
+           return yield Promise.race([PP, new Promise(((PP, fP) => {
+             AP = jf((() => {
+               try {
+                 null == RP || RP(), PP()
+               } catch (PP) {
+                 fP(PP)
```

#### 26. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1141` → after: `L594-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L594-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L594-L597) · [Before (L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L1141)

```diff
-           }
+             }), JP)
+           }))])
+         } finally {
+           clearTimeout(AP)
```

#### 27. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1143-L1144` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L599) · [Before (L1143-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L1143-L1144)

```diff
-         this._onReleaseRenderPassObservable?.notifyObservers(xx)
-       })
+       }))).apply(this, arguments)
```

#### 28. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1160-L1167` → after: `L602-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L602-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L602-L680) · [Before (L1160-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L1160-L1167)

```diff
-     function Ux() {
-       Px || (Px = !0, Zx.ThinEngine.prototype.setAlphaMode = function(xx) {
-         let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         if (this._alphaMode[gx] === xx) {
-           if (!px) {
-             const px = 0 === xx;
-             this.depthCullingState.depthMask !== px && (this.depthCullingState.depthMask = px)
+     function zf(PP) {
+       return zf = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
+         return typeof PP
+       } : function(PP) {
+         return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
+       }, zf(PP)
+     }
+ 
+     function pf(PP, JP, RP) {
+       return (JP = function(PP) {
+         var JP = function(PP) {
+           if ("object" != zf(PP) || !PP) return PP;
+           var JP = PP[Symbol.toPrimitive];
+           if (void 0 !== JP) {
+             var RP = JP.call(PP, "string");
+             if ("object" != zf(RP)) return RP;
+ ... (63 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1171-L1173` → after: `L683-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L683-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L683-L684) · [Before (L1171-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L1171-L1173)

```diff
-         const Zx = 0 === xx;
-         this._alphaState.setAlphaBlend(!Zx, gx), this._alphaState.setAlphaMode(xx, gx), px || (this.depthCullingState.depthMask = Zx), this._alphaMode[gx] = xx
-       })
+       };
+       return AP && SP(sP, AP), RP && SP(fP, RP), Df
```

#### 30. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1175-L1191` → after: `L686-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L686-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L686-L706) · [Before (L1175-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L1175-L1191)

```diff
-   },
-   44092: (xx, px, gx) => {
-     var Zx = gx(43959),
-       Px = gx(42401),
-       Ux = gx(43970),
-       bx = gx(44100),
-       Fx = gx(44058);
-     class fx extends bx.b {
-       setDepthStencilTexture(xx) {
-         let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (super.setDepthStencilTexture(xx, px), !xx) return;
-         const gx = this._engine,
-           Zx = this._context,
-           Px = xx._hardwareTexture;
-         if (Px && xx._autoMSAAManagement && this._MSAAFramebuffer) {
-           const px = gx._currentFramebuffer;
- ... (1 more removed lines; see GitHub link above)
+ 
+     function hf(PP, JP, RP) {
+       return PP && RP ? JP.length === Object.keys(RP).length && JP.every((JP => PP[JP] === RP[JP])) : PP === RP
+     }
+     var af = class {
+       constructor(PP, JP) {
+         let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
+         this.coercers = PP, this.stackParser = JP, this.modifiers = RP
+       }
+       buildFromUnknown(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const RP = JP && JP.mechanism || {
+             handled: !0,
+             type: "generic"
+           },
+           AP = this.buildCoercingContext(RP, JP, 0).apply(PP),
+ ... (5 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1194-L1195` → after: `L709-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L709-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L709-L714) · [Before (L1194-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L1194-L1195)

```diff
-       constructor(xx, px, gx, Zx, Px) {
-         super(xx, px, gx, Zx), this._framebuffer = null, this._depthStencilBuffer = null, this._MSAAFramebuffer = null, this._colorTextureArray = null, this._depthStencilTextureArray = null, this._disposeOnlyFramebuffers = !1, this._currentLOD = 0, this._context = Px
+       modifyFrames(PP) {
+         var JP = this;
+         return BR((function*() {
+           for (const RP of PP) RP.stacktrace && RP.stacktrace.frames && HR(RP.stacktrace.frames) && (RP.stacktrace.frames = yield JP.applyModifiers(RP.stacktrace.frames));
+           return PP
+         }))()
```

#### 32. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1197-L1250` → after: `L716-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L716-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L716-L722) · [Before (L1197-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L1197-L1250)

```diff
-       _cloneRenderTargetWrapper() {
-         let xx;
-         return this._colorTextureArray && this._depthStencilTextureArray ? (xx = this._engine.createMultiviewRenderTargetTexture(this.width, this.height), xx.texture.isReady = !0) : xx = super._cloneRenderTargetWrapper(), xx
-       }
-       _swapRenderTargetWrapper(xx) {
-         super._swapRenderTargetWrapper(xx), xx._framebuffer = this._framebuffer, xx._depthStencilBuffer = this._depthStencilBuffer, xx._MSAAFramebuffer = this._MSAAFramebuffer, xx._colorTextureArray = this._colorTextureArray, xx._depthStencilTextureArray = this._depthStencilTextu … [truncated]
-       }
-       createDepthStencilTexture() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
-           Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
-           Ux = arguments.length > 5 ? arguments[5] : void 0;
-         if (this._depthStencilBuffer) {
-           const xx = this._engine,
- ... (38 more removed lines; see GitHub link above)
+       coerceFallback(PP) {
+         var JP;
+         return {
+           type: "Error",
+           value: "Unknown error",
+           stack: null === (JP = PP.syntheticException) || void 0 === JP ? void 0 : JP.stack,
+           synthetic: !0
```

#### 33. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1254-L1257` → after: `L725-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L725-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L725-L735) · [Before (L1254-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L1254-L1257)

```diff
-       setTexture(xx) {
-         let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           gx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-         super.setTexture(xx, px, gx), this._bindTextureRenderTarget(xx, px)
+       parseStacktrace(PP, JP) {
+         var RP;
+         let AP, fP;
+         if (null != PP.cause && (AP = this.parseStacktrace(PP.cause, JP)), "" != PP.stack && null != PP.stack) try {
+           fP = this.applyChunkIds(this.stackParser(PP.stack, PP.synthetic ? JP.skipFirstLines : 0), JP.chunkIdMap)
+         } catch (PP) {}
+         return Lf(Lf({}, PP), {}, {
+           cause: AP,
+           stack: fP,
+           errors: null === (RP = PP.errors) || void 0 === RP ? void 0 : RP.map((PP => this.parseStacktrace(PP, JP)))
+         })
```

#### 34. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1259-L1265` → after: `L737-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L737-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L737-L738) · [Before (L1259-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L1259-L1265)

```diff
-       setLayerAndFaceIndices(xx, px) {
-         if (super.setLayerAndFaceIndices(xx, px), !this.textures || !this.layerIndices || !this.faceIndices) return;
-         const gx = this._attachments?.length ?? this.textures.length;
-         for (let Zx = 0; Zx < gx; Zx++) {
-           const xx = this.textures[Zx];
-           xx && (xx.is2DArray || xx.is3D ? this._bindTextureRenderTarget(xx, Zx, this.layerIndices[Zx]) : xx.isCube ? this._bindTextureRenderTarget(xx, Zx, this.faceIndices[Zx]) : this._bindTextureRenderTarget(xx, Zx))
-         }
+       applyChunkIds(PP, JP) {
+         return PP.map((PP => (PP.filename && JP && (PP.chunk_id = JP[PP.filename]), PP)))
```

#### 35. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1267-L1273` → after: `L740-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L740-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L740-L743) · [Before (L1267-L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L1267-L1273)

```diff
-       setLayerAndFaceIndex() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           px = arguments.length > 1 ? arguments[1] : void 0,
-           gx = arguments.length > 2 ? arguments[2] : void 0;
-         if (super.setLayerAndFaceIndex(xx, px, gx), !this.textures || !this.layerIndices || !this.faceIndices) return;
-         const Zx = this.textures[xx];
-         Zx.is2DArray || Zx.is3D ? this._bindTextureRenderTarget(this.textures[xx], xx, this.layerIndices[xx]) : Zx.isCube && this._bindTextureRenderTarget(this.textures[xx], xx, this.faceIndices[xx])
+       applyCoercers(PP, JP) {
+         for (const RP of this.coercers)
+           if (RP.match(PP)) return RP.coerce(PP, JP);
+         return this.coerceFallback(JP)
```

#### 36. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1275-L1278` → after: `L745-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L745-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L745-L751) · [Before (L1275-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L1275-L1278)

```diff
-       resolveMSAATextures() {
-         const xx = this._engine,
-           px = xx._currentFramebuffer;
-         xx._bindUnboundFramebuffer(this._MSAAFramebuffer), super.resolveMSAATextures(), xx._bindUnboundFramebuffer(px)
+       applyModifiers(PP) {
+         var JP = this;
+         return BR((function*() {
+           let RP = PP;
+           for (const PP of JP.modifiers) RP = yield PP(RP);
+           return RP
+         }))()
```

#### 37. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1280-L1404` → after: `L753-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L753-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L753-L785) · [Before (L1280-L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L1280-L1404)

```diff
-       dispose() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._disposeOnlyFramebuffers;
-         const px = this._context;
-         xx || (this._colorTextureArray && (this._context.deleteTexture(this._colorTextureArray), this._colorTextureArray = null), this._depthStencilTextureArray && (this._context.deleteTexture(this._depthStencilTextureArray), this._depthStencilTextureArray = null)), this._framebu … [truncated]
-       }
-     }
-     let zx = !1;
-     zx || (zx = !0, Ux.ThinEngine.prototype._createHardwareRenderTargetWrapper = function(xx, px, gx) {
-       const Zx = new fx(xx, px, gx, this, this._gl);
-       return this._renderTargetWrapperCache.push(Zx), Zx
-     }, Ux.ThinEngine.prototype.createRenderTargetTexture = function(xx, px) {
-       const gx = this._createHardwareRenderTargetWrapper(!1, !1, xx);
-       let Zx, Px, Ux = !0,
-         bx = !1,
-         Fx = !1,
-         fx = 1;
- ... (109 more removed lines; see GitHub link above)
+       convertToExceptionList(PP, JP) {
+         const RP = [],
+           AP = (PP, fP, sP) => {
+             var SP;
+             const GP = RP.length,
+               lP = void 0 === fP ? Lf(Lf({
+                 type: "string" == typeof JP.type && JP.type.length > 0 ? JP.type : "generic"
+               }, "boolean" == typeof JP.handled ? {
+                 handled: JP.handled
+               } : void 0 === JP.handled ? {
+                 handled: !0
+               } : {}), {}, {
+                 synthetic: "boolean" == typeof JP.synthetic ? JP.synthetic : PP.synthetic,
+                 exception_id: GP
+               }) : {
+                 type: "chained",
+ ... (17 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1406-L1416` → after: `L787-L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L787-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L787-L791) · [Before (L1406-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L1406-L1416)

```diff
- 
-       function px(xx) {
-         return function(px, gx, Zx, Px, Ux, Fx, fx, zx) {
-           let kx = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
-             sx = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
-           const ax = xx ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
-             wx = xx ? 10 : 11,
-             Nx = new bx.d(this, wx);
-           Nx.baseWidth = gx, Nx.baseHeight = Zx, Nx.baseDepth = Px, Nx.width = gx, Nx.height = Zx, Nx.depth = Px, Nx.format = Ux, Nx.type = sx, Nx.generateMipMaps = Fx, Nx.samplingMode = zx, xx ? Nx.is3D = !0 : Nx.is2DArray = !0, this._doNotHandleContextLost || (Nx._bufferView =  … [truncated]
-           const lx = this._getSamplingParameters(zx, Fx);
-           return this._gl.texParameteri(ax, this._gl.TEXTURE_MAG_FILTER, lx.mag), this._gl.texParameteri(ax, this._gl.TEXTURE_MIN_FILTER, lx.min), Fx && this._gl.generateMipmap(ax), this._bindTextureDirectly(ax, null), this._internalTexturesCache.push(Nx), Nx
+       buildParsingContext(PP) {
+         var JP;
+         return {
+           chunkIdMap: Tf(this.stackParser),
+           skipFirstLines: null !== (JP = PP.skipFirstLines) && void 0 !== JP ? JP : 1
```

#### 39. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1419-L1429` → after: `L794-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L794-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L794-L808) · [Before (L1419-L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L1419-L1429)

```diff
- 
-       function gx(xx) {
-         return function(px, gx, Zx, Px) {
-           let Ux = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-             bx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
-           const Fx = xx ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
-             fx = this._getWebGLTextureType(bx),
-             zx = this._getInternalFormat(Zx),
-             kx = this._getRGBABufferInternalSizedFormat(bx, Zx);
-           this._bindTextureDirectly(Fx, px, !0), this._unpackFlipY(void 0 === Px || !!Px), this._doNotHandleContextLost || (px._bufferView = gx, px.format = Zx, px.invertY = Px, px._compression = Ux), px.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), Ux && … [truncated]
-         }
+       getAggregateErrors(PP) {
+         try {
+           if (cR(PP)) {
+             let RP = Object.getPrototypeOf(PP);
+             for (let AP = 0; RP && 100 > AP; AP++) {
+               var JP;
+               const AP = null === (JP = Object.getOwnPropertyDescriptor(RP, "constructor")) || void 0 === JP ? void 0 : JP.value;
+               if ("function" == typeof AP && "AggregateError" === AP.name) {
+                 const JP = PP.errors;
+                 return HR(JP) ? JP : void 0
+               }
+               RP = Object.getPrototypeOf(RP)
+             }
+           }
+         } catch (PP) {}
```

#### 40. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1431-L1512` → after: `L810-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L810-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L810-L828) · [Before (L1431-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L1431-L1512)

```diff
-       zx || (zx = !0, Px.ThinEngine.prototype.updateRawTexture = function(xx, px, gx, Zx) {
-         let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-           Ux = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
-           bx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
-         if (!xx) return;
-         const Fx = this._getRGBABufferInternalSizedFormat(Ux, gx, bx),
-           fx = this._getInternalFormat(gx),
-           zx = this._getWebGLTextureType(Ux);
-         this._bindTextureDirectly(this._gl.TEXTURE_2D, xx, !0), this._unpackFlipY(void 0 === Zx || !!Zx), this._doNotHandleContextLost || (xx._bufferView = px, xx.format = gx, xx.type = Ux, xx.invertY = Zx, xx._compression = Px), xx.width % 4 !== 0 && this._gl.pixelStorei(this._g … [truncated]
-       }, Px.ThinEngine.prototype.createRawTexture = function(xx, px, gx, Zx, Px, Ux, Fx) {
-         let fx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
-           zx = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
-           kx = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
-         const sx = new bx.d(this, 3);
-         sx.baseWidth = px, sx.baseHeight = gx, sx.width = px, sx.height = gx, sx.format = Zx, sx.generateMipMaps = Px, sx.samplingMode = Fx, sx.invertY = Ux, sx._compression = fx, sx.type = zx, sx._useSRGBBuffer = this._getUseSRGBBuffer(kx, !Px), this._doNotHandleContextLost || ( … [truncated]
-         const ax = this._getSamplingParameters(Fx, Px);
- ... (66 more removed lines; see GitHub link above)
+       buildCoercingContext(PP, JP) {
+         var RP = this;
+         let AP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+           fP = 0,
+           sP = 0,
+           SP = !1;
+         const GP = new Set,
+           lP = [],
+           wP = {},
+           IP = function(PP, JP) {
+             let AP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+             const IP = gP(JP, AP),
+               jP = IP.apply;
+             if (IP.apply = JP => {
+                 lP.push(PP);
+                 try {
+ ... (3 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1515-L1604` → after: `L860-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L860-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L860-L885) · [Before (L1515-L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L1515-L1604)

```diff
-               this._bindTextureDirectly(wx.TEXTURE_CUBE_MAP, null)
-             } else this.updateRawCubeTexture(Nx, bx, Px, Ux, ax);
-             Nx.isReady = !0, gx?.removePendingData(Nx), Nx.onLoadedObservable.notifyObservers(Nx), Nx.onLoadedObservable.clear(), zx && zx()
-           };
-         return this._loadFile(px, (xx => {
-           Ix(xx).catch((xx => {
-             lx(void 0, xx)
-           }))
-         }), void 0, gx?.offlineProvider, !0, lx), Nx
-       }, Px.ThinEngine.prototype.createRawTexture2DArray = px(!1), Px.ThinEngine.prototype.createRawTexture3D = px(!0), Px.ThinEngine.prototype.updateRawTexture2DArray = gx(!1), Px.ThinEngine.prototype.updateRawTexture3D = gx(!0))
-     }();
-     var kx = gx(43995);
-     let sx = !1;
-     sx || (sx = !0, Px.ThinEngine.prototype._readTexturePixelsSync = function(xx, px, gx) {
-       let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
-         Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
- ... (74 more removed lines; see GitHub link above)
+               AP && xP.push(AP)
+             }
+             return Lf(Lf({}, zP), {}, {
+               errors: xP
+             })
+           },
+           gP = function(RP) {
+             let AP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+             return Lf(Lf({}, JP), {}, {
+               syntheticException: 0 == RP ? JP.syntheticException : void 0,
+               mechanism: 0 == RP ? PP : {},
+               apply(PP) {
+                 const JP = IP(PP, RP, AP + 1);
+                 if (!JP) throw wP;
+                 return JP
+               },
+ ... (10 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1606-L1712` → after: `L887-L909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L887-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L887-L909) · [Before (L1606-L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L1606-L1712)

```diff
-     });
-     gx(44092);
-     let wx = !1;
-     wx || (wx = !0, Px.ThinEngine.prototype.setDepthStencilTexture = function(xx, px, gx, Zx) {
-       void 0 !== xx && (px && (this._boundUniforms[xx] = px), gx && gx.depthStencilTexture ? this._setTexture(xx, gx, !1, !0, Zx) : this._setTexture(xx, null, void 0, void 0, Zx))
-     });
-     let Nx = !1;
-     Nx || (Nx = !0, Px.ThinEngine.prototype.createRenderTargetCubeTexture = function(xx, px) {
-       const gx = this._createHardwareRenderTargetWrapper(!1, !0, xx),
-         Zx = {
-           generateMipMaps: !0,
-           generateDepthBuffer: !0,
-           generateStencilBuffer: !1,
-           type: 0,
-           samplingMode: 3,
-           format: 5,
- ... (91 more removed lines; see GitHub link above)
+     };
+     const Yf = /^([a-z][a-z0-9.+-]+):/i,
+       Wf = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];
+ 
+     function mf(PP) {
+       if (!PP || "<anonymous>" === PP) return !1;
+       const JP = Yf.exec(PP);
+       return !JP || Wf.includes(JP[1].toLowerCase())
+     }
+ 
+     function Of(PP, JP, RP, AP, fP) {
+       const sP = {
+         platform: PP,
+         filename: JP,
+         function: "<anonymous>" === RP ? "?" : RP,
+         in_app: mf(JP)
+ ... (7 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1714-L1718` → after: `L911-L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L911-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L911-L928) · [Before (L1714-L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L1714-L1718)

```diff
-       enumerable: !0,
-       configurable: !0
-     }), Object.defineProperty(qx.c.prototype, "loadingUIText", {
-       set: function(xx) {
-         this.loadingScreen.loadingUIText = xx
+       Xf = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
+       of = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
+       Nf = /\((\S*)(?::(\d+))(?::(\d+))\)/,
+       Ff = (PP, JP) => {
+         const RP = Xf.exec(PP);
+         if (RP) {
+           const [, PP, AP, fP] = RP;
+           return Of(JP, PP, "?", +AP, +fP)
+         }
+         const AP = of.exec(PP);
+         if (AP) {
+           if (AP[2] && 0 === AP[2].indexOf("eval")) {
+             const PP = Nf.exec(AP[2]);
+             PP && (AP[2] = PP[1], AP[3] = PP[2], AP[4] = PP[3])
+           }
+           const [PP, RP] = rf(AP[1] || "?", AP[2]);
+ ... (2 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1720-L1724` → after: `L930-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L930-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L930-L942) · [Before (L1720-L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L1720-L1724)

```diff
-       enumerable: !0,
-       configurable: !0
-     }), Object.defineProperty(qx.c.prototype, "loadingUIBackgroundColor", {
-       set: function(xx) {
-         this.loadingScreen.loadingUIBackgroundColor = xx
+       kf = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
+       qf = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
+       ef = (PP, JP) => {
+         const RP = kf.exec(PP);
+         if (RP) {
+           if (RP[3] && RP[3].indexOf(" > eval") > -1) {
+             const PP = qf.exec(RP[3]);
+             PP && (RP[1] = RP[1] || "eval", RP[3] = PP[1], RP[4] = PP[2], RP[5] = "")
+           }
+           let PP = RP[3],
+             AP = RP[1] || "?";
+           return [AP, PP] = rf(AP, PP), Of(JP, PP, AP, RP[4] ? +RP[4] : void 0, RP[5] ? +RP[5] : void 0)
+         }
```

#### 45. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1726-L1848` → after: `L944-L963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L944-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L944-L963) · [Before (L1726-L1848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L1726-L1848)

```diff
-       enumerable: !0,
-       configurable: !0
-     })), (0, gx(44068).c)();
-     let nx = !1;
-     nx || (nx = !0, qx.c.prototype.getInputElement = function() {
-       return this._renderingCanvas
-     }, qx.c.prototype.getDepthFunction = function() {
-       return this._depthCullingState.depthFunc
-     }, qx.c.prototype.setDepthFunction = function(xx) {
-       this._depthCullingState.depthFunc = xx
-     }, qx.c.prototype.setDepthFunctionToGreater = function() {
-       this.setDepthFunction(516)
-     }, qx.c.prototype.setDepthFunctionToGreaterOrEqual = function() {
-       this.setDepthFunction(518)
-     }, qx.c.prototype.setDepthFunctionToLess = function() {
-       this.setDepthFunction(513)
- ... (107 more removed lines; see GitHub link above)
+       df = /\(error: (.*)\)/;
+ 
+     function Kf(PP, JP) {
+       return PP.filename === JP.filename && PP.function === JP.function && PP.module === JP.module && PP.lineno === JP.lineno && PP.colno === JP.colno
+     }
+ 
+     function Bf(PP) {
+       for (let JP = 1; 10 >= JP; JP++) {
+         const RP = PP.length - 2 * JP;
+         if (0 > RP) break;
+         let AP = !0;
+         for (let fP = 0; JP > fP; fP++)
+           if (!Kf(PP[RP + fP], PP[RP + JP + fP])) {
+             AP = !1;
+             break
+           } if (AP) {
+ ... (4 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1885-L1911` → after: `L968-L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L968-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L968-L972) · [Before (L1885-L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L1885-L1911)

```diff
-     class fx {
-       constructor(xx) {
-         this._samples = new Array(xx), this.reset()
-       }
-       add(xx) {
-         let px;
-         if (this.isSaturated()) {
-           const xx = this._samples[this._pos];
-           px = xx - this.average, this.average -= px / (this._sampleCount - 1), this._m2 -= px * (xx - this.average)
-         } else this._sampleCount++;
-         px = xx - this.average, this.average += px / this._sampleCount, this._m2 += px * (xx - this.average), this.variance = this._m2 / (this._sampleCount - 1), this._samples[this._pos] = xx, this._pos++, this._pos %= this._samples.length
-       }
-       history(xx) {
-         if (xx >= this._sampleCount || xx >= this._samples.length) return 0;
-         const px = this._wrapPosition(this._pos - 1);
-         return this._samples[this._wrapPosition(px - xx)]
- ... (11 more removed lines; see GitHub link above)
+ 
+     function Qf(PP, JP) {
+       const RP = JP.start + JP.length,
+         AP = Mf(PP, JP);
+       AP && PP.splice(RP + AP === PP.length ? RP : JP.start, AP)
```

#### 47. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1919-L1977` → after: `L975-L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L975-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L975-L978) · [Before (L1919-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L1919-L1977)

```diff
-     function Nx(xx) {
-       const px = function(xx) {
-         if (!(0, wx.h)() || !document.body) return null;
-         const px = document.createElement("span");
-         px.textContent = "Hg", px.style.font = xx;
-         const gx = document.createElement("div");
-         gx.style.display = "inline-block", gx.style.width = "1px", gx.style.height = "0px", gx.style.verticalAlign = "bottom";
-         const Zx = document.createElement("div");
-         let Px, Ux;
-         Zx.style.whiteSpace = "nowrap", Zx.appendChild(px), Zx.appendChild(gx), document.body.appendChild(Zx);
-         try {
-           Ux = gx.getBoundingClientRect().top - px.getBoundingClientRect().top, gx.style.verticalAlign = "baseline", Px = gx.getBoundingClientRect().top - px.getBoundingClientRect().top
-         } finally {
-           document.body.removeChild(Zx)
-         }
-         const bx = {
- ... (43 more removed lines; see GitHub link above)
+     function Cf(PP, JP) {
+       let RP = JP.start;
+       for (; RP > 0 && Kf(PP[RP - 1], PP[RP - 1 + JP.length]);) RP--;
+       return JP.start - RP
```

#### 48. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1980-L1981` → after: `L981-L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L981-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L981-L985) · [Before (L1980-L1981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L1980-L1981)

```diff
-     function lx(xx) {
-       return Number.isFinite(xx.ascent) && Number.isFinite(xx.height) && Number.isFinite(xx.descent) && xx.height > 0
+     function Mf(PP, JP) {
+       const RP = JP.start + JP.length;
+       let AP = RP;
+       for (; PP.length > AP && Kf(PP[AP], PP[AP - JP.length]);) AP++;
+       return AP - RP
```

#### 49. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1984-L1990` → after: `L988-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L988-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L988-L992) · [Before (L1984-L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L1984-L1990)

```diff
-     function Ix(xx) {
-       if (xx.requestPointerLock) {
-         const px = xx.requestPointerLock();
-         px instanceof Promise ? px.then((() => {
-           xx.focus()
-         })).catch((() => {})) : xx.focus()
-       }
+     function Uf(PP, JP) {
+       const RP = JP[0];
+       let AP = PP.length - (RP ? Cf(PP, RP) : 0);
+       for (const fP of JP) AP -= Mf(PP, fP);
+       return AP
```

#### 50. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1992-L2134` → after: `L994-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L994-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L994-L999) · [Before (L1992-L2134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L1992-L2134)

```diff
-     var cx = gx(44065),
-       vx = gx(44018),
-       dx = gx(44068),
-       Yx = gx(44071);
-     class qx extends Ux.ThinEngine {
-       static get NpmPackage() {
-         return ax.c.NpmPackage
-       }
-       static get Version() {
-         return ax.c.Version
-       }
-       static get Instances() {
-         return Px.b.Instances
-       }
-       static get LastCreatedEngine() {
-         return Px.b.LastCreatedEngine
- ... (127 more removed lines; see GitHub link above)
+ 
+     function tf(PP, JP, RP) {
+       for (let AP = 0; PP.length > AP; AP++) {
+         const fP = PP[(JP + AP) % PP.length],
+           sP = PP[(RP + AP) % PP.length];
+         if (fP !== sP) return sP > fP
```

#### 51. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2136-L2191` → after: `L1001-L1005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1001-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L1001-L1005) · [Before (L2136-L2191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2136-L2191)

```diff
-       _deletePipelineContext(xx) {
-         const px = xx;
-         px && px.program && px.transformFeedback && (this.deleteTransformFeedback(px.transformFeedback), px.transformFeedback = null), super._deletePipelineContext(xx)
-       }
-       createShaderProgram(xx, px, gx, Zx, Px) {
-         let Ux = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
-         Px = Px || this._gl, this.onBeforeShaderCompilationObservable.notifyObservers(this);
-         const bx = super.createShaderProgram(xx, px, gx, Zx, Px, Ux);
-         return this.onAfterShaderCompilationObservable.notifyObservers(this), bx
-       }
-       _createShaderProgram(xx, px, gx, Zx) {
-         let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
-         const Ux = Zx.createProgram();
-         if (xx.program = Ux, !Ux) throw new Error("Unable to create program");
-         if (Zx.attachShader(Ux, px), Zx.attachShader(Ux, gx), this.dl > 1 && Px) {
-           const px = this.createTransformFeedback();
- ... (40 more removed lines; see GitHub link above)
+       return !1
+     }
+     var bf = class {
+         match(PP) {
+           return this.isDOMException(PP) || this.isDOMError(PP)
```

#### 52. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2193-L2214` → after: `L1007-L1083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1007-L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L1007-L1083) · [Before (L2193-L2214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2193-L2214)

```diff
-       }
-       wrapWebGLTexture(xx) {
-         let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
-           Px = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           Ux = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
-         const bx = new sx.b(xx, this._gl),
-           Fx = new Zx.d(this, 15, !0);
-         return Fx._hardwareTexture = bx, Fx.baseWidth = Px, Fx.baseHeight = Ux, Fx.width = Px, Fx.height = Ux, Fx.isReady = !0, Fx.useMipMaps = px, this.updateTextureSamplingMode(gx, Fx), Fx
-       }
-       updateWrappedWebGLTexture(xx, px) {
-         if (15 !== xx.source) throw new Error("updateWrappedWebGLTexture: target InternalTexture was not produced by wrapWebGLTexture.");
-         for (const Zx of this._renderTargetWrapperCache)
-           if (Zx.textures?.includes(xx)) {
-             if (Zx.isMulti) throw new Error("updateWrappedWebGLTexture: wrapped texture is part of a multi render-target; not supported. Dispose and re-wrap.");
-             if (Zx._depthStencilTexture) throw new Error("updateWrappedWebGLTexture: wrapped texture's render-target wrapper has a depth/stencil texture; not supported. Dispose and re-wrap.")
- ... (6 more removed lines; see GitHub link above)
+         coerce(PP, JP) {
+           const RP = hR(PP.stack);
+           return {
+             type: this.getType(PP),
+             value: this.getValue(PP),
+             stack: RP ? PP.stack : void 0,
+             cause: PP.cause ? JP.next(PP.cause) : void 0,
+             synthetic: !1
+           }
+         }
+         getType(PP) {
+           return this.isDOMError(PP) ? "DOMError" : "DOMException"
+         }
+         getValue(PP) {
+           const JP = PP.name || (this.isDOMError(PP) ? "DOMError" : "DOMException");
+           return PP.message ? `${JP}: ${PP.message}` : JP
+ ... (61 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2216-L2221` → after: `L1085-L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1085-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L1085-L1087) · [Before (L2216-L2221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2216-L2221)

```diff
-             Ux = Zx.samples,
-             bx = Ux > 1;
-           Px._framebuffer && gx.deleteFramebuffer(Px._framebuffer), !bx && Px._depthStencilBuffer && (gx.deleteRenderbuffer(Px._depthStencilBuffer), Px._depthStencilBuffer = null);
-           const Fx = this._currentFramebuffer,
-             fx = gx.createFramebuffer();
-           this._bindUnboundFramebuffer(fx), gx.framebufferTexture2D(gx.FRAMEBUFFER, gx.COLOR_ATTACHMENT0, gx.TEXTURE_2D, px, 0), bx || (Px._depthStencilBuffer = this._setupFramebufferDepthAttachments(Zx._generateStencilBuffer, Zx._generateDepthBuffer, Zx.width, Zx.height)), this. … [truncated]
+             fP = null !== (JP = AP.lineno) && void 0 !== JP ? JP : 0,
+             sP = null !== (RP = AP.colno) && void 0 !== RP ? RP : 0;
+           if (hR(AP.filename) && 0 !== AP.filename.length && 0 !== fP) return `Error\n    at ${AP.filename}:${fP}:${sP}`
```

#### 54. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2224-L2268` → after: `L1095-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1095-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L1095-L1103) · [Before (L2224-L2268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2224-L2268)

```diff
-       _uploadImageToTexture(xx, px) {
-         let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         const Px = this._gl,
-           Ux = this._getWebGLTextureType(xx.type),
-           bx = this._getInternalFormat(xx.format),
-           Fx = this._getRGBABufferInternalSizedFormat(xx.type, bx),
-           fx = xx.isCube ? Px.TEXTURE_CUBE_MAP : Px.TEXTURE_2D;
-         this._bindTextureDirectly(fx, xx, !0), this._unpackFlipY(xx.invertY);
-         let zx = Px.TEXTURE_2D;
-         xx.isCube && (zx = Px.TEXTURE_CUBE_MAP_POSITIVE_X + gx), Px.texImage2D(zx, Zx, Fx, bx, Ux, px), this._bindTextureDirectly(fx, null, !0)
-       }
-       updateTextureComparisonFunction(xx, px) {
-         if (1 === this.dl) return void kx.c.Error("WebGL 1 does not support texture comparison.");
-         const gx = this._gl;
-         xx.isCube ? (this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, xx, !0), 0 === px ? (gx.texParameteri(gx.TEXTURE_CUBE_MAP, gx.TEXTURE_COMPARE_FUNC, 515), gx.texParameteri(gx.TEXTURE_CUBE_MAP, gx.TEXTURE_COMPARE_MODE, gx.NONE)) : (gx.texParameteri(gx.TEXTURE_CUBE_MAP, gx … [truncated]
- ... (29 more removed lines; see GitHub link above)
+       coerce(PP, JP) {
+         var RP;
+         const [AP, fP] = this.getInfos(PP);
+         return {
+           type: null != AP ? AP : "Error",
+           value: null != fP ? fP : PP,
+           stack: null === (RP = JP.syntheticException) || void 0 === RP ? void 0 : RP.stack,
+           synthetic: !0
+         }
```

#### 55. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2270-L2276` → after: `L1105-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1105-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L1105-L1109) · [Before (L2270-L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2270-L2276)

```diff
-       dispose() {
-         this.hideLoadingUI?.(), this._rescalePostProcess && this._rescalePostProcess.dispose(),
-           function(xx, px) {
-             1 === Px.b.Instances.length && ax.c.audioEngine && (ax.c.audioEngine.dispose(), ax.c.audioEngine = null);
-             const gx = xx.getHostWindow();
-             gx && "function" === typeof gx.removeEventListener && (gx.removeEventListener("blur", xx._onBlur), gx.removeEventListener("focus", xx._onFocus)), px && (px.removeEventListener("focus", xx._onCanvasFocus), px.removeEventListener("blur", xx._onCanvasBlur), px.removeEven … [truncated]
-           }(this, this._renderingCanvas), super.dispose()
+       getInfos(PP) {
+         let JP = "Error",
+           RP = PP;
+         const AP = PP.match(uf);
+         return AP && (JP = AP[1], RP = AP[2]), [JP, RP]
```

#### 56. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2279-L2422` → after: `L1124-L1165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1124-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L1124-L1165) · [Before (L2279-L2422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2279-L2422)

```diff
-     qx.ALPHA_DISABLE = 0, qx.ALPHA_ADD = 1, qx.ALPHA_COMBINE = 2, qx.ALPHA_SUBTRACT = 3, qx.ALPHA_MULTIPLY = 4, qx.ALPHA_MAXIMIZED = 5, qx.ALPHA_ONEONE = 6, qx.ALPHA_PREMULTIPLIED = 7, qx.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, qx.ALPHA_INTERPOLATE = 9, qx.ALPHA_SCREENMODE = 10, qx.D … [truncated]
-   },
-   44100: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => Px
-     });
-     var Zx = gx(44058);
-     class Px {
-       get depthStencilTexture() {
-         return this._depthStencilTexture
-       }
-       setDepthStencilTexture(xx) {
-         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = xx, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, x … [truncated]
-       }
-       get depthStencilTextureWithStencil() {
-         return this._depthStencilTextureWithStencil
- ... (128 more removed lines; see GitHub link above)
+     var fs = class {
+         match(PP) {
+           return "object" == typeof PP && null !== PP
+         }
+         coerce(PP, JP) {
+           var RP, AP;
+           const fP = this.getErrorPropertyFromObject(PP);
+           return fP ? JP.apply(fP) : {
+             type: this.getType(PP),
+             value: this.getValue(PP),
+             stack: null !== (RP = this.getStack(PP)) && void 0 !== RP ? RP : null === (AP = JP.syntheticException) || void 0 === AP ? void 0 : AP.stack,
+             level: this.isSeverityLevel(PP.level) ? PP.level : "error",
+             synthetic: !0
+           }
+         }
+         getType(PP) {
+ ... (26 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2424-L2452` → after: `L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L1167) · [Before (L2424-L2452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2424-L2452)

```diff
-               bx.push(gx.samplingMode), Fx.push(gx.type), fx.push(gx.format);
-               void 0 !== wx[gx.uniqueId] ? (zx.push(-1), ax.push(0)) : (wx[gx.uniqueId] = xx, gx.is2DArray ? (zx.push(35866), ax.push(gx.depth)) : gx.isCube ? (zx.push(34067), ax.push(0)) : gx.is3D ? (zx.push(32879), ax.push(gx.depth)) : (zx.push(3553), ax.push(0))), this._faceIn … [truncated]
-             }
-             const Nx = {
-                 samplingModes: bx,
-                 generateMipMaps: px[0].generateMipMaps,
-                 generateDepthBuffer: this._generateDepthBuffer,
-                 generateStencilBuffer: this._generateStencilBuffer,
-                 generateDepthTexture: gx,
-                 depthTextureFormat: Px,
-                 types: Fx,
-                 formats: fx,
-                 uzx: Zx,
-                 targetTypes: zx,
-                 faceIndex: kx,
-                 layerIndex: sx,
- ... (13 more removed lines; see GitHub link above)
+               if (cR(RP)) return RP
```

#### 58. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2455-L2464` → after: `L1177-L1190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1177-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L1177-L1190) · [Before (L2455-L2464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2455-L2464)

```diff
-         } else {
-           const px = {};
-           if (px.generateDepthBuffer = this._generateDepthBuffer, px.generateMipMaps = this.texture?.generateMipMaps ?? !1, px.generateStencilBuffer = this._generateStencilBuffer, px.samplingMode = this.texture?.samplingMode, px.type = this.texture?.type, px.format = this.texture … [truncated]
-           else {
-             const gx = {
-               width: this.width,
-               height: this.height,
-               layers: this.is2DArray || this.is3D ? this.texture?.depth : void 0
-             };
-             xx = this._engine.createRenderTargetTexture(gx, px)
+         }
+       },
+       ss = class {
+         match(PP) {
+           return FR(PP)
+         }
+         coerce(PP, JP) {
+           var RP;
+           const AP = PP.constructor.name;
+           return {
+             type: AP,
+             value: `${AP} captured as exception with keys: ${As(PP)}`,
+             stack: null === (RP = JP.syntheticException) || void 0 === RP ? void 0 : RP.stack,
+             synthetic: !0
```

#### 59. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2468-L2482` → after: `L1193-L1204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1193-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L1193-L1204) · [Before (L2468-L2482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2468-L2482)

```diff
-         return xx
-       }
-       _swapRenderTargetWrapper(xx) {
-         if (this._textures && xx._textures)
-           for (let px = 0; px < this._textures.length; ++px) this._textures[px]._swapAndDie(xx._textures[px], !1), xx._textures[px].isReady = !0;
-         this._depthStencilTexture && xx._depthStencilTexture && (this._depthStencilTexture._swapAndDie(xx._depthStencilTexture), xx._depthStencilTexture.isReady = !0), this._textures = null, this._depthStencilTexture = null
-       }
-       _rebuild() {
-         const xx = this._cloneRenderTargetWrapper();
-         if (xx) {
-           if (this._depthStencilTexture) {
-             const px = this._depthStencilTexture.samplingMode,
-               gx = this._depthStencilTexture.format,
-               Zx = 2 === px || 3 === px || 11 === px;
-             xx.createDepthStencilTexture(this._depthStencilTexture._comparisonFunction, Zx, this._depthStencilTextureWithStencil, this._depthStencilTexture.samples, gx, this._depthStencilTextureLabel)
+       },
+       Ss = class {
+         match(PP) {
+           return oR(PP)
+         }
+         coerce(PP, JP) {
+           var RP;
+           return {
+             type: "Error",
+             value: `Primitive value captured as exception: ${String(PP)}`,
+             stack: null === (RP = JP.syntheticException) || void 0 === RP ? void 0 : RP.stack,
+             synthetic: !0
```

#### 60. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2486-L2494` → after: `L1207-L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1207-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L1207-L1252) · [Before (L2486-L2494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2486-L2494)

```diff
-       }
-       releaseTextures() {
-         if (this._textures)
-           for (let xx = 0; xx < this._textures.length; ++xx) this._textures[xx].dispose();
-         this._textures = null
-       }
-       dispose() {
-         arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (this._depthStencilTexture?.dispose(), this._depthStencilTexture = null, this.releaseTextures()), this._engine._releaseRenderTargetWrapper(this)
-       }
+       },
+       Gs = class {
+         match(PP) {
+           return NR(PP, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(PP)
+         }
+         isCustomEventWrappingRejection(PP) {
+           if (!FR(PP)) return !1;
+           try {
+             const JP = PP.detail;
+             return null != JP && "object" == typeof JP && "reason" in JP
+           } catch (PP) {
+             return !1
+           }
+         }
+         coerce(PP, JP) {
+           var RP;
+ ... (30 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2496-L2506` → after: `L1254-L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1254-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L1254-L1256) · [Before (L2496-L2506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2496-L2506)

```diff
-   },
-   44530: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => Zx
-     });
-     class Zx {
-       static get ForceFullSceneLoadingForIncremental() {
-         return Zx._ForceFullSceneLoadingForIncremental
-       }
-       static set ForceFullSceneLoadingForIncremental(xx) {
-         Zx._ForceFullSceneLoadingForIncremental = xx
+     var ys = class {
+       constructor(PP) {
+         this._entries = [], this._totalBytes = 0, this._config = vs(PP)
```

#### 62. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2508-L2509` → after: `L1258-L1259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1258-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L1258-L1259) · [Before (L2508-L2509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2508-L2509)

```diff
-       static get ShowLoadingScreen() {
-         return Zx._ShowLoadingScreen
+       setConfig(PP) {
+         this._config = vs(PP), this._trimToMaxBytes()
```

#### 63. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2511-L2512` → after: `L1261-L1296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1261-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L1261-L1296) · [Before (L2511-L2512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2511-L2512)

```diff
-       static set ShowLoadingScreen(xx) {
-         Zx._ShowLoadingScreen = xx
+       add(PP) {
+         const JP = function(PP) {
+           let JP;
+           try {
+             JP = zR(PP)
+           } catch (PP) {
+             return
+           }
+           try {
+             const PP = JSON.parse(JP);
+             if (!nR(PP)) return;
+             const RP = PP,
+               AP = RP[ls],
+               fP = RP[ws];
+             if (!hR(AP) || 0 === AP.trim().length) return;
+             if (!hR(fP) && !WR(fP)) return;
+ ... (20 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2514-L2515` → after: `L1298-L1299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1298-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L1298-L1299) · [Before (L2514-L2515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2514-L2515)

```diff
-       static get loggingLevel() {
-         return Zx._LoggingLevel
+       getAttachable() {
+         return this._entries.map((PP => PP.step))
```

#### 65. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2517-L2518` → after: `L1301-L1302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1301-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L1301-L1302) · [Before (L2517-L2518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2517-L2518)

```diff
-       static set loggingLevel(xx) {
-         Zx._LoggingLevel = xx
+       clear() {
+         this._entries = [], this._totalBytes = 0
```

#### 66. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2520-L2521` → after: `L1304-L1305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1304-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L1304-L1305) · [Before (L2520-L2521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2520-L2521)

```diff
-       static get CleanBoneMatrixWeights() {
-         return Zx._CleanBoneMatrixWeights
+       size() {
+         return this._entries.length
```

#### 67. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2523-L2524` → after: `L1307-L1311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1307-L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L1307-L1311) · [Before (L2523-L2524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2523-L2524)

```diff
-       static set CleanBoneMatrixWeights(xx) {
-         Zx._CleanBoneMatrixWeights = xx
+       _trimToMaxBytes() {
+         for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
+           const PP = this._entries.shift();
+           PP && (this._totalBytes -= PP.bytes)
+         }
```

#### 68. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2526-L2540` → after: `L1313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L1313) · [Before (L2526-L2540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2526-L2540)

```diff
-     }
-     Zx._ForceFullSceneLoadingForIncremental = !1, Zx._ShowLoadingScreen = !0, Zx._CleanBoneMatrixWeights = !1, Zx._LoggingLevel = 0
-   },
-   44202: (xx, px, gx) => {
-     gx.d(px, {
-       e: () => bx
-     });
-     var Zx = gx(42401);
-     const Px = new Map;
- 
-     function Ux(xx, px) {
-       (function(xx) {
-         return Px.delete(xx)
-       })(xx) && Zx.c.Warn(`Extension with the name '${xx}' already exists`), Px.set(xx, px)
-     }
+     };
```

#### 69. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2543-L2545` → after: `L1316-L1318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1316-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L1316-L1318) · [Before (L2543-L2545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2543-L2545)

```diff
-       "image/ktx" !== px && "image/ktx2" !== px || (xx = ".ktx"), Px.has(xx) || (xx.endsWith(".ies") && Ux(".ies", (async () => await gx.e(669).then((() => gx(57193))).then((xx => new xx._IESTextureLoader)))), xx.endsWith(".dds") && Ux(".dds", (async () => await gx.e(667).then((( … [truncated]
-       const Zx = Px.get(xx);
-       return Zx ? Promise.resolve(Zx(px)) : null
+       if (!WR(PP) || 1 / 0 === PP || -1 / 0 === PP) return JP;
+       const RP = Math.floor(PP);
+       return 0 > RP ? JP : RP
```

#### 70. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2547-L2626` → after: `L1320-L1324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1320-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L1320-L1324) · [Before (L2547-L2626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2547-L2626)

```diff
-   },
-   44555: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => bx,
-       e: () => zx
-     });
-     var Zx = gx(44391),
-       Px = gx(44146),
-       Ux = gx(40711);
-     class bx extends Zx.b {
-       get Sgx() {
-         return this._subMaterials
-       }
-       set Sgx(xx) {
-         this._subMaterials = xx, this._hookArray(xx)
-       }
- ... (64 more removed lines; see GitHub link above)
+     const ps = PP => {
+       if ("string" != typeof PP) return PP;
+       try {
+         return JSON.parse(PP)
+       } catch (fP) {
```

#### 71. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2629-L2639` → after: `L1327-L1330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1327-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L1327-L1330) · [Before (L2629-L2639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2629-L2639)

```diff
-       dispose(xx, px, gx) {
-         const Zx = this.pG();
-         if (!Zx) return;
-         if (gx)
-           for (let Ux = 0; Ux < this.Sgx.length; Ux++) {
-             const gx = this.Sgx[Ux];
-             gx && gx.dispose(xx, px)
-           }
-         const Px = Zx.multiMaterials.indexOf(this);
-         Px >= 0 && Zx.multiMaterials.splice(Px, 1), super.dispose(xx, px)
-       }
+     };
+ 
+     function xs(PP) {
+       return "string" == typeof PP || PP
```

#### 72. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2643-L2648` → after: `L1333-L1334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1333-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L1333-L1334) · [Before (L2643-L2648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2643-L2648)

```diff
-     function fx(xx, px) {
-       const gx = new bx(xx.name, px);
-       if (gx.id = xx.id, gx._loadedUniqueId = xx.uniqueId, Px.e && Px.e.AddTagsTo(gx, xx.tags), xx.materialsUniqueIds) gx._waitingSubMaterialsUniqueIds = xx.materialsUniqueIds;
-       else
-         for (const Zx of xx.materials) gx.Sgx.push(px.getLastMaterialById(Zx));
-       return gx
+     function Ls(PP) {
+       return "string" == typeof PP ? PP : void 0
```

#### 73. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2652` → after: `L1373-L1396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1373-L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L1373-L1396) · [Before (L2652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2652)

```diff
-       Fx || (Fx = !0, bx.ParseMultiMaterial = fx, (0, Ux.f)("BABYLON.MultiMaterial", bx))
+       return Ws = BR((function*(PP) {
+         let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           RP = arguments.length > 2 ? arguments[2] : void 0;
+         try {
+           const JP = (new TextEncoder).encode(PP),
+             RP = new globalThis.CompressionStream("gzip"),
+             fP = RP.writable.getWriter(),
+             sP = fP.write(JP).then((() => fP.close())).catch((AP = BR((function*(PP) {
+               try {
+                 yield fP.abort(PP)
+               } catch (PP) {}
+               throw PP
+             })), function(PP) {
+               return AP.apply(this, arguments)
+             })),
+             SP = new Response(RP.readable).blob(),
+ ... (8 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2654-L2687` → after: `L1398-L1412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1398-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L1398-L1412) · [Before (L2654-L2687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2654-L2687)

```diff
-   },
-   44333: (xx, px, gx) => {
-     gx.d(px, {
-       c: () => bx
-     });
-     var Zx, Px, Ux = gx(40666);
-     ! function(xx) {
-       xx[xx.LOCAL = 0] = "LOCAL", xx[xx.WORLD = 1] = "WORLD", xx[xx.BONE = 2] = "BONE"
-     }(Zx || (Zx = {}));
-     class bx {}
-     bx.X = new Ux.o(1, 0, 0), bx.Y = new Ux.o(0, 1, 0), bx.Z = new Ux.o(0, 0, 1),
-       function(xx) {
-         xx[xx.X = 0] = "X", xx[xx.Y = 1] = "Y", xx[xx.Z = 2] = "Z"
-       }(Px || (Px = {}))
-   },
-   44107: (xx, px, gx) => {
- ... (18 more removed lines; see GitHub link above)
+ 
+     function ms(PP, JP) {
+       if (null == PP) return {};
+       var RP, AP, fP = function(PP, JP) {
+         if (null == PP) return {};
+         var RP = {};
+         for (var AP in PP)
+           if ({}.hasOwnProperty.call(PP, AP)) {
+             if (JP.includes(AP)) continue;
+             RP[AP] = PP[AP]
+           } return RP
+       }(PP, JP);
+       if (Object.getOwnPropertySymbols) {
+         var sP = Object.getOwnPropertySymbols(PP);
+         for (AP = 0; sP.length > AP; AP++) JP.includes(RP = sP[AP]) || {}.propertyIsEnumerable.call(PP, RP) && (fP[RP] = PP[RP])
```

#### 75. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2689-L2690` → after: `L1414-L1475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1414-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L1414-L1475) · [Before (L2689-L2690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2689-L2690)

```diff
-       scaleInPlace(xx) {
-         this.l00.scaleInPlace(xx), this.l1_1.scaleInPlace(xx), this.l10.scaleInPlace(xx), this.l11.scaleInPlace(xx), this.l2_2.scaleInPlace(xx), this.l2_1.scaleInPlace(xx), this.l20.scaleInPlace(xx), this.l21.scaleInPlace(xx), this.l22.scaleInPlace(xx)
+       return fP
+     }
+     const Os = "[redacted]",
+       rs = /^[A-Za-z0-9+/\n\r]+=*$/,
+       Xs = /^[A-Za-z0-9_-]+={0,2}$/,
+       os = /[-_]/,
+       Ns = /^data:[^,\s]*;base64,/i,
+       cs = /^[A-Za-z0-9+/_-]+={0,2}$/,
+       Fs = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
+       ks = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
+       qs = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
+       es = /[\s<>"]/,
+       ds = new RegExp(qs.source, "i"),
+       Ks = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
+       Bs = new RegExp(`^${Ks.source}`, "i"),
+       Qs = new RegExp(Ks.source, "gi"),
+ ... (46 more added lines; see GitHub link above)
```

#### 76. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2692-L2693` → after: `L1477-L1487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1477-L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L1477-L1487) · [Before (L2692-L2693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2692-L2693)

```diff
-       convertIncidentRadianceToIrradiance() {
-         this.l00.scaleInPlace(Fx[0]), this.l1_1.scaleInPlace(Fx[1]), this.l10.scaleInPlace(Fx[2]), this.l11.scaleInPlace(Fx[3]), this.l2_2.scaleInPlace(Fx[4]), this.l2_1.scaleInPlace(Fx[5]), this.l20.scaleInPlace(Fx[6]), this.l21.scaleInPlace(Fx[7]), this.l22.scaleInPlace(Fx[8])
+     }
+ 
+     function GS(PP, JP) {
+       if (!PP.includes("=")) return {
+         value: lS(PP, JP),
+         lastFieldSensitive: !1
+       };
+       const RP = SS(PP, JP);
+       return {
+         value: RP.changed ? RP.serialized : PP,
+         lastFieldSensitive: RP.lastFieldSensitive
```

#### 77. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2695-L2696` → after: `L1489-L1630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1489-L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L1489-L1630) · [Before (L2695-L2696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2695-L2696)

```diff
-       convertIrradianceToLambertianRadiance() {
-         this.scaleInPlace(1 / Math.PI)
+     }
+ 
+     function lS(PP, JP) {
+       return JP ? gS(PP, {
+         allowNestedUrls: !1,
+         stripPunctuation: !0
+       }) : ds.test(PP) ? Os : PP
+     }
+ 
+     function wS(PP, JP, RP) {
+       return "#" === PP ? !JP.fragment && (JP.fragment = !0) : "?" === PP && (JP.fragment ? "=" !== RP && !JP.fragmentQuery && (JP.fragmentQuery = !0) : !JP.query && (JP.query = !0))
+     }
+ 
+     function IS(PP, JP) {
+       var RP;
+       if (PP.length > 8192 && Bs.test(PP)) return Os;
+ ... (126 more added lines; see GitHub link above)
```

#### 78. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2698-L2699` → after: `L1632-L1670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1632-L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L1632-L1670) · [Before (L2698-L2699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2698-L2699)

```diff
-       preScaleForRendering() {
-         this.preScaled = !0, this.l00.scaleInPlace(Px[0]), this.l1_1.scaleInPlace(Px[1]), this.l10.scaleInPlace(Px[2]), this.l11.scaleInPlace(Px[3]), this.l2_2.scaleInPlace(Px[4]), this.l2_1.scaleInPlace(Px[5]), this.l20.scaleInPlace(Px[6]), this.l21.scaleInPlace(Px[7]), this.l22 … [truncated]
+     }
+ 
+     function xS(PP, JP, RP, AP) {
+       if (0 >= RP.remainingNodes) return {
+         stringValue: Jf
+       };
+       if (RP.remainingNodes--, OR(PP)) return {
+         boolValue: PP
+       };
+       if ("bigint" == typeof PP) return function(PP, JP) {
+         const RP = PP.toString(),
+           AP = BigInt("9223372036854775808");
+         return PP >= AP || -AP > PP ? (null == JP || JP.debug(`Attribute ${RP} is outside the int64 range; encoding it as a string`), {
+           stringValue: RP
+         }) : {
+           intValue: RP
+ ... (23 more added lines; see GitHub link above)
```

#### 79. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2701-L2702` → after: `L1672-L1712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1672-L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L1672-L1712) · [Before (L2701-L2702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2701-L2702)

```diff
-       updateFromArray(xx) {
-         return Zx.o.FromArrayToRef(xx[0], 0, this.l00), Zx.o.FromArrayToRef(xx[1], 0, this.l1_1), Zx.o.FromArrayToRef(xx[2], 0, this.l10), Zx.o.FromArrayToRef(xx[3], 0, this.l11), Zx.o.FromArrayToRef(xx[4], 0, this.l2_2), Zx.o.FromArrayToRef(xx[5], 0, this.l2_1), Zx.o.FromArrayTo … [truncated]
+       if ("string" == typeof PP) return {
+         stringValue: Af(PP)
+       };
+       if ("function" == typeof PP) return {
+         stringValue: "[Function]"
+       };
+       if ("symbol" == typeof PP) return {
+         stringValue: String(PP)
+       };
+       if ("object" == typeof PP && null !== PP) {
+         if (RP.ancestors.has(PP)) return {
+           stringValue: "[Circular]"
+         };
+         if (AP >= 20) return {
+           stringValue: Jf
+         };
+ ... (25 more added lines; see GitHub link above)
```

#### 80. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2704-L2705` → after: `L1714-L1715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1714-L1715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L1714-L1715) · [Before (L2704-L2705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2704-L2705)

```diff
-       updateFromFloatsArray(xx) {
-         return Zx.o.FromFloatsToRef(xx[0], xx[1], xx[2], this.l00), Zx.o.FromFloatsToRef(xx[3], xx[4], xx[5], this.l1_1), Zx.o.FromFloatsToRef(xx[6], xx[7], xx[8], this.l10), Zx.o.FromFloatsToRef(xx[9], xx[10], xx[11], this.l11), Zx.o.FromFloatsToRef(xx[12], xx[13], xx[14], this. … [truncated]
+       return {
+         stringValue: Af(String(PP))
```

#### 81. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2707-L2708` → after: `L1717-L1730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1717-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L1717-L1730) · [Before (L2707-L2708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2707-L2708)

```diff
-       static FromArray(xx) {
-         return (new fx).updateFromArray(xx)
+     }
+ 
+     function LS(PP, JP, RP, AP) {
+       const fP = [],
+         sP = Math.min(PP.length, 1e3);
+       let SP = 0;
+       for (; sP > SP && RP.remainingNodes > 0; SP++) try {
+         const sP = SP in PP ? PP[SP] : void 0;
+         if (iR(sP)) continue;
+         fP.push(xS(sP, JP, RP, AP))
+       } catch (PP) {
+         fP.push({
+           stringValue: Rf
+         })
```

#### 82. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2710-L2712` → after: `L1732-L1833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1732-L1833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L1732-L1833) · [Before (L2710-L2712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2710-L2712)

```diff
-       static FromPolynomial(xx) {
-         const px = new fx;
-         return px.l00 = xx.xx.scale(.376127).add(xx.yy.scale(.376127)).add(xx.zz.scale(.376126)), px.l1_1 = xx.y.scale(.977204), px.l10 = xx.z.scale(.977204), px.l11 = xx.x.scale(.977204), px.l2_2 = xx.xy.scale(1.16538), px.l2_1 = xx.yz.scale(1.16538), px.l20 = xx.zz.scale(1.3456 … [truncated]
+       return PP.length > SP && fP.push({
+         stringValue: Jf
+       }), fP
+     }
+ 
+     function HS(PP, JP, RP, AP) {
+       const fP = [];
+       for (const sP in PP)
+         if (zS.call(PP, sP)) {
+           if (!sP) {
+             null == JP || JP.debug("Dropping an attribute with an empty key");
+             continue
+           }
+           if (fP.length >= 1e3 || 0 >= RP.remainingNodes) {
+             null == JP || JP.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
+             break
+ ... (86 more added lines; see GitHub link above)
```

#### 83. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2715-L2717` → after: `L1836-L1871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1836-L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L1836-L1871) · [Before (L2715-L2717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2715-L2717)

```diff
-     class zx {
-       constructor() {
-         this.x = Zx.o.Zero(), this.y = Zx.o.Zero(), this.z = Zx.o.Zero(), this.xx = Zx.o.Zero(), this.yy = Zx.o.Zero(), this.zz = Zx.o.Zero(), this.xy = Zx.o.Zero(), this.yz = Zx.o.Zero(), this.zx = Zx.o.Zero()
+ 
+     function iS(PP, JP, RP, AP) {
+       const fP = PP.level || "info",
+         {
+           text: sP,
+           number: SP
+         } = hS[fP] || aS,
+         GP = function() {
+           let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
+           return String(PP) + "000000"
+         }(WR(AP) ? AP : void 0),
+         lP = {};
+       JP.distinctId && (lP.posthogDistinctId = JP.distinctId), JP.sessionId && (lP.sessionId = JP.sessionId), JP.windowId && (lP["window.id"] = JP.windowId), iR(JP.sessionStartTimestamp) || (lP.sessionStartTimestamp = String(JP.sessionStartTimestamp)), iR(JP.lastActivityTimestamp … [truncated]
+       const wP = Lf({}, lP),
+         IP = PP.attributes;
+       if (IP) {
+ ... (20 more added lines; see GitHub link above)
```

#### 84. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2719-L2720` → after: `L1873-L1903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1873-L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L1873-L1903) · [Before (L2719-L2720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2719-L2720)

```diff
-       get preScaledHarmonics() {
-         return this._harmonics || (this._harmonics = fx.FromPolynomial(this)), this._harmonics.preScaled || this._harmonics.preScaleForRendering(), this._harmonics
+       const gP = {
+         timeUnixNano: GP,
+         observedTimeUnixNano: GP,
+         severityNumber: SP,
+         severityText: sP,
+         body: {
+           stringValue: YS(PP.body)
+         },
+         attributes: pS(wP, RP)
+       };
+       return PP.trace_id && (gP.traceId = PP.trace_id), PP.span_id && (gP.spanId = PP.span_id), TR(PP.trace_flags) || (gP.flags = PP.trace_flags), gP
+     }
+ 
+     function WS(PP, JP, RP) {
+       return ZS(PP, JP, RP)
+     }
+ ... (15 more added lines; see GitHub link above)
```

#### 85. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2722-L2725` → after: `L1905-L1908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1905-L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L1905-L1908) · [Before (L2722-L2725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2722-L2725)

```diff
-       addAmbient(xx) {
-         Zx.i.rN[0].Egx(xx.r, xx.g, xx.b);
-         const px = Zx.i.rN[0];
-         this.xx.addInPlace(px), this.yy.addInPlace(px), this.zz.addInPlace(px)
+     }
+     var OS = class {
+       constructor(PP) {
+         this._onFire = PP, this._firesAt = 0
```

#### 86. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2727-L2728` → after: `L1910-L1911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1910-L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L1910-L1911) · [Before (L2727-L2728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2727-L2728)

```diff
-       scaleInPlace(xx) {
-         this.x.scaleInPlace(xx), this.y.scaleInPlace(xx), this.z.scaleInPlace(xx), this.xx.scaleInPlace(xx), this.yy.scaleInPlace(xx), this.zz.scaleInPlace(xx), this.yz.scaleInPlace(xx), this.zx.scaleInPlace(xx), this.xy.scaleInPlace(xx)
+       get pending() {
+         return !!this._timer
```

#### 87. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2730-L2731` → after: `L1913-L1916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1913-L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L1913-L1916) · [Before (L2730-L2731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2730-L2731)

```diff
-       updateFromHarmonics(xx) {
-         return this._harmonics = xx, this.x.iJ(xx.l11), this.x.scaleInPlace(1.02333).scaleInPlace(-1), this.y.iJ(xx.l1_1), this.y.scaleInPlace(1.02333).scaleInPlace(-1), this.z.iJ(xx.l10), this.z.scaleInPlace(1.02333), this.xx.iJ(xx.l00), Zx.i.rN[0].iJ(xx.l20).scaleInPlace(.24770 … [truncated]
+       arm(PP) {
+         this.clear(), this._firesAt = Date.now() + PP, this._timer = jf((() => {
+           this._timer = void 0, this._onFire()
+         }), PP)
```

#### 88. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2733-L2734` → after: `L1918-L1919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1918-L1919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L1918-L1919) · [Before (L2733-L2734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2733-L2734)

```diff
-       static FromHarmonics(xx) {
-         return (new zx).updateFromHarmonics(xx)
+       armNoEarlierThan(PP) {
+         this._timer && Date.now() + PP <= this._firesAt || this.arm(PP)
```

#### 89. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2736-L2738` → after: `L1921-L1922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1921-L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L1921-L1922) · [Before (L2736-L2738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2736-L2738)

```diff
-       static FromArray(xx) {
-         const px = new zx;
-         return Zx.o.FromArrayToRef(xx[0], 0, px.x), Zx.o.FromArrayToRef(xx[1], 0, px.y), Zx.o.FromArrayToRef(xx[2], 0, px.z), Zx.o.FromArrayToRef(xx[3], 0, px.xx), Zx.o.FromArrayToRef(xx[4], 0, px.yy), Zx.o.FromArrayToRef(xx[5], 0, px.zz), Zx.o.FromArrayToRef(xx[6], 0, px.yz), Zx … [truncated]
+       clear() {
+         this._timer && (clearTimeout(this._timer), this._timer = void 0)
```

#### 90. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2741-L2759` → after: `L1929-L1933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1929-L1933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L1929-L1933) · [Before (L2741-L2759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2741-L2759)

```diff
-   },
-   44541: (xx, px, gx) => {
-     gx.d(px, {
-       e: () => Xx,
-       g: () => Dx
-     });
-     var Zx = gx(44117),
-       Px = gx(40693),
-       Ux = gx(40666),
-       bx = gx(44259),
-       Fx = gx(44517),
-       fx = gx(44550),
-       zx = gx(44254),
-       kx = gx(44403),
-       sx = gx(44252);
-     class ax {
- ... (3 more removed lines; see GitHub link above)
+ 
+     function XS(PP, JP, RP, AP) {
+       const fP = Math.min(Math.max(0, JP - 1), 6),
+         sP = PP * Math.pow(2, fP);
+       return Math.round((void 0 === AP ? sP : Math.min(sP, Math.max(AP, PP))) * RP)
```

#### 91. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2761-L2770` → after: `L1935-L2074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1935-L2074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L1935-L2074) · [Before (L2761-L2770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2761-L2770)

```diff
-     var wx, Nx, lx, Ix = gx(44002),
-       cx = gx(44190),
-       vx = gx(44417),
-       dx = gx(40779),
-       Yx = gx(40670),
-       qx = gx(44333),
-       hx = gx(42401),
-       nx = gx(44122),
-       ox = gx(44021),
-       Lx = gx(40711);
+     var oS = class {
+       constructor(PP, JP, RP, AP, fP) {
+         let sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
+           SP = arguments.length > 6 ? arguments[6] : void 0;
+         var GP;
+         this._instance = PP, this._config = JP, this._logger = RP, this._getContext = AP, this._onReady = fP, this._waitForStoragePersist = sP, this._scopeName = SP, this._flushTimer = new OS((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance … [truncated]
+       }
+       clearQueue() {
+         this._queueGeneration++, this._instance.setPersistedProperty(lR.LogsQueue, [])
+       }
+       reset() {
+         this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
+       }
+       onReconnect() {
+         this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
+       }
+ ... (124 more added lines; see GitHub link above)
```

#### 92. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2772-L2773` → after: `L2076-L2077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R2076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L2076-L2077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L2076-L2077) · [Before (L2772-L2773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2772-L2773)

```diff
-     function Tx(xx, px) {
-       return xx - Math.floor(xx / px) * px
+     function cS(PP) {
+       return String(PP) + "000000"
```

#### 93. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2776-L2800` → after: `L2080-L2148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R2080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L2080-L2148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L2080-L2148) · [Before (L2776-L2800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2776-L2800)

```diff
-     function Cx(xx, px, gx) {
-       xx instanceof Float32Array ? Ux.b.FromArrayToRef(xx, px, gx) : gx.Egx((0, cx.e)(xx[px]), (0, cx.e)(xx[px + 1]), (0, cx.e)(xx[px + 2]), (0, cx.e)(xx[px + 3]), (0, cx.e)(xx[px + 4]), (0, cx.e)(xx[px + 5]), (0, cx.e)(xx[px + 6]), (0, cx.e)(xx[px + 7]), (0, cx.e)(xx[px + 8]), ( … [truncated]
-     }
- 
-     function Hx(xx, px, gx, Zx, Px, Fx, fx, zx, kx) {
-       const sx = gx.texture,
-         ax = sx?.getInternalTexture(),
-         wx = ax?._bufferView;
-       if (!(wx instanceof Float32Array) && !(wx instanceof Uint16Array)) return hx.c.Warn("Baked vertex animation bounding info requires CPU-readable Float32Array or Uint16Array texture data.", 1), !1;
-       const Nx = sx.getSize(),
-         lx = function(xx, px) {
-           const gx = xx.y - xx.x + 1,
-             Zx = px * xx.w / gx,
-             Px = Zx < 1 ? 0 : 1,
-             Ux = gx - Px;
-           let bx = Tx(Zx - Math.floor(Zx), 1) * Ux;
- ... (9 more removed lines; see GitHub link above)
+     function FS(PP, JP, RP, AP) {
+       let fP = "";
+       return AP && (fP = Object.keys(AP).sort().map((PP => `${JSON.stringify(PP)}:${JSON.stringify(AP[PP])}`)).join(",")), `${PP}\0${JP}\0${null!=RP?RP:""}\0${fP}`
+     }
+     var kS = class {
+       constructor(PP, JP, RP) {
+         this._instance = PP, this._config = JP, this._logger = RP, this._series = new Map, this._flushTimer = new OS((() => this.flush().catch((PP => {
+           this._logger.error("Metrics flush failed:", PP)
+         })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new Sf, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
+       }
+       count(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           RP = arguments.length > 2 ? arguments[2] : void 0;
+         this._capture({
+           name: PP,
+           type: "count",
+ ... (53 more added lines; see GitHub link above)
```

#### 94. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2802-L2805` → after: `L2150-L2167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R2150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L2150-L2167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L2150-L2167) · [Before (L2802-L2805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2802-L2805)

```diff
-         for (cx.reset(), px = 0; px < 4 && px < kx; px++) gx = Fx[bx + px], gx > 0 && (Cx(wx, dx + 16 * Math.floor(Px[bx + px]), vx), vx.scaleAndAddToRef(gx, cx));
-         if (fx && zx)
-           for (px = 0; px < 4 && px + 4 < kx; px++) gx = zx[bx + px], gx > 0 && (Cx(wx, dx + 16 * Math.floor(fx[bx + px]), vx), vx.scaleAndAddToRef(gx, cx));
-         Yx(xx[Ux], xx[Ux + 1], xx[Ux + 2], cx, Ix), Ix.toArray(xx, Ux)
+         try {
+           RP = JP.attributes ? Lf({}, JP.attributes) : void 0, AP = FS(JP.type, JP.name, JP.unit, RP)
+         } catch (PP) {
+           return void this._logger.warn(`Dropping metric '${JP.name}': attributes could not be serialized`, PP)
+         }
+         let fP = this._series.get(AP);
+         if (!fP) {
+           if (!this._admitNewSeries()) return;
+           fP = {
+             name: JP.name,
+             type: JP.type,
+             unit: JP.unit,
+             attributes: RP,
+             windowStartMs: Date.now()
+           }, this._series.set(AP, fP)
+         }
+ ... (2 more added lines; see GitHub link above)
```

#### 95. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2807-L2816` → after: `L2169-L2170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R2169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L2169-L2170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L2169-L2170) · [Before (L2807-L2816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2807-L2816)

```diff
-       return !0
-     }
-     class Bx {
-       constructor() {
-         this.facetNb = 0, this.partitioningSubdivisions = 10, this.partitioningBBoxRatio = 1.01, this.facetDataEnabled = !1, this.facetParameters = {}, this.bbSize = Ux.o.Zero(), this.subDiv = {
-           max: 1,
-           X: 1,
-           Y: 1,
-           Z: 1
-         }, this.facetDepthSort = !1, this.facetDepthSortEnabled = !1
+       _admitNewSeries() {
+         return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribut … [truncated]
```

#### 96. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2818-L2821` → after: `L2172-L2197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R2172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L2172-L2197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L2172-L2197) · [Before (L2818-L2821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2818-L2821)

```diff
-     }
-     class ex {
-       constructor() {
-         this._hasVertexAlpha = !1, this._useVertexColors = !0, this._numBoneInfluencers = 4, this._applyFog = !0, this._receiveShadows = !1, this._facetData = new Bx, this._visibility = 1, this._skeleton = null, this._layerMask = 268435455, this._computeBonesUsingShaders = !0, th … [truncated]
+       _fold(PP, JP) {
+         switch (PP.type) {
+           case "count":
+             var RP;
+             PP.total = (null !== (RP = PP.total) && void 0 !== RP ? RP : 0) + JP;
+             break;
+           case "gauge":
+             PP.last = JP;
+             break;
+           case "histogram": {
+             PP.hist || (PP.hist = {
+               count: 0,
+               sum: 0,
+               min: JP,
+               max: JP,
+               bucketCounts: new Array(NS.length + 1).fill(0)
+ ... (10 more added lines; see GitHub link above)
```

#### 97. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2824-L2970` → after: `L2380-L2408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R2380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L2380-L2408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L2380-L2408) · [Before (L2824-L2970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2824-L2970)

```diff
-     let Xx = (() => {
-         var xx;
-         let px, ax = fx.h,
-           wx = [];
-         return xx = class extends ax {
-           static get BILLBOARDMODE_NONE() {
-             return fx.h.BILLBOARDMODE_NONE
-           }
-           static get BILLBOARDMODE_X() {
-             return fx.h.BILLBOARDMODE_X
-           }
-           static get BILLBOARDMODE_Y() {
-             return fx.h.BILLBOARDMODE_Y
-           }
-           static get BILLBOARDMODE_Z() {
-             return fx.h.BILLBOARDMODE_Z
- ... (131 more removed lines; see GitHub link above)
+ 
+     function BS(PP, JP) {
+       if (!iR(PP))
+         if (HR(PP)) PP.forEach(JP);
+         else if ((PP => PP instanceof FormData)(PP)) PP.forEach(((PP, RP) => JP(PP, RP)));
+       else
+         for (const RP in PP) xR.call(PP, RP) && JP(PP[RP], RP)
+     }
+     const QS = function(PP) {
+       for (var JP = arguments.length, RP = new Array(JP > 1 ? JP - 1 : 0), AP = 1; AP < JP; AP++) RP[AP - 1] = arguments[AP];
+       for (const fP of RP)
+         for (const JP in fP) void 0 !== fP[JP] && (PP[JP] = fP[JP]);
+       return PP
+     };
+ 
+     function CS(PP) {
+ ... (13 more added lines; see GitHub link above)
```

#### 98. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2972-L2973` → after: `L2410-L2495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R2410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L2410-L2495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L2410-L2495) · [Before (L2972-L2973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2972-L2973)

```diff
-           set useVertexColors(xx) {
-             this._internalAbstractMeshDataInfo._useVertexColors !== xx && (this._internalAbstractMeshDataInfo._useVertexColors = xx, this._markSubMeshesAsAttributesDirty())
+         }
+       },
+       US = function(PP) {
+         const JP = {};
+         return BS(PP, (function(PP, RP) {
+           (hR(PP) && PP.length > 0 || WR(PP)) && (JP[RP] = PP)
+         })), JP
+       };
+ 
+     function tS(PP) {
+       const JP = Lf({}, PP);
+       for (const RP of ["name", "message", "stack", "cause", "errors"]) try {
+         RP in PP && (JP[RP] = PP[RP])
+       } catch (PP) {}
+       return JP
+     }
+ ... (70 more added lines; see GitHub link above)
```

#### 99. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2975-L2976` → after: `L2497-L2508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R2497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L2497-L2508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L2497-L2508) · [Before (L2975-L2976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2975-L2976)

```diff
-           get computeBonesUsingShaders() {
-             return this._internalAbstractMeshDataInfo._computeBonesUsingShaders
+           return 0
+         }
+       },
+       RG = class {
+         generate() {
+           const PP = this.generateOrAbort();
+           if (!TR(PP)) return PP;
+           {
+             this._timestamp = 0;
+             const PP = this.generateOrAbort();
+             if (TR(PP)) throw new Error("Could not generate UUID after timestamp reset");
+             return PP
```

#### 100. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2978-L2979` → after: `L2510-L2519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R2510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L2510-L2519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L2510-L2519) · [Before (L2978-L2979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2978-L2979)

```diff
-           set computeBonesUsingShaders(xx) {
-             this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== xx && (this._internalAbstractMeshDataInfo._computeBonesUsingShaders = xx, this._markSubMeshesAsAttributesDirty())
+         }
+         generateOrAbort() {
+           const PP = (() => {
+             const PP = Date.now();
+             return WR(PP) && isFinite(PP) ? Math.min(Math.max(Math.floor(PP), 0), 0xffffffffffff) : 0
+           })();
+           if (PP > this._timestamp) this._timestamp = PP, this._resetCounter();
+           else {
+             if (this._timestamp >= PP + 1e4) return;
+             this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
```

#### 101. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2981-L2982` → after: `L2521-L2607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R2521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L2521-L2607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L2521-L2607) · [Before (L2981-L2982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2981-L2982)

```diff
-           get numBoneInfluencers() {
-             return this._internalAbstractMeshDataInfo._numBoneInfluencers
+           return JG.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
+         }
+         _resetCounter() {
+           this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
+         }
+         constructor() {
+           this._timestamp = 0, this._counter = 0, this._random = new fG
+         }
+       };
+     let AG = PP => {
+       if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
+       for (let JP = 0; PP.length > JP; JP++) PP[JP] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
+       return PP
+     };
+     bJ && !TR(bJ.crypto) && crypto.getRandomValues && (AG = PP => crypto.getRandomValues(PP));
+     var fG = class {
+ ... (71 more added lines; see GitHub link above)
```

#### 102. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2984-L2985` → after: `L2609-L2634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R2609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L2609-L2634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L2609-L2634) · [Before (L2984-L2985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2984-L2985)

```diff
-           set numBoneInfluencers(xx) {
-             this._internalAbstractMeshDataInfo._numBoneInfluencers !== xx && (this._internalAbstractMeshDataInfo._numBoneInfluencers = xx, this._markSubMeshesAsAttributesDirty())
+           fP && (SP = "; secure");
+           const lP = PP + "=" + encodeURIComponent(JSON.stringify(JP)) + sP + "; SameSite=Lax; path=/" + GP + SP;
+           return lP.length > 3686.4 && eS.warn("cookieStore warning: large cookie, len=" + lP.length), uJ.cookie = lP, !0
+         } catch (PP) {
+           return !1
+         }
+       },
+       _remove(PP, JP) {
+         if ((null == uJ ? void 0 : uJ.cookie) && (!JP || !YR(PG(PP)))) try {
+           gG._set(PP, "", -1, JP)
+         } catch (PP) {
+           return
+         }
+       }
+     };
+     let jG = null;
+ ... (10 more added lines; see GitHub link above)
```

#### 103. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2987-L2988` → after: `L2636-L2645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R2636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L2636-L2645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L2636-L2645) · [Before (L2987-L2988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2987-L2988)

```diff
-           get applyFog() {
-             return this._internalAbstractMeshDataInfo._applyFog
+           return PP || eS.error("localStorage unsupported; falling back to cookie store"), jG = PP, PP
+         },
+         _error(PP) {
+           eS.error("localStorage error: " + PP)
+         },
+         _get(PP) {
+           try {
+             return null == bJ ? void 0 : bJ.localStorage.getItem(PP)
+           } catch (PP) {
+             vG._error(PP)
```

#### 104. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2990-L2991` → after: `L2647-L2659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R2647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L2647-L2659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L2647-L2659) · [Before (L2990-L2991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2990-L2991)

```diff
-           set applyFog(xx) {
-             this._internalAbstractMeshDataInfo._applyFog !== xx && (this._internalAbstractMeshDataInfo._applyFog = xx, this._markSubMeshesAsMiscDirty())
+           return null
+         },
+         _parse(PP) {
+           try {
+             return JSON.parse(vG._get(PP)) || {}
+           } catch (PP) {}
+           return null
+         },
+         _set(PP, JP) {
+           try {
+             return null == bJ || bJ.localStorage.setItem(PP, JSON.stringify(JP)), !0
+           } catch (PP) {
+             vG._error(PP)
```

#### 105. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2993-L2994` → after: `L2661-L2667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R2661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L2661-L2667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L2661-L2667) · [Before (L2993-L2994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2993-L2994)

```diff
-           get enableDistantPicking() {
-             return this._internalAbstractMeshDataInfo._enableDistantPicking
+           return !1
+         },
+         _remove(PP) {
+           try {
+             null == bJ || bJ.localStorage.removeItem(PP)
+           } catch (PP) {
+             vG._error(PP)
```

#### 106. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2996-L2997` → after: `L2669-L2713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R2669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L2669-L2713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L2669-L2713) · [Before (L2996-L2997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2996-L2997)

```diff
-           set enableDistantPicking(xx) {
-             this._internalAbstractMeshDataInfo._enableDistantPicking = xx
+         }
+       },
+       yG = [zP, GP, vP, lP, LP, gP, IP, wP, pP],
+       zG = [hP, TP, EP, uP, hJ, TJ, mP, LJ],
+       pG = PP => PP + "_cpm",
+       xG = ["__proto__", "constructor", "prototype"],
+       LG = PP => {
+         if (!nR(PP)) return {};
+         const JP = {};
+         return Object.keys(PP).forEach((RP => {
+           -1 === xG.indexOf(RP) && (JP[RP] = PP[RP])
+         })), JP
+       },
+       HG = function(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+         const RP = {};
+ ... (29 more added lines; see GitHub link above)
```

#### 107. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L2999-L3000` → after: `L2715-L2718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R2715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L2715-L2718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L2715-L2718) · [Before (L2999-L3000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L2999-L3000)

```diff
-           get layerMask() {
-             return this._internalAbstractMeshDataInfo._layerMask
+         } catch (PP) {
+           return {
+             properties: [],
+             isValid: !1
```

#### 108. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3002-L3003` → after: `L2720-L4053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R2720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L2720-L4053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L2720-L4053) · [Before (L3002-L3003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3002-L3003)

```diff
-           set layerMask(xx) {
-             xx !== this._internalAbstractMeshDataInfo._layerMask && (this._internalAbstractMeshDataInfo._layerMask = xx, this._resyncLightSources())
+         }
+       },
+       TG = (PP, JP) => JP + "|" + (gG._get(pG(PP)) || ""),
+       hG = {},
+       aG = {
+         _is_supported: () => !0,
+         _error(PP) {
+           eS.error("memoryStorage error: " + PP)
+         },
+         _get: PP => PP in hG ? hG[PP] : null,
+         _parse: PP => PP in hG ? hG[PP] : null,
+         _set: (PP, JP) => (hG[PP] = JP, !0),
+         _remove(PP) {
+           delete hG[PP]
+         }
+       };
+ ... (1318 more added lines; see GitHub link above)
```

#### 109. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3005-L3006` → after: `L4055-L4233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R4055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L4055-L4233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L4055-L4233) · [Before (L3005-L3006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3005-L3006)

```diff
-           get collisionMask() {
-             return this._internalAbstractMeshDataInfo._meshCollisionData._collisionMask
+         }
+         SP.size ? this._setCrossTabFeatureFlagChangesPending(PP, SP) : this._pendingCrossTabFeatureFlagChanges.delete(PP)
+       }
+       _saveDebounceMs() {
+         var PP;
+         const JP = null === (PP = this._config) || void 0 === PP ? void 0 : PP.persistence_save_debounce_ms;
+         return WR(JP) && JP > 0 ? JP : 0
+       }
+       _rememberCurrentCookieProperties(PP) {
+         if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
+           if (PP) try {
+             const JP = HG(PP, this._config.cookie_persisted_properties || []),
+               RP = nG(JP, this._config.cookie_persisted_properties || []),
+               AP = JSON.stringify(JP) + "|" + JSON.stringify(RP),
+               fP = gG._get(this._name) || void 0;
+             fP && TG(this._name, fP) === AP && (this._lastSeenCookiePropertiesFingerprint = AP, this._lastSeenMainCookieValue = fP)
+ ... (163 more added lines; see GitHub link above)
```

#### 110. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3008-L3009` → after: `L4235-L4274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R4235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L4235-L4274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L4235-L4274) · [Before (L3008-L3009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3008-L3009)

```diff
-           set collisionMask(xx) {
-             this._internalAbstractMeshDataInfo._meshCollisionData._collisionMask = isNaN(xx) ? -1 : xx
+         })), PP
+       }
+       load() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if (this._disabled && !PP) return;
+         const JP = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
+           RP = JP ? vG._parse(this._name) : null;
+         let AP = {};
+         if (JP) try {
+           AP = LG(gG._parse(this._name)), BS(AP, ((PP, JP) => {
+             (TR(PP) || YR(PP) || "" === PP) && delete AP[JP]
+           }))
+         } catch (PP) {}
+         const fP = this.Oz._parse(this._name);
+         if (fP && (this.props = QS({}, fP)), this._splitStorage && this._loadGroupEntries(), JP && fP) {
+           var sP, SP;
+ ... (24 more added lines; see GitHub link above)
```

#### 111. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3011-L3012` → after: `L4276-L4284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R4276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L4276-L4284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L4276-L4284) · [Before (L3011-L3012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3011-L3012)

```diff
-           get collisionResponse() {
-             return this._internalAbstractMeshDataInfo._meshCollisionData._collisionResponse
+         }
+         iG._get(lw(this._name)) && (this._cookieIdentityChangePending = !0)
+       }
+       _loadGroupEntries() {
+         for (const PP of rl) {
+           const JP = vG._parse(this._groupEntryName(PP));
+           if (JP && !DR(JP)) {
+             const RP = this._slotWriteState(PP);
+             RP.persisted = !0, this._mainCarriesGroupKey(PP) || (RP.fingerprint = this._entryFingerprint(JP, PP)), this._groupEntryIsStale(PP, JP) || QS(this.props, JP)
```

#### 112. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3014-L3015` → after: `L4286-L4311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R4286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L4286-L4311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L4286-L4311) · [Before (L3014-L3015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3014-L3015)

```diff
-           set collisionResponse(xx) {
-             this._internalAbstractMeshDataInfo._meshCollisionData._collisionResponse = xx
+         }
+       }
+       _mainCarriesGroupKey(PP) {
+         return Object.keys(this.props).some((JP => {
+           var RP;
+           return (null === (RP = Nl(JP)) || void 0 === RP ? void 0 : RP.storageGroup) === PP
+         }))
+       }
+       _groupEntryIsStale(PP, JP) {
+         const RP = Sw[PP];
+         if (!RP) return !1;
+         const AP = JP[RP],
+           fP = this.props[RP];
+         return WR(AP) && WR(fP) && fP > AP
+       }
+       refreshKey(PP) {
+ ... (10 more added lines; see GitHub link above)
```

#### 113. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3017-L3018` → after: `L4313-L4355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R4313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L4313-L4355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L4313-L4355) · [Before (L3017-L3018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3017-L3018)

```diff
-           get collisionGroup() {
-             return this._internalAbstractMeshDataInfo._meshCollisionData._collisionGroup
+           this._deleteProp(PP, !1)
+         }
+       }
+       save() {
+         if (this._disabled) return;
+         const PP = this._saveDebounceMs();
+         PP > 0 ? TR(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
+           this._pendingSaveTimer = void 0, this._writeNow()
+         }), PP)) : this._writeNow()
+       }
+       flush() {
+         TR(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
+       }
+       _writeNow() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if (this._disabled || this._cookieSyncSuppressed && !PP) return;
+ ... (27 more added lines; see GitHub link above)
```

#### 114. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3020-L3021` → after: `L4357-L4604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R4357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L4357-L4604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L4357-L4604) · [Before (L3020-L3021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3020-L3021)

```diff
-           set collisionGroup(xx) {
-             this._internalAbstractMeshDataInfo._meshCollisionData._collisionGroup = isNaN(xx) ? -1 : xx
+           const RP = this._writeEntry(vG, this._groupEntryName(fP), PP, fP);
+           "failed" !== RP && gw.forEach((PP => {
+             const JP = Nl(PP);
+             (null == JP ? void 0 : JP.storageGroup) !== fP || "written" !== RP && JP.volatile || this._pendingCrossTabFeatureFlagChanges.delete(PP)
+           }))
+         }
+       }
+       _partitionProps() {
+         const PP = {},
+           JP = {
+             flags: {},
+             surveys: {}
+           };
+         return BS(this.props, ((RP, AP) => {
+           var fP;
+           const sP = null === (fP = Nl(AP)) || void 0 === fP ? void 0 : fP.storageGroup;
+ ... (232 more added lines; see GitHub link above)
```

#### 115. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3023-L3024` → after: `L4606-L4624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R4606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L4606-L4624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L4606-L4624) · [Before (L3023-L3024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3023-L3024)

```diff
-           get surroundingMeshes() {
-             return this._internalAbstractMeshDataInfo._meshCollisionData._surroundingMeshes
+         }
+       }
+     }
+     const Nw = "product tour shown",
+       Fw = "$product_tour_last_seen_date",
+       kw = "$product_tour_type",
+       qw = dS("[RateLimiter]");
+     var ew = class {
+       constructor(PP) {
+         this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = PP => {
+           const JP = PP.text;
+           if (JP && JP.length) try {
+             (JSON.parse(JP).quota_limited || []).forEach((PP => {
+               qw.info(`${PP||"events"} is quota limited.`), this.serverLimits[PP] = (new Date).getTime() + 6e4
+             }))
+           } catch (PP) {
+ ... (3 more added lines; see GitHub link above)
```

#### 116. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3026-L3027` → after: `L4626-L5061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R4626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L4626-L5061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L4626-L5061) · [Before (L3026-L3027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3026-L3027)

```diff
-           set surroundingMeshes(xx) {
-             this._internalAbstractMeshDataInfo._meshCollisionData._surroundingMeshes = xx
+         }, this.instance = PP, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
+       }
+       get captureEventsPerSecond() {
+         var PP;
+         return (null === (PP = this.instance.config.rate_limiting) || void 0 === PP ? void 0 : PP.events_per_second) || 10
+       }
+       get captureEventsBurstLimit() {
+         var PP;
+         return Math.max((null === (PP = this.instance.config.rate_limiting) || void 0 === PP ? void 0 : PP.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
+       }
+       clientRateLimitContext() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         var JP, RP, AP;
+         const {
+           captureEventsBurstLimit: fP,
+           captureEventsPerSecond: sP
+ ... (420 more added lines; see GitHub link above)
```

#### 117. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3029-L3030` → after: `L5063-L5072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R5063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L5063-L5072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L5063-L5072) · [Before (L3029-L3030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3029-L3030)

```diff
-           get lightSources() {
-             return this._lightSources
+         }
+         if (RP === Hw.Base64) {
+           const PP = function(PP) {
+               return PP ? btoa(encodeURIComponent(PP).replace(/%([0-9A-F]{2})/g, ((PP, JP) => String.fromCharCode(parseInt(JP, 16))))) : PP
+             }(el(JP)),
+             RP = (PP => "data=" + encodeURIComponent("string" == typeof PP ? PP : el(PP)))(PP);
+           return {
+             contentType: "application/x-www-form-urlencoded",
+             body: RP,
+             estimatedSize: new Blob([RP]).size
```

#### 118. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3032-L3034` → after: `L5074-L5192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R5074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L5074-L5192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L5074-L5192) · [Before (L3032-L3034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3032-L3034)

```diff
-           set skeleton(xx) {
-             const px = this._internalAbstractMeshDataInfo._skeleton;
-             px && px.needInitialSkinMatrix && px._unregisterMeshWithPoseMatrix(this), xx && xx.needInitialSkinMatrix && xx._registerMeshWithPoseMatrix(this), this._internalAbstractMeshDataInfo._skeleton = xx, this._internalAbstractMeshDataInfo._skeleton || (this._bonesTransformMa … [truncated]
+         }
+         const AP = el(JP);
+         return {
+           contentType: "application/json",
+           body: AP,
+           estimatedSize: new Blob([AP]).size
+         }
+       },
+       mI = PP => {
+         const JP = () => "sendBeacon" === PP.transport ? {
+           url: iI(PP.url, {
+             compression: Hw.Base64
+           }),
+           encodedBody: WI(Lf(Lf({}, PP), {}, {
+             compression: Hw.Base64,
+             _encodedBody: void 0
+ ... (103 more added lines; see GitHub link above)
```

#### 119. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3036-L3037` → after: `L5194-L5224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R5194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L5194-L5224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L5194-L5224) · [Before (L3036-L3037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3036-L3037)

```diff
-           get skeleton() {
-             return this._internalAbstractMeshDataInfo._skeleton
+         }, RP.send(SP)
+       },
+       FI = PP => {
+         const JP = OI(PP);
+         if (!JP) return;
+         const {
+           url: RP,
+           encodedBody: AP
+         } = JP, {
+           contentType: fP,
+           body: sP,
+           estimatedSize: SP
+         } = null != AP ? AP : {}, GP = new Headers;
+         BS(PP.headers, (function(PP, JP) {
+           GP.append(JP, PP)
+         })), fP && GP.append("Content-Type", fP);
+ ... (15 more added lines; see GitHub link above)
```

#### 120. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3039` → after: `L5226-L5248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R5226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L5226-L5248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L5226-L5248) · [Before (L3039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3039)

```diff
-           constructor(px) {
+         }
+         let IP = !1;
+         const gP = JP => {
+           var RP;
+           IP || (IP = !0, wP && "AbortError" === (null == JP ? void 0 : JP.name) || oI(JP) ? eS.warn(JP) : eS.error(JP), null === (RP = PP.callback) || void 0 === RP || RP.call(PP, {
+             statusCode: 0,
+             error: JP
+           }))
+         };
+         let jP = 0;
+         const vP = () => {
+           hI -= jP, jP = 0, lP && clearTimeout(lP.timeout)
+         };
+         try {
+           const JP = Lf({
+               method: (null == PP ? void 0 : PP.method) || "GET",
+ ... (7 more added lines; see GitHub link above)
```

#### 121. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3041-L3053` → after: `L5250-L5258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R5250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L5250-L5258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L5250-L5258) · [Before (L3041-L3053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3041-L3053)

```diff
-             let Zx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-             switch (super(px, Zx, !1), gx = this, this._internalAbstractMeshDataInfo = new ex, this._waitingMaterialId = null, this._waitingMorphTargetManagerId = null, this._waitingSkeletonId = null, this._waitingSkeletonUniqueId = null, this.cullingStrategy = xx.CULLINGSTRATEGY … [truncated]
-                 lods: null,
-                 actions: null,
-                 YG: null
-               }, this._bonesTransformMatrices = null, this._transformMatrixTexture = null, this.onRebuildObservable = new Px.d, this._onCollisionPositionChange = function(xx, px) {
-                 let Zx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-                 px.subtractToRef(gx._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, gx._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), gx._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions.length() … [truncated]
-               }, Zx = this.pG(), this.layerMask = Zx.defaultRenderableLayerMask, Zx.Ibx(this), this._resyncLightSources(), this._uniformBuffer = new sx.b(this.pG().uN(), void 0, void 0, px, !this.pG().uN().isWebGPU), this._buildUniformLayout(), Zx.performancePriority) {
-               case 2:
-                 this.EN = !0;
-               case 1:
-                 this.iN = !0, this.xI = !1
+             if (IP) return;
+             const fP = {
+               statusCode: JP.status,
+               text: RP
+             };
+             if (200 === JP.status) try {
+               fP.json = JSON.parse(RP)
+             } catch (PP) {
+               eS.error(PP)
```

#### 122. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3056-L3057` → after: `L5296-L5337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R5296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L5296-L5337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L5296-L5337) · [Before (L3056-L3057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3056-L3057)

```diff
-           _buildUniformLayout() {
-             this._uniformBuffer.addUniform("world", 16), this._uniformBuffer.addUniform("visibility", 1), this._uniformBuffer.create()
+           eS.warn(`Beacon of ~${null!=SP?SP:0} bytes was rejected by the browser, falling back to ${JR?"fetch":"XHR"}`), JR ? FI(Lf(Lf({}, PP), {}, {
+             _keepaliveDisabled: !0
+           })) : cI(PP)
+         } catch (PP) {
+           eS.warn("Beacon send failed", PP)
+         }
+       },
+       qI = (PP, JP, RP, AP) => {
+         const fP = "query" === AP ? "POST" === JP ? "sent_at" : "_" : void 0;
+         return iI(RP === Hw.GZipJS ? YI(PP, "compression") : PP, Lf(Lf({}, fP ? {
+           [fP]: Date.now().toString()
+         } : {}), RP === Hw.GZipJS ? {} : {
+           compression: RP
+         }))
+       },
+       eI = (() => {
+ ... (26 more added lines; see GitHub link above)
```

#### 123. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3059-L3061` → after: `L5339-L5375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R5339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L5339-L5375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L5339-L5375) · [Before (L3059-L3061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3059-L3061)

```diff
-           transferToEffect(xx) {
-             const px = this._uniformBuffer;
-             px.Dgx("world", xx), px.updateFloat("visibility", this._internalAbstractMeshDataInfo._visibility), px.update()
+         });
+         sP.timeout = sP.timeout || 6e4;
+         const SP = null !== (RP = sP.transport) && void 0 !== RP ? RP : "fetch";
+         "sendBeacon" === SP && TR(sP.compression) && sP.data && (sP.compression = Hw.Base64), "POST" === sP.method && sP.data && ("capture-body" === sP.timestampMode ? sP.data = (PP => {
+           var JP, RP;
+           const AP = (HR(PP) ? PP : [PP]).map((PP => Lf(Lf({}, PP), PP.timestamp instanceof Date && !isNaN(PP.timestamp.getTime()) ? {
+               timestamp: PP.timestamp.toISOString()
+             } : {}))),
+             fP = AP[0];
+           return {
+             api_key: null !== (JP = null == fP || null === (RP = fP.properties) || void 0 === RP ? void 0 : RP.token) && void 0 !== JP ? JP : null == fP ? void 0 : fP.token,
+             batch: AP,
+             sent_at: (new Date).toISOString()
+           }
+         })(sP.data) : "body" === sP.timestampMode && (sP.data = function(PP) {
+           let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
+ ... (21 more added lines; see GitHub link above)
```

#### 124. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3063-L3064` → after: `L5377-L5543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R5377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L5377-L5543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L5377-L5543) · [Before (L3063-L3064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3063-L3064)

```diff
-           getMeshUniformBuffer() {
-             return this._uniformBuffer
+         };
+         "sendBeacon" !== SP && !sP.preferSyncCompression && sP.data && sP.compression === Hw.GZipJS && fR && "undefined" != typeof Promise && !aI ? rI(sP).then((PP => {
+           wP(PP)
+         })).catch((JP => {
+           if (Ts(JP)) return aI = !0, void wP(Lf(Lf({}, sP), {}, {
+             compression: void 0,
+             url: qI(PP.url, PP.method, void 0, PP.timestampMode)
+           }));
+           (PP => {
+             if (!PP || "object" != typeof PP) return !1;
+             const JP = "name" in PP ? String(PP.name) : "";
+             return Ts(PP) || JP === Zs
+           })(JP) && (aI = !0), wP(sP)
+         })) : wP(sP)
+       })(JP, ((AP, fP) => {
+         var sP, SP, GP;
+ ... (151 more added lines; see GitHub link above)
```

#### 125. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3066-L3067` → after: `L5545-L5558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R5545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L5545-L5558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L5545-L5558) · [Before (L3066-L3067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3066-L3067)

```diff
-           get _isGaussianSplatting() {
-             return !1
+           this._queue = []
+         }
+       },
+       MI = class {
+         constructor(PP) {
+           this._instance = PP, this._updateScrollData = () => {
+             var PP, JP, RP, AP;
+             this._context || (this._context = {});
+             const fP = this.scrollElement(),
+               sP = this.scrollY(),
+               SP = fP ? Math.max(0, fP.scrollHeight - fP.clientHeight) : 0,
+               GP = sP + ((null == fP ? void 0 : fP.clientHeight) || 0),
+               lP = (null == fP ? void 0 : fP.scrollHeight) || 0;
+             this._context.lastScrollY = Math.ceil(sP), this._context.maxScrollY = Math.max(sP, null !== (PP = this._context.maxScrollY) && void 0 !== PP ? PP : 0), this._context.maxScrollHeight = Math.max(SP, null !== (JP = this._context.maxScrollHeight) && void 0 !== JP ? JP : 0 … [truncated]
```

#### 126. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3069-L3070` → after: `L5560-L5587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R5560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L5560-L5587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L5560-L5587) · [Before (L3069-L3070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3069-L3070)

```diff
-           getClassName() {
-             return "AbstractMesh"
+         }
+         get _scrollRoot() {
+           return this._instance.config.scroll_root_selector
+         }
+         getContext() {
+           return this._context
+         }
+         resetContext() {
+           const PP = this._context;
+           return this._context = void 0, setTimeout(this._updateScrollData, 0), PP
+         }
+         startMeasuringScrollPosition() {
+           ES(bJ, "scroll", this._updateScrollData, {
+             capture: !0
+           }), ES(bJ, "scrollend", this._updateScrollData, {
+             capture: !0
+ ... (12 more added lines; see GitHub link above)
```

#### 127. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3072-L3076` → after: `L5589-L5595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R5589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L5589-L5595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L5589-L5595) · [Before (L3072-L3076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3072-L3076)

```diff
-           toString(xx) {
-             let px = "Name: " + this.name + ", isInstance: " + ("InstancedMesh" === this.getClassName() ? "YES" : "NO");
-             px += ", # of submeshes: " + (this.iH ? this.iH.length : 0);
-             const gx = this._internalAbstractMeshDataInfo._skeleton;
-             return gx && (px += ", skeleton: " + gx.name), xx && (px += ", billboard mode: " + ["NONE", "X", "Y", null, "Z", null, null, "ALL"][this.billboardMode], px += ", freeze wrld mat: " + (this._isWorldMatrixFrozen || this._waitingData.YG ? "YES" : "NO")), px
+         }
+         _scrollPosition(PP) {
+           var JP, RP;
+           const AP = "y" === PP ? "scrollTop" : "scrollLeft";
+           if (this._scrollRoot) {
+             const PP = this.scrollElement();
+             return PP && PP[AP] || 0
```

#### 128. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3078-L3079` → after: `L5597-L5647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R5597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L5597-L5647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L5597-L5647) · [Before (L3078-L3079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3078-L3079)

```diff
-           _getEffectiveParent() {
-             return this._masterMesh && this.billboardMode !== fx.h.BILLBOARDMODE_NONE ? this._masterMesh : super._getEffectiveParent()
+           return bJ ? "y" === PP ? bJ.scrollY || bJ.pageYOffset || (null === (JP = bJ.document) || void 0 === JP || null === (JP = JP.documentElement) || void 0 === JP ? void 0 : JP.scrollTop) || 0 : bJ.scrollX || bJ.pageXOffset || (null === (RP = bJ.document) || void 0 === RP || … [truncated]
+         }
+         scrollY() {
+           return this._scrollPosition("y")
+         }
+         scrollX() {
+           return this._scrollPosition("x")
+         }
+       };
+     const UI = PP => Aw(null == PP ? void 0 : PP.config.mask_personal_data_properties, null == PP ? void 0 : PP.config.custom_personal_data_properties, null == PP ? void 0 : PP.config.disable_capture_url_hashes);
+     var tI = class {
+         constructor(PP, JP, RP, AP) {
+           this._onSessionIdCallback = PP => {
+             const JP = this._getStored();
+             if (JP && JP.sessionId === PP) return;
+             const RP = {
+ ... (35 more added lines; see GitHub link above)
```

#### 129. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3081-L3085` → after: `L5649-L5806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R5649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L5649-L5806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L5649-L5806) · [Before (L3081-L3085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3081-L3085)

```diff
-           _getActionManagerForTrigger(xx) {
-             let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-             if (this.actionManager && (px || this.actionManager.isRecursive)) {
-               if (!xx) return this.actionManager;
-               if (this.actionManager.hasSpecificTrigger(xx)) return this.actionManager
+         }
+         emit(PP, JP) {
+           for (const RP of this._events[PP] || []) RP(JP);
+           for (const RP of this._events["*"] || []) RP(PP, JP)
+         }
+         constructor() {
+           this._events = {}
+         }
+       };
+     const VI = dS("[SessionId]"),
+       EI = 864e5;
+     var uI = class {
+       on(PP, JP) {
+         return this._eventEmitter.on(PP, JP)
+       }
+       constructor(PP, JP, RP) {
+ ... (142 more added lines; see GitHub link above)
```

#### 130. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3087-L3093` → after: `L5808-L5879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R5808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L5808-L5879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L5808-L5879) · [Before (L3087-L3093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3087-L3093)

```diff
-             return this.parent ? this.parent._getActionManagerForTrigger(xx, !1) : null
-           }
-           _releaseRenderPassId(xx) {}
-           _rebuild() {
-             if (this.onRebuildObservable.notifyObservers(this), null !== this._occlusionQuery && (this._occlusionQuery = null), this.iH) {
-               for (const xx of this.iH) xx._rebuild();
-               this.resetDrawCache()
+           }), lP = PP ? jP.sessionStartTimestamp : AP, this._pendingBootstrapSession = void 0, zP = !0
+         } else gP || (gP = this._windowIdGenerator(), zP = !0), pP = pP || GP !== LP, pP && (VI.info("adopted cross-tab session id", {
+           sessionId: GP,
+           windowId: gP
+         }), zP = !0);
+         const ZP = mR(IP) && PP && !yP ? IP : AP,
+           nP = mR(lP) ? lP : (new Date).getTime();
+         this._setWindowId(gP), this._setSessionId(GP, ZP, nP), PP || this._resetIdleTimer();
+         const DP = {
+           noSessionId: xP,
+           activityTimeout: HP,
+           sessionPastMaximumLength: yP,
+           crossTabAdoption: pP
+         };
+         return zP && this._sessionIdChangedHandlers.forEach((PP => PP(GP, gP, DP))), {
+           sessionId: GP,
+ ... (56 more added lines; see GitHub link above)
```

#### 131. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3096-L3099` → after: `L5977-L6061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R5977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L5977-L6061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L5977-L6061) · [Before (L3096-L3099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3096-L3099)

```diff
-           _resyncLightSources() {
-             this._lightSources.length = 0;
-             for (const xx of this.pG().lights) xx.isEnabled() && xx.canAffectMesh(this) && this._lightSources.push(xx);
-             this._markSubMeshesAsLightDirty()
+         }
+         return AP
+       }
+       isIngestionEndpoint(PP) {
+         const JP = this._ingestionEndpoints,
+           RP = this._urlKey(PP);
+         return (null == JP ? void 0 : JP.apiHost) === this.apiHost && JP.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!RP && JP.urls.has(RP)
+       }
+       endpointFor(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
+         if (JP && (JP = "/" === JP[0] ? JP : `/${JP}`), "ui" === PP) return this._prepareEndpoint(PP, JP, this.uiHost + JP);
+         if ("flags" === PP) return this._prepareEndpoint(PP, JP, this.flagsApiHost + JP);
+         if ("assets" === PP) {
+           const RP = this._staticAssetHostOverride(JP);
+           if (RP) return this._prepareEndpoint(PP, JP, `${RP}${JP}`)
+         }
+ ... (69 more added lines; see GitHub link above)
```

#### 132. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3101-L3110` → after: `L6063-L6085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R6063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L6063-L6085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L6063-L6085) · [Before (L3101-L3110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3101-L3110)

```diff
-           _resyncLightSource(xx) {
-             const px = xx.isEnabled() && xx.canAffectMesh(this),
-               gx = this._lightSources.indexOf(xx);
-             let Zx = !1;
-             if (-1 === gx) {
-               if (!px) return;
-               this._lightSources.push(xx)
-             } else {
-               if (px) return;
-               Zx = !0, this._lightSources.splice(gx, 1)
+           return RP
+         }
+         set(PP, JP) {
+           var RP;
+           null === (RP = this._instance.persistence) || void 0 === RP || RP.register("string" == typeof PP ? {
+             [PP]: JP
+           } : PP)
+         }
+         remove(PP) {
+           var JP;
+           null === (JP = this._instance.persistence) || void 0 === JP || JP.unregister(PP)
+         }
+       },
+       Yg = class {
+         constructor(PP) {
+           this.instance = PP, this._logger = eS, this.kv = new ag(PP), this.onEvent = PP => ow(this.instance._addCaptureHook(((JP, RP) => {
+ ... (7 more added lines; see GitHub link above)
```

#### 133. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3112-L3125` → after: `L6087-L6092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R6087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L6087-L6092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L6087-L6092) · [Before (L3112-L3125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3112-L3125)

```diff
-             this._markSubMeshesAsLightDirty(Zx)
-           }
-           _unBindEffect() {
-             for (const xx of this.iH) xx.setEffect(null)
-           }
-           _removeLightSource(xx, px) {
-             const gx = this._lightSources.indexOf(xx); - 1 !== gx && (this._lightSources.splice(gx, 1), this._markSubMeshesAsLightDirty(px))
-           }
-           _markSubMeshesAsDirty(xx) {
-             if (this.iH)
-               for (const px of this.iH)
-                 for (let gx = 0; gx < px._drawWrappers.length; ++gx) {
-                   const Zx = px._drawWrappers[gx];
-                   Zx && Zx.defines && Zx.defines.markAllAsDirty && xx(Zx.defines)
+           }))), this.onRemoteConfig = PP => {
+             const JP = JP => {
+                 try {
+                   PP(JP)
+                 } catch (PP) {
+                   this._logger.error("Browser extension remote config listener failed", PP)
```

#### 134. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3128-L3224` → after: `L6098-L6116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R6098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L6098-L6116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L6098-L6116) · [Before (L3128-L3224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3128-L3224)

```diff
-           _markSubMeshesAsLightDirty() {
-             let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-             this._markSubMeshesAsDirty((px => px.markAsLightDirty(xx)))
-           }
-           _markSubMeshesAsAttributesDirty() {
-             this._markSubMeshesAsDirty((xx => xx.markAsAttributesDirty()))
-           }
-           _markSubMeshesAsMiscDirty() {
-             this._markSubMeshesAsDirty((xx => xx.markAsMiscDirty()))
-           }
-           KPx(xx) {
-             return this._currentRenderId = Number.MAX_VALUE, super.KPx(xx), this._isDirty = !0, this
-           }
-           resetDrawCache(xx) {
-             let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-             if (this.iH)
- ... (81 more removed lines; see GitHub link above)
+         }
+         get logger() {
+           return this._logger
+         }
+         get distinctId() {
+           return this.instance.get_distinct_id()
+         }
+         get anonymousId() {
+           var PP;
+           return null !== (PP = this.instance.get_property("$device_id")) && void 0 !== PP ? PP : this.distinctId
+         }
+         get deviceId() {
+           const PP = this.instance.get_property(hP);
+           return "string" == typeof PP ? PP : void 0
+         }
+         get library() {
+ ... (3 more added lines; see GitHub link above)
```

#### 135. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3226-L3231` → after: `L6118-L6142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R6118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L6118-L6142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L6118-L6142) · [Before (L3226-L3231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3226-L3231)

```diff
-           calcMovePOV(xx, px, gx) {
-             const Zx = new Ux.b;
-             (this.rotationQuaternion ? this.rotationQuaternion : Ux.d.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z)).toRotationMatrix(Zx);
-             const Px = Ux.o.Zero(),
-               bx = this.definedFacingForward ? -1 : 1;
-             return Ux.o.TransformCoordinatesFromFloatsToRef(xx * bx, px, gx * bx, Zx, Px), Px
+         }
+         get initialPersonProperties() {
+           var PP, JP;
+           return null !== (PP = null === (JP = this.instance.persistence) || void 0 === JP ? void 0 : JP.get_initial_props()) && void 0 !== PP ? PP : {}
+         }
+         get groups() {
+           return this.instance.getGroups()
+         }
+         get session() {
+           try {
+             var PP, JP, RP, AP, fP;
+             const sP = null === (PP = this.instance.sessionManager) || void 0 === PP ? void 0 : PP.checkAndGetSessionAndWindowId(!0);
+             return {
+               sessionId: null !== (JP = null == sP ? void 0 : sP.sessionId) && void 0 !== JP ? JP : "",
+               windowId: null !== (RP = null == sP ? void 0 : sP.windowId) && void 0 !== RP ? RP : "",
+               sessionStartTimestamp: null !== (AP = null == sP ? void 0 : sP.sessionStartTimestamp) && void 0 !== AP ? AP : 0,
+ ... (9 more added lines; see GitHub link above)
```

#### 136. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3233-L3234` → after: `L6144-L6168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R6144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L6144-L6168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L6144-L6168) · [Before (L3233-L3234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3233-L3234)

```diff
-           rotatePOV(xx, px, gx) {
-             return this.rotation.addInPlace(this.calcRotatePOV(xx, px, gx)), this
+         }
+         get isOptedOut() {
+           return this.instance.has_opted_out_capturing()
+         }
+         get canCapture() {
+           return ZR(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
+         }
+         get projectToken() {
+           return this.instance.config.token
+         }
+         getExtension(PP) {
+           let JP;
+           switch (PP) {
+             case Dg:
+             case "featureFlagsCommon":
+               JP = this.instance.featureFlags;
+ ... (9 more added lines; see GitHub link above)
```

#### 137. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3236-L3238` → after: `L6170-L6440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R6170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L6170-L6440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L6170-L6440) · [Before (L3236-L3238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3236-L3238)

```diff
-           calcRotatePOV(xx, px, gx) {
-             const Zx = this.definedFacingForward ? 1 : -1;
-             return new Ux.o(xx * Zx, px, gx * Zx)
+           return JP
+         }
+         capture(PP, JP, RP) {
+           RP ? this.instance.capture(PP, JP, {
+             timestamp: RP.timestamp,
+             uuid: RP.uuid,
+             $set: RP.set,
+             $set_once: RP.setOnce
+           }) : this.instance.capture(PP, JP)
+         }
+         registerDynamicEventProperties(PP) {
+           return ow(this.instance._registerExtensionEventProperties(PP))
+         }
+         sendRequest(PP) {
+           var JP = this;
+           return BR((function*(PP) {
+ ... (255 more added lines; see GitHub link above)
```

#### 138. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3240-L3243` → after: `L6442-L6503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R6442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L6442-L6503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L6442-L6503) · [Before (L3240-L3243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3240-L3243)

```diff
-           _refreshBoundingInfo(xx, px) {
-             if (xx) {
-               const gx = (0, vx.g)(xx, 0, this.getTotalVertices(), px);
-               this._boundingInfo ? this._boundingInfo.reConstruct(gx.minimum, gx.maximum) : this._boundingInfo = new kx.d(gx.minimum, gx.maximum)
+           return this._init(JP, RP, AP)
+         }
+         _init(PP) {
+           let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+             RP = arguments.length > 2 ? arguments[2] : void 0;
+           var AP, fP, SP;
+           const GP = hR(PP) ? PP.trim() : "";
+           if (!GP) return eS.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
+           var lP;
+           if (this.__loaded) return GP !== (null === (lP = this.config) || void 0 === lP ? void 0 : lP.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project  … [truncated]
+           this.__loaded = !0, this.config = Qg(JP.defaults), JP.debug = this._checkLocalStorageForDebug(JP.debug), this._originalUserConfig = JP, this._triggered_notifs = [], JP.person_profiles ? this._initialPersonProfilesConfig = JP.person_profiles : JP.process_person && (this. … [truncated]
+           const wP = Qg(JP.defaults),
+             IP = Mg(JP),
+             gP = QS({}, wP, IP, {
+               name: RP,
+               token: GP
+ ... (46 more added lines; see GitHub link above)
```

#### 139. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3269-L3326` → after: `L6506-L6545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R6506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L6506-L6545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L6506-L6545) · [Before (L3269-L3326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3269-L3326)

```diff
-           _getData(px, gx) {
-             let Zx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bx.h.PositionKind;
-             const Px = px.cache,
-               Fx = xx => {
-                 if (Px) {
-                   const px = Px._vertexData || (Px._vertexData = {});
-                   return px[xx] || this.copyVerticesData(xx, px), px[xx]
-                 }
-                 return this.getVerticesData(xx)
-               };
-             if (gx || (gx = Fx(Zx)), !gx) return null;
-             Px ? (Px._outputData ? Px._outputData.set(gx) : Px._outputData = new Float32Array(gx), gx = Px._outputData) : (px.applyMorph && this.morphTargetManager || px.applySkeleton && this.skeleton || px.applyBakedVertexAnimation && this.bakedVertexAnimationManager?.isEnabled) … [truncated]
-               let Zx;
-               switch (px) {
-                 case bx.h.PositionKind:
-                   Zx = xx => xx.getPositions();
- ... (42 more removed lines; see GitHub link above)
+           if (pP) this.register_once({
+             distinct_id: aJ,
+             $device_id: null
+           }, "");
+           else if (!this.get_distinct_id()) {
+             const PP = this.config.get_device_id(SG());
+             this.register_once({
+               distinct_id: PP,
+               $device_id: PP
+             }, ""), this.persistence.set_property(LJ, dJ)
+           }
+           return ES(bJ, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
+             passive: !1
+           }), ES(bJ, "pageshow", (() => {
+             var PP;
+             this._isPageUnloading = !1, this._isShutdown || null === (PP = this._retryQueue) || void 0 === PP || PP.resume()
+ ... (24 more added lines; see GitHub link above)
```

#### 140. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3329-L3337` → after: `L6548-L6579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R6548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L6548-L6579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L6548-L6579) · [Before (L3329-L3337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3329-L3337)

```diff
-             if (!zx && px.applySkeleton && this.skeleton) {
-               const px = Fx(bx.h.MatricesIndicesKind),
-                 Px = Fx(bx.h.MatricesWeightsKind);
-               if (Px && px) {
-                 const Ux = this.numBoneInfluencers > 4,
-                   fx = Ux ? Fx(bx.h.MatricesIndicesExtraKind) : null,
-                   zx = Ux ? Fx(bx.h.MatricesWeightsExtraKind) : null,
-                   kx = this.skeleton.getTransformMatrices(this);
-                 xx._ApplySkeleton(gx, Zx, kx, px, Px, fx, zx)
+           }))) : this._extensions.push(PP)
+         }
+         _enrollFeatureFlags() {
+           var JP, RP, AP, fP = this;
+           const sP = null !== (JP = null === (RP = this.config.__extensionClasses) || void 0 === RP ? void 0 : RP.featureFlags) && void 0 !== JP ? JP : null === (AP = PP.__defaultExtensionClasses) || void 0 === AP ? void 0 : AP.featureFlags;
+           var SP, GP, lP;
+           if (sP)
+             if (this.featureFlags && this.featureFlags instanceof sP || (null === (SP = this._featureFlagsReloadingUnsubscribe) || void 0 === SP || SP.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new sP(this)), ZR(this.featureFlags.onReloading) … [truncated]
+               if (!this._featureFlagsReloadingUnsubscribe) {
+                 this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
+                   this._internalEventEmitter.emit("featureFlagsReloading", !0)
+                 }));
+                 const PP = this.featureFlags;
+                 BR((function*() {
+                   try {
+                     yield PP.setup(fP._getBrowserClientAdapter())
+ ... (16 more added lines; see GitHub link above)
```

#### 141. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3340-L3377` → after: `L6603-L6614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R6603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L6603-L6614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L6603-L6614) · [Before (L3340-L3377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3340-L3377)

```diff
-             if (!1 !== px.updatePositionsArray && Zx === bx.h.PositionKind) {
-               const xx = this._internalAbstractMeshDataInfo._positions || [],
-                 px = xx.length;
-               if (xx.length = gx.length / 3, px < xx.length)
-                 for (let gx = px; gx < xx.length; gx++) xx[gx] = new Ux.o;
-               for (let Zx = 0, Px = 0; Zx < xx.length; Zx++, Px += 3) xx[Zx].Egx(gx[Px], gx[Px + 1], gx[Px + 2]);
-               this._internalAbstractMeshDataInfo._positions = xx
-             }
-             return gx
-           }
-           getNormalsData() {
-             let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-               px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-             return this._getData({
-               applySkeleton: xx,
-               applyMorph: px,
- ... (22 more removed lines; see GitHub link above)
+           })), this._processInitTaskQueue(fP, RP)
+         }
+         _processInitTaskQueue(PP, JP) {
+           for (; PP.length > 0;) {
+             if (this.config.__preview_deferred_init_extensions && performance.now() - JP >= 30 && PP.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
+               this._extensionInitTimeout = void 0, this._processInitTaskQueue(PP, JP)
+             }), 0));
+             const RP = PP.shift();
+             if (RP) try {
+               RP()
+             } catch (PP) {
+               eS.error("Error initializing extension:", PP)
```

#### 142. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3401-L3405` → after: `L6617-L6630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R6617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L6617-L6630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L6617-L6630) · [Before (L3401-L3405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3401-L3405)

```diff
-           intersectsPoint(xx) {
-             return this.Wm().intersectsPoint(xx)
-           }
-           get checkCollisions() {
-             return this._internalAbstractMeshDataInfo._meshCollisionData._checkCollisions
+           const RP = Math.round(performance.now() - JP);
+           this.register_for_session({
+             [iJ]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
+             [WJ]: RP
+           }), this.config.__preview_deferred_init_extensions && eS.info(`PostHog extensions initialized (${RP}ms)`)
+         }
+         _onRemoteConfig(PP) {
+           if (!uJ || !uJ.body) return eS.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
+             this._onRemoteConfig(PP)
+           }), 500);
+           if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = PP), this._lastRemoteConfig = PP, this.compression = void 0, PP.ok) {
+             var JP;
+             const RP = PP.config;
+             RP.supportedCompression && !this.config.disable_compression && (this.compression = jR(RP.supportedCompression, Hw.GZipJS) ? Hw.GZipJS : jR(RP.supportedCompression, Hw.Base64) ? Hw.Base64 : void 0), (null === (JP = RP.analytics) || void 0 === JP ? void 0 : JP.endpoint) … [truncated]
```

#### 143. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3407-L3408` → after: `L6632-L6643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R6632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L6632-L6643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L6632-L6643) · [Before (L3407-L3408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3407-L3408)

```diff
-           set checkCollisions(xx) {
-             this._internalAbstractMeshDataInfo._meshCollisionData._checkCollisions = xx
+           this.set_config({
+             person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : BJ
+           }), this._internalEventEmitter.emit("extensionsRemoteConfig", PP), this._extensions.forEach((JP => {
+             var RP;
+             return null === (RP = JP.onRemoteConfig) || void 0 === RP ? void 0 : RP.call(JP, PP)
+           }))
+         }
+         _loaded() {
+           try {
+             this.config.loaded(this)
+           } catch (PP) {
+             eS.critical("`loaded` function failed", PP)
```

#### 144. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3410-L3411` → after: `L6645-L6648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R6645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L6645-L6648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L6645-L6648) · [Before (L3410-L3411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3410-L3411)

```diff
-           get collider() {
-             return this._internalAbstractMeshDataInfo._meshCollisionData._collider
+           if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == PR ? void 0 : PR.hostname)) {
+             const PP = PR.hostname,
+               JP = this.config.internal_or_test_user_hostname;
+             ("string" == typeof JP ? PP === JP : JP.test(PP)) && this.setInternalOrTestUser()
```

#### 145. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3413-L3425` → after: `L6650-L6733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R6650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L6650-L6733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L6650-L6733) · [Before (L3413-L3425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3413-L3425)

```diff
-           moveWithCollisions(xx) {
-             let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-             this.getAbsolutePosition().addToRef(this.ellipsoidOffset, this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions);
-             const gx = this.pG().collisionCoordinator;
-             return this._internalAbstractMeshDataInfo._meshCollisionData._collider || (this._internalAbstractMeshDataInfo._meshCollisionData._collider = gx.createCollider()), this._internalAbstractMeshDataInfo._meshCollisionData._collider._radius = this.ellipsoid, gx.getNewPositi … [truncated]
-           }
-           _collideForSubMesh(xx, px, gx) {
-             if (this._generatePointsArray(), !this._positions) return this;
-             if (!xx._lastColliderWorldVertices || !xx._lastColliderTransformMatrix.equals(px)) {
-               xx._lastColliderTransformMatrix = px.clone(), xx._lastColliderWorldVertices = [], xx._trianglePlanes = [];
-               const gx = xx.verticesStart,
-                 Zx = xx.verticesStart + xx.verticesCount;
-               for (let Px = gx; Px < Zx; Px++) xx._lastColliderWorldVertices.push(Ux.o.TransformCoordinates(this._positions[Px], px))
+           this.config.capture_pageview && setTimeout((() => {
+             (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
+           }), 1), this._remoteConfigLoader = new Kw(this), this._remoteConfigLoader.load()
+         }
+         _start_queue_if_opted_in() {
+           var PP;
+           this.is_capturing() && this.config.request_batching && (null === (PP = this._requestQueue) || void 0 === PP || PP.enable())
+         }
+         _dom_loaded() {
+           this.is_capturing() && KS(this.__request_queue, (PP => this._send_retriable_request(PP))), this.__request_queue = [], this._start_queue_if_opted_in()
+         }
+         _handle_unload() {
+           var PP, JP, RP, AP, fP, sP;
+           this._isPageUnloading = !0, null === (PP = this.surveys) || void 0 === PP || null === (JP = PP.handlePageUnload) || void 0 === JP || JP.call(PP), null === (RP = this.metrics) || void 0 === RP || RP.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapture … [truncated]
+             transport: "sendBeacon"
+           })
+ ... (68 more added lines; see GitHub link above)
```

#### 146. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3429-L3434` → after: `L6736-L6754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R6736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L6736-L6754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L6736-L6754) · [Before (L3429-L3434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3429-L3434)

```diff
-           _processCollisionsForSubMeshes(xx, px) {
-             const gx = this._scene.getCollidingSubMeshCandidates(this, xx),
-               Zx = gx.length;
-             for (let Px = 0; Px < Zx; Px++) {
-               const Ux = gx.data[Px];
-               Zx > 1 && !Ux._checkCollision(xx) || this._collideForSubMesh(Ux, px, xx)
+         }
+         get _facebookBrowserIdChannel() {
+           return {
+             property: OP,
+             persistenceKey: rP,
+             cookieName: "_fbp",
+             pattern: eg,
+             register: (PP, JP) => {
+               var RP;
+               return null === (RP = this.persistence) || void 0 === RP ? void 0 : RP.register({
+                 [rP]: {
+                   value: PP,
+                   delivered: JP
+                 }
+               })
+             },
+ ... (3 more added lines; see GitHub link above)
```

#### 147. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3447-L3470` → after: `L6757-L6857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R6757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L6757-L6857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L6757-L6857) · [Before (L3447-L3470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3447-L3470)

```diff
-           _generatePointsArray() {
-             return !1
-           }
-           intersects(xx, px, gx) {
-             let Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-               Px = arguments.length > 4 ? arguments[4] : void 0,
-               bx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-             const Fx = new zx.d,
-               fx = this.getClassName(),
-               kx = "InstancedLinesMesh" === fx || "LinesMesh" === fx || "GreasedLineMesh" === fx ? this.intersectionThreshold : 0,
-               sx = this.Wm();
-             if (!this.iH) return Fx;
-             if (!bx && (!xx.intersectsSphere(sx.vzx, kx) || !xx.intersectsBox(sx.boundingBox, kx))) return Fx;
-             if (Zx) return Fx.hit = !bx, Fx.pickedMesh = bx ? null : this, Fx.distance = bx ? 0 : Ux.o.Distance(xx.origin, sx.vzx.center), Fx.subMeshId = 0, Fx;
-             if (!this._generatePointsArray()) return Fx;
-             let ax = null;
- ... (8 more removed lines; see GitHub link above)
+         }
+         _getPersistedMetaIdentifier(PP) {
+           var JP;
+           const RP = null === (JP = this.persistence) || void 0 === JP ? void 0 : JP.get_property(PP.persistenceKey);
+           return hR(RP) && PP.pattern.test(RP) ? {
+             value: RP,
+             delivered: !1
+           } : nR(RP) && hR(RP.value) && PP.pattern.test(RP.value) ? {
+             value: RP.value,
+             delivered: !0 === RP.delivered
+           } : void 0
+         }
+         _storeMetaIdentifier(PP, JP, RP) {
+           return JP === (null == RP ? void 0 : RP.value) ? {
+             value: JP,
+             pending: !RP.delivered
+ ... (85 more added lines; see GitHub link above)
```

#### 148. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3473-L3517` → after: `L6876-L6895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R6876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L6876-L6895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L6876-L6895) · [Before (L3473-L3517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3473-L3517)

```diff
-             if (!lx) return Fx.hit = !0, Fx.pickedMesh = this, Fx.distance = Ux.o.Distance(xx.origin, sx.vzx.center), Fx.subMeshId = -1, Fx;
-             for (let Ux = 0; Ux < Nx; Ux++) {
-               const Zx = wx.data[Ux];
-               if (Nx > 1 && !bx && !Zx.canIntersects(xx)) continue;
-               const Px = Zx.intersects(xx, this._positions, this.qbx(), px, gx);
-               if (Px && (px || !ax || Px.distance < ax.distance) && (ax = Px, ax.subMeshId = Zx._id, ax._internalSubMeshId = Ux, px)) break
-             }
-             if (ax) {
-               const px = Px ?? this.getWorldMatrix(),
-                 gx = Ux.i.rN[0],
-                 Zx = Ux.i.rN[1];
-               Ux.o.TransformCoordinatesToRef(xx.origin, px, gx), xx.direction.scaleToRef(ax.distance, Zx);
-               const bx = Ux.o.TransformNormal(Zx, px).addInPlace(gx);
-               return Fx.hit = !0, Fx.distance = Ux.o.Distance(gx, bx), Fx.pickedPoint = bx, Fx.pickedMesh = this, Fx.bu = ax.bu || 0, Fx.bv = ax.bv || 0, Fx.subMeshFaceId = ax.faceId, Fx.faceId = ax.faceId + wx.data[ax._internalSubMeshId].indexStart / (-1 !== this.getClassName(). … [truncated]
-             }
-             return Fx
- ... (29 more removed lines; see GitHub link above)
+             of HP) rP && !0 === gP.properties.$process_person_profile && rP.pending && !OP && !jP && (gP.$set = Lf({
+             [WP.property]: rP.value
+           }, gP.$set));
+           const ZP = null == RP ? void 0 : RP.$unset;
+           ZP && (gP.$unset = ZP);
+           const nP = jP ? void 0 : this._calculate_set_once_properties(null == RP ? void 0 : RP.$set_once, PP !== tJ, PP === UJ);
+           if (nP && (gP.$set_once = nP), (null == RP ? void 0 : RP._noTruncate) || (DP = this.config.properties_string_max_length, gP = function(PP, JP) {
+               const RP = new Set;
+               return function PP(AP, fP) {
+                 if (AP !== Object(AP)) return JP ? JP(AP) : AP;
+                 if (RP.has(AP)) return;
+                 let sP;
+                 if (RP.add(AP), HR(AP)) sP = [], KS(AP, (JP => {
+                   sP.push(PP(JP))
+                 }));
+                 else {
+ ... (4 more added lines; see GitHub link above)
```

#### 149. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3519-L3565` → after: `L6897-L6903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R6897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L6897-L6903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L6897-L6903) · [Before (L3519-L3565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3519-L3565)

```diff
-               }
-             }
-             this.releaseSubMeshes(Zx._isDisposing);
-             const Ux = Zx.uN();
-             if (null !== this._occlusionQuery && (this.isOcclusionQueryInProgress = !1, Ux.deleteQuery(this._occlusionQuery), this._occlusionQuery = null), Ux.wipeCaches(), Zx.nG(this), this._parentContainer) {
-               const xx = this._parentContainer.meshes.indexOf(this);
-               xx > -1 && this._parentContainer.meshes.splice(xx, 1), this._parentContainer = null
-             }
-             if (gx && this.material && ("MultiMaterial" === this.material.getClassName() ? this.material.dispose(!1, !0, !0) : this.material.dispose(!1, !0)), !xx)
-               for (px = 0; px < Zx.jH.length; px++) Zx.jH[px].emitter === this && (Zx.jH[px].dispose(), px--);
-             this._internalAbstractMeshDataInfo._facetData.facetDataEnabled && this.disableFacetData(), this._uniformBuffer.dispose(), this.onAfterWorldMatrixUpdateObservable.clear(), this.onCollideObservable.clear(), this.onCollisionPositionChangeObservable.clear(), this.onRebuil … [truncated]
-           }
-           _initFacetData() {
-             const xx = this._internalAbstractMeshDataInfo._facetData;
-             xx.facetNormals || (xx.facetNormals = []), xx.facetPositions || (xx.facetPositions = []), xx.facetPartitioning || (xx.facetPartitioning = new Array), xx.facetNb = this.qbx().length / 3 | 0, xx.partitioningSubdivisions = xx.partitioningSubdivisions ? xx.partitioningSub … [truncated]
-             for (let px = 0; px < xx.facetNb; px++) xx.facetNormals[px] = Ux.o.Zero(), xx.facetPositions[px] = Ux.o.Zero();
- ... (31 more removed lines; see GitHub link above)
+                 return sP
+               }(PP)
+             }(gP, (PP => hR(PP) ? PP.slice(0, DP) : PP))), gP.timestamp = wP, TR(null == RP ? void 0 : RP.timestamp) || (gP.properties.$event_time_override_provided = !0, gP.properties.$event_time_override_system_time = lP), jP && (gP.properties = function(PP) {
+               let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+               const RP = {},
+                 AP = JP => {
+                   void 0 !== PP[JP] && (RP[JP] = PP[JP])
```

#### 150. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3567-L3649` → after: `L6905-L6926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R6905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L6905-L6926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L6905-L6926) · [Before (L3567-L3649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3567-L3649)

```diff
-                 xx.depthSortedFacets.push(gx)
-               }
-               xx.invertedMatrix = Ux.b.Identity(), xx.facetDepthSortOrigin = Ux.o.Zero()
-             }
-             xx.bbSize.x = Px.maximum.x - Px.minimum.x > Yx.e ? Px.maximum.x - Px.minimum.x : Yx.e, xx.bbSize.y = Px.maximum.y - Px.minimum.y > Yx.e ? Px.maximum.y - Px.minimum.y : Yx.e, xx.bbSize.z = Px.maximum.z - Px.minimum.z > Yx.e ? Px.maximum.z - Px.minimum.z : Yx.e;
-             let fx = xx.bbSize.x > xx.bbSize.y ? xx.bbSize.x : xx.bbSize.y;
-             if (fx = fx > xx.bbSize.z ? fx : xx.bbSize.z, xx.subDiv.max = xx.partitioningSubdivisions, xx.subDiv.X = Math.floor(xx.subDiv.max * xx.bbSize.x / fx), xx.subDiv.Y = Math.floor(xx.subDiv.max * xx.bbSize.y / fx), xx.subDiv.Z = Math.floor(xx.subDiv.max * xx.bbSize.z / fx … [truncated]
-               xx.depthSortedFacets.sort(xx.facetDepthSortFunction);
-               const px = xx.depthSortedIndices.length / 3 | 0;
-               for (let Zx = 0; Zx < px; Zx++) {
-                 const px = xx.depthSortedFacets[Zx].ind;
-                 xx.depthSortedIndices[3 * Zx] = gx[px], xx.depthSortedIndices[3 * Zx + 1] = gx[px + 1], xx.depthSortedIndices[3 * Zx + 2] = gx[px + 2]
-               }
-               this.updateIndices(xx.depthSortedIndices, void 0, !0)
-             }
-             return this
- ... (67 more removed lines; see GitHub link above)
+               return Hs.forEach(AP), JP.forEach(AP), RP
+             }(gP.properties, dg)), PP === Yw || PP === iw) {
+             const RP = null == JP ? void 0 : JP[Ww],
+               AP = null == JP ? void 0 : JP[mw];
+             zg({
+               id: RP,
+               current_iteration: AP
+             }), gP.$set = Lf(Lf({}, gP.$set), {}, {
+               [Rg({
+                 id: RP,
+                 current_iteration: AP
+               }, PP === iw ? "responded" : "dismissed")]: !0
+             })
+           } else PP === aw && (gP.$set = Lf(Lf({}, gP.$set), {}, {
+             [Ow]: (new Date).toISOString()
+           }));
+ ... (6 more added lines; see GitHub link above)
```

#### 151. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3651-L3652` → after: `L6928-L6932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R6928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L6928-L6932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L6928-L6932) · [Before (L3651-L3652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3651-L3652)

```diff
-           updateIndices(xx, px) {
-             return this
+           const TP = Lf(Lf({}, gP.properties.$set), gP.$set);
+           if (DR(TP) || this.setPersonPropertiesForFlags(TP), !iR(this.config.before_send)) {
+             const PP = this._runBeforeSend(gP);
+             if (!PP) return;
+             gP = PP, gP.uuid = lf(gP.uuid, SG)
```

#### 152. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3654-L3656` → after: `L6934-L6971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R6934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L6934-L6971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L6934-L6971) · [Before (L3654-L3656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3654-L3656)

```diff
-           createNormals(xx) {
-             const px = this.getVerticesData(bx.h.PositionKind),
-               gx = this.qbx();
+           this.sessionRecording && !this._replayDebugPropertiesPaused && Fg(PP) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
+           const hP = HP.filter((PP => {
+             let {
+               channel: JP,
+               update: RP
+             } = PP;
+             var AP, fP, sP;
+             const SP = null !== (AP = null === (fP = gP.$set) || void 0 === fP ? void 0 : fP[JP.property]) && void 0 !== AP ? AP : nR(null === (sP = gP.properties) || void 0 === sP ? void 0 : sP.$set) ? gP.properties.$set[JP.property] : void 0;
+             return (null == RP ? void 0 : RP.pending) && SP === RP.value
+           }));
+           this._internalEventEmitter.emit("eventCaptured", gP);
+           const aP = null !== (AP = null == RP ? void 0 : RP._url) && void 0 !== AP ? AP : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
+             YP = "recordings" === (null == RP ? void 0 : RP._batchKey) || /\/s\/(?:\?|$)/.test(aP),
+             iP = Lf(Lf(Lf({
+               method: "POST",
+               url: aP,
+ ... (22 more added lines; see GitHub link above)
```

#### 153. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3658-L3660` → after: `L6973-L6994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R6973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L6973-L6994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L6973-L6994) · [Before (L3658-L3660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3658-L3660)

```diff
-             return Zx = this.isVerticesDataPresent(bx.h.NormalKind) ? this.getVerticesData(bx.h.NormalKind) : [], Fx.b.ComputeNormals(px, gx, Zx, {
-               useRightHandedSystem: this.pG().useRightHandedSystem
-             }), this.setVerticesData(bx.h.NormalKind, Zx, xx), this
+             !iP.transport && !iP.callback && DR(null !== (mP = this.config.request_headers) && void 0 !== mP ? mP : {}) && this._isPageUnloading && (PP = "sendBeacon"), this._send_retriable_request(iP, PP)
+           } else this._requestQueue.enqueue(iP);
+           return gP
+         }
+         _addCaptureHook(PP) {
+           return this.on("eventCaptured", (JP => PP(JP.event, JP)))
+         }
+         getExtension(PP) {
+           var JP;
+           return null === (JP = this._browserClientAdapter) || void 0 === JP ? void 0 : JP.getExtension(PP)
+         }
+         _getBrowserClientAdapter() {
+           var PP;
+           return null !== (PP = this._browserClientAdapter) && void 0 !== PP ? PP : this._browserClientAdapter = new Yg(this)
+         }
+         _registerExtensionEventProperties(PP) {
+ ... (6 more added lines; see GitHub link above)
```

#### 154. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3662-L3664` → after: `L6996-L7071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R6996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L6996-L7071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L6996-L7071) · [Before (L3662-L3664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3662-L3664)

```diff
-           async optimizeIndicesAsync() {
-             const xx = this.qbx();
-             if (!xx) return this;
+         }
+         _processCookieIdentityChange() {
+           let PP = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+           var JP, RP, AP;
+           return !!(null === (JP = this.persistence) || void 0 === JP ? void 0 : JP.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (AP = this.sessionPersistence) || void 0 === AP || … [truncated]
+         }
+         calculateEventProperties(PP, JP, RP, AP, sP) {
+           if (RP = RP || new Date, !this.persistence || !this.sessionPersistence) return JP;
+           this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
+           const SP = sP ? void 0 : this.persistence.remove_event_timer(PP);
+           let GP = Lf({}, JP);
+           if (GP.token = this.config.token, GP.$config_defaults = this.config.defaults, this._inCookielessMode() && (GP[YJ] = !0), "$snapshot" === PP) {
+             const PP = Lf(Lf({}, this.persistence.properties()), this.sessionPersistence.properties());
+             return GP.distinct_id = PP.distinct_id, (!hR(GP.distinct_id) && !WR(GP.distinct_id) || aR(GP.distinct_id)) && eS.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), GP
+           }
+           const lP = function(PP, JP, RP) {
+ ... (60 more added lines; see GitHub link above)
```

#### 155. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3666-L3668` → after: `L7073-L7076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7073-L7076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L7073-L7076) · [Before (L3666-L3668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3666-L3668)

```diff
-               OptimizeIndices: px
-             } = await gx.e(711).then((() => gx(57966)));
-             return px(xx), this.setIndices(xx, this.getTotalVertices()), this
+               sessionId: PP,
+               windowId: JP
+             } = this.sessionManager.checkAndGetSessionAndWindowId(sP, RP.getTime(), !0);
+             GP.$session_id = PP, GP.$window_id = JP
```

#### 156. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3670-L3674` → after: `L7078-L7088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7078-L7088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L7078-L7088) · [Before (L3670-L3674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3670-L3674)

```diff
-           alignWithNormal(xx, px) {
-             px || (px = qx.c.Y);
-             const gx = Ux.i.rN[0],
-               Zx = Ux.i.rN[1];
-             return Ux.o.CrossToRef(px, xx, Zx), Ux.o.CrossToRef(xx, Zx, gx), this.rotationQuaternion ? Ux.d.RotationQuaternionFromAxisToRef(gx, xx, Zx, this.rotationQuaternion) : Ux.o.RotationFromAxisToRef(gx, xx, Zx, this.rotation), this
+           this.sessionPropsManager && QS(GP, this.sessionPropsManager.getSessionProps());
+           try {
+             var wP;
+             if (this.sessionRecording) {
+               const JP = this.sessionRecording.sdkDebugProperties,
+                 RP = !this._replayDebugPropertiesPaused && Fg(PP);
+               for (const PP in JP)(RP || jR(Ng, PP)) && (GP[PP] = JP[PP])
+             }
+             GP.$sdk_debug_retry_queue_size = null === (wP = this._retryQueue) || void 0 === wP ? void 0 : wP.length
+           } catch (PP) {
+             GP.$sdk_debug_error_capturing_properties = String(PP)
```

#### 157. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3676-L3677` → after: `L7090-L7261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7090-L7261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L7090-L7261) · [Before (L3676-L3677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3676-L3677)

```diff
-           _checkOcclusionQuery() {
-             return !1
+           let IP;
+           if (this.requestRouter.region === wg && (GP.$lib_custom_api_host = this.config.api_host), IP = "$pageview" !== PP || sP ? "$pageleave" !== PP || sP ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(RP) : this.pageViewManager.doPageView(RP, AP), GP = QS … [truncated]
+             const PP = RP.getTime() - SP;
+             GP.$duration = parseFloat((PP / 1e3).toFixed(3))
+           }
+           sR && this.config.opt_out_useragent_filter && (GP.$browser_type = this._is_bot() ? "bot" : "browser");
+           const gP = this.persistence.properties(),
+             jP = this.sessionPersistence.properties(),
+             vP = GP.$groups,
+             yP = gP.$groups;
+           nR(vP) && !DR(vP) && (GP.$groups = Lf(Lf({}, nR(yP) ? yP : {}), vP)), BS(["$referrer", "$referring_domain"], (PP => {
+             PP in gP && delete jP[PP]
+           }));
+           const zP = {};
+           if (this._extensionEventPropertyProducers.length > 0)
+             for (const fP of this._extensionEventPropertyProducers.slice()) try {
+ ... (156 more added lines; see GitHub link above)
```

#### 158. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3679-L3706` → after: `L7263-L7269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7263-L7269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L7263-L7269) · [Before (L3679-L3706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3679-L3706)

```diff
-           disableEdgesRendering() {
-             throw (0, Ix.m)("EdgesRenderer")
-           }
-           enableEdgesRendering(xx, px, gx) {
-             throw (0, Ix.m)("EdgesRenderer")
-           }
-           getConnectedParticleSystems() {
-             return this._scene.jH.filter((xx => xx.emitter === this))
-           }
-         }, (() => {
-           const gx = "function" === typeof Symbol && Symbol.metadata ? Object.create(ax[Symbol.metadata] ?? null) : void 0;
-           px = [nx.j.filter((function() {
-             return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 3 ? void 0 : arguments[3]) && !Array.isArray(arguments.length <= 4 ? void 0 : arguments[4]) && !Array.isArray(arguments.length <= 5 ? void 0 : arguments[5]) && ! … [truncated]
-           }))], (0, Zx.h)(xx, null, px, {
-             kind: "method",
-             name: "_ApplySkeleton",
- ... (12 more removed lines; see GitHub link above)
+         }
+         canRenderSurveyAsync(PP) {
+           let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           var RP, AP;
+           return null !== (RP = null === (AP = this.surveys) || void 0 === AP ? void 0 : AP.canRenderSurveyAsync(PP, JP)) && void 0 !== RP ? RP : Promise.resolve({
+             visible: !1,
+             disabledReason: rg
```

#### 159. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3708-L3813` → after: `L7271-L7530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7271-L7530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L7271-L7530) · [Before (L3708-L3813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3708-L3813)

```diff
-         })(), xx.OCCLUSION_TYPE_NONE = ((0, Zx.l)(xx, wx), 0), xx.OCCLUSION_TYPE_OPTIMISTIC = 1, xx.OCCLUSION_TYPE_STRICT = 2, xx.OCCLUSION_ALGORITHM_TYPE_ACCURATE = 0, xx.OCCLUSION_ALGORITHM_TYPE_CONSERVATIVE = 1, xx.CULLINGSTRATEGY_STANDARD = 0, xx.CULLINGSTRATEGY_BOUNDINGSPHER … [truncated]
-       })(),
-       yx = !1;
- 
-     function Dx() {
-       yx || (yx = !0, (0, Lx.f)("BABYLON.AbstractMesh", Xx))
-     }(wx = Xx.prototype).createOrUpdateSubmeshesOctree ?? (wx.createOrUpdateSubmeshesOctree = (0, Ix.l)("AbstractMesh", "createOrUpdateSubmeshesOctree")), (Nx = Xx.prototype).getPhysicsImpostor ?? (Nx.getPhysicsImpostor = (0, Ix.l)("AbstractMesh", "getPhysicsImpostor")), (lx = Xx … [truncated]
-   },
-   44521: (xx, px, gx) => {
-     gx.d(px, {
-       c: () => cx
-     });
-     var Zx = gx(40666),
-       Px = gx(40779),
-       Ux = gx(44517),
-       bx = gx(44259),
- ... (90 more removed lines; see GitHub link above)
+         }
+         _validateIdentifyId(PP) {
+           return !PP || aR(PP) ? (eS.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === PP ? (eS.critical(`The string "${PP}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : ![" … [truncated]
+         }
+         identify(PP, JP, RP) {
+           if (!this.__loaded || !this.persistence) return eS.uninitializedWarning("posthog.identify");
+           if (WR(PP) && (PP = PP.toString(), eS.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(PP)) return;
+           if (!this._requirePersonProcessing("posthog.identify")) return;
+           this._syncCookielessIdentity();
+           const AP = this.get_distinct_id(),
+             fP = this.persistence.syncCookieProperties() && this.get_distinct_id() !== AP,
+             sP = this._processCookieIdentityChange(!1),
+             SP = this.persistence._beginCookieSyncSuppression();
+           let GP = !1;
+           try {
+             const AP = this.get_distinct_id();
+ ... (244 more added lines; see GitHub link above)
```

#### 160. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3816-L3834` → after: `L7534-L7568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7534-L7568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L7534-L7568) · [Before (L3816-L3834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3816-L3834)

```diff
-         this._notifyUpdate(Px)
-       }
-       updateVerticesDataDirectly(xx, px, gx) {
-         let Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         const Px = this.getVertexBuffer(xx);
-         Px && (Px.updateDirectly(px, gx, Zx), this._notifyUpdate(xx))
-       }
-       updateVerticesData(xx, px) {
-         let gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const Zx = this.getVertexBuffer(xx);
-         Zx && (Zx.update(px), xx === bx.h.PositionKind && this._updateBoundingInfo(gx, px), this._notifyUpdate(xx))
-       }
-       _updateBoundingInfo(xx, px) {
-         if (xx && this._updateExtend(px), this._resetPointsArrayCache(), xx) {
-           const xx = this._meshes;
-           for (const px of xx) {
- ... (3 more removed lines; see GitHub link above)
+         alias(PP, JP) {
+           return PP === this.get_property("$people_distinct_id") ? (eS.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (TR(JP) && (JP = this.get_distinct_id()), PP !== JP ? (this._register_single( … [truncated]
+             alias: PP,
+             distinct_id: JP
+           })) : (eS.warn("alias matches current distinct_id - skipping api call."), this.identify(PP), -1)) : void 0
+         }
+         set_config(PP) {
+           const JP = Lf({}, this.config);
+           if (nR(PP)) {
+             var RP, AP, fP, SP, GP, lP, wP, IP, gP, jP, vP, yP, zP, pP;
+             QS(this.config, Mg(PP));
+             const nP = this._is_persistence_disabled();
+             if (this.persistence) {
+               const PP = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
+               var xP, LP;
+               if (PP && this.sessionPersistence !== this.persistence && (null === (xP = this.sessionPersistence) || void 0 === xP || xP.remove(), null === (LP = this.sessionPersistence) || void 0 === LP || LP.destroy()), this.persistence.update_config(this.config, JP, nP), PP) th … [truncated]
+ ... (19 more added lines; see GitHub link above)
```

#### 161. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3837-L3941` → after: `L7571-L7572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7571-L7572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L7571-L7572) · [Before (L3837-L3941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3837-L3941)

```diff
-       }
-       _bind(xx, px, gx, Zx) {
-         if (!xx) return;
-         void 0 === px && (px = this._indexBuffer);
-         const Px = this.getVertexBuffers();
-         if (!Px) return;
-         if (px != this._indexBuffer || !this._vertexArrayObjects && !Zx) return void this._engine.bindBuffers(Px, px, xx, gx);
-         const Ux = Zx || this._vertexArrayObjects,
-           bx = this._engine;
-         Ux[xx.key] || (Ux[xx.key] = bx.recordVertexArrayObject(Px, px, xx, gx)), bx.bindVertexArrayObject(Ux[xx.key], px)
-       }
-       getTotalVertices() {
-         return this.isReady() ? this._totalVertices : 0
-       }
-       getVerticesData(xx, px, gx) {
-         const Zx = this.getVertexBuffer(xx);
- ... (89 more removed lines; see GitHub link above)
+         _overrideSDKInfo(PP, JP) {
+           sP.LIB_NAME = PP, sP.LIB_VERSION = JP
```

#### 162. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3943-L3958` → after: `L7574-L7596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7574-L7596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L7574-L7596) · [Before (L3943-L3958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3943-L3958)

```diff
-       }
-       _applyToMesh(xx) {
-         for (const px in this._vertexBuffers) {
-           const gx = this._vertexBuffers[px];
-           gx._buffer.getBuffer() || gx.create(), px === bx.h.PositionKind && (this._extend || this._updateExtend(), xx.buildBoundingInfo(this._extend.minimum, this._extend.maximum), xx._createGlobalSubMesh(xx.isUnIndexed), xx._updateBoundingInfo())
-         }!this._indexBuffer && this._indices && this._indices.length > 0 && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, this._updatable, "Geometry_" + this.id + "_IndexBuffer")), xx._syncGeometryWithMorphTargetManager(), xx.synchronizeInstances()
-       }
-       _notifyUpdate(xx) {
-         this.onGeometryUpdated && this.onGeometryUpdated(this, xx), this._vertexArrayObjects && this._disposeVertexArrayObjects();
-         for (const px of this._meshes) px._markSubMeshesAsAttributesDirty()
-       }
-       load(xx, px) {
-         2 !== this.delayLoadState && (this.isReady() ? px && px() : (this.delayLoadState = 2, this._queueLoad(xx, px)))
-       }
-       _queueLoad(xx, px) {
-         this.delayLoadingFile && (xx.addPendingData(this), (async () => {
+         startSessionRecording(PP) {
+           const JP = !0 === PP,
+             RP = {
+               sampling: JP || !!(null == PP ? void 0 : PP.sampling),
+               linked_flag: JP || !!(null == PP ? void 0 : PP.linked_flag),
+               url_trigger: JP || !!(null == PP ? void 0 : PP.url_trigger),
+               event_trigger: JP || !!(null == PP ? void 0 : PP.event_trigger)
+             };
+           var AP, fP, sP, SP, GP;
+           Object.values(RP).some(Boolean) && (null === (AP = this.sessionManager) || void 0 === AP || AP.checkAndGetSessionAndWindowId(), RP.sampling && (null === (fP = this.sessionRecording) || void 0 === fP || fP.overrideSampling()), RP.linked_flag && (null === (sP = this.sessi … [truncated]
+             disable_session_recording: !1
+           })
+         }
+         stopSessionRecording() {
+           this.set_config({
+             disable_session_recording: !0
+ ... (7 more added lines; see GitHub link above)
```

#### 163. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3960-L3966` → after: `L7598-L7603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7598-L7603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L7598-L7603) · [Before (L3960-L3966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3960-L3966)

```diff
-             const gx = await xx._loadDelayedFileAsync(this.delayLoadingFile, !1, !0);
-             if (!this._delayLoadingFunction) return void xx.removePendingData(this);
-             this._delayLoadingFunction(JSON.parse(gx), this), this.delayLoadState = 1, this._delayInfo = [], xx.removePendingData(this);
-             const Zx = this._meshes,
-               Px = Zx.length;
-             for (let xx = 0; xx < Px; xx++) this._applyToMesh(Zx[xx]);
-             px && px()
+             if (!this.exceptions) return;
+             const RP = this.exceptions.buildProperties(PP, {
+               handled: !0,
+               syntheticException: new Error("PostHog syntheticException")
+             });
+             return this.exceptions.sendExceptionEvent(Lf(Lf({}, RP), JP))
```

#### 164. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3968` → after: `L7605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L7605) · [Before (L3968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3968)

```diff
-             xx.removePendingData(this), xx.Iy || sx.c.Error(`Unable to delay load geometry "${this.id}" from "${this.delayLoadingFile}": ${gx}`)
+             return
```

#### 165. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3981-L3984` → after: `L7608-L7610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7608-L7610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L7608-L7610) · [Before (L3981-L3984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3981-L3984)

```diff
-         const px = this.getVerticesData(bx.h.PositionKind, !1);
-         if (null != px && px.length > 0) {
-           for (let xx = 0; xx < px.length; xx += 3) px[xx + 2] = -px[xx + 2];
-           this.setVerticesData(bx.h.PositionKind, px, !1)
+         addExceptionStep(PP, JP) {
+           var RP;
+           null === (RP = this.exceptions) || void 0 === RP || RP.addExceptionStep(PP, JP)
```

#### 166. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3986-L3989` → after: `L7612-L7614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7612-L7614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L7612-L7614) · [Before (L3986-L3989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3986-L3989)

```diff
-         const gx = this.getVerticesData(bx.h.NormalKind, !1);
-         if (null != gx && gx.length > 0) {
-           for (let xx = 0; xx < gx.length; xx += 3) gx[xx + 2] = -gx[xx + 2];
-           this.setVerticesData(bx.h.NormalKind, gx, !1)
+         captureLog(PP) {
+           var JP;
+           null === (JP = this.logs) || void 0 === JP || JP.captureLog(PP)
```

#### 167. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L3991-L4012` → after: `L7616-L7618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7616-L7618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L7616-L7618) · [Before (L3991-L4012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L3991-L4012)

```diff
-       }
-       _resetPointsArrayCache() {
-         this._positions = null
-       }
-       _generatePointsArray() {
-         if (this._positions) return !0;
-         const xx = this.getVerticesData(bx.h.PositionKind);
-         if (!xx || 0 === xx.length) return !1;
-         for (let px = 3 * this._positionsCache.length, gx = this._positionsCache.length; px < xx.length; px += 3, ++gx) this._positionsCache[gx] = Zx.o.FromArray(xx, px);
-         for (let px = 0, gx = 0; px < xx.length; px += 3, ++gx) this._positionsCache[gx].set(xx[0 + px], xx[1 + px], xx[2 + px]);
-         return this._positionsCache.length = xx.length / 3, this._positions = this._positionsCache, !0
-       }
-       Iy() {
-         return this._isDisposed
-       }
-       _disposeVertexArrayObjects() {
- ... (6 more removed lines; see GitHub link above)
+         get logger() {
+           var JP, RP;
+           return null !== (JP = null === (RP = this.logs) || void 0 === RP ? void 0 : RP.logger) && void 0 !== JP ? JP : PP._noopLogger
```

#### 168. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4014-L4063` → after: `L7620-L7623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7620-L7623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L7620-L7623) · [Before (L4014-L4063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L4014-L4063)

```diff
-       }
-       dispose() {
-         const xx = this._meshes,
-           px = xx.length;
-         let gx;
-         for (gx = 0; gx < px; gx++) this.releaseForMesh(xx[gx]);
-         this._meshes.length = 0, this._disposeVertexArrayObjects();
-         for (const Zx in this._vertexBuffers) this._vertexBuffers[Zx].dispose();
-         if (this._vertexBuffers = {}, this._totalVertices = 0, this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null, this._indices = [], this.delayLoadState = 0, this.delayLoadingFile = null, this._delayLoadingFunction = null, this._delayI … [truncated]
-           const xx = this._parentContainer.geometries.indexOf(this);
-           xx > -1 && this._parentContainer.geometries.splice(xx, 1), this._parentContainer = null
-         }
-         this._isDisposed = !0
-       }
-       copy(xx) {
-         const px = new cx(xx, this._scene),
- ... (34 more removed lines; see GitHub link above)
+         startExceptionAutocapture(PP) {
+           this.set_config({
+             capture_exceptions: null == PP || PP
+           })
```

#### 169. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4065-L4170` → after: `L7625-L7690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7625-L7690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L7625-L7690) · [Before (L4065-L4170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L4065-L4170)

```diff
-         for (Zx in px._updatable = Px, px.delayLoadState = this.delayLoadState, px.delayLoadingFile = this.delayLoadingFile, px._delayLoadingFunction = this._delayLoadingFunction, this._delayInfo) px._delayInfo = px._delayInfo || [], px._delayInfo.push(Zx);
-         return px._boundingInfo = new zx.d(this._extend.minimum, this._extend.maximum), px
-       }
-       serialize() {
-         const xx = {};
-         return xx.id = this.id, xx.uniqueId = this.uniqueId, xx.updatable = this._updatable, ax.e && ax.e.HasTags(this) && (xx.tags = ax.e.GetTags(this)), xx
-       }
-       _toNumberArray(xx) {
-         return Array.isArray(xx) ? xx : Array.prototype.slice.call(xx)
-       }
-       clearCachedData() {
-         this._totalIndices = this._indices.length, this._indices = [], this._resetPointsArrayCache();
-         for (const xx in this._vertexBuffers) Object.prototype.hasOwnProperty.call(this._vertexBuffers, xx) && (this._vertexBuffers[xx]._buffer._data = null)
-       }
-       serializeVerticeData() {
-         const xx = this.serialize();
- ... (90 more removed lines; see GitHub link above)
+         stopExceptionAutocapture() {
+           this.set_config({
+             capture_exceptions: !1
+           })
+         }
+         loadToolbar(PP) {
+           var JP, RP;
+           return null !== (JP = null === (RP = this.toolbar) || void 0 === RP ? void 0 : RP.loadToolbar(PP)) && void 0 !== JP && JP
+         }
+         get_property(PP) {
+           var JP;
+           return null === (JP = this.persistence) || void 0 === JP ? void 0 : JP.props[PP]
+         }
+         getSessionProperty(PP) {
+           var JP;
+           return null === (JP = this.sessionPersistence) || void 0 === JP ? void 0 : JP.props[PP]
+ ... (50 more added lines; see GitHub link above)
```

#### 170. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4172-L4191` → after: `L7692-L7761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7692-L7761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L7692-L7761) · [Before (L4172-L4191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L4172-L4191)

```diff
-             px.setVerticesData(bx.h.MatricesIndicesExtraKind, Px, !1)
-           }
-           if (gx.matricesWeightsAttrDesc && gx.matricesWeightsAttrDesc.count > 0) {
-             const Zx = new Float32Array(xx, gx.matricesWeightsAttrDesc.offset, gx.matricesWeightsAttrDesc.count);
-             px.setVerticesData(bx.h.MatricesWeightsKind, Zx, !1)
-           }
-           if (gx.indicesAttrDesc && gx.indicesAttrDesc.count > 0) {
-             const Zx = new Int32Array(xx, gx.indicesAttrDesc.offset, gx.indicesAttrDesc.count);
-             px.setIndices(Zx, null)
-           }
-           if (gx.subMeshesAttrDesc && gx.subMeshesAttrDesc.count > 0) {
-             const Zx = new Int32Array(xx, gx.subMeshesAttrDesc.offset, 5 * gx.subMeshesAttrDesc.count);
-             px.iH = [];
-             for (let xx = 0; xx < gx.subMeshesAttrDesc.count; xx++) {
-               const gx = Zx[5 * xx + 0],
-                 Px = Zx[5 * xx + 1],
- ... (4 more removed lines; see GitHub link above)
+             var gP, jP;
+             this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (RP = this.sessionRecording) || void 0 === RP || RP.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (gP = this.surveys) || void  … [truncated]
+               send_instantly: !0
+             }), this.config.capture_pageview && this._captureInitialPageview()
+           } else eS.warn(Og)
+         }
+         opt_out_capturing() {
+           "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : eS.warn(Og)
+         }
+         _enterCookielessMode() {
+           var PP, JP;
+           const RP = this.sessionRecording;
+           null == RP || RP.dispose({
+             discardBufferedEvents: !0
+           }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
+             distinct_id: aJ,
+ ... (54 more added lines; see GitHub link above)
```

#### 171. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4194-L4213` → after: `L7767-L7769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7767-L7769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L7767-L7769) · [Before (L4194-L4213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L4194-L4213)

```diff
-         } else if (xx.positions && xx.normals && xx.indices) {
-           if (px.setVerticesData(bx.h.PositionKind, xx.positions, xx.positions._updatable || xx.positionsUpdatable), px.setVerticesData(bx.h.NormalKind, xx.normals, xx.normals._updatable || xx.normalsUpdatable), xx.tangents && px.setVerticesData(bx.h.TangentKind, xx.tangents, xx. … [truncated]
-             if (xx.matricesIndices._isExpanded || xx.matricesIndicesExpanded) delete xx.matricesIndices._isExpanded, delete xx.matricesIndicesExpanded, px.setVerticesData(bx.h.MatricesIndicesKind, xx.matricesIndices, xx.matricesIndices._updatable || xx.matricesIndicesUpdatable);
-             else {
-               const gx = [];
-               for (let px = 0; px < xx.matricesIndices.length; px++) {
-                 const Zx = xx.matricesIndices[px];
-                 gx.push(255 & Zx), gx.push((65280 & Zx) >> 8), gx.push((16711680 & Zx) >> 16), gx.push(Zx >> 24 & 255)
-               }
-               px.setVerticesData(bx.h.MatricesIndicesKind, gx, xx.matricesIndices._updatable || xx.matricesIndicesUpdatable)
-             } if (xx.matricesIndicesExtra)
-             if (xx.matricesIndicesExtraExpanded || xx.matricesIndicesExtra._isExpanded) delete xx.matricesIndices._isExpanded, delete xx.matricesIndicesExtraExpanded, px.setVerticesData(bx.h.MatricesIndicesExtraKind, xx.matricesIndicesExtra, xx.matricesIndicesExtra._updatable ||  … [truncated]
-             else {
-               const gx = [];
-               for (let px = 0; px < xx.matricesIndicesExtra.length; px++) {
-                 const Zx = xx.matricesIndicesExtra[px];
- ... (4 more removed lines; see GitHub link above)
+           for (const sP of RP)
+             if (fP.properties && iR(fP.properties[sP])) return eS.warn(`Event '${PP.event}' had its '${sP}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
+           return fP
```

#### 172. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4215-L4220` → after: `L7771-L7773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7771-L7773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L7771-L7773) · [Before (L4215-L4220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L4215-L4220)

```diff
-         if (xx.iH) {
-           px.iH = [];
-           for (let gx = 0; gx < xx.iH.length; gx++) {
-             const Zx = xx.iH[gx];
-             Fx.e.AddToMesh(Zx.materialIndex, Zx.verticesStart, Zx.verticesCount, Zx.indexStart, Zx.indexCount, px)
-           }
+         getPageViewId() {
+           var PP;
+           return null === (PP = this.pageViewManager._currentPageview) || void 0 === PP ? void 0 : PP.pageViewId
```

#### 173. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4222-L4257` → after: `L7775-L7779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7775-L7779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L7775-L7779) · [Before (L4222-L4257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L4222-L4257)

```diff
-         px._shouldGenerateFlatShading && (px.convertToFlatShadedMesh(), px._shouldGenerateFlatShading = !1), px.computeWorldMatrix(!0), gx.onMeshImportedObservable.notifyObservers(px)
-       }
-       static _CleanMatricesWeights(xx, px) {
-         const gx = .001;
-         if (!fx.b.CleanBoneMatrixWeights) return;
-         let Zx;
-         if (!(xx.skeletonId > -1)) return;
-         {
-           const gx = px.pG().getLastSkeletonById(xx.skeletonId);
-           if (!gx) return;
-           Zx = gx.bones.length
-         }
-         const Px = px.getVerticesData(bx.h.MatricesIndicesKind),
-           Ux = px.getVerticesData(bx.h.MatricesIndicesExtraKind),
-           Fx = xx.matricesWeights,
-           zx = xx.matricesWeightsExtra,
- ... (20 more removed lines; see GitHub link above)
+         captureTraceFeedback(PP, JP) {
+           this.capture("$ai_feedback", {
+             $ai_trace_id: String(PP),
+             $ai_feedback_text: JP
+           })
```

#### 174. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4259-L4287` → after: `L7781-L7786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7781-L7786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L7781-L7786) · [Before (L4259-L4287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L4259-L4287)

```diff
-         px.setVerticesData(bx.h.MatricesIndicesKind, Px), xx.matricesWeightsExtra && px.setVerticesData(bx.h.MatricesIndicesExtraKind, Ux)
-       }
-       static Parse(xx, px, gx) {
-         const Px = new cx(xx.id, px, void 0, xx.updatable);
-         return Px._loadedUniqueId = xx.uniqueId, ax.e && ax.e.AddTagsTo(Px, xx.tags), xx.delayLoadingFile ? (Px.delayLoadState = 4, Px.delayLoadingFile = gx + xx.delayLoadingFile, Px._boundingInfo = new zx.d(Zx.o.FromArray(xx.boundingBoxMinimum), Zx.o.FromArray(xx.boundingBoxMaxi … [truncated]
-       }
-     }
-   },
-   44564: (xx, px, gx) => {
-     gx.d(px, {
-       e: () => sx,
-       i: () => Nx
-     });
-     var Zx = gx(40666),
-       Px = gx(42401),
-       Ux = gx(44541),
- ... (13 more removed lines; see GitHub link above)
+         captureTraceMetric(PP, JP, RP) {
+           this.capture("$ai_metric", {
+             $ai_trace_id: String(PP),
+             $ai_metric_name: JP,
+             $ai_metric_value: String(RP)
+           })
```

#### 175. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4289-L4402` → after: `L7788-L7791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7788-L7791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L7788-L7791) · [Before (L4289-L4402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L4289-L4402)

```diff
-         this._syncSubMeshes()
-       }
-       getClassName() {
-         return "InstancedMesh"
-       }
-       get lightSources() {
-         return this._sourceMesh._lightSources
-       }
-       _resyncLightSources() {}
-       _resyncLightSource() {}
-       _removeLightSource() {}
-       get receiveShadows() {
-         return this._sourceMesh.receiveShadows
-       }
-       set receiveShadows(xx) {
-         this._sourceMesh?.receiveShadows !== xx && Px.c.Warn("Setting receiveShadows on an instanced mesh has no effect")
- ... (98 more removed lines; see GitHub link above)
+         _checkLocalStorageForDebug(PP) {
+           const JP = OR(PP) && !PP,
+             RP = vG._is_supported() && "true" === vG._get("ph_debug");
+           return !JP && (!!RP || PP)
```

#### 176. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4404-L4413` → after: `L7793-L7802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7793-L7802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L7793-L7802) · [Before (L4404-L4413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L4404-L4413)

```diff
-         return !1
-       }
-       _postActivate() {
-         this._sourceMesh.edgesShareWithInstances && this._sourceMesh._edgesRenderer && this._sourceMesh._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup ? (this._sourceMesh._renderingGroup._edgesRenderers.pushNoDuplicate(this._sourceMesh._edgesRenderer), this._sourceM … [truncated]
-       }
-       getWorldMatrix() {
-         if (this._currentLOD && this._currentLOD !== this._sourceMesh && this._currentLOD.billboardMode !== fx.h.BILLBOARDMODE_NONE && this._currentLOD._masterMesh !== this) {
-           this._billboardWorldMatrix || (this._billboardWorldMatrix = new Zx.b);
-           const xx = this._currentLOD._masterMesh;
-           return this._currentLOD._masterMesh = this, Zx.i.rN[7].iJ(this._currentLOD.position), this._currentLOD.position.set(0, 0, 0), this._billboardWorldMatrix.iJ(this._currentLOD.computeWorldMatrix(!0)), this._currentLOD.position.iJ(Zx.i.rN[7]), this._currentLOD._masterMesh = … [truncated]
+       };
+     tg.__defaultExtensionClasses = {}, tg._noopLogger = (() => {
+         const PP = () => {};
+         return {
+           trace: PP,
+           debug: PP,
+           info: PP,
+           warn: PP,
+           error: PP,
+           fatal: PP
```

#### 177. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4415-L4468` → after: `L7804-L7828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7804-L7828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L7804-L7828) · [Before (L4415-L4468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L4415-L4468)

```diff
-         return super.getWorldMatrix()
-       }
-       get wG() {
-         return !0
-       }
-       getLOD(xx) {
-         if (!xx) return this;
-         const px = this.Mzx.getLODLevels();
-         if (px && 0 !== px.length) {
-           const px = this.Wm();
-           this._currentLOD = this.Mzx.getLOD(xx, px.vzx)
-         } else this._currentLOD = this.Mzx;
-         return this._currentLOD
-       }
-       _preActivateForIntermediateRendering(xx) {
-         return this.Mzx._preActivateForIntermediateRendering(xx)
- ... (38 more removed lines; see GitHub link above)
+       })(),
+       function(PP, JP) {
+         for (let RP = 0; JP.length > RP; RP++) PP.prototype[JP[RP]] = MS(PP.prototype[JP[RP]])
+       }(tg, ["identify"]);
+     var bg = class {
+       constructor(PP) {
+         this.disabled = !1 === PP;
+         const JP = nR(PP) ? PP : {};
+         this.thresholdPx = JP.threshold_px || 30, this.timeoutMs = JP.timeout_ms || 1e3, this.clickCount = JP.click_count || 3, this.clicks = []
+       }
+       isRageClick(PP, JP, RP) {
+         if (this.disabled) return !1;
+         const AP = this.clicks[this.clicks.length - 1];
+         if (AP && Math.abs(PP - AP.x) + Math.abs(JP - AP.y) < this.thresholdPx && this.timeoutMs > RP - AP.timestamp) {
+           if (this.clicks.push({
+               x: PP,
+ ... (9 more added lines; see GitHub link above)
```

#### 178. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4470-L4471` → after: `L7830-L7832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7830-L7832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/319.js#L7830-L7832) · [Before (L4470-L4471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/319.js#L4470-L4471)

```diff
-     }
-     let ax = !1;
+     };
+     const Vg = "$copy_autocapture",
+       Eg = dS("[AutoCapture]");
```
