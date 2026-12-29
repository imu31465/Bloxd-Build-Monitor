# Changed — Bundle Modifications Report (Part 008 / 093)

- **Updated at**: `2026-12-30T01:09 JST`
- **Part**: `8 / 93` (**309** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 007](part-007.md) · [Part 009 →](part-009.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/107.js` (vulf6.a745cd61 → vzkonn.8dead62b · continued)

- **File**: `bundles/bloxd.io/chunks/js/107.js` (42 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa)

#### 26. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L295-L298` → after: `L3332-L3333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3332-L3333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3332-L3333) · [Before (L295-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/107.js#L295-L298)

```diff
-       setBannerAutoRefreshEnabled(ZZ, fZ) {
-         window.aiptag.cmd.display.push((function() {
-           window.aipDisplayTag.setAutoRefresh(ZZ.divId, fZ)
-         }))
+       client() {
+         return this.current().client
```

#### 27. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L300-L305` → after: `L3335-L3336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3335-L3336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3335-L3336) · [Before (L300-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/107.js#L300-L305)

```diff
-       newPageSession() {
-         console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
-           window.__VM.push((function(ZZ, fZ) {
-             fZ.Instances.pageManager.newPageSession(!1)
-           }))
-         }))
+       openCharacter(hh, bh) {
+         return new Zh(this.current().openCharacter(hh, bh))
```

#### 28. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L309` → after: `L3340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3340) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/107.js#L309)

```diff
-   8131: (ZZ, fZ, QZ) => {
+   39863: (hh, bh, Bh) => {
```

#### 29. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L311-L330` → after: `L3342-L3368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3342-L3368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3342-L3368) · [Before (L311-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/107.js#L311-L330)

```diff
-       d: () => oZ,
-       e: () => IZ,
-       g: () => sZ,
-       k: () => CZ,
-       l: () => GZ,
-       o: () => qZ
-     });
-     var aZ = QZ(8136);
-     const sZ = "preroll",
-       GZ = "data-preroll-waiting",
-       pZ = 1e4,
-       yZ = /click the play icon/i,
-       rZ = 200;
-     let NZ = 0,
-       gZ = null;
- 
- ... (4 more removed lines; see GitHub link above)
+       c: () => xh.c,
+       f: () => kh,
+       i: () => xh.g
+     });
+     var xh = Bh(39872);
+     class Vh {
+       constructor() {
+         this.client = "wasm"
+       }
+       open(hh) {
+         return Bh.e(234).then((() => Bh(13710))).then((hh => hh.loadWasmPreviews())).then((() => {
+           const bh = xh.g.hostNow();
+           if (bh === this) throw new Error("the wasm client's previews set no host");
+           return hh(bh)
+         }))
+       }
+ ... (11 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L334-L341` → after: `L3372-L3373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3372-L3373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3372-L3373) · [Before (L334-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/107.js#L334-L341)

```diff
-     function CZ() {
-       const ZZ = document.getElementById(sZ);
-       return null === ZZ ? null : KZ(ZZ).filter(vZ).map((ZZ => ({
-         width: ZZ.clientWidth,
-         height: ZZ.clientHeight,
-         state: ZZ.ended ? "ended" : uZ(ZZ) ? "playing" : "paused",
-         playedS: ZZ.currentTime
-       })))
+     function kh(hh) {
+       return xh.g.openMobLineup(hh)
```

#### 31. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L345-L351` → after: `L3385-L3391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3385-L3391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3385-L3391) · [Before (L345-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/107.js#L345-L351)

```diff
-       const fZ = [...ZZ.querySelectorAll("video")];
-       for (const QZ of ZZ.querySelectorAll("iframe")) {
-         let ZZ = null;
-         try {
-           ZZ = QZ.contentDocument
-         } catch {}
-         null !== ZZ && fZ.push(...KZ(ZZ))
+       var bh;
+       return null === hh ? null : null !== (bh = xh.get(hh)) && void 0 !== bh ? bh : null
+     }
+ 
+     function kh(hh, bh) {
+       return xh.set(hh, bh), () => {
+         xh.get(hh) === bh && xh.delete(hh)
```

#### 32. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L356-L357` → after: `L3451-L3477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3451-L3477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3451-L3477) · [Before (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/107.js#L356-L357)

```diff
-     function vZ(ZZ) {
-       return ZZ.clientWidth > 1 && ZZ.clientHeight > 1
+     function vh() {
+       return (0, kh.isMobile)() && "function" === typeof navigator.vibrate
+     }
+     const Zh = new class {
+       constructor(hh) {
+         this.deps = hh, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
+       }
+       play(hh, bh) {
+         var Bh;
+         if (!this.deps.enabled()) return;
+         const xh = Oh[hh],
+           Vh = null !== bh && void 0 !== bh ? bh : xh.pattern;
+         if (null === Vh) return void console.warn("No vibration pattern for", hh);
+         const kh = this.deps.now();
+         kh - this.lastAnyAt < 40 && xh.priority < this.playingPriority || kh - (null !== (Bh = this.lastAt.get(hh)) && void 0 !== Bh ? Bh : -1 / 0) < xh.minGapMs || kh < this.playingUntil && xh.priority < this.playingPriority || (this.lastAt.set(hh, kh), this.lastAnyAt = kh, this … [truncated]
+       }
+ ... (11 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L360-L361` → after: `L3480-L3481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3480-L3481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3480-L3481) · [Before (L360-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/107.js#L360-L361)

```diff
-     function uZ(ZZ) {
-       return !ZZ.paused && ZZ.currentTime > 0
+     function Vh(hh, bh) {
+       return Oh(kh(hh), kh(bh))
```

#### 34. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L368-L455` → after: `L3485-L3492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3485-L3492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3485-L3492) · [Before (L368-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/107.js#L368-L455)

```diff
-       let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pZ,
-         QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : qZ;
-       const IZ = document.getElementById(sZ);
-       if (null === IZ) return ZZ(!0), () => {};
-       const CZ = {
-         opened: null,
-         shown: null
-       };
-       gZ = CZ;
-       let oZ = !1;
-       const nZ = ZZ => {
-         oZ || (oZ = !0, CZ.opened = {
-           why: ZZ,
-           at: performance.now()
-         }, clearTimeout(VZ), NZ--, 0 === NZ && IZ.removeAttribute(GZ))
-       };
- ... (72 more removed lines; see GitHub link above)
+       var bh, Bh, xh, Vh, kh;
+       return {
+         textureOverrides: null !== (bh = hh.textureOverrides) && void 0 !== bh ? bh : {},
+         modelOverrides: null !== (Bh = hh.modelOverrides) && void 0 !== Bh ? Bh : {},
+         skyBoxes: null !== (xh = hh.skyBoxes) && void 0 !== xh ? xh : {},
+         customCss: null !== (Vh = hh.customCss) && void 0 !== Vh ? Vh : {
+           fontFaces: [],
+           classStyles: {}
```

#### 35. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L457-L471` → after: `L3494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3494) · [Before (L457-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/107.js#L457-L471)

```diff
-         HZ = [window, ...window.visualViewport ? [window.visualViewport] : []];
-       for (const aZ of HZ) aZ.addEventListener("resize", iZ);
-       window.addEventListener("orientationchange", iZ);
-       const PZ = Date.now(),
-         UZ = PZ + fZ + hZ,
-         kZ = () => {
-           const fZ = tZ + zZ - Date.now();
-           fZ > 0 && Date.now() < UZ ? VZ = setTimeout(kZ, Math.min(fZ, UZ - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-PZ)/1e3}s, letting it take clicks`), nZ("bound"), ZZ(!1))
-         };
-       let VZ = setTimeout(kZ, fZ);
-       const DZ = setTimeout((() => {
-         cZ("ended")
-       }), Math.max(fZ, QZ));
-       return () => {
-         cZ("ended")
+         animations: null !== (kh = hh.animations) && void 0 !== kh ? kh : {}
```

#### 36. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L474-L475` → after: `L3497-L3505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3497-L3505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3497-L3505) · [Before (L474-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/107.js#L474-L475)

```diff
-   },
-   8136: (ZZ, fZ, QZ) => {
+ 
+     function Oh(hh, bh) {
+       if (hh === bh) return !0;
+       if ("object" !== typeof hh || "object" !== typeof bh || null === hh || null === bh || Array.isArray(hh) !== Array.isArray(bh)) return !1;
+       const Bh = hh,
+         xh = bh,
+         Vh = Object.keys(Bh);
+       return Vh.length === Object.keys(xh).length && Vh.every((hh => Object.prototype.hasOwnProperty.call(xh, hh) && Oh(Bh[hh], xh[hh])))
+     }
```

#### 37. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L481-L482` → after: `L3516-L3518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3516-L3518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3516-L3518) · [Before (L481-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/107.js#L481-L482)

```diff
-     const aZ = .05,
-       sZ = .25;
+     var xh = Bh(3065),
+       Vh = Bh(8634);
+     let kh = null;
```

#### 38. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L484-L486` → after: `L3520-L3523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3520-L3523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3520-L3523) · [Before (L484-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/107.js#L484-L486)

```diff
-     function GZ(ZZ, fZ) {
-       const QZ = Number.parseFloat(fZ.getComputedStyle(ZZ).opacity);
-       return Number.isNaN(QZ) ? 1 : QZ
+     function Oh(hh) {
+       kh = {
+         pack: hh.metaData.id === xh.e ? null : hh
+       }
```

#### 39. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L489-L493` → after: `L3526-L3532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3526-L3532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3526-L3532) · [Before (L489-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/107.js#L489-L493)

```diff
-     function pZ(ZZ, fZ, QZ) {
-       let aZ = 1,
-         sZ = ZZ;
-       for (; null !== sZ;) aZ *= GZ(sZ, QZ), sZ = sZ === fZ ? null : sZ.parentElement;
-       return aZ
+     function vh(hh) {
+       return !(null === kh || !(0, Vh.g)(kh.pack, hh)) && (kh = null, !0)
+     }
+   },
+   13504: (hh, bh, Bh) => {
+     function xh(hh, bh) {
+       return !hh.hidden && (bh || !hh.isRewardedAd)
```

#### 40. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L497-L504` → after: `L3536-L3544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3536-L3544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3536-L3544) · [Before (L497-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/107.js#L497-L504)

```diff
-       const fZ = ZZ.ownerDocument.defaultView;
-       if (null === fZ) return !1;
-       const QZ = fZ.innerWidth * fZ.innerHeight * sZ;
-       for (const sZ of ZZ.querySelectorAll("iframe")) {
-         var GZ;
-         if (!(sZ.clientWidth * sZ.clientHeight < QZ || !1 === (null === (GZ = sZ.checkVisibility) || void 0 === GZ ? void 0 : GZ.call(sZ, {
-             visibilityProperty: !0
-           }))) && pZ(sZ, ZZ, fZ) >= aZ) return !0
+       return "object" === typeof hh ? hh.option : hh
+     }
+ 
+     function kh(hh, bh) {
+       var Bh;
+       if ("dropdown" === (null === (Bh = hh.userInput) || void 0 === Bh ? void 0 : Bh.type) && "object" === typeof hh.userInput.dropdownOptions[0]) {
+         for (const Bh of hh.userInput.dropdownOptions)
+           if (Vh(Bh) === bh) return "object" === typeof Bh ? Bh.cost : hh.cost;
+         console.error("Didn't find matching option for dropdown item. Item:", hh, "input:", bh)
```

#### 41. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L506` → after: `L3546-L3552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3546-L3552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3546-L3552) · [Before (L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/107.js#L506)

```diff
-       return !1
+       return hh.cost
+     }
+ 
+     function Oh(hh, bh, Bh) {
+       var xh;
+       const Vh = null !== (xh = Bh.excludedPlayers) && void 0 !== xh ? xh : [bh];
+       return hh.filter((hh => !Vh.includes(hh)))
```

#### 42. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L508` → after: `L3554-L3569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3554-L3569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3554-L3569) · [Before (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/107.js#L508)

```diff
-   }
+     Bh.d(bh, {
+       c: () => kh,
+       f: () => Vh,
+       h: () => Oh,
+       i: () => xh
+     })
+   },
+   39803: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => xh,
+       f: () => Vh
+     });
+     const xh = "bedwarsQuickBuy",
+       Vh = ["damage", "protection", "generator"]
+   },
+   39702: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/108.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/108.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141)

#### 1. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L4-L9` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L4-L6) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L4-L9)

```diff
-   8229: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => gZ,
-       e: () => NZ,
-       f: () => vZ,
-       h: () => IZ
+   11075: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       AdinPlaySdkAdaptor: () => Ih
```

#### 2. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L11-L31` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L8-L13) · [Before (L11-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L11-L31)

```diff
-     var aZ = QZ(7369),
-       sZ = QZ(8191),
-       GZ = QZ(4719);
-     const pZ = [{
-         id: "shop",
-         key: ".TouchInventoryKey.ShopKey",
-         x: "--touch-shop-onscreen-x",
-         y: "--touch-shop-onscreen-y",
-         on: "--touch-shop-onscreen-on"
-       }, {
-         id: "bag",
-         key: ".TouchInventoryKey.BagKey",
-         x: "--touch-bag-onscreen-x",
-         y: "--touch-bag-onscreen-y",
-         on: null
-       }],
- ... (5 more removed lines; see GitHub link above)
+     var xh = Bh(1746),
+       Vh = Bh(109),
+       kh = Bh(1436),
+       Oh = Bh(892),
+       vh = Bh(6229),
+       Zh = Bh(6237);
```

#### 3. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L34-L50` → after: `L16-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L16-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L16-L22) · [Before (L34-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L34-L50)

```diff
-       var fZ, QZ;
-       return null !== (fZ = null === (QZ = rZ(ZZ)) || void 0 === QZ ? void 0 : QZ.id) && void 0 !== fZ ? fZ : null
-     }
- 
-     function gZ(ZZ) {
-       const fZ = ZZ.getBoundingClientRect(),
-         QZ = function(ZZ) {
-           var fZ;
-           const QZ = rZ(ZZ),
-             aZ = null === (fZ = ZZ.parentElement) || void 0 === fZ ? void 0 : fZ.style;
-           return QZ && aZ ? {
-             x: parseFloat(aZ.getPropertyValue(QZ.x)) || 0,
-             y: parseFloat(aZ.getPropertyValue(QZ.y)) || 0
-           } : {
-             x: 0,
-             y: 0
- ... (1 more removed lines; see GitHub link above)
+       let bh = 0;
+       hh("addEventListener", 2, ((hh, Bh) => {
+         if (!Bh) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
+         !1 === hh.gdprApplies && (0, vh.noteNoGdprChoiceComing)();
+         const xh = function(hh) {
+           const bh = "useractioncomplete" === hh.eventStatus || "tcloaded" === hh.eventStatus && !!hh.tcString;
+           return hh.gdprApplies && bh ? Zh.c.every((bh => !0 === hh.purpose.consents[bh])) : null
```

#### 4. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L52-L97` → after: `L24-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L24-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L24-L28) · [Before (L52-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L52-L97)

```diff
-       return {
-         left: fZ.left - QZ.x,
-         top: fZ.top - QZ.y,
-         right: fZ.right - QZ.x,
-         bottom: fZ.bottom - QZ.y,
-         width: fZ.width,
-         height: fZ.height,
-         move: QZ
-       }
-     }
- 
-     function IZ(ZZ, fZ) {
-       return ZZ.classList.contains((0, GZ.I)(fZ))
-     }
- 
-     function CZ(ZZ, fZ) {
- ... (30 more removed lines; see GitHub link above)
+         if (null === xh) return;
+         const Vh = ++bh;
+         if (!xh) return void(0, vh.updateAnalyticsConsent)(!1);
+         const kh = window.__tcfapi;
+         kh ? kh("getNonIABVendorConsents", 2, ((hh, Bh) => {
```

#### 5. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L99-L185` → after: `L30-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L30-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L30-L32) · [Before (L99-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L99-L185)

```diff
-           const aZ = rZ.querySelector(fZ.key),
-             sZ = aZ ? gZ(aZ) : null;
-           return {
-             vars: fZ,
-             was: null !== (QZ = null === sZ || void 0 === sZ ? void 0 : sZ.move) && void 0 !== QZ ? QZ : {
-               x: 0,
-               y: 0
-             },
-             box: sZ && sZ.width > 0 && sZ.height > 0 ? sZ : null,
-             placed: CZ(ZZ.documentElement, fZ.id),
-             ownMove: IZ(ZZ.documentElement, fZ.id)
-           }
-         })),
-         [hZ, oZ] = zZ,
-         nZ = hZ.box && oZ.box && !hZ.ownMove && !oZ.ownMove && (hZ.placed || oZ.placed) && hZ.box.left < oZ.box.right && oZ.box.left < hZ.box.right ? (0, sZ.E)([hZ.box, oZ.box]) : null;
-       for (const {
- ... (71 more removed lines; see GitHub link above)
+           Vh === bh && (0, vh.updateAnalyticsConsent)(Bh && !0 === (null === (xh = hh.nonIabVendorConsents) || void 0 === xh ? void 0 : xh[5]))
+         })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
+       }))
```

#### 6. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L189-L196` → after: `L39-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L39-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L39-L42) · [Before (L189-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L189-L196)

```diff
-       let {
-         start: fZ,
-         end: QZ,
-         width: aZ,
-         zoneRight: GZ
-       } = ZZ;
-       const pZ = Math.max(0, Math.floor(QZ - fZ - aZ));
-       return null === GZ ? 0 : Math.min(pZ, Math.max(0, Math.ceil(GZ + sZ - fZ)))
+       const bh = Array.isArray(hh) ? hh.flat(2)[0] : void 0;
+       if ("string" !== typeof bh) return "";
+       const Bh = bh.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").split(/[/?#:]/)[0].replace(/^www\./, "");
+       return nh.u.test(Bh) ? Bh : ""
```

#### 7. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L200-L205` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L46) · [Before (L200-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L200-L205)

```diff
-       var fZ;
-       const QZ = ZZ.querySelector(".JoystickZone"),
-         aZ = null === QZ || void 0 === QZ ? void 0 : QZ.getBoundingClientRect();
-       if (!QZ || !aZ || 0 === aZ.width) return null;
-       const sZ = null === (fZ = QZ.parentElement) || void 0 === fZ ? void 0 : fZ.getBoundingClientRect();
-       return sZ && sZ.width > 0 ? Math.min(aZ.right, sZ.left + sZ.width * CZ) : aZ.right
+       return "number" === typeof hh && Number.isSafeInteger(hh) && hh >= 0 ? hh : 0
```

#### 8. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L210-L219` → after: `L50-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L50-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L50-L56) · [Before (L210-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L210-L219)

```diff
-       return Array.from(ZZ.children).filter((ZZ => !ZZ.classList.contains("HotBarRow")))
-     }
- 
-     function vZ(ZZ, fZ, QZ, aZ) {
-       let sZ = ZZ;
-       for (let GZ = 0; GZ < fZ.length; GZ++) {
-         const ZZ = QZ(sZ),
-           GZ = fZ.filter((fZ => fZ.left < ZZ.right && fZ.right > ZZ.left && fZ.top < ZZ.bottom && fZ.bottom > ZZ.top));
-         if (0 === GZ.length) break;
-         sZ = aZ(Math.min(...GZ.map((ZZ => ZZ.top))))
+       var bh, Bh, xh;
+       const Vh = "string" === typeof hh ? hh : "",
+         kh = "" === Vh ? null : null !== (bh = null === (Bh = document.getElementById(Vh)) || void 0 === Bh ? void 0 : Bh.closest(`[${oh.g}]`)) && void 0 !== bh ? bh : null,
+         Oh = null !== (xh = null === kh || void 0 === kh ? void 0 : kh.getAttribute(oh.g)) && void 0 !== xh ? xh : "";
+       return {
+         placement: nh.v.test(Oh) ? Oh : "",
+         adUnit: ((null === kh || void 0 === kh ? void 0 : kh.id) || Vh).replace(/[^A-Za-z0-9_.-]/g, "_").slice(0, nh.yb)
```

#### 9. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L237-L249` → after: `L59-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L59-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L59-L61) · [Before (L237-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L237-L249)

```diff
-     const qZ = "[data-over-keys]",
-       zZ = 8;
- 
-     function hZ(ZZ, fZ, QZ) {
-       const aZ = (ZZ.top + ZZ.bottom) / 2;
-       let sZ = ZZ.bottom;
-       for (let pZ = 0; pZ <= fZ.length; pZ++) {
-         const QZ = sZ - (ZZ.bottom - ZZ.top),
-           GZ = fZ.filter((fZ => fZ.left < ZZ.right && fZ.right > ZZ.left && fZ.top < sZ + zZ && fZ.bottom > QZ));
-         if (0 === GZ.length) break;
-         const pZ = GZ.reduce(((ZZ, fZ) => fZ.top < ZZ.top ? fZ : ZZ));
-         if (pZ.top < aZ && pZ.bottom < ZZ.bottom) return 0;
-         sZ = pZ.top - zZ
+     class fh {
+       constructor() {
+         this.counts = new Map
```

#### 10. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L251-L269` → after: `L63-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L63-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L63-L69) · [Before (L251-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L251-L269)

```diff
-       const GZ = Math.ceil(ZZ.bottom - sZ);
-       return ZZ.top - GZ < QZ ? 0 : GZ
-     }
- 
-     function oZ(ZZ) {
-       const fZ = ZZ.querySelector(".BottomMiddleElements"),
-         QZ = fZ ? Array.from(fZ.querySelectorAll(qZ)) : [];
-       if (0 === QZ.length || ZZ.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
-       const sZ = Array.from(ZZ.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(aZ.f).filter((ZZ => null !== ZZ));
-       for (const aZ of QZ) {
-         const ZZ = aZ.getBoundingClientRect(),
-           fZ = parseFloat(aZ.style.getPropertyValue("--over-keys-lift")) || 0,
-           QZ = ZZ.width > 0 ? hZ({
-             left: ZZ.left,
-             top: ZZ.top + fZ,
-             right: ZZ.right,
- ... (3 more removed lines; see GitHub link above)
+       add(hh) {
+         const bh = JSON.stringify(hh),
+           Bh = this.counts.get(bh);
+         void 0 === Bh ? (this.counts.set(bh, {
+           count: hh,
+           ads: 1
+         }), this.counts.size >= 20 && this.send()) : Bh.ads = Math.min(Bh.ads + 1, nh.wb)
```

#### 11. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L271-L349` → after: `L71-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L71-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L71-L74) · [Before (L271-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L271-L349)

```diff
-     }
- 
-     function nZ(ZZ, fZ) {
-       var QZ;
-       const aZ = null === (QZ = ZZ.querySelector(":scope > .AuraBarWrapper")) || void 0 === QZ ? void 0 : QZ.getBoundingClientRect();
-       return (aZ && aZ.height > 0 ? aZ.top : fZ) - GZ
-     }
-     const JZ = ".BottomScreenMessage, [data-passing-over-row]";
- 
-     function cZ(ZZ, fZ, QZ, aZ, sZ) {
-       const GZ = ZZ => ZZ.map((ZZ => ZZ.getBoundingClientRect())),
-         pZ = NZ({
-           ...QZ,
-           obstacles: GZ(QZ.obstacles.filter((ZZ => !ZZ.matches(JZ))))
-         }),
-         yZ = fZ.ownerDocument.defaultView,
- ... (63 more removed lines; see GitHub link above)
+       send() {
+         for (const {
+             count: hh,
+             ads: bh
```

#### 12. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L351-L367` → after: `L76-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L76-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L76-L79) · [Before (L351-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L351-L367)

```diff
-         }(vZ, CZ),
-         oZ = rZ.get(uZ),
-         nZ = {
-           shift: 0,
-           rise: null
-         };
-       let JZ = 0;
-       if (hZ) {
-         var cZ;
-         const fZ = zZ.getBoundingClientRect(),
-           QZ = hZ.right - hZ.left,
-           GZ = hZ.bottom - hZ.top;
-         nZ.shift = (0, aZ.F)({
-           start: fZ.left,
-           end: fZ.right,
-           width: QZ,
- ... (1 more removed lines; see GitHub link above)
+           of this.counts.values())(0, Wh.reportClientAnalyticsEvent)({
+           type: "adAdvertiser",
+           ...hh,
+           count: bh
```

#### 13. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L369-L384` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L81) · [Before (L369-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L369-L384)

```diff
-         const rZ = qZ.getBoundingClientRect().top,
-           NZ = (0, aZ.i)(uZ, rZ),
-           IZ = (0, aZ.q)(uZ).filter((ZZ => !ZZ.classList.contains("BottomScreenMessage"))),
-           KZ = fZ.left + nZ.shift;
-         if (nZ.rise = (0, aZ.l)(yZ, uZ, {
-             left: KZ,
-             right: KZ + QZ,
-             height: GZ,
-             rowTop: rZ,
-             besideBottom: NZ,
-             obstacles: IZ
-           }, `${Math.round(fZ.left)}+${nZ.shift}:${Math.round(QZ)}x${Math.round(GZ)}`, (null !== (cZ = null === oZ || void 0 === oZ ? void 0 : oZ.shift) && void 0 !== cZ ? cZ : 0) === nZ.shift), (0, pZ.h)(CZ, "shop") || (0, pZ.h)(CZ, "bag")) {
-           const fZ = gZ * (0, sZ.Z)(ZZ),
-             QZ = null !== nZ.rise ? rZ - nZ.rise : rZ - aZ.c - (vZ.classList.contains("NoAuraBar") ? 0 : fZ);
-           JZ = Math.round(rZ - aZ.c - fZ - QZ)
-         }
+         this.counts.clear()
```

#### 14. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L392-L495` → after: `L84-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L84-L86) · [Before (L392-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L392-L495)

```diff
-   },
-   8185: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => SZ,
-       h: () => cZ
-     });
-     var aZ = QZ(8191),
-       sZ = QZ(8197),
-       GZ = QZ(1415),
-       pZ = QZ(8222),
-       yZ = QZ(8229);
-     const rZ = 6;
-     var NZ = QZ(8238);
-     const gZ = 8,
-       IZ = 10,
-       CZ = 6.5;
- ... (88 more removed lines; see GitHub link above)
+     class Xh {
+       constructor() {
+         this.domains = new WeakMap
```

#### 15. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L497-L515` → after: `L88-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L88-L89) · [Before (L497-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L497-L515)

```diff
-     }
- 
-     function qZ(ZZ, fZ) {
-       return null === fZ ? null : Math.min(fZ, Math.max(0, Math.floor(ZZ.rowTop - ZZ.height)))
-     }
- 
-     function zZ(ZZ, fZ, QZ, aZ) {
-       var sZ;
-       const GZ = fZ.right - Math.max(ZZ.width, oZ);
-       return hZ(ZZ, fZ, QZ, aZ, null !== (sZ = ZZ.keyFaces) && void 0 !== sZ ? sZ : [], pZ.c, (QZ => ({
-         left: GZ,
-         top: QZ - Math.max(ZZ.height, oZ),
-         right: fZ.right,
-         bottom: QZ
-       })))
-     }
- ... (3 more removed lines; see GitHub link above)
+       requested(hh) {
+         const bh = null === hh || void 0 === hh ? void 0 : hh.slot;
```

#### 16. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L517-L637` → after: `L91-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L91-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L91-L97) · [Before (L517-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L517-L637)

```diff
-         const pZ = QZ - GZ;
-         return null !== (sZ = aZ({
-           ...fZ,
-           besideBottom: pZ,
-           judge: !0
-         })) && void 0 !== sZ ? sZ : Math.ceil(ZZ.rowTop - pZ)
-       }))
-     }
-     const oZ = 36,
-       nZ = new WeakMap,
-       JZ = new WeakMap;
- 
-     function cZ(ZZ) {
-       let {
-         inGame: fZ = !0
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
- ... (105 more removed lines; see GitHub link above)
+         "object" === typeof bh && null !== bh && this.domains.set(bh, Th(null === (Bh = bh.getTargeting) || void 0 === Bh ? void 0 : Bh.call(bh, "hb_adomain")))
+       }
+       rendered(hh) {
+         var bh;
+         if ("object" !== typeof hh || null === hh) return "";
+         const Bh = this.domains.get(hh);
+         return this.domains.delete(hh), null !== Bh && void 0 !== Bh ? Bh : Th(null === (bh = hh.getTargeting) || void 0 === bh ? void 0 : bh.call(hh, "hb_adomain"))
```

#### 17. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L644-L652` → after: `L102-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L102-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L102-L107) · [Before (L644-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L644-L652)

```diff
-       var QZ;
-       const aZ = `${fZ.x},${fZ.y}`;
-       if ((null !== (QZ = IZ.get(ZZ)) && void 0 !== QZ ? QZ : "0,0") !== aZ) {
-         IZ.set(ZZ, aZ);
-         for (const [QZ, sZ] of [
-             [CZ[0], 0 === fZ.x ? "" : `${fZ.x}px`],
-             [CZ[1], 0 === fZ.y ? "" : `${fZ.y}px`],
-             [CZ[2], "0,0" === aZ ? "" : "1"]
-           ]) "" === sZ ? ZZ.style.removeProperty(QZ) : ZZ.style.setProperty(QZ, sZ)
+       return Bh => {
+         try {
+           bh(Bh)
+         } catch (xh) {
+           console.error(`AD: couldn't count ${hh}`, xh)
+         }
```

#### 18. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L662-L715` → after: `L111-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L111-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L111-L140) · [Before (L662-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L662-L715)

```diff
-     function nZ(ZZ) {
-       const {
-         classList: fZ,
-         style: QZ
-       } = ZZ, aZ = fZ.contains("Resting") || fZ.contains("AutorunHome");
-       return [fZ.contains("Resting"), aZ, QZ.display, QZ.width, aZ ? QZ.transform : "" !== QZ.transform].join("|")
-     }
- 
-     function JZ(ZZ) {
-       var fZ;
-       const QZ = ZZ.documentElement.classList,
-         rZ = ZZ.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
-         IZ = null === rZ || void 0 === rZ ? void 0 : rZ.closest(".BottomMiddleElements"),
-         CZ = null !== IZ && void 0 !== IZ ? IZ : ZZ.querySelector(".BottomMiddleElements"),
-         uZ = ZZ.defaultView,
-         hZ = (0, GZ.h)(ZZ.documentElement, "shop"),
- ... (38 more removed lines; see GitHub link above)
+     function mh() {
+       let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
+       const bh = new fh,
+         Bh = new Xh;
+       let xh = !1;
+       const Vh = Kh("a GPT request", (hh => {
+           Bh.requested(hh)
+         })),
+         kh = Kh("a GPT render", (hh => {
+           xh || function(hh, bh, Bh) {
+             var xh, Vh;
+             !1 === (null === Bh || void 0 === Bh ? void 0 : Bh.isEmpty) && hh.add({
+               ...th(null === (xh = Bh.slot) || void 0 === xh || null === (Vh = xh.getSlotElementId) || void 0 === Vh ? void 0 : Vh.call(xh)),
+               source: "gpt",
+               advertiserDomain: bh.rendered(Bh.slot),
+               gptAdvertiserId: Hh(Bh.advertiserId),
+ ... (14 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L717-L719` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L142) · [Before (L717-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L717-L719)

```diff
-         }(QZ, NZ) : null;
-         if (gZ) return gZ;
-         if ("drawn" === rZ) {
+         }("googletag.cmd", (() => {
```

#### 20. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L721-L886` → after: `L144-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L144-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L144-L158) · [Before (L721-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L721-L886)

```diff
-           const ZZ = (null !== (IZ = QZ.querySelector(".JoystickBase")) && void 0 !== IZ ? IZ : QZ).getBoundingClientRect();
-           return ZZ.width > 0 ? (0, aZ.h)(ZZ) : null
-         }
-         const CZ = parseFloat(QZ.style.width);
-         if (!(CZ > 0)) return null;
-         const KZ = NZ.left + .15 * fZ.innerWidth,
-           vZ = NZ.top + .5 * fZ.innerHeight;
-         return {
-           left: KZ,
-           top: vZ,
-           right: KZ + CZ,
-           bottom: vZ + CZ
-         }
-       }(ZZ, uZ);
-       if ("hold" === nZ) return;
-       KZ(IZ, {
- ... (150 more removed lines; see GitHub link above)
+           return null === (bh = hh.googletag) || void 0 === bh ? void 0 : bh.cmd
+         }), Kh("GPT's events: no listeners", (() => {
+           var bh, Bh, xh, Oh;
+           const vh = null === (bh = hh.googletag) || void 0 === bh || null === (Bh = bh.pubads) || void 0 === Bh ? void 0 : Bh.call(bh);
+           null === vh || void 0 === vh || null === (xh = vh.addEventListener) || void 0 === xh || xh.call(vh, "slotRequested", Vh), null === vh || void 0 === vh || null === (Oh = vh.addEventListener) || void 0 === Oh || Oh.call(vh, "slotRenderEnded", kh)
+         }))),
+         vh = setInterval((() => {
+           bh.send()
+         }), 3e5),
+         Zh = (0, Wh.onFlushingClientAnalyticsEvents)((() => {
+           bh.send()
+         }));
+       return () => {
+         xh || (xh = !0, Oh(), clearInterval(vh), Zh(), bh.send())
+       }
```

#### 21. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L890-L941` → after: `L166-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L166-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L166-L196) · [Before (L890-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L890-L941)

```diff
-       const ZZ = (0, pZ.o)(((ZZ, fZ) => `${ZZ}:${(0,yZ.i)(ZZ,fZ)?"portrait":"landscape"}`)),
-         {
-           left: fZ,
-           right: QZ
-         } = (0, sZ.p)(["notchSize"]).notchSize,
-         gZ = (0, NZ.k)(),
-         [CZ, KZ] = (0, aZ.useState)((() => hZ(gZ))),
-         vZ = (0, aZ.useCallback)((() => {
-           GZ.b.heldHudSize() || KZ(hZ(gZ))
-         }), [gZ]);
-       return (0, aZ.useLayoutEffect)(vZ, [vZ, ZZ, fZ, QZ]), (0, rZ.i)(IZ.f, vZ), (0, aZ.useEffect)((() => GZ.b.onRelease(vZ)), [vZ]), CZ
-     }
-   },
-   8197: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => CZ,
- ... (36 more removed lines; see GitHub link above)
+       const hh = document.getElementById(wh.h);
+       if (null === hh) return () => {};
+       let bh = !1,
+         Bh = null;
+       const xh = () => {
+           if (bh) return;
+           ! function(hh) {
+             const bh = hh.ownerDocument.defaultView;
+             if (null === bh) return;
+             const Bh = (hh, xh) => {
+               const Vh = xh * (0, lh.h)(hh, bh),
+                 kh = Vh < lh.l;
+               kh !== hh.hasAttribute(ih) && (kh ? hh.setAttribute(ih, "") : hh.removeAttribute(ih));
+               for (const bh of hh.children) Bh(bh, Vh)
+             };
+             Bh(hh, 1)
+ ... (15 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L944-L989` → after: `L199-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L199-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L199-L219) · [Before (L944-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L944-L989)

```diff
-     const KZ = `.TouchInventoryKey, .TouchSprintKey, ${pZ.d}`;
- 
-     function vZ(ZZ, fZ) {
-       const QZ = fZ.map((fZ => {
-         const QZ = ZZ.ownerDocument.createElement("div");
-         return QZ.className = `TouchSlotProbe TouchSlot${fZ}`, {
-           slot: fZ,
-           probe: QZ
-         }
-       }));
-       ZZ.append(...QZ.map((ZZ => {
-         let {
-           probe: fZ
-         } = ZZ;
-         return fZ
-       })));
- ... (30 more removed lines; see GitHub link above)
+     var Qh = Bh(810),
+       Lh = Bh(93);
+     const ph = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"],
+       dh = wh.n;
+     class Ih extends xh.d {
+       constructor() {
+         super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = ph, this.stopKeepingCleared = () => {}, this.reportsUnseenVideoAd = !0
+       }
+       static async setup() {
+         return (0, Oh.canonicaliseZonesWhenIdle)(ph), (0, vh.setUpGtag)({
+             tcfCmp: !0
+           }), Yh(), await (0, kh.c)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
+           function() {
+             if (window.__tcfapi) return void Rh(window.__tcfapi);
+             let hh = 0;
+             const bh = window.setInterval((() => {
+ ... (5 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L991-L992` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L221) · [Before (L991-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L991-L992)

```diff
-               slot: fZ,
-               face: QZ
+               startVenatusHashedEmailId: bh
```

#### 24. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L994-L1001` → after: `L223-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L223-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L223-L226) · [Before (L994-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L994-L1001)

```diff
-             return null === QZ ? fZ : pZ.shift()
-           }))
-         }(aZ, [...sZ, ...pZ].filter((ZZ => null !== ZZ)))
-       } finally {
-         for (const {
-             probe: ZZ
-           }
-           of QZ) ZZ.remove()
+             bh()
+           })).catch((hh => {
+             console.error("AD: Failed to load the hashed email ID:", hh)
+           })), new Ih
```

#### 25. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1003-L1058` → after: `L228-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L228-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L228-L239) · [Before (L1003-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L1003-L1058)

```diff
-     }
- 
-     function uZ(ZZ, fZ) {
-       const [QZ, GZ] = (0, aZ.useState)((() => (0, yZ.j)(ZZ)));
-       return (0, aZ.useLayoutEffect)((() => {
-         var QZ;
-         const aZ = fZ.current;
-         if (!aZ) return;
-         const rZ = (0, yZ.j)(ZZ),
-           gZ = () => {
-             const ZZ = vZ(aZ, rZ);
-             GZ((fZ => {
-               const QZ = null !== ZZ && void 0 !== ZZ ? ZZ : fZ.length === rZ.length ? fZ : rZ;
-               return QZ.join() === fZ.join() ? fZ : QZ
-             }))
-           };
- ... (40 more removed lines; see GitHub link above)
+       playRewarded(hh, bh) {
+         if (this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer) {
+           console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
+           const Bh = "video_reward";
+           window.aiptag.cmd.player.push((function() {
+             window.aiptag.adplayer.startPreRoll({
+               alias: Bh
+             })
+           })), window.adStartSoPause(hh, {
+             onFailCb: bh
+           })
+         } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), bh()
```

#### 26. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1060-L1078` → after: `L241-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L241-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L241-L246) · [Before (L1060-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L1060-L1078)

```diff
-     }
- 
-     function GZ(ZZ) {
-       return 0 === ZZ.length ? null : ZZ.reduce(((ZZ, fZ) => ({
-         left: Math.min(ZZ.left, fZ.left),
-         top: Math.min(ZZ.top, fZ.top),
-         right: Math.max(ZZ.right, fZ.right),
-         bottom: Math.max(ZZ.bottom, fZ.bottom)
-       })))
-     }
- 
-     function pZ(ZZ, fZ) {
-       const QZ = Math.max(0, (fZ - (ZZ.right - ZZ.left)) / 2),
-         aZ = Math.max(0, (fZ - (ZZ.bottom - ZZ.top)) / 2);
-       return {
-         left: ZZ.left - QZ,
- ... (3 more removed lines; see GitHub link above)
+       playVideoAd(hh, bh) {
+         this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (bh ? ` (alias: ${bh})` : "")), window.aiptag.cmd.player.push((function() {
+           window.aiptag.adplayer.startPreRoll({
+             alias: bh
+           })
+         })), window.adStartSoPause(hh)) : (hh(), console.error("AIP ad lib not loaded, no ad playing"))
```

#### 27. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1080-L1087` → after: `L248-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L248-L249) · [Before (L1080-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L1080-L1087)

```diff
-     }
- 
-     function yZ(ZZ, fZ) {
-       return {
-         left: ZZ.left - fZ,
-         top: ZZ.top - fZ,
-         right: ZZ.right + fZ,
-         bottom: ZZ.bottom + fZ
+       whenVideoAdShows(hh) {
+         return (0, wh.c)(hh)
```

#### 28. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1089-L1111` → after: `L251-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L251-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L251-L253) · [Before (L1089-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L1089-L1111)

```diff
-     }
- 
-     function rZ(ZZ) {
-       return Array.from(ZZ).flatMap((ZZ => {
-         const fZ = ZZ.getBoundingClientRect();
-         return fZ.width > 0 && fZ.height > 0 ? [aZ(fZ)] : []
-       }))
-     }
- 
-     function NZ(ZZ, fZ) {
-       return fZ.x >= ZZ.left && fZ.x <= ZZ.right && fZ.y >= ZZ.top && fZ.y <= ZZ.bottom
-     }
- 
-     function gZ(ZZ, fZ, QZ) {
-       let aZ = null,
-         GZ = 1 / 0;
- ... (7 more removed lines; see GitHub link above)
+       isVideoAdLayerShowing() {
+         const hh = document.getElementById(wh.h);
+         return null !== hh && hh.childElementCount > 0 && "none" !== getComputedStyle(hh).display
```

#### 29. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1113-L1117` → after: `L255-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L255-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L255-L271) · [Before (L1113-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L1113-L1117)

```diff
-       if (null !== aZ) return aZ;
-       let yZ = 1 / 0;
-       for (const {
-           id: rZ,
-           box: gZ
+       clearUnseenVideoAd() {
+         const hh = document.getElementById(wh.h);
+         if (null === hh) return;
+         const bh = () => {
+           null !== hh.firstChild && hh.replaceChildren(), "none" !== hh.style.display && (hh.style.display = "none")
+         };
+         bh(), this.stopKeepingCleared();
+         const Bh = new MutationObserver(bh);
+         Bh.observe(hh, {
+           childList: !0,
+           attributeFilter: ["style"]
+         });
+         const xh = setTimeout((() => {
+           this.stopKeepingCleared()
+         }), dh);
+         this.stopKeepingCleared = () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1125-L1133` → after: `L274-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L274-L275) · [Before (L1125-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L1125-L1133)

```diff
-       return aZ
-     }
- 
-     function IZ(ZZ, fZ, QZ) {
-       return {
-         left: QZ.left,
-         top: QZ.top,
-         right: ZZ - QZ.right,
-         bottom: fZ - QZ.bottom
+       willRequestBanner() {
+         return "undefined" !== typeof window.aiptag.adplayer
```

#### 31. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1135-L1141` → after: `L277-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L277-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L277-L288) · [Before (L1135-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L1135-L1141)

```diff
-     }
- 
-     function CZ(ZZ, fZ, QZ, aZ) {
-       const sZ = (ZZ, fZ, QZ) => Math.max(Math.min(fZ, 0), Math.min(Math.max(QZ, 0), ZZ));
-       return {
-         x: sZ(fZ, aZ.left - ZZ.left, aZ.right - ZZ.right),
-         y: sZ(QZ, aZ.top - ZZ.top, aZ.bottom - ZZ.bottom)
+       renderBanner(hh) {
+         if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
+         const {
+           divId: bh,
+           alias: Bh
+         } = hh;
+         window.aiptag.cmd.display.push((function() {
+           window.aipDisplayTag.display({
+             adUnitName: bh,
+             alias: Bh
+           })
+         })), console.log("AD: Requested aip banner", document.getElementById(hh.divId), Bh ? `(alias: ${Bh})` : "")
```

#### 32. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1143-L1151` → after: `L290-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L290-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L290-L293) · [Before (L1143-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L1143-L1151)

```diff
-     }
- 
-     function KZ(ZZ, fZ, QZ, aZ, sZ) {
-       const GZ = ZZ.dx * aZ + fZ,
-         pZ = ZZ.dy * sZ + QZ,
-         yZ = ZZ => Math.max(-1, Math.min(1, ZZ));
-       return {
-         dx: yZ(GZ / aZ),
-         dy: yZ(pZ / sZ)
+       clearBanner(hh) {
+         "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
+           window.aipDisplayTag.destroy(hh.divId)
+         })), console.log(`AD: Clearing aip banner ad ${hh.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
```

#### 33. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1153-L1167` → after: `L295-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L295-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L295-L298) · [Before (L1153-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L1153-L1167)

```diff
-     }
- 
-     function vZ(ZZ, fZ, QZ, aZ) {
-       return fZ <= 0 || QZ <= 0 ? 1 : Math.max(.05, Math.min(1, ZZ / fZ, aZ / QZ))
-     }
- 
-     function uZ(ZZ, fZ, QZ) {
-       return Math.min(ZZ.right, fZ.right) - Math.max(ZZ.left, fZ.left) > QZ && Math.min(ZZ.bottom, fZ.bottom) - Math.max(ZZ.top, fZ.top) > QZ
-     }
- 
-     function qZ(ZZ, fZ) {
-       const QZ = (ZZ, fZ, QZ, aZ) => fZ - ZZ > aZ - QZ ? QZ - ZZ > fZ - aZ ? aZ - fZ : QZ - ZZ : ZZ < QZ ? QZ - ZZ : fZ > aZ ? aZ - fZ : 0;
-       return {
-         x: QZ(ZZ.left, ZZ.right, fZ.left, fZ.right),
-         y: QZ(ZZ.top, ZZ.bottom, fZ.top, fZ.bottom)
+       setBannerAutoRefreshEnabled(hh, bh) {
+         window.aiptag.cmd.display.push((function() {
+           window.aipDisplayTag.setAutoRefresh(hh.divId, bh)
+         }))
```

#### 34. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1169-L1259` → after: `L300-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L300-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L300-L304) · [Before (L1169-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L1169-L1259)

```diff
-     }
- 
-     function zZ(ZZ, fZ, QZ) {
-       return uZ(ZZ, {
-         left: 0,
-         top: 0,
-         right: fZ,
-         bottom: QZ
-       }, 0)
-     }
-   },
-   8217: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       B: () => qZ,
-       F: () => uZ,
-       e: () => IZ,
- ... (75 more removed lines; see GitHub link above)
+       newPageSession() {
+         console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
+           window.__VM.push((function(hh, bh) {
+             bh.Instances.pageManager.newPageSession(!1)
+           }))
```

#### 35. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1261-L1300` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L306) · [Before (L1261-L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L1261-L1300)

```diff
-       },
-       hZ = new Map([
-         ["cluster", IZ],
-         ["inventory", CZ]
-       ]),
-       oZ = function(ZZ) {
-         let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         return {
-           id: ZZ,
-           label: `hudLayout:${ZZ}`,
-           ...sZ.C[ZZ],
-           parent: (fZ ? pZ : GZ)[ZZ]
-         }
-       },
-       nZ = ["cluster"],
-       JZ = ZZ => {
- ... (24 more removed lines; see GitHub link above)
+       }
```

#### 36. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1303` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L309) · [Before (L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L1303)

```diff
-   8204: (ZZ, fZ, QZ) => {
+   8152: (hh, bh, Bh) => {
```

#### 37. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1306` → after: `L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L313) · [Before (L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L1306)

```diff
-       f: () => sZ,
+       h: () => Vh,
```

#### 38. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1310-L1337` → after: `L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L316) · [Before (L1310-L1337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L1310-L1337)

```diff
-       l: () => rZ,
-       m: () => gZ,
-       p: () => NZ,
-       t: () => yZ
-     });
-     const aZ = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
-       sZ = {
-         J: "jump",
-         C: "crouch",
-         A: "attack",
-         P: "attack",
-         U: "use",
-         X: "extra",
-         G: "game",
-         Z: "zoom",
-         D: "drop"
- ... (12 more removed lines; see GitHub link above)
+       n: () => fh
```

#### 39. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1340-L1358` → after: `L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L327) · [Before (L1340-L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L1340-L1358)

```diff
-     function yZ(ZZ) {
-       const fZ = ZZ.querySelector(".InGameUi .TouchComponentsButtons");
-       if (!fZ) return pZ;
-       const QZ = {},
-         sZ = {};
-       for (const pZ of aZ) {
-         const ZZ = fZ.querySelector(`.TouchSlot${pZ} > .TouchKey`);
-         if (ZZ) {
-           var GZ, yZ;
-           QZ[pZ] = ZZ.cloneNode(!0);
-           const fZ = (null !== (GZ = null === (yZ = ZZ.querySelector(".TouchKeyLabel")) || void 0 === yZ ? void 0 : yZ.textContent) && void 0 !== GZ ? GZ : "").split(/\s+/).filter((ZZ => !/[\d\xd7]/.test(ZZ))).join(" ");
-           fZ && (sZ[pZ] = fZ)
-         }
-       }
-       const rZ = fZ => {
-           const QZ = ZZ.querySelector(`.InGameUi ${fZ}`);
- ... (3 more removed lines; see GitHub link above)
+     function oh() {
```

#### 40. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1360-L1365` → after: `L329-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L329-L330) · [Before (L1360-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L1360-L1365)

```diff
-         faces: Object.keys(QZ).length > 0 ? QZ : null,
-         names: sZ,
-         shop: rZ(".TouchInventoryKey.ShopKey"),
-         bag: rZ(".TouchInventoryKey.BagKey"),
-         sprint: rZ(".TouchSprintHit"),
-         items: NZ.length > 0 ? NZ : null
+         waiting: Rh > 0,
+         newest: nh
```

#### 41. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1369-L1373` → after: `L334-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L334-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L334-L341) · [Before (L1369-L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L1369-L1373)

```diff
-     function rZ(ZZ, fZ) {
-       const {
-         faces: QZ
-       } = ZZ;
-       return null === QZ || aZ.some((ZZ => sZ[ZZ] === fZ && void 0 !== QZ[ZZ]))
+     function Wh() {
+       const hh = document.getElementById(Vh);
+       return null === hh ? null : Th(hh).filter(Hh).map((hh => ({
+         width: hh.clientWidth,
+         height: hh.clientHeight,
+         state: hh.ended ? "ended" : th(hh) ? "playing" : "paused",
+         playedS: hh.currentTime
+       })))
```

#### 42. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1376-L1380` → after: `L344-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L344-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L344-L351) · [Before (L1376-L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L1376-L1380)

```diff
-     function NZ(ZZ, fZ) {
-       const QZ = {};
-       for (const aZ of [...GZ(fZ), "G"]) {
-         const fZ = ZZ.names[aZ];
-         fZ && (QZ[sZ[aZ]] = fZ)
+     function Th(hh) {
+       const bh = [...hh.querySelectorAll("video")];
+       for (const Bh of hh.querySelectorAll("iframe")) {
+         let hh = null;
+         try {
+           hh = Bh.contentDocument
+         } catch {}
+         null !== hh && bh.push(...Th(hh))
```

#### 43. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1385-L1391` → after: `L356-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L356-L357) · [Before (L1385-L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L1385-L1391)

```diff
-     function gZ(ZZ, fZ) {
-       const {
-         faces: QZ
-       } = ZZ;
-       if (null === QZ) return [];
-       const aZ = new Set(Object.keys(QZ).map((ZZ => sZ[ZZ])));
-       return GZ(fZ).filter((ZZ => !aZ.has(sZ[ZZ])))
+     function Hh(hh) {
+       return hh.clientWidth > 1 && hh.clientHeight > 1
```

#### 44. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1394-L1395` → after: `L360-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L360-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L360-L361) · [Before (L1394-L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L1394-L1395)

```diff
-     function IZ(ZZ, fZ) {
-       ZZ.replaceChildren(...[...fZ.childNodes].map((ZZ => ZZ.cloneNode(!0))))
+     function th(hh) {
+       return !hh.paused && hh.currentTime > 0
```

#### 45. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1397-L1417` → after: `L363-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L363-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L363-L365) · [Before (L1397-L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L1397-L1417)

```diff
-   },
-   8208: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => yZ,
-       h: () => gZ
-     });
-     var aZ = QZ(8191),
-       sZ = QZ(8217),
-       GZ = QZ(4645),
-       pZ = QZ(4707);
-     const yZ = 2,
-       rZ = new Set(["effects"]),
-       NZ = (ZZ, fZ, QZ, aZ) => {
-         const yZ = (0, sZ.t)(fZ, aZ).includes(ZZ) ? ZZ : (0, sZ.t)(ZZ, aZ).includes(fZ) ? fZ : null;
-         if (null === yZ || "joystick" === yZ || "chat" === yZ) return !1;
-         const rZ = yZ === ZZ ? fZ : ZZ;
- ... (5 more removed lines; see GitHub link above)
+     const fh = 6e4,
+       Xh = 1e3,
+       Kh = 5e3;
```

#### 46. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1419-L1422` → after: `L367-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L367-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L367-L384) · [Before (L1419-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L1419-L1422)

```diff
-     function gZ(ZZ, fZ, QZ) {
-       let pZ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const gZ = ZZ => (0, sZ.F)(ZZ, pZ).some((ZZ => (0, GZ.y)(QZ.hudElements, ZZ)));
-       if (gZ(ZZ) || rZ.has(ZZ)) return [];
+     function mh(hh) {
+       let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Oh,
+         Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fh;
+       const oh = document.getElementById(Vh);
+       if (null === oh) return hh(!0), () => {};
+       const Wh = {
+         opened: null,
+         shown: null
+       };
+       nh = Wh;
+       let mh = !1;
+       const wh = hh => {
+         mh || (mh = !0, Wh.opened = {
+           why: hh,
+           at: performance.now()
+         }, clearTimeout(ch), Rh--, 0 === Rh && oh.removeAttribute(kh))
+ ... (2 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1424-L1425` → after: `L386-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L386-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L386-L394) · [Before (L1424-L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L1424-L1425)

```diff
-           var fZ, aZ;
-           return "shop" === ZZ && 1 !== (null !== (fZ = null === (aZ = QZ.hudElements.bag) || void 0 === aZ ? void 0 : aZ[2]) && void 0 !== fZ ? fZ : 1) || (0, sZ.F)(ZZ, pZ).some((ZZ => void 0 !== QZ.hudElements[ZZ]))
+           if (lh) return;
+           lh = !0, clearInterval(ah), clearTimeout(Dh), Sh.disconnect(), Qh.clear();
+           for (const hh of Fh) hh.removeEventListener("resize", gh);
+           window.removeEventListener("orientationchange", gh), dh.abort();
+           const Bh = mh;
+           wh(bh), "ended" !== bh && (Bh && (Wh.shown = {
+             why: bh,
+             at: performance.now()
+           }), hh(!0))
```

#### 48. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1427-L1442` → after: `L396-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L396-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L396-L472) · [Before (L1427-L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L1427-L1442)

```diff
-         CZ = sZ.r.get(ZZ),
-         KZ = fZ.filter((fZ => {
-           let {
-             id: QZ
-           } = fZ;
-           return CZ ? CZ.has(QZ) && !gZ(QZ) : QZ === ZZ
-         })),
-         vZ = new Set;
-       for (const sZ of fZ) sZ.id === ZZ || null !== CZ && void 0 !== CZ && CZ.has(sZ.id) || vZ.has(sZ.id) || gZ(sZ.id) || rZ.has(sZ.id) || KZ.some((ZZ => {
-         let {
-           id: fZ,
-           box: GZ
-         } = ZZ;
-         return !NZ(fZ, sZ.id, QZ, pZ) && (IZ(fZ) || IZ(sZ.id)) && (0, aZ.k)(GZ, sZ.box, yZ)
-       })) && vZ.add(sZ.id);
-       return [...vZ]
+         ih = new WeakSet,
+         Yh = new WeakSet,
+         Qh = new Set,
+         Lh = hh => {
+           Sh.observe(hh, {
+             subtree: !0,
+             childList: !0,
+             characterData: !0,
+             attributeFilter: ["autoplay"],
+             attributeOldValue: !0
+           })
+         },
+         ph = new WeakSet,
+         dh = new AbortController,
+         Ih = hh => {
+           if (lh) return;
+ ... (61 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1445` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L475) · [Before (L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L1445)

```diff
-   8147: (ZZ, fZ, QZ) => {
+   8155: (hh, bh, Bh) => {
```

#### 50. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1447` → after: `L477-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L477-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L477-L479) · [Before (L1447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L1447)

```diff
-       b: () => aZ
+       e: () => vh,
+       h: () => kh,
+       l: () => xh
```

#### 51. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1449-L1454` → after: `L481-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L481-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L481-L506) · [Before (L1449-L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/108.js#L1449-L1454)

```diff
-     const aZ = {
-       minTarget: 44,
-       minFrequent: 60,
-       minGap: 8,
-       minText: 11,
-       reachPx: 360
+     const xh = .05,
+       Vh = .25;
+ 
+     function kh(hh, bh) {
+       const Bh = Number.parseFloat(bh.getComputedStyle(hh).opacity);
+       return Number.isNaN(Bh) ? 1 : Bh
+     }
+ 
+     function Oh(hh, bh, Bh) {
+       let xh = 1,
+         Vh = hh;
+       for (; null !== Vh;) xh *= kh(Vh, Bh), Vh = Vh === bh ? null : Vh.parentElement;
+       return xh
+     }
+ 
+     function vh(hh) {
+ ... (10 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/109.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/109.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df)

#### 1. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/109.js#L2)

```diff
- export const ids = [109, 133];
+ export const ids = [109];
```

#### 2. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L4-L119` → after: `L4-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L4-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L4-L40) · [Before (L4-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/109.js#L4-L119)

```diff
-     8294: (ZZ, fZ, QZ) => {
-         QZ.r(fZ), QZ.d(fZ, {
-           default: () => Cy
-         });
-         var aZ = QZ(74),
-           sZ = QZ(1360),
-           GZ = QZ.n(sZ),
-           pZ = QZ(1973),
-           yZ = QZ(1979),
-           rZ = QZ(20),
-           NZ = QZ(92),
-           gZ = QZ(8299),
-           IZ = QZ(8308),
-           CZ = QZ(8310),
-           KZ = QZ(5822),
-           vZ = QZ(1395);
- ... (100 more removed lines; see GitHub link above)
+   8235: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => nh,
+       g: () => Rh,
+       i: () => Hh,
+       m: () => oh
+     });
+     var xh = Bh(7420),
+       Vh = Bh(8204),
+       kh = Bh(5002);
+     const Oh = [{
+         id: "shop",
+         key: ".TouchInventoryKey.ShopKey",
+         x: "--touch-shop-onscreen-x",
+         y: "--touch-shop-onscreen-y",
+         on: "--touch-shop-onscreen-on"
+ ... (21 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L121-L169` → after: `L42-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L42-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L42-L49) · [Before (L121-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/109.js#L121-L169)

```diff
-           const sZ = ZZ.slice(fZ),
-             GZ = /^#(?:ifdef|ifndef|else|endif|define)\b/.exec(sZ);
-           if (GZ) return GZ[0].length;
-           const pZ = /^[\w-]+\.(?:png|md|wgsl|json|zip)\b/.exec(sZ);
-           if (pZ) return pZ[0].length;
-           JZ.lastIndex = 0;
-           const yZ = JZ.exec(sZ);
-           if (yZ) return yZ[0].length + WZ(sZ, yZ[0].length);
-           const rZ = /^!?([A-Za-z_]\w*)/.exec(sZ);
-           if (!rZ) return 0;
-           const NZ = rZ[1],
-             gZ = /^(?:bloxd[A-Z0-9]|Bloxd[A-Z]|BLOXD_)/.test(NZ);
-           let IZ = rZ[0].length;
-           if ((gZ || /^[a-z]/.test(NZ)) && "*" === sZ[IZ] && !/\w/.test(null !== (aZ = sZ[IZ + 1]) && void 0 !== aZ ? aZ : "")) return IZ + 1;
-           const CZ = /^<[\w<>, ]*>/.exec(sZ.slice(IZ)),
-             KZ = IZ + (CZ && QZ.has(NZ) ? CZ[0].length : 0),
- ... (33 more removed lines; see GitHub link above)
+           const Bh = Zh(hh),
+             xh = null === (bh = hh.parentElement) || void 0 === bh ? void 0 : bh.style;
+           return Bh && xh ? {
+             x: parseFloat(xh.getPropertyValue(Bh.x)) || 0,
+             y: parseFloat(xh.getPropertyValue(Bh.y)) || 0
+           } : {
+             x: 0,
+             y: 0
```

#### 4. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L171-L173` → after: `L51-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L51-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L51-L100) · [Before (L171-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/109.js#L171-L173)

```diff
-           return pZ(), yZ(), QZ.join("\n\n")
-         }
-         gZ.d.registerLanguage("javascript", IZ.b), gZ.d.registerLanguage("typescript", CZ.e), gZ.d.registerLanguage("wgsl", (function(ZZ) {
+         }(hh);
+       return {
+         left: bh.left - Bh.x,
+         top: bh.top - Bh.y,
+         right: bh.right - Bh.x,
+         bottom: bh.bottom - Bh.y,
+         width: bh.width,
+         height: bh.height,
+         move: Bh
+       }
+     }
+ 
+     function oh(hh, bh) {
+       return hh.classList.contains((0, kh.N)(bh))
+     }
+ 
+ ... (34 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L175-L179` → after: `L102-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L102-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L102-L105) · [Before (L175-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/109.js#L175-L179)

```diff
-             name: "WGSL",
-             keywords: {
-               keyword: "alias break case const const_assert continue continuing default discard else fn for if let loop override return struct switch var while private function",
-               type: "bool f16 f32 i32 u32 array atomic ptr",
-               literal: ["true", "false"]
+             vars: bh,
+             was: null !== (Bh = null === Vh || void 0 === Vh ? void 0 : Vh.move) && void 0 !== Bh ? Bh : {
+               x: 0,
+               y: 0
```

#### 6. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L181-L193` → after: `L107-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L107-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L107-L109) · [Before (L181-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/109.js#L181-L193)

```diff
-             contains: [ZZ.C_LINE_COMMENT_MODE, ZZ.C_BLOCK_COMMENT_MODE, {
-               scope: "meta",
-               match: /^\s*#(?:ifdef|ifndef|else|endif|define)\b.*$/
-             }, {
-               scope: "type",
-               match: new RegExp(`\\b(?:${nZ}|Bloxd\\w*)\\b`)
-             }, {
-               scope: "number",
-               match: /\b(?:0[xX][0-9a-fA-F]+|\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)[fhiu]?\b/
-             }, {
-               scope: "title.function",
-               match: /\b(?!(?:if|for|while|switch|return|loop)\b)[A-Za-z_]\w*(?=\s*(?:<[\w<>, ]*>)?\()/
-             }]
+             box: Vh && Vh.width > 0 && Vh.height > 0 ? Vh : null,
+             placed: Wh(hh.documentElement, bh.id),
+             ownMove: oh(hh.documentElement, bh.id)
```

#### 7. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L195-L202` → after: `L111-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L111-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L111-L128) · [Before (L195-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/109.js#L195-L202)

```diff
-         }));
-         const LZ = {
-             js: "javascript",
-             ts: "typescript",
-             javascript: "javascript",
-             typescript: "typescript",
-             wgsl: "wgsl"
-           },
+         })),
+         [Kh, mh] = Xh,
+         wh = Kh.box && mh.box && !Kh.ownMove && !mh.ownMove && (Kh.placed || mh.placed) && Kh.box.left < mh.box.right && mh.box.left < Kh.box.right ? (0, Vh.I)([Kh.box, mh.box]) : null;
+       for (const {
+           vars: xh,
+           was: Oh,
+           box: vh,
+           placed: nh
+         }
+         of Xh) {
+         let hh = {
+           x: 0,
+           y: 0
+         };
+         if (nh && !vh) continue;
+         const bh = null !== wh && void 0 !== wh ? wh : nh ? vh : null;
+ ... (2 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L204-L276` → after: `L130-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L130-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L130-L131) · [Before (L204-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/109.js#L204-L276)

```diff
-             javascript: "JavaScript",
-             typescript: "TypeScript",
-             wgsl: "WGSL"
-           },
-           MZ = 24;
- 
-         function XZ(ZZ) {
-           let {
-             code: fZ,
-             lang: QZ,
-             compact: sZ = !1
-           } = ZZ;
-           const pZ = (0, aZ.useMemo)((() => function(ZZ, fZ) {
-               const QZ = LZ[fZ];
-               return QZ ? gZ.d.highlight(ZZ, {
-                 language: QZ
- ... (57 more removed lines; see GitHub link above)
+             x: Th(Bh.x),
+             y: Th(Bh.y)
```

#### 9. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L323-L357` → after: `L134-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L134-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L134-L231) · [Before (L323-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/109.js#L323-L357)

```diff
-         const RZ = /^(?:fn|struct|const)\s+([A-Za-z_]\w*)/;
- 
-         function mZ(ZZ) {
-           return /^fn\b/.test(ZZ) ? "fn" : /^struct\b/.test(ZZ) ? "struct" : "const"
-         }
-         const lZ = /^fn (bloxd\w+)\(/;
- 
-         function xZ(ZZ) {
-           return ZZ.replace(/^\/\/ ?/, "")
-         }
- 
-         function wZ(ZZ) {
-           const fZ = ZZ.replace(/\r\n/g, "\n").split("\n"),
-             QZ = {
-               intro: [],
-               declarations: [],
- ... (19 more removed lines; see GitHub link above)
+         hh.x === Oh.x && hh.y === Oh.y || (0 === hh.x && 0 === hh.y ? (Zh.style.removeProperty(xh.x), Zh.style.removeProperty(xh.y), xh.on && Zh.style.removeProperty(xh.on)) : (Zh.style.setProperty(xh.x, `${hh.x}px`), Zh.style.setProperty(xh.y, `${hh.y}px`), xh.on && Zh.style.set … [truncated]
+       }
+     }
+     const th = new WeakMap
+   },
+   8231: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       A: () => Th,
+       B: () => Rh,
+       F: () => Hh,
+       J: () => ih,
+       K: () => Yh,
+       L: () => nh,
+       c: () => Vh,
+       f: () => kh,
+       h: () => fh,
+ ... (82 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L359-L417` → after: `L233-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L233-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L233-L344) · [Before (L359-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/109.js#L359-L417)

```diff
-           for (; yZ < fZ.length;) {
-             const ZZ = fZ[yZ];
-             if (ZZ.startsWith("//")) {
-               var NZ;
-               const ZZ = yZ,
-                 GZ = [];
-               for (; yZ < fZ.length && fZ[yZ].startsWith("//");) GZ.push(xZ(fZ[yZ])), yZ++;
-               if (GZ.every((ZZ => lZ.test(ZZ)))) {
-                 GZ.forEach(((fZ, QZ) => {
-                   rZ("hook", lZ.exec(fZ)[1], [fZ], ZZ + QZ, ZZ + QZ)
-                 }));
-                 continue
-               }
-               const pZ = null !== (NZ = fZ[yZ]) && void 0 !== NZ ? NZ : "";
-               "" === pZ.trim() || pZ.startsWith("#") ? 0 === QZ.declarations.length && 0 === aZ.length && "" === pZ.trim() ? QZ.intro.push(GZ) : aZ.push(GZ) : sZ = GZ;
-               continue
- ... (43 more removed lines; see GitHub link above)
+         for (const xh of hh) Bh(xh, 0);
+         return bh
+       }(Th(hh).flatMap((hh => hh.classList.contains("AuraBarWrapper") ? [] : hh.classList.contains("BottomScreenStatBarList") ? Array.from(hh.children) : [hh]))).filter((hh => !hh.matches(fh)))
+     }
+     const fh = "[data-over-keys]",
+       Xh = 8;
+ 
+     function Kh(hh, bh, Bh) {
+       const xh = (hh.top + hh.bottom) / 2;
+       let Vh = hh.bottom;
+       for (let Oh = 0; Oh <= bh.length; Oh++) {
+         const Bh = Vh - (hh.bottom - hh.top),
+           kh = bh.filter((bh => bh.left < hh.right && bh.right > hh.left && bh.top < Vh + Xh && bh.bottom > Bh));
+         if (0 === kh.length) break;
+         const Oh = kh.reduce(((hh, bh) => bh.top < hh.top ? bh : hh));
+         if (Oh.top < xh && Oh.bottom < hh.bottom) return 0;
+ ... (96 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L419-L432` → after: `L346-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L346-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L346-L349) · [Before (L419-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/109.js#L419-L432)

```diff
-             title: null !== (fZ = null === (QZ = /^# (.+)$/m.exec(sZ)) || void 0 === QZ || null === (aZ = QZ[1]) || void 0 === aZ ? void 0 : aZ.trim()) && void 0 !== fZ ? fZ : "",
-             intro: sZ.replace(/^# .+\n/m, "").trim(),
-             groups: GZ.map((ZZ => {
-               var fZ;
-               const QZ = ZZ.indexOf("\n"),
-                 aZ = ZZ.slice(3, -1 === QZ ? void 0 : QZ).trim();
-               let sZ = -1 === QZ ? "" : ZZ.slice(QZ + 1);
-               const GZ = /^\s*<!-- (?:from (\S+)|(end)) -->\n?/.exec(sZ);
-               return GZ && (sZ = sZ.slice(GZ[0].length)), {
-                 heading: aZ,
-                 from: GZ ? null !== (fZ = GZ[1]) && void 0 !== fZ ? fZ : "end" : null,
-                 prose: sZ.trim()
-               }
-             }))
+             left: Math.min(...xh.map((hh => hh.left))),
+             top: Math.min(...xh.map((hh => hh.top))),
+             right: Math.max(...xh.map((hh => hh.right))),
+             bottom: Math.max(...xh.map((hh => hh.bottom)))
```

#### 12. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L434-L436` → after: `L351-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L351-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L351-L546) · [Before (L434-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/109.js#L434-L436)

```diff
-         }
- 
-         function Zf(ZZ) {
+         }(Hh, Wh),
+         mh = Zh.get(th),
+         wh = {
+           shift: 0,
+           rise: null
+         };
+       let lh = 0;
+       if (Kh) {
+         var Ch;
+         const bh = Xh.getBoundingClientRect(),
+           Bh = Kh.right - Kh.left,
+           kh = Kh.bottom - Kh.top;
+         wh.shift = (0, xh.L)({
+           start: bh.left,
+           end: bh.right,
+           width: Bh,
+ ... (180 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L438-L468` → after: `L548-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L548-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L548-L565) · [Before (L438-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/109.js#L438-L468)

```diff
-           const {
-             guide: QZ,
-             declarations: aZ,
-             functionNames: sZ
-           } = ZZ, GZ = ZZ => ZZ.map((ZZ => SZ(ZZ, sZ))), pZ = new Map;
-           let yZ = -1;
-           for (const CZ of QZ.groups) {
-             if (null === CZ.from || "end" === CZ.from) continue;
-             const ZZ = aZ.findIndex((ZZ => ZZ.names.includes(CZ.from)));
-             if (-1 === ZZ) throw new Error(`"${QZ.title}" starts its group "${CZ.heading}" at ${CZ.from}, which it doesn't show`);
-             if (ZZ <= yZ) throw new Error(`"${QZ.title}"'s group "${CZ.heading}" starts before the group above it`);
-             pZ.set(CZ.heading, ZZ), yZ = ZZ
-           }
-           if (aZ.length > 0 && (0 === pZ.size || 0 !== Math.min(...pZ.values()))) throw new Error(`"${QZ.title}" has no group for ${aZ[0].names[0]}`);
-           const rZ = [...pZ.values()].sort(((ZZ, fZ) => ZZ - fZ)),
-             NZ = [];
- ... (15 more removed lines; see GitHub link above)
+           return !(!hh.contains("TouchHotbar") || !hh.contains("TouchHotbarBagOnly")) && (Oh.k.some((bh => hh.contains(bh))) || hh.contains("HudMove-shop") && !0 === (null === bh || void 0 === bh || null === (Bh = bh.matchMedia) || void 0 === Bh ? void 0 : Bh.call(bh, kh.g).match … [truncated]
+         }(Vh, hh.defaultView)) return Yh(Wh, Hh, {
+         shift: 0,
+         rise: null,
+         overSlots: !1
+       });
+       if (!(0, Oh.r)(Vh) || Rh && (null === (bh = hh.defaultView) || void 0 === bh || null === (Bh = bh.matchMedia) || void 0 === Bh || !Bh.call(bh, kh.e).matches)) return !1;
+       const fh = nh.getBoundingClientRect(),
+         Xh = function(hh) {
+           const bh = hh.querySelector(".BagKey"),
+             Bh = bh.offsetHeight;
+           if (0 === Bh) return null;
+           const xh = hh.getBoundingClientRect(),
+             Vh = Math.max(0, bh.getBoundingClientRect().height - Bh);
+           return {
+             right: xh.right,
+ ... (2 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L470-L474` → after: `L567-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L567-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L567-L588) · [Before (L470-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/109.js#L470-L474)

```diff
-           const IZ = [QZ.intro, ...GZ(null !== (fZ = ZZ.intro) && void 0 !== fZ ? fZ : [])];
-           return [`# ${QZ.title}`, IZ.filter(Boolean).join("\n\n"), ...NZ].join("\n\n") + "\n"
-         }
- 
-         function ff(ZZ, fZ, QZ) {
+         }(oh);
+       if (0 === fh.width || null === Xh) return !1;
+       const Kh = Th.getBoundingClientRect(),
+         mh = oh.getBoundingClientRect().top,
+         Ch = (0, Oh.y)(Wh),
+         ih = th({
+           slotsLeft: Kh.left,
+           slotsRight: Kh.right,
+           width: fh.width,
+           height: fh.height,
+           roomWidth: nh.offsetWidth || fh.width,
+           roomHeight: nh.offsetHeight || fh.height,
+           zoneRight: (0, Oh.m)(hh),
+           rowTop: mh,
+           obstacles: [],
+           endRight: Xh.right,
+ ... (6 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L476-L493` → after: `L590-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L590-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L590-L715) · [Before (L476-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/109.js#L476-L493)

```diff
-           const GZ = null !== (aZ = null === (sZ = QZ.source) || void 0 === sZ ? void 0 : sZ.call(QZ, ZZ)) && void 0 !== aZ ? aZ : jZ(ZZ),
-             pZ = [ZZ.doc, ...fZ].filter((ZZ => ZZ.length > 0)).map((ZZ => SZ(ZZ, QZ.functionNames)));
-           return [`### ${ZZ.names.join(", ")}`, `\`\`\`wgsl\n${GZ}\n\`\`\``, ...pZ].join("\n\n")
-         }
-         const Qf = new WeakMap;
- 
-         function af(ZZ) {
-           let fZ = Qf.get(ZZ);
-           if (!fZ) {
-             fZ = {
-               intro: [],
-               cards: []
-             };
-             for (const QZ of ZZ.blocks) "heading" === QZ.kind && 3 === QZ.level ? fZ.cards.push({
-               heading: QZ,
-               blocks: []
- ... (2 more removed lines; see GitHub link above)
+           return (0, Oh.o)(lh, Wh, {
+             ...hh,
+             rowTop: mh,
+             obstacles: Ch
+           }, `end ${Math.round(Xh.bottom-hh.besideBottom)}:${Math.round(hh.right-hh.left)}x${Math.round(hh.height)}`, !(null !== (bh = hh.judge) && void 0 !== bh && bh) && !(null !== (Bh = null === Hh || void 0 === Hh ? void 0 : Hh.overSlots) && void 0 !== Bh && Bh))
+         }));
+       return Yh(Wh, Hh, ih)
+     }
+ 
+     function Yh(hh, bh, Bh) {
+       var xh;
+       wh.set(hh, Bh), (null === bh || void 0 === bh ? void 0 : bh.overSlots) !== Bh.overSlots && hh.classList.toggle("ShopOverSlots", Bh.overSlots);
+       return (0, Oh.J)(hh, bh, Bh, {
+         shift: "--touch-shop-above-shift",
+         riseClass: "ShopAboveUp",
+         rise: "--touch-shop-above-rise"
+ ... (110 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L495-L1021` → after: `L717-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L717-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L717-L809) · [Before (L495-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/109.js#L495-L1021)

```diff
-           return fZ
-         }
- 
-         function sf(ZZ, fZ, QZ) {
-           return ZZ.toLowerCase().includes(QZ) || fZ.some((ZZ => (0, dZ.k)(ZZ).toLowerCase().includes(QZ)))
-         }
- 
-         function Gf(ZZ, fZ) {
-           const {
-             cards: QZ
-           } = af(ZZ);
-           return !fZ || ZZ.heading.text.toLowerCase().includes(fZ) ? QZ : QZ.filter((ZZ => sf(ZZ.heading.text, ZZ.blocks, fZ)))
-         }
-         const pf = "shaders",
-           yf = "shaders";
-         let rf = null;
- ... (511 more removed lines; see GitHub link above)
+         }(Bh, Rh) : null;
+         if (nh) return nh;
+         if ("drawn" === Zh) {
+           var oh;
+           const hh = (null !== (oh = Bh.querySelector(".JoystickBase")) && void 0 !== oh ? oh : Bh).getBoundingClientRect();
+           return hh.width > 0 ? (0, xh.f)(hh) : null
+         }
+         const Wh = parseFloat(Bh.style.width);
+         if (!(Wh > 0)) return null;
+         const Th = Rh.left + .15 * bh.innerWidth,
+           Hh = Rh.top + .5 * bh.innerHeight;
+         return {
+           left: Th,
+           top: Hh,
+           right: Th + Wh,
+           bottom: Hh + Wh
+ ... (77 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1023-L1025` → after: `L811-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L811-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L811-L812) · [Before (L1023-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/109.js#L1023-L1025)

```diff
-             title: "Systems",
-             section: "codeApi",
-             pageIds: ["meshEntities", "qte", "dialogueVoices"]
+             x: 0,
+             y: bh.bottom - hh.top
```

#### 18. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1027-L1029` → after: `L814-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L814-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L814-L815) · [Before (L1027-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/109.js#L1027-L1029)

```diff
-             title: "Assets",
-             section: "codeApi",
-             pageIds: ["particles", "sounds", "icons", "skins", "blockNames", "itemNames"]
+             x: bh.left - hh.right,
+             y: 0
```

#### 19. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1031-L1055` → after: `L817-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L817-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L817-L820) · [Before (L1031-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/109.js#L1031-L1055)

```diff
-             title: "Shaders",
-             section: "shaders",
-             pageIds: Af.filter((ZZ => "shaders" === ZZ.section)).map((ZZ => ZZ.id))
-           }];
- 
-         function Sf(ZZ) {
-           return Af.find((fZ => fZ.id === ZZ))
-         }
-         const Lf = new Map;
- 
-         function ef(ZZ) {
-           let fZ = Lf.get(ZZ.id);
-           return fZ || (fZ = (0, dZ.x)(ZZ.markdown, "changelog" === ZZ.layout ? 3 : 2), Lf.set(ZZ.id, fZ)), fZ
-         }
- 
-         function Mf(ZZ, fZ) {
- ... (9 more removed lines; see GitHub link above)
+             x: bh.right - hh.left,
+             y: 0
+           }])).sort(((hh, bh) => Math.abs(hh.x) + Math.abs(hh.y) - (Math.abs(bh.x) + Math.abs(bh.y)))),
+           Th = hh => {
```

#### 20. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1057-L1276` → after: `L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L822) · [Before (L1057-L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/109.js#L1057-L1276)

```diff
-             if (ZZ.sourceAnchor === sZ) return {
-               page: ZZ,
-               anchor: ""
-             };
-             if (Mf(ZZ, sZ)) return {
-               page: ZZ,
-               anchor: sZ
-             }
-           }
-           return {
-             page: aZ,
-             anchor: sZ
-           }
-         }
-         const df = {
-           Examples: {
- ... (204 more removed lines; see GitHub link above)
+             return bh.left >= Bh.left && bh.top >= Bh.top && bh.right <= Bh.right && bh.bottom <= Bh.bottom
```

#### 21. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1278-L1402` → after: `L824-L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L824-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L824-L961) · [Before (L1278-L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/109.js#L1278-L1402)

```diff
-           ZQ = new Map;
- 
-         function fQ() {
-           let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "codeApi",
-             fZ = ZQ.get(ZZ);
-           if (!fZ) {
-             fZ = new Map;
-             const QZ = (ZZ, QZ) => {
-               fZ.has(ZZ) || fZ.set(ZZ, QZ)
-             };
-             for (const fZ of Af)
-               if (fZ.section === ZZ)
-                 for (const ZZ of ef(fZ).sections)
-                   if (uf(fZ.layout)) QZ(ZZ.heading.text, {
-                     pageId: fZ.id,
-                     anchor: ZZ.heading.anchor
- ... (109 more removed lines; see GitHub link above)
+           Hh = null !== (Oh = null !== (vh = null !== (Zh = Wh.find((hh => oh(Rh, hh) && Th(hh) && oh(Vh, hh) && oh(kh, hh)))) && void 0 !== Zh ? Zh : Wh.find((hh => oh(Rh, hh) && Th(hh) && oh(Vh, hh)))) && void 0 !== vh ? vh : Wh.find(Th)) && void 0 !== Oh ? Oh : Wh[0];
+         return {
+           x: Math.round(Hh.x),
+           y: Math.round(Hh.y)
+         }
+       }(Ch, (wh ? [(Ih = wh, {
+         box: Ih,
+         gap: Vh.c
+       })] : []).concat((0, xh.p)(hh.querySelectorAll(fh)).map(nh)), dh, Qh, ph.concat((0, xh.p)(hh.querySelectorAll(Xh)))))
+     }
+   },
+   8254: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => Wh,
+       f: () => Th,
+       i: () => Hh,
+ ... (122 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1404` → after: `L963-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L963-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L963-L964) · [Before (L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/109.js#L1404)

```diff
-             text: fZ
+             slot: bh,
+             probe: Bh
```

#### 23. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1406-L1422` → after: `L966-L968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L966-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L966-L968) · [Before (L1406-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/109.js#L1406-L1422)

```diff
-           const QZ = [];
-           let sZ = 0;
-           for (const aZ of fZ.matchAll(dZ.h)) {
-             aZ.index > sZ && QZ.push(...CQ(fZ.slice(sZ, aZ.index)));
-             const [, ZZ, GZ, pZ, yZ, rZ] = aZ;
-             ZZ ? QZ.push((0, vZ.jsx)(vQ, {
-               code: (0, dZ.o)(ZZ, GZ)
-             })) : pZ ? QZ.push((0, vZ.jsx)("strong", {
-               children: (0, vZ.jsx)(uQ, {
-                 text: pZ
-               })
-             })) : QZ.push((0, vZ.jsx)(KQ, {
-               href: rZ,
-               children: (0, vZ.jsx)(uQ, {
-                 text: yZ
-               })
- ... (1 more removed lines; see GitHub link above)
+           return {
+             slot: bh,
+             face: nh(Bh)
```

#### 24. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1424-L1437` → after: `L970-L981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L970-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L970-L981) · [Before (L1424-L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/109.js#L1424-L1437)

```diff
-           return sZ < fZ.length && QZ.push(...CQ(fZ.slice(sZ))), (0, vZ.jsx)(vZ.Fragment, {
-             children: QZ.map(((ZZ, fZ) => (0, vZ.jsx)(aZ.Fragment, {
-               children: ZZ
-             }, fZ)))
-           })
-         }
-         const qQ = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
-           zQ = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);
- 
-         function hQ(ZZ) {
-           let {
-             type: fZ
-           } = ZZ;
-           const QZ = jf(),
+         }));
+         if (xh.every((hh => {
+             let {
+               face: bh
+             } = hh;
+             return null === bh
+           }))) return null;
+         const Vh = [...hh.querySelectorAll(":scope > .TouchKeyHit")].filter((hh => hh.classList.contains("BoostKey") || !bh.some((bh => hh.classList.contains(`TouchSlot${bh}`))))).map(Wh),
+           Oh = [...hh.ownerDocument.querySelectorAll(Th)].map(oh);
+         return function(hh, bh) {
+           const Bh = [...bh],
+             xh = [],
```

#### 25. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1439-L1502` → after: `L983-L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L983-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L983-L985) · [Before (L1439-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/109.js#L1439-L1502)

```diff
-           for (const aZ of fZ.trim().matchAll(qQ)) {
-             const [ZZ, fZ, GZ, pZ, yZ] = aZ;
-             fZ ? sZ.push((0, vZ.jsx)("span", {
-               className: "DocsTypeString",
-               children: ZZ
-             })) : GZ && QZ.has(GZ) ? sZ.push((0, vZ.jsx)(cQ, {
-               name: GZ,
-               definition: QZ.get(GZ)
-             })) : GZ ? sZ.push((0, vZ.jsx)("span", {
-               className: zQ.has(GZ) ? "DocsTypeKeyword" : "DocsTypeName",
-               children: ZZ
-             })) : pZ ? sZ.push((0, vZ.jsx)("span", {
-               className: "DocsTypeNumber",
-               children: ZZ
-             })) : yZ ? sZ.push(" ") : sZ.push((0, vZ.jsx)("span", {
-               className: "DocsTypePunctuation",
- ... (48 more removed lines; see GitHub link above)
+           for (const {
+               face: vh,
+               slot: Rh
```

#### 26. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1504-L1658` → after: `L987-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L987-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L987-L999) · [Before (L1504-L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/109.js#L1504-L1658)

```diff
-           }), [IZ]), (0, aZ.useEffect)((() => () => {
-             clearTimeout(zZ.current)
-           }), []), (0, aZ.useLayoutEffect)((() => {
-             if (!IZ || !yZ.current || !rZ.current) return void uZ(null);
-             const ZZ = yZ.current.getBoundingClientRect(),
-               fZ = rZ.current.offsetHeight,
-               QZ = Math.min(oQ, window.innerWidth - 32),
-               aZ = Math.min(Math.max(16, ZZ.left), window.innerWidth - QZ - 16),
-               sZ = ZZ.bottom + nQ + fZ < window.innerHeight;
-             uZ({
-               left: aZ,
-               top: sZ ? ZZ.bottom + nQ : Math.max(16, ZZ.top - nQ - fZ)
-             })
-           }), [IZ]), (0, vZ.jsxs)(vZ.Fragment, {
-             children: [(0, vZ.jsx)("button", {
-               type: "button",
- ... (139 more removed lines; see GitHub link above)
+             of hh) null !== vh && (Bh.some((hh => (0, kh.i)(vh, hh, Zh.d))) ? Vh.push(Rh) : (xh.push(Rh), Bh.push(vh)));
+           const Oh = [...xh, ...Vh];
+           return hh.map((hh => {
+             let {
+               slot: bh,
+               face: Bh
+             } = hh;
+             return null === Bh ? bh : Oh.shift()
+           }))
+         }(xh, [...Vh, ...Oh].filter((hh => null !== hh)))
+       } finally {
+         for (const {
+             probe: hh
```

#### 27. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1660-L1838` → after: `L1001-L1017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L1001-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L1001-L1017) · [Before (L1660-L1838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/109.js#L1660-L1838)

```diff
-         };
-         var MQ = QZ(481),
-           XQ = QZ(2619);
- 
-         function dQ(ZZ) {
-           return ZZ.startsWith("fa-")
-         }
-         const EQ = {
-             text: "Text",
-             icon: "Icon",
-             progressBar: "Progress bar",
-             keyBinding: "Key binding",
-             other: "Other"
-           },
-           tQ = {
-             text: "Text",
- ... (163 more removed lines; see GitHub link above)
+           of Bh) hh.remove()
+       }
+     }
+ 
+     function th(hh, bh) {
+       const [Bh, kh] = (0, xh.useState)((() => (0, vh.k)(hh)));
+       return (0, xh.useLayoutEffect)((() => {
+         var Bh;
+         const xh = bh.current;
+         if (!xh) return;
+         const Zh = (0, vh.k)(hh),
+           nh = () => {
+             const hh = Hh(xh, Zh);
+             kh((bh => {
+               const Bh = null !== hh && void 0 !== hh ? hh : bh.length === Zh.length ? bh : Zh;
+               return Bh.join() === bh.join() ? bh : Bh
+ ... (1 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1840-L1876` → after: `L1019-L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR1019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L1019-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L1019-L1252) · [Before (L1840-L1876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/109.js#L1840-L1876)

```diff
-           return function(ZZ) {
-             const fZ = Object.keys(ZZ);
-             return "string" === typeof ZZ.str && 1 === fZ.length ? ZZ.str : ZZ
-           }(aZ(UQ(ZZ), 0))
-         }
- 
-         function DQ(ZZ, fZ) {
-           const QZ = iQ(ZZ),
-             aZ = PQ[QZ].find((ZZ => ZZ.path.join(".") === fZ.join("."))),
-             sZ = null !== aZ && void 0 !== aZ && aZ.isRequired && "other" !== QZ ? kQ(tQ[QZ], fZ) : void 0;
-           return VQ(ZZ, fZ, sZ)
-         }
- 
-         function YQ(ZZ) {
-           switch (iQ(ZZ)) {
-             case "text":
- ... (21 more removed lines; see GitHub link above)
+         nh(), window.addEventListener("resize", nh);
+         const oh = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(nh);
+         null === oh || void 0 === oh || oh.observe(null !== (Bh = xh.closest(".BottomRightElements")) && void 0 !== Bh ? Bh : xh);
+         const Wh = [(0, Vh.m)(Oh.i, nh), (0, Vh.m)(Rh.c, nh), (0, Vh.m)(Oh.v, nh)];
+         return () => {
+           window.removeEventListener("resize", nh), null === oh || void 0 === oh || oh.disconnect();
+           for (const hh of Wh) hh()
+         }
+       }), [hh, bh]), Bh.length === (0, vh.k)(hh).length ? Bh : (0, vh.k)(hh)
+     }
+   },
+   8204: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       D: () => oh,
+       G: () => fh,
+       I: () => kh,
+ ... (218 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1891-L2116` → after: `L1255-L1428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR1255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L1255-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L1255-L1428) · [Before (L1891-L2116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/109.js#L1891-L2116)

```diff
- 
-         function mQ(ZZ) {
-           let fZ = "";
-           for (let sZ = 0; sZ < ZZ.length; sZ++) {
-             const GZ = ZZ[sZ];
-             if ("\\" === GZ) {
-               var QZ;
-               const aZ = null !== (QZ = ZZ[sZ + 1]) && void 0 !== QZ ? QZ : "";
-               fZ += "'" === aZ ? "'" : GZ + aZ, sZ++
-             } else if ('"' === GZ) fZ += '\\"';
-             else {
-               var aZ;
-               fZ += null !== (aZ = RQ[GZ]) && void 0 !== aZ ? aZ : GZ
-             }
-           }
-           return `"${fZ}"`
- ... (210 more removed lines; see GitHub link above)
+         return hh.flatMap((hh => {
+           const Oh = bh[hh];
+           if ("inventory" !== hh || !Oh || Oh.right - Oh.left <= Bh.right - Bh.left && Oh.bottom - Oh.top <= Bh.bottom - Bh.top) return [hh];
+           const [vh, Zh] = [kh("shop"), kh("bag")];
+           return vh && Zh && !(0, xh.i)(vh, Zh, 0) ? ["shop", "bag"].filter(Vh) : [hh]
+         }))
+       },
+       Kh = new Map([
+         ["cluster", oh],
+         ["inventory", Wh]
+       ]),
+       mh = function(hh) {
+         let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return {
+           id: hh,
+           label: `hudLayout:${hh}`,
+ ... (158 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L2118-L2121` → after: `L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR1430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L1430) · [Before (L2118-L2121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/109.js#L2118-L2121)

```diff
-             level: fZ,
-             text: QZ,
-             anchor: aZ,
-             className: sZ
+             id: Bh
```

#### 31. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L2123-L8412` → after: `L1432-L1459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L1432-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L1432-L1459) · [Before (L2123-L8412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/109.js#L2123-L8412)

```diff
-           const pZ = `h${Math.min(fZ,6)}`;
-           return (0, vZ.jsxs)(pZ, {
-                 id: aZ,
-                 className: GZ()("DocsHeading", sZ),
-                 children: [(0, vZ.jsx)(uQ, {
-                       text: QZ
-                     }), (0, vZ.jsx)("a", {
-                         className: "DocsHeadingAnchor",
-                         href: `#${aZ}`,
-                         "aria-label": `Link to ${QZ.replace(/`/g,"")}`,children:"#"})]})}function aa(ZZ){let{items:fZ,ordered:QZ}=ZZ;const aZ=QZ?"ol":"ul";return(0,vZ.jsx)(aZ,{className:"DocsList",children:fZ.map(((ZZ,fZ)=>(0,vZ.jsxs)("li",{children:[(0,vZ.jsx)(uQ,{text:ZZ.text}) … [truncated]
-                           1,
-                           2
-                         })\ s * ([ ^ `]+?)\s*\1$/);return fZ?fZ[2]:null}function ua(ZZ){return"paragraph"===ZZ.kind&&""===ZZ.text.trim()}function qa(ZZ){const fZ={name:ZZ.heading.text,description:[],params:[],returns:null};let QZ="description";for(const sZ of ZZ.blocks)if(!ua(sZ) … [truncated]
-                               name: ZZ.trim()
-                             }))))): "table" === ZZ.kind && null !== (fZ = ZZ.header[0]) && void 0 !== fZ && fZ.startsWith("Song") ? ZZ.rows.map((ZZ => {
-                               let [fZ, QZ] = ZZ;
- ... (6274 more removed lines; see GitHub link above)
+           return Wh ? Wh.has(Bh) && !nh(Bh) : Bh === hh
+         })),
+         Hh = new Set;
+       for (const Vh of bh) Vh.id === hh || null !== Wh && void 0 !== Wh && Wh.has(Vh.id) || Hh.has(Vh.id) || nh(Vh.id) || Zh.has(Vh.id) || Th.some((hh => {
+         let {
+           id: bh,
+           box: kh
+         } = hh;
+         return !Rh(bh, Vh.id, Bh, Oh) && (oh(bh) || oh(Vh.id)) && (0, xh.i)(kh, Vh.box, vh)
+       })) && Hh.add(Vh.id);
+       return [...Hh]
+     }
+   },
+   8162: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       d: () => xh
+ ... (12 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/110.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/110.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a)

#### 1. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/110.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/110.js#L2)

```diff
- export const ids = [110];
+ export const ids = [110, 134];
```

#### 2. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L4-L480` → after: `L4-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L4-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/110.js#L4-L1103) · [Before (L4-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/110.js#L4-L480)

```diff
-   42990: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => sZ,
-       f: () => aZ
-     });
-     const aZ = 3,
-       sZ = {
-         recording: !1,
-         clipping: !1,
-         hasClipBuffer: !1,
-         seconds: 0
-       }
-   },
-   42994: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => GZ,
- ... (461 more removed lines; see GitHub link above)
+     8293: (hh, bh, Bh) => {
+         Bh.r(bh), Bh.d(bh, {
+           default: () => vv
+         });
+         var xh = Bh(52),
+           Vh = Bh(1326),
+           kh = Bh.n(Vh),
+           Oh = Bh(1981),
+           vh = Bh(1986),
+           Zh = Bh(19),
+           Rh = Bh(66),
+           nh = Bh(8299),
+           oh = Bh(8310),
+           Wh = Bh(8314),
+           Th = Bh(5993),
+           Hh = Bh(1364);
+ ... (1084 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L482-L495` → after: `L1105-L1889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L1105-L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/110.js#L1105-L1889) · [Before (L482-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/110.js#L482-L495)

```diff
-           sZ !== fZ && (fZ = sZ, ZZ(aZ.l.UiCapture, aZ.B.Keyboard, 0, 0, sZ ? aZ.B.Keyboard : 0))
-         },
-         sZ = ZZ => {
-           QZ(ZZ.target)
-         },
-         GZ = ZZ => {
-           QZ(ZZ.relatedTarget)
-         },
-         yZ = () => {
-           QZ(document.activeElement)
-         },
-         rZ = {
-           capture: !0,
-           passive: !0
+           if (null === (bh = Bh.at(-1)) || void 0 === bh || !bh.trimEnd().endsWith("*/")) return {
+             lines: Bh,
+             doc: ""
+           };
+           const xh = Bh.findLastIndex((hh => hh.startsWith("/**")));
+           return -1 === xh ? {
+             lines: Bh,
+             doc: ""
+           } : {
+             lines: sb(Bh.slice(0, xh)),
+             doc: Bh.slice(xh).join("\n")
+           }
+         }
+ 
+         function zb(hh) {
+           var bh;
+ ... (769 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L497-L523` → after: `L1891-L8421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR1891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L1891-L8421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/110.js#L1891-L8421) · [Before (L497-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/110.js#L497-L523)

```diff
-       return document.addEventListener("focusin", sZ, rZ), document.addEventListener("focusout", GZ, rZ), document.addEventListener("keydown", yZ, rZ), QZ(document.activeElement), () => {
-         document.removeEventListener("focusin", sZ, rZ), document.removeEventListener("focusout", GZ, rZ), document.removeEventListener("keydown", yZ, rZ)
-       }
-     }
-     const rZ = new Map;
- 
-     function NZ(ZZ, fZ) {
-       var QZ;
-       let aZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
-       rZ.set(aZ, (null !== (QZ = rZ.get(aZ)) && void 0 !== QZ ? QZ : 0) & ~ZZ | fZ & ZZ);
-       let GZ = 0;
-       for (const sZ of rZ.values()) GZ |= sZ;
-       return (0, sZ.u)(ZZ, GZ & ZZ)
-     }
-   },
-   10380: (ZZ, fZ, QZ) => {
- ... (11 more removed lines; see GitHub link above)
+ 
+         function yB(hh) {
+           let bh = "";
+           for (let Vh = 0; Vh < hh.length; Vh++) {
+             const kh = hh[Vh];
+             if ("\\" === kh) {
+               var Bh;
+               const xh = null !== (Bh = hh[Vh + 1]) && void 0 !== Bh ? Bh : "";
+               bh += "'" === xh ? "'" : kh + xh, Vh++
+             } else if ('"' === kh) bh += '\\"';
+             else {
+               var xh;
+               bh += null !== (xh = GB[kh]) && void 0 !== xh ? xh : kh
+             }
+           }
+           return `"${bh}"`
+ ... (6515 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/111.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/111.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4)

#### 1. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/111.js#L2)

```diff
- export const ids = [111, 280];
+ export const ids = [111];
```

#### 2. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L4-L21615` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L4) · [Before (L4-L21615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/111.js#L4-L21615)

```diff
-   43189: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => oZ,
-       c: () => LZ,
-       g: () => SZ,
-       i: () => JZ,
-       k: () => AZ,
-       o: () => WZ
-     });
-     var aZ = QZ(74),
-       sZ = QZ(92),
-       GZ = QZ(4072),
-       pZ = QZ(4151),
-       yZ = QZ(13459),
-       rZ = QZ(2637),
-       NZ = QZ(5363),
- ... (21596 more removed lines; see GitHub link above)
+   42923: (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L21618-L21656` → after: `L7-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L7-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L7-L14) · [Before (L21618-L21656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/111.js#L21618-L21656)

```diff
-       g: () => CZ
-     });
-     var aZ = QZ(472),
-       sZ = QZ(34),
-       GZ = QZ(10648);
-     const pZ = "replayFileKeptForReload",
-       yZ = "replayFileKeptForReloadAt",
-       rZ = "replayFileKeptForReloadTab",
-       NZ = 3e5,
-       gZ = 5e3;
-     async function IZ(ZZ, fZ) {
-       const QZ = Date.now(),
-         GZ = {
-           at: QZ,
-           bytes: ZZ,
-           source: fZ
- ... (23 more removed lines; see GitHub link above)
+       i: () => xh
+     });
+     const xh = 3,
+       Vh = {
+         recording: !1,
+         clipping: !1,
+         hasClipBuffer: !1,
+         seconds: 0
```

#### 4. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L21660` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L17) · [Before (L21660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/111.js#L21660)

```diff
-   43210: (ZZ, fZ, QZ) => {
+   42925: (hh, bh, Bh) => {
```

#### 5. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L21662-L21664` → after: `L19-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L19-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L19-L20) · [Before (L21662-L21664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/111.js#L21662-L21664)

```diff
-       b: () => aZ,
-       d: () => GZ,
-       e: () => sZ
+       c: () => kh,
+       d: () => Vh
```

#### 6. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L21666` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L22) · [Before (L21666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/111.js#L21666)

```diff
-     const aZ = [9];
+     let xh = () => null;
```

#### 7. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L21669-L21673` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L25) · [Before (L21669-L21673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/111.js#L21669-L21673)

```diff
-       return aZ.includes(ZZ)
-     }
- 
-     function GZ(ZZ) {
-       return null !== ZZ && ZZ >= 3 && ZZ < aZ[0]
+       xh = hh
```

#### 8. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L21685-L21695` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L29) · [Before (L21685-L21695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/111.js#L21685-L21695)

```diff
-       const QZ = aZ;
-       let sZ = QZ.indexOf(ZZ);
-       return -1 === sZ && (sZ = QZ.findIndex((fZ => fZ >= ZZ)), -1 === sZ && (sZ = QZ.length - 1)), "up" === fZ ? QZ[Math.min(sZ + 1, QZ.length - 1)] : QZ[Math.max(sZ - 1, 0)]
-     }
- 
-     function GZ(ZZ) {
-       return ZZ <= aZ[0]
-     }
- 
-     function pZ(ZZ) {
-       return ZZ >= aZ[aZ.length - 1]
+       return xh(hh, bh)
```

#### 9. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L21698` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L32) · [Before (L21698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/111.js#L21698)

```diff
-   42808: (ZZ, fZ, QZ) => {
+   8378: (hh, bh, Bh) => {
```

#### 10. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L21704` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L40) · [Before (L21704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/111.js#L21704)

```diff
-       m: () => rZ,
+       l: () => Xh,
```

#### 11. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L21706` → after: `L42-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L42-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L42-L48) · [Before (L21706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/111.js#L21706)

```diff
-       o: () => NZ
+       o: () => mh,
+       p: () => lh,
+       r: () => Lh,
+       u: () => ph,
+       v: () => dh,
+       y: () => Kh,
+       z: () => Oh
```

#### 12. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L21708-L21719` → after: `L50-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L50-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L50-L56) · [Before (L21708-L21719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/111.js#L21708-L21719)

```diff
-     var aZ = QZ(23),
-       sZ = QZ(1756);
-     const GZ = "clientGameKillfeedChanged";
-     let pZ = null;
- 
-     function yZ() {
-       return (0, sZ.f)() ? null : pZ
-     }
- 
-     function rZ() {
-       aZ.l.jI(GZ)
-     }
+     var xh = Bh(8387);
+     const Vh = {
+       lockPointer: () => !1,
+       unlockPointer: () => {},
+       leaveGame: () => {}
+     };
+     let kh = Vh;
```

#### 13. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L21722-L21724` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L59) · [Before (L21722-L21724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/111.js#L21722-L21724)

```diff
-       return pZ = ZZ, rZ(), () => {
-         pZ === ZZ && (pZ = null, rZ())
-       }
+       kh = null !== hh && void 0 !== hh ? hh : Vh
```

#### 14. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L21730` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L63) · [Before (L21730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/111.js#L21730)

```diff
-       return (0, sZ.f)() ? null : IZ
+       return kh
```

#### 15. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L21734-L21735` → after: `L76-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L76-L77) · [Before (L21734-L21735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/111.js#L21734-L21735)

```diff
-       return IZ = ZZ, aZ.l.jI(gZ), () => {
-         IZ === ZZ && (IZ = null, aZ.l.jI(gZ))
+       return Zh.add(hh), () => {
+         Zh.delete(hh)
```

#### 16. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L21765-L21770` → after: `L82-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L82-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L82-L86) · [Before (L21765-L21770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/111.js#L21765-L21770)

```diff
-       const QZ = pZ(fZ);
-       return ZZ.then(QZ, QZ), ZZ
-     }
- 
-     function rZ() {
-       return aZ > 0
+       for (const xh of Zh) try {
+         xh(hh)
+       } catch (Bh) {
+         bh(Bh)
+       }
```

#### 17. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L21973-L21976` → after: `L95-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L95-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L95-L101) · [Before (L21973-L21976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/111.js#L21973-L21976)

```diff
-     function LZ(ZZ) {
-       if (ZZ !== WZ) {
-         WZ = ZZ;
-         for (const ZZ of SZ) ZZ()
+     function wh(hh, bh) {
+       const Bh = nh < 0 ? 0 : hh - nh;
+       nh = hh;
+       for (const Vh of Rh) try {
+         Vh(Bh)
+       } catch (xh) {
+         bh(xh)
```

#### 18. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L22000-L22065` → after: `L112-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L112-L113) · [Before (L22000-L22065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/111.js#L22000-L22065)

```diff
-       sZ = ZZ
-     }
- 
-     function pZ() {
-       const ZZ = sZ;
-       if (void 0 === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.FY)) return null;
-       if ((0, aZ.e)(ZZ)) return !1;
-       try {
-         return ZZ.FY()
-       } catch (fZ) {
-         return (0, aZ.g)(ZZ, fZ), !1
-       }
-     }
-   },
-   42087: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
- ... (50 more removed lines; see GitHub link above)
+       return Wh.add(hh), () => {
+         Wh.delete(hh)
```

#### 19. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L22070-L22086` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L119) · [Before (L22070-L22086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/111.js#L22070-L22086)

```diff
-       ZZ && !CZ && (CZ = !0, KZ = performance.now())
-     }
- 
-     function cZ() {
-       return KZ
-     }
- 
-     function bZ(ZZ) {
-       vZ = ZZ
-     }
- 
-     function AZ() {
-       return vZ
-     }
- 
-     function WZ(ZZ) {
- ... (1 more removed lines; see GitHub link above)
+       ih += hh
```

#### 20. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L22090` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L123-L124) · [Before (L22090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/111.js#L22090)

```diff
-       return NZ > 0
+       const hh = ih;
+       return ih = 0, hh
```

#### 21. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L22094-L22098` → after: `L128-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L128-L129) · [Before (L22094-L22098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/111.js#L22094-L22098)

```diff
-       if ((0, aZ.c)(ZZ), NZ + gZ.length > 0) {
-         const fZ = MZ() ? zZ.length < rZ ? 0 : Math.min(...zZ) : 0;
-         if (IZ || ZZ - uZ < function(ZZ, fZ) {
-             return Math.max(1e3 / ZZ, pZ * fZ)
-           }(Math.min(NZ > 0 ? sZ : 1 / 0, ...gZ.map((ZZ => ZZ.fps))), fZ) - GZ) return !1
+       return th.add(hh), () => {
+         th.delete(hh)
```

#### 22. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L22104` → after: `L134-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L134-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L134-L136) · [Before (L22104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/111.js#L22104)

```diff
-       return ZZ.costAware
+       return fh.add(hh), () => {
+         fh.delete(hh)
+       }
```

#### 23. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L22108` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L140) · [Before (L22108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/111.js#L22108)

```diff
-       return 0 === NZ && gZ.length > 0 && gZ.every(eZ)
+       Th = 0, Hh = 0, nh = -1
```

#### 24. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L22111-L22117` → after: `L143-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L143-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L143-L147) · [Before (L22111-L22117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/111.js#L22111-L22117)

```diff
-     function XZ() {
-       const ZZ = {
-         draws: 0,
-         costMs: 0,
-         maxMs: 0
-       };
-       return hZ.push(ZZ), () => (hZ = hZ.filter((fZ => fZ !== ZZ)), ZZ)
+     function Ih(hh, bh) {
+       if ("paced" === hh) return Hh += bh, null;
+       if ("drawn" !== hh && "skipped" !== hh) return null;
+       const Bh = bh + Hh;
+       return Hh = 0, Bh
```

#### 25. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L22120-L22122` → after: `L150-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L150-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L150-L174) · [Before (L22120-L22122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/111.js#L22120-L22122)

```diff
-     function dZ(ZZ) {
-       return qZ.push(ZZ), () => {
-         qZ = qZ.filter((fZ => fZ !== ZZ))
+     function Jh(hh, bh, Bh, Vh) {
+       const kh = (0, xh.k)(bh),
+         Oh = hh > 0 ? performance.now() : 0;
+       for (let xh = 0; xh < hh; xh++)
+         for (const hh of th) try {
+           hh()
+         } catch (vh) {
+           Vh(vh)
+         }
+       if (hh > 0 && Yh(performance.now() - Oh), null !== Bh) {
+         for (const hh of oh) try {
+           hh(Bh)
+         } catch (vh) {
+           Vh(vh)
+         }
+         Th += Bh
+ ... (9 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L22133` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L177) · [Before (L22133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/111.js#L22133)

```diff
-         aZ()
+         xh(hh, kh)
```

#### 27. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L22135` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L179) · [Before (L22135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/111.js#L22135)

```diff
-         console.warn("[bloxd-previews] an after-draw callback threw", QZ)
+         Vh(vh)
```

#### 28. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L22139-L22142` → after: `L183-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L183-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L183-L472) · [Before (L22139-L22142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/111.js#L22139-L22142)

```diff
-   43187: (ZZ, fZ, QZ) => {
-     function aZ(ZZ) {
-       return ZZ.includes("Leaf Bed")
-     }
+   8408: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => Vh,
+       e: () => kh,
+       h: () => Oh,
+       k: () => xh,
+       m: () => vh
+     });
+     const xh = {
+         Mouse1: 1,
+         Mouse2: 2,
+         Mouse3: 3,
+         "Alt+Left Click": 4,
+         F2: 5,
+         F4: 6,
+         F5: 7,
+ ... (274 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L22145` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L475) · [Before (L22145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/111.js#L22145)

```diff
-       return / Bed(?: Head)?(?:\||$)/.test(ZZ) && !aZ(ZZ)
+       return hh instanceof HTMLElement && (!!(hh.isContentEditable || hh instanceof HTMLTextAreaElement || hh instanceof HTMLSelectElement) || hh instanceof HTMLInputElement && !kh.has(hh.type))
```

#### 30. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L22149` → after: `L479-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L479-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L479-L499) · [Before (L22149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/111.js#L22149)

```diff
-       return ZZ.includes(" Strongbed")
+       let bh = null;
+       const Bh = Bh => {
+           const Vh = Oh(Bh);
+           Vh !== bh && (bh = Vh, hh(xh.j.UiCapture, xh.z.Keyboard, 0, 0, Vh ? xh.z.Keyboard : 0))
+         },
+         Vh = hh => {
+           Bh(hh.target)
+         },
+         kh = hh => {
+           Bh(hh.relatedTarget)
+         },
+         vh = () => {
+           Bh(document.activeElement)
+         },
+         Zh = {
+           capture: !0,
+ ... (5 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L22152-L22153` → after: `L503-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L503-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L503-L509) · [Before (L22152-L22153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/111.js#L22152-L22153)

```diff
-     function pZ(ZZ) {
-       return aZ(ZZ) || sZ(ZZ) || GZ(ZZ)
+     function Rh(hh, bh) {
+       var Bh;
+       let xh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
+       Zh.set(xh, (null !== (Bh = Zh.get(xh)) && void 0 !== Bh ? Bh : 0) & ~hh | bh & hh);
+       let kh = 0;
+       for (const Vh of Zh.values()) kh |= Vh;
+       return (0, Vh.E)(hh, kh & hh)
```

#### 32. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L22162` → after: `L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L512) · [Before (L22162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/111.js#L22162)

```diff
-   43182: (ZZ, fZ, QZ) => {
+   10422: (hh, bh, Bh) => {
```

#### 33. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L22164` → after: `L514-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L514-L515) · [Before (L22164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/111.js#L22164)

```diff
-       e: () => yZ
+       d: () => Vh,
+       g: () => kh
```

#### 34. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L22166-L22223` → after: `L517-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L517-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L517-L519) · [Before (L22166-L22223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/111.js#L22166-L22223)

```diff
-     var aZ = QZ(43187),
-       sZ = QZ(10264);
-     let GZ = null;
- 
-     function pZ() {
-       if (null !== GZ) return GZ;
-       const ZZ = [],
-         fZ = [],
-         QZ = [],
-         pZ = [];
-       for (const GZ of Object.keys(sZ.l))(0, aZ.h)(GZ) ? ZZ.push(GZ) : (0, aZ.p)(GZ) && fZ.push(GZ), (0, aZ.l)(GZ) && QZ.push(GZ), (GZ.includes(" Bed Head") || GZ.includes(" Strongbed Head")) && pZ.push(GZ);
-       return GZ = {
-         leafBeds: ZZ,
-         woolBeds: fZ,
-         strongBeds: QZ,
-         beds: [...ZZ, ...fZ, ...QZ],
- ... (42 more removed lines; see GitHub link above)
+     var xh = Bh(10324);
+     const Vh = "Air",
+       kh = new xh.d(Vh, 0, "", (0, xh.m)(""))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/112.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/112.js` (160 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e)

#### 1. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L2)

```diff
- export const ids = [112, 294, 311];
+ export const ids = [90, 112, 282];
```

#### 2. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L4)

```diff
-   8263: (ZZ, fZ, QZ) => {
+   43102: (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L6-L8)

```diff
-       b: () => yZ,
-       f: () => rZ,
-       g: () => CZ,
+       e: () => mh,
```

#### 4. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L10-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L8-L11) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L10-L11)

```diff
-       l: () => KZ,
-       m: () => vZ
+       k: () => Lh,
+       o: () => lh,
+       r: () => Yh,
+       t: () => Qh
```

#### 5. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L13-L37` → after: `L13-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L13-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L13-L29) · [Before (L13-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L13-L37)

```diff
-     var aZ = QZ(1756),
-       sZ = QZ(8271);
-     const GZ = "skyblock_hub";
- 
-     function pZ() {
-       var ZZ;
-       const fZ = (0, aZ.e)();
-       return fZ.gameNameWithVariation !== GZ || null === fZ.websocketUrl ? null : `${fZ.websocketUrl} ${null!==(ZZ=fZ.lobbyName)&&void 0!==ZZ?ZZ:""}`
-     }
-     const yZ = new Map([
-         ["richest", "rich"],
-         ["skill_level_v2_foraging", "forag"],
-         ["skill_level_v2_combat", "combat"],
-         ["skill_level_v2_mining", "mining"],
-         ["skill_level_v2_farming", "farm"],
-         ["skill_level_v2_fishing", "fish"]
- ... (9 more removed lines; see GitHub link above)
+     var xh = Bh(52),
+       Vh = Bh(66),
+       kh = Bh(3319),
+       Oh = Bh(3389),
+       vh = Bh(13572),
+       Zh = Bh(2639),
+       Rh = Bh(5554),
+       nh = Bh(2275),
+       oh = Bh(19),
+       Wh = Bh(429),
+       Th = Bh(1342),
+       Hh = Bh(1910),
+       th = Bh(13577),
+       fh = (Bh(42807), Bh(1916)),
+       Xh = Bh(1364);
+     const Kh = Object.entries(kh.d),
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L39-L70` → after: `L31-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L31-L32) · [Before (L39-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L39-L70)

```diff
-     function KZ(ZZ, fZ, QZ, aZ) {
-       var GZ, CZ;
-       const KZ = pZ();
-       if (null === KZ) return;
-       KZ !== gZ && (NZ.clear(), gZ = KZ);
-       const vZ = (0, sZ.i)(ZZ, {}),
-         uZ = "string" === typeof vZ.opts ? vZ.opts : null,
-         qZ = "string" === typeof vZ.top ? vZ.top : null,
-         zZ = JSON.stringify(null !== (GZ = vZ.around) && void 0 !== GZ ? GZ : null),
-         hZ = function(ZZ) {
-           var fZ;
-           const QZ = null === (fZ = (0, sZ.i)(ZZ, null)) || void 0 === fZ ? void 0 : fZ.leaderboard;
-           return "string" === typeof QZ ? QZ : ""
-         }(uZ),
-         oZ = null !== (CZ = yZ.get(hZ)) && void 0 !== CZ ? CZ : rZ;
-       let nZ = IZ.get(oZ);
- ... (16 more removed lines; see GitHub link above)
+     function wh(hh) {
+       return (0, Rh.c)("profileEffect_candyCanes2026" === hh && (0, Oh.i)() ? `${hh} from pictures` : hh)
```

#### 7. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L73-L75` → after: `L35-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L35-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L35-L40) · [Before (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L73-L75)

```diff
-     function vZ() {
-       const ZZ = IZ;
-       return IZ = new Map, ZZ
+     function lh(hh) {
+       return {
+         index: hh,
+         look: wh(Kh[hh][0]),
+         asTile: !1
+       }
```

#### 8. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L88-L105` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L44) · [Before (L88-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L88-L105)

```diff
-       return GZ ??= QZ.e(305).then((() => QZ(42071))).then((ZZ => {
-         let {
-           ITEM_SPRITES: fZ,
-           ITEM_SPRITES_WITHOUT_FILE: QZ,
-           ITEM_FILES_WITHOUT_SPRITE: GZ
-         } = ZZ;
-         sZ = function(ZZ, fZ, QZ) {
-           const sZ = new Set,
-             GZ = (0, aZ.z)(fZ);
-           let pZ = 0;
-           for (const [aZ, yZ] of ZZ.entries()) aZ === GZ[pZ] ? pZ++ : sZ.add(yZ);
-           if ("" !== QZ)
-             for (const yZ of QZ.split(aZ.t)) sZ.add(yZ);
-           return sZ
-         }(fZ.split(aZ.t), QZ, GZ)
-       }), (ZZ => {
- ... (2 more removed lines; see GitHub link above)
+       return null === Zh.gameBridge.untilState("players") ? Zh.gameBridge.latest("players") : null
```

#### 9. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L109-L137` → after: `L48-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L48-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L48-L57) · [Before (L109-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L109-L137)

```diff
-       var fZ, QZ;
-       return null !== (fZ = null === (QZ = sZ) || void 0 === QZ ? void 0 : QZ.has(ZZ)) && void 0 !== fZ && fZ
-     }
-   },
-   8271: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => uZ,
-       d: () => vZ,
-       h: () => CZ,
-       i: () => gZ,
-       m: () => IZ
-     });
-     var aZ = QZ(3988),
-       sZ = QZ(167);
-     const GZ = 1024,
-       pZ = 1536,
- ... (13 more removed lines; see GitHub link above)
+       let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ch();
+       if ("all" === hh || Zh.gameBridge.latest("connectedGame").replay) return Kh.map((hh => {
+         let [bh] = hh;
+         return bh
+       }));
+       if (null === bh) return [];
+       const Bh = new Set;
+       for (const kh of bh.ids) {
+         var xh, Vh;
+         Bh.add(null === (xh = bh.byId[kh]) || void 0 === xh || null === (Vh = xh.cosmetics) || void 0 === Vh ? void 0 : Vh.profileEffect)
```

#### 10. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L142-L154` → after: `L66-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L66-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L66-L77) · [Before (L142-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L142-L154)

```diff
-       return gZ(ZZ, null, "a leaderboard's rows")
-     }
- 
-     function CZ(ZZ, fZ) {
-       var QZ, aZ;
-       return null !== fZ && void 0 !== fZ ? fZ : {
-         status: null !== (QZ = ZZ.status) && void 0 !== QZ ? QZ : "loading",
-         entries: null !== (aZ = ZZ.entries) && void 0 !== aZ ? aZ : []
-       }
-     }
- 
-     function KZ(ZZ, fZ) {
-       return "number" === typeof ZZ && Number.isFinite(ZZ) && ZZ > 0 ? ZZ : fZ
+       var bh;
+       const Bh = Ch(),
+         xh = ih(hh, Bh).filter((hh => !(0, Rh.o)(wh(hh)))),
+         Vh = null === Bh ? void 0 : function(hh) {
+           var bh, Bh, xh;
+           return null === hh.localId ? void 0 : null !== (bh = null === (Bh = hh.byId[hh.localId]) || void 0 === Bh || null === (xh = Bh.cosmetics) || void 0 === xh ? void 0 : xh.profileEffect) && void 0 !== bh ? bh : void 0
+         }(Bh),
+         kh = null !== (bh = xh.find((hh => hh === Vh))) && void 0 !== bh ? bh : xh[0];
+       return void 0 === kh ? void 0 : Kh.findIndex((hh => {
+         let [bh] = hh;
+         return bh === kh
+       }))
```

#### 11. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L157-L170` → after: `L80-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L80-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L80-L90) · [Before (L157-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L157-L170)

```diff
-     function vZ(ZZ, fZ) {
-       const QZ = KZ(ZZ.size, 1);
-       let aZ = KZ(ZZ.width, KZ(2.5 * QZ, 2.5)),
-         sZ = KZ(ZZ.height, KZ(3.75 * QZ, 3.75));
-       Number.isFinite(GZ * sZ / aZ) && Number.isFinite(pZ * aZ / sZ) || (aZ = 2.5, sZ = 3.75);
-       const yZ = sZ / aZ,
-         rZ = Math.max(1, Math.min(GZ, fZ / yZ));
-       return {
-         width: aZ,
-         height: sZ,
-         layoutWidth: Math.max(GZ, pZ / yZ),
-         layoutHeight: Math.max(pZ, GZ * yZ),
-         pixelWidth: Math.round(rZ),
-         pixelHeight: Math.round(Math.max(1, Math.min(fZ, rZ * yZ)))
+     function Qh() {
+       for (const [hh, [bh]] of Kh.entries()) {
+         const Bh = (0, Rh.c)(bh),
+           xh = (0, Rh.o)(Bh) || (0, Rh.o)((0, Rh.j)(bh)),
+           Vh = lh(hh);
+         if (Vh.look === Bh ? !xh : !(0, Rh.o)(Vh.look)) return Vh;
+         if (!xh) return {
+           index: hh,
+           look: Bh,
+           asTile: !0
+         }
```

#### 12. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L174-L243` → after: `L94-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L94-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L94-L121) · [Before (L174-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L174-L243)

```diff
-     function uZ(ZZ, fZ, QZ, pZ, gZ, IZ) {
-       ZZ.setTransform(1, 0, 0, 1, 0, 0), ZZ.fillStyle = sZ.t.defaultNameTagBackground, ZZ.fillRect(0, 0, fZ, QZ), ZZ.scale(fZ / pZ.layoutWidth, QZ / pZ.layoutHeight), ZZ.translate((pZ.layoutWidth - GZ) / 2, 0),
-         function(ZZ, fZ, QZ, GZ) {
-           var pZ, gZ, IZ, CZ;
-           const {
-             top: KZ,
-             around: vZ,
-             showPlayerText: uZ,
-             localPlayerDbId: hZ
-           } = QZ, {
-             whiteUiText: oZ,
-             grayUiText: nZ,
-             yellowUiText: JZ
-           } = sZ.t;
-           ZZ.textBaseline = "middle";
-           const cZ = function(fZ, QZ, aZ, sZ, GZ, pZ) {
- ... (54 more removed lines; see GitHub link above)
+     function Lh() {
+       const [hh, bh] = (0, xh.useState)(null), Bh = (0, xh.useRef)((() => {})), Vh = (0, vh.l)("chat effect", (hh => {
+         const xh = "all" === (0, nh.i)("chatWarm") ? "all" : "present",
+           Vh = (0, vh.i)(Object.values(Oh.d), mh, {
+             lowPriority: !0
+           });
+         let kh = "drew",
+           Zh = null,
+           Hh = !1,
+           fh = !1,
+           Xh = !1,
+           wh = !1,
+           Ch = !1;
+         const Lh = () => {
+             var hh;
+             if (wh) return;
+ ... (12 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L245-L273` → after: `L123-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L123-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L123-L167) · [Before (L245-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L245-L273)

```diff
-           if (LZ)
-             for (const [aZ, sZ] of SZ.entries()) lZ(sZ, iZ[aZ], 208 + (aZ + .5) * TZ, aZ % 2 === 0);
-           else {
-             const ZZ = "error" === KZ.status,
-               fZ = ZZ ? "Couldn't load leaderboard" : "ready" === KZ.status ? "No scores yet" : "Loading leaderboard\u2026",
-               QZ = ZZ ? "Trying again shortly" : "ready" === KZ.status ? "Be the first on the board!" : "Fetching the top players",
-               aZ = (208 + RZ) / 2;
-             cZ(fZ, 512, aZ - 28, 40, ZZ ? sZ.t.redUiText : oZ, 960, "center"), cZ(QZ, 512, aZ + 27, 30, nZ, 960, "center")
-           }
-           const xZ = RZ + NZ * TZ / 2;
-           if (null === UZ) bZ(xZ);
-           else {
-             const fZ = null === XZ ? 0 : XZ.tied - 1,
-               QZ = `YOUR RANK #${rZ.format(UZ)}${null===XZ?"":` of ${rZ.format(XZ.total)}`}`;
-             ZZ.font = "bold 36px 'Jetbrains Mono', monospace";
-             const aZ = Math.max(20, Math.min(36, Math.floor(34560 / ZZ.measureText(QZ).width)));
- ... (13 more removed lines; see GitHub link above)
+             const bh = function() {
+               const hh = (0, Th.y)(oh.d.get("menuStack"));
+               return hh === Wh.o.CUSTOMISATION || hh === Wh.o.COSMETIC_SHOP || hh === Wh.o.SEASON_PASS
+             }() ? Qh() : void 0;
+             return void 0 === bh ? void 0 : {
+               line: bh,
+               why: "menu"
+             }
+           },
+           Ih = () => {
+             void 0 !== dh() ? (Xh = !0, hh.whenIdle((Bh => {
+               const xh = dh();
+               if (void 0 === xh) return Bh(), void ph();
+               const {
+                 line: Vh,
+                 why: kh
+ ... (29 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L276-L283` → after: `L170-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L170-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L170-L194) · [Before (L276-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L276-L283)

```diff
-     function zZ(ZZ, fZ) {
-       const QZ = [];
-       let aZ = !1;
-       return ZZ.forEach(((sZ, GZ) => {
-         if (null !== fZ && sZ.value === fZ.value) return void QZ.push(fZ.rank);
-         const pZ = GZ > 0 && sZ.value === ZZ[GZ - 1].value;
-         pZ || (aZ = 0 === GZ && 1 !== sZ.rank), QZ.push(pZ && !aZ ? QZ[GZ - 1] : sZ.rank)
-       })), QZ
+     function ph(hh) {
+       let {
+         index: bh,
+         asTile: Bh
+       } = hh;
+       const xh = Kh[bh];
+       if (void 0 === xh) return null;
+       const [, kh] = xh;
+       return (0, Vh.createPortal)((0, Xh.jsx)("div", {
+         className: "ChatMessages ChatEffectPrewarm",
+         "aria-hidden": !0,
+         children: (0, Xh.jsxs)("div", {
+           className: "MessageWrapper ChatMsgSelectWrapper Still",
+           children: [(0, Xh.jsx)(kh, {
+             className: Bh ? void 0 : "ChatMessageBackground",
+             simple: !0
+ ... (9 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L286` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L197) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L286)

```diff
-   42150: (ZZ, fZ, QZ) => {
+   42840: (hh, bh, Bh) => {
```

#### 16. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L288-L289` → after: `L199-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L199-L200) · [Before (L288-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L288-L289)

```diff
-       e: () => cZ,
-       f: () => LZ,
+       c: () => fh,
+       g: () => Kh,
```

#### 17. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L291` → after: `L202-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L202-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L202-L205) · [Before (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L291)

```diff
-       j: () => MZ
+       l: () => wh,
+       m: () => Wh,
+       o: () => mh,
+       p: () => Xh
```

#### 18. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L293-L330` → after: `L207-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L207-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L207-L215) · [Before (L293-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L293-L330)

```diff
-     var aZ = QZ(42155),
-       sZ = QZ(11254),
-       GZ = QZ(11350),
-       pZ = QZ(42160),
-       yZ = QZ(42165),
-       rZ = QZ(42171),
-       NZ = QZ(11680),
-       gZ = QZ(11813),
-       IZ = QZ(42178),
-       CZ = QZ(12048),
-       KZ = QZ(11091),
-       vZ = QZ(12317),
-       uZ = QZ(42183),
-       qZ = QZ(42186),
-       zZ = QZ(12345),
-       hZ = QZ(42195),
- ... (22 more removed lines; see GitHub link above)
+     var xh = Bh(39752),
+       Vh = Bh(4905),
+       kh = Bh(4907),
+       Oh = Bh(13446),
+       vh = Bh(1910),
+       Zh = Bh(7166),
+       Rh = Bh(52),
+       nh = Bh(66),
+       oh = Bh(1364);
```

#### 19. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L332-L347` → after: `L217-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L217-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L217-L220) · [Before (L332-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L332-L347)

```diff
-     function bZ(ZZ) {
-       return `team-${ZZ.iconName}`
-     }
-     const AZ = new Map;
-     for (const [XZ, dZ] of Object.entries(JZ)) {
-       const ZZ = bZ(dZ),
-         fZ = nZ.t[XZ];
-       fZ && AZ.set(fZ.toLowerCase(), {
-         icon: ZZ,
-         mainRGB: "transparent",
-         chatTag: [],
-         nameTag: {
-           iconRGB: "white",
-           iconShadowRGB: "black"
-         },
-         visible: !0
+     function Wh() {
+       var hh;
+       return (0, vh.i)(Vh.g, (0, Vh.F)()), (0, oh.jsx)(oh.Fragment, {
+         children: null === (hh = (0, Vh.F)()) || void 0 === hh ? void 0 : hh.content
```

#### 20. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L362` → after: `L226-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L226-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L226-L238) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L362)

```diff
-       return "string" === typeof ZZ && WZ && null !== (fZ = AZ.get(ZZ.toLowerCase())) && void 0 !== fZ ? fZ : null
+       let {
+         show: Bh
+       } = hh;
+       (0, vh.i)(Vh.g, (0, Vh.F)());
+       const Zh = null === (bh = (0, Vh.F)()) || void 0 === bh ? void 0 : bh.menu;
+       return (0, Rh.useEffect)((() => {
+         var hh;
+         Bh || (null === Zh || void 0 === Zh || null === (hh = Zh.onClose) || void 0 === hh || hh.call(Zh), (0, kh.k)())
+       }), [Bh, Zh]), (0, Rh.useEffect)((() => Bh ? (0, Oh.h)(kh.r, kh.c) : void 0), [Bh]), (0, oh.jsx)(xh.b, {
+         showing: Bh,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === Zh || void 0 === Zh ? void 0 : Zh.content
+       })
```

#### 21. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L366-L368` → after: `L243-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L243-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L243-L244) · [Before (L366-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L366-L368)

```diff
-       return SZ.add(ZZ), () => {
-         SZ.delete(ZZ)
-       }
+       let bh = Hh.get(hh);
+       return bh || (bh = new Zh.c, Hh.set(hh, bh)), bh
```

#### 22. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L385-L390` → after: `L248-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L248-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L248-L258) · [Before (L385-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L385-L390)

```diff
-       const [fZ, QZ, , , aZ] = ZZ.icon;
-       return {
-         width: fZ,
-         height: QZ,
-         path: "string" === typeof aZ ? aZ : aZ.join(" ")
-       }
+       let {
+         placement: bh = "bottom"
+       } = hh;
+       const Bh = (0, Rh.useRef)(null);
+       return (0, Rh.useLayoutEffect)((() => th(bh).claim(Bh.current)), [bh]), (0, oh.jsx)("div", {
+         ref: Bh,
+         id: `clientGameHud-${bh}`,
+         style: {
+           display: "contents"
+         }
+       })
```

#### 23. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L397-L398` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L262) · [Before (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L397-L398)

```diff
-       var fZ;
-       return null !== (fZ = rZ.get(ZZ)) && void 0 !== fZ ? fZ : null
+       return (0, Zh.g)(th(hh))
```

#### 24. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L402-L403` → after: `L265-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L265-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L265-L271) · [Before (L402-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L402-L403)

```diff
-     function IZ(ZZ, fZ) {
-       return gZ.has(ZZ) && !fZ(ZZ)
+     function Kh(hh) {
+       let {
+         children: bh,
+         placement: Bh = "bottom"
+       } = hh;
+       const xh = Xh(Bh);
+       return xh ? (0, nh.createPortal)(bh, xh) : null
```

#### 25. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L407-L412` → after: `L276-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L276-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L276-L285) · [Before (L407-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L407-L412)

```diff
-       return void 0 !== (0, pZ.i)("brands") && void 0 !== (0, pZ.i)("solid")
-     }
- 
-     function KZ(ZZ) {
-       const fZ = (0, pZ.h)(ZZ, (0, pZ.k)(ZZ));
-       return fZ ? yZ(fZ) : null
+       const hh = (0, Zh.g)(mh);
+       return (0, oh.jsx)("div", {
+         className: "ClientGameTopCentre",
+         style: null === hh ? void 0 : {
+           "--top-hud-floor": `${hh}px`
+         },
+         children: (0, oh.jsx)(fh, {
+           placement: "topCentre"
+         })
+       })
```

#### 26. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L415` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L288) · [Before (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L415)

```diff
-   42208: (ZZ, fZ, QZ) => {
+   42753: (hh, bh, Bh) => {
```

#### 27. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L417-L418` → after: `L290-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L290-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L290-L292) · [Before (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L417-L418)

```diff
-       d: () => gZ,
-       f: () => rZ,
+       b: () => dh,
+       c: () => Qh,
+       e: () => Lh,
```

#### 28. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L420` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L294) · [Before (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L420)

```diff
-       m: () => NZ
+       k: () => Yh
```

#### 29. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L422-L425` → after: `L296-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L296-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L296-L315) · [Before (L422-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L422-L425)

```diff
-     var aZ = QZ(2648);
-     let sZ = null,
-       GZ = 0;
-     const pZ = new Set;
+     var xh = Bh(52),
+       Vh = Bh(1326),
+       kh = Bh.n(Vh),
+       Oh = Bh(5606),
+       vh = Bh(429),
+       Zh = Bh(4869),
+       Rh = Bh(6946),
+       nh = Bh(23),
+       oh = Bh(2678),
+       Wh = Bh(34),
+       Th = Bh(2706),
+       Hh = Bh(19),
+       th = Bh(2607),
+       fh = Bh(1851),
+       Xh = Bh(13600),
+       Kh = Bh(2625),
+ ... (4 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L428` → after: `L318-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L318-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L318-L346) · [Before (L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L428)

```diff
-       return sZ
+       const {
+         loadingOverlayVisible: hh,
+         menuStack: bh
+       } = (0, Hh.m)(["loadingOverlayVisible", "menuStack"]), Bh = (0, Rh.d)();
+       return hh || bh.length > 0 || Bh
+     }
+ 
+     function Yh(hh, bh, Bh) {
+       const Vh = (0, xh.useRef)(Bh);
+       Vh.current = Bh;
+       const kh = (0, xh.useRef)({
+         card: hh,
+         ms: 0
+       });
+       (0, xh.useEffect)((() => {
+         if (bh || null === hh) return;
+ ... (13 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L432` → after: `L396-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L396-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L396-L421) · [Before (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L432)

```diff
-       return GZ
+       const hh = (0, fh.w)();
+       return (0, lh.jsxs)("div", {
+         className: "KeyControlDiv",
+         children: [(0, lh.jsx)("div", {
+           className: "KeyHeader",
+           children: "Move"
+         }), hh && (0, lh.jsx)(th.e, {
+           noaAction: "forward"
+         }), !hh && (0, lh.jsxs)(lh.Fragment, {
+           children: [(0, lh.jsx)("div", {
+             className: "WasdKeysTopRow",
+             children: (0, lh.jsx)(th.e, {
+               noaAction: "forward"
+             })
+           }), (0, lh.jsxs)("div", {
+             className: "WasdKeysBottomRow",
+ ... (10 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L436-L437` → after: `L425-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L425-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L425-L464) · [Before (L436-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L436-L437)

```diff
-       sZ = ZZ, GZ++, (0, aZ.d)();
-       for (const fZ of pZ) fZ()
+       let {
+         covered: bh
+       } = hh;
+       const {
+         t: Bh
+       } = (0, mh.D)(), xh = (0, Zh.h)("useInventory");
+       return (0, lh.jsxs)("div", {
+         className: kh()("ControlsTutorialDiv", {
+           Covered: bh
+         }),
+         children: [(0, lh.jsx)(dh, {
+           header: Bh("controller:tutorialMine"),
+           noaAction: "primary-fire"
+         }), (0, lh.jsx)(dh, {
+           header: Bh("controller:tutorialPlace"),
+           noaAction: "alt-fire"
+ ... (24 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L441` → after: `L468-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L468-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L468-L511) · [Before (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L441)

```diff
-       pZ.add(ZZ)
+       let {
+         showingMovementControls: bh
+       } = hh;
+       const {
+         isTouchScreen: Bh
+       } = (0, Hh.m)(["isTouchScreen"]), Vh = (0, fh.w)(), kh = (0, Kh.e)("OpenShop"), [Oh, vh] = (0, xh.useState)(!1), Rh = `SeenShopControls|${(0,Th.j)("connectedGame",(hh=>hh.gameNameWithVariation))}`, th = () => (!(0, fh.i)() || null !== (0, Xh.e)("OpenShop")) && !Wh.e.getItem … [truncated]
+         vh(!1)
+       }), 7e3));
+       (0, xh.useEffect)((() => {
+         let hh;
+         const bh = nh.i.subscribe("showShopTutorial", (() => {
+           th() && (hh = mh())
+         }));
+         return () => {
+           clearTimeout(hh), nh.i.unsubscribe(bh)
+         }
+ ... (28 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L444` → after: `L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L514) · [Before (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L444)

```diff
-   42237: (ZZ, fZ, QZ) => {
+   42744: (hh, bh, Bh) => {
```

#### 35. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L446-L447` → after: `L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L516) · [Before (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L446-L447)

```diff
-       d: () => pZ,
-       f: () => yZ
+       b: () => DK
```

#### 36. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L449-L451` → after: `L518-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L518-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L518-L527) · [Before (L449-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L449-L451)

```diff
-     var aZ = QZ(42244);
-     let sZ = null,
-       GZ = null;
+     Bh(42740);
+     var xh = Bh(2533),
+       Vh = Bh(1950),
+       kh = Bh(52),
+       Oh = Bh(1326),
+       vh = Bh.n(Oh),
+       Zh = Bh(42746),
+       Rh = Bh(1910),
+       nh = Bh(2601),
+       oh = Bh(1364);
```

#### 37. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L454-L456` → after: `L530-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L530-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L530-L565) · [Before (L454-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L454-L456)

```diff
-       return sZ ??= QZ.e(86).then((() => QZ(45146))).catch((ZZ => {
-         throw sZ = null, ZZ
-       })), sZ
+       const hh = 2e3,
+         [bh, Bh] = (0, kh.useState)(null),
+         [xh, Vh] = (0, kh.useState)(null),
+         Oh = (0, kh.useRef)(null);
+       (0, Rh.h)("showBottomMessage", (bh => {
+         let {
+           message: Bh,
+           timeoutLength: xh = hh,
+           type: kh,
+           raised: vh
+         } = bh;
+         Vh({
+           message: Bh,
+           type: kh,
+           raised: vh
+         }), clearTimeout(Oh.current), Oh.current = setTimeout((() => {
+ ... (20 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L460-L502` → after: `L573-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L573-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L573-L586) · [Before (L460-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L460-L502)

```diff
-       return GZ ??= Promise.all([pZ(), (0, aZ.h)()]).then((ZZ => {
-         let [fZ] = ZZ;
-         return fZ
-       }), (ZZ => {
-         throw GZ = null, ZZ
-       })), GZ
-     }
-   },
-   42205: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => ff,
-       e: () => rf,
-       i: () => xZ,
-       l: () => jZ,
-       o: () => sf,
-       p: () => BZ,
- ... (27 more removed lines; see GitHub link above)
+       let hh;
+       const bh = () => {
+           clearTimeout(hh), hh = setTimeout((() => {
+             Hh.gameBridge.latest("connectedGame").replay || (Th.i.OW("kickedForAfk"), Hh.gameBridge.send("leaveGame", {
+               reloadPath: "/"
+             }), (0, th.navigatePreserveSearch)("/"))
+           }), 3e5)
+         },
+         Bh = () => {
+           clearTimeout(hh)
+         };
+       return window.addEventListener("focus", Bh), window.addEventListener("blur", bh), () => {
+         window.removeEventListener("blur", bh), window.removeEventListener("focus", Bh), clearTimeout(hh)
+       }
```

#### 39. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L504-L508` → after: `L588-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L588-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L588-L593) · [Before (L504-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L504-L508)

```diff
-     const nZ = {
-         latin: oZ(zZ),
-         rest: oZ(hZ)
-       },
-       JZ = new RegExp(`[${nZ.rest.map((ZZ=>{let[fZ,QZ]=ZZ;return`\\u{${fZ.toString(16)}}-\\u{${QZ.toString(16)}}`})).join("")}]`, "u");
+     var Kh = Bh(42753),
+       mh = Bh(19),
+       wh = Bh(4869),
+       lh = Bh(34),
+       Ch = Bh(1467);
+     const ih = "SeenSurvivalTouchArm";
```

#### 40. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L510-L513` → after: `L595-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L595-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L595-L605) · [Before (L510-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L510-L513)

```diff
-     function cZ(ZZ) {
-       return fZ => {
-         console.warn(`[bloxd-wasm-client] the text font's ${ZZ} file did not load`, fZ)
-       }
+     function Yh() {
+       return (0, oh.jsx)("svg", {
+         className: "TouchHand",
+         viewBox: "0 0 64 64",
+         "aria-hidden": !0,
+         children: (0, oh.jsx)("path", {
+           d: "M24 6c3 0 5 2 5 5v17l2-1c0-3 2-5 5-5s5 2 5 5l2-1c1-2 3-3 5-3 3 0 5 2 5 5l1 0c3 0 5 2 5 5v9c0 11-8 20-19 20h-4c-7 0-12-3-16-9L8 39c-2-3-1-6 2-7 2-1 5 0 6 2l3 4V11c0-3 2-5 5-5z",
+           strokeWidth: "3",
+           strokeLinejoin: "round"
+         })
+       })
```

#### 41. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L515-L555` → after: `L607-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L607-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L607-L650) · [Before (L515-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L515-L555)

```diff
-     const bZ = ["latin", "rest"];
-     const AZ = new Set,
-       WZ = new Set;
-     let SZ = !1;
-     var LZ = QZ(42237),
-       eZ = QZ(12758),
-       MZ = QZ(12136),
-       XZ = QZ(12332),
-       dZ = QZ(12458),
-       EZ = QZ(12596),
-       tZ = QZ(12607),
-       iZ = QZ(12630),
-       HZ = QZ(42136);
-     const PZ = {
-         youtube: eZ.h,
-         "person-military-pointing": MZ.f,
- ... (25 more removed lines; see GitHub link above)
+     const Qh = (0, kh.memo)((function() {
+       const {
+         t: hh
+       } = (0, Ch.D)(), bh = (0, Kh.i)(), [Bh, xh] = (0, kh.useState)((() => !lh.e.getItem(ih))), Vh = (0, kh.useRef)(0);
+       if ((0, kh.useEffect)((() => {
+           if (!Bh || bh) return;
+           lh.e.setItem(ih, !0);
+           const hh = performance.now(),
+             kh = setTimeout((() => {
+               xh(!1)
+             }), 9e3 - Vh.current);
+           return () => {
+             clearTimeout(kh), Vh.current += performance.now() - hh
+           }
+         }), [Bh, bh]), !Bh) return null;
+       const Oh = [
+ ... (28 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L558` → after: `L653-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L653-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L653-L655) · [Before (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L558)

```diff
-       return TZ
+       var hh;
+       const bh = null === (hh = document.querySelector(".JoystickZone")) || void 0 === hh ? void 0 : hh.getBoundingClientRect();
+       return bh && bh.width > 0 ? bh : new DOMRect(0, .4 * window.innerHeight, .45 * window.innerWidth, .6 * window.innerHeight)
```

#### 43. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L560` → after: `L657-L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L657-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L657-L781) · [Before (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L560)

```diff
-     const lZ = new Set;
+     const Jh = (0, kh.memo)((function() {
+         const {
+           t: hh
+         } = (0, Ch.D)(), bh = (0, Kh.i)();
+         (0, Lh.b)();
+         const [Bh, xh] = (0, kh.useState)((() => lh.e.getItem(ih) ? null : "move")), Vh = (0, kh.useRef)({
+           step: Bh,
+           covered: bh
+         });
+         Vh.current = {
+           step: Bh,
+           covered: bh
+         };
+         const Oh = null !== Bh;
+         (0, kh.useEffect)((() => {
+           if (Oh) return (0, dh.e)()
+ ... (109 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L563-L565` → after: `L784-L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L784-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L784-L822) · [Before (L563-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L563-L565)

```diff
-       return lZ.add(ZZ), () => {
-         lZ.delete(ZZ)
-       }
+       let {
+         goals: bh
+       } = hh;
+       const {
+         t: Bh
+       } = (0, Ch.D)(), {
+         steps: xh,
+         current: Vh
+       } = bh, kh = xh.filter((hh => hh.done)).length, Oh = xh[Vh];
+       return (0, oh.jsxs)("div", {
+         className: vh()("StarterGoalsCard", {
+           AllDone: void 0 === Oh
+         }),
+         children: [(0, oh.jsxs)("div", {
+           className: "StarterGoalsHeader",
+           children: [(0, oh.jsx)("span", {
+ ... (23 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L567-L577` → after: `L824-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L824-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L824-L826) · [Before (L567-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L567-L577)

```diff
- 
-     function wZ() {
-       TZ++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (AZ.clear(), WZ.clear(), SZ = !1, RZ = "all") : "none" === RZ && (RZ = "notBoards");
-       for (const ZZ of lZ) ZZ()
-     }(0, CZ.j)((() => {
-       wZ(!1)
-     })), (0, rZ.o)((() => {
-       (function() {
-         const ZZ = kZ;
-         return kZ = !1, ZZ
-       })() && wZ(!1)
+     var gh = Bh(1835);
+     const Fh = (0, kh.memo)((function() {
+       return (0, Lh.b)(), (0, oh.jsx)(sh, {})
```

#### 46. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L579` → after: `L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L828) · [Before (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L579)

```diff
-     const jZ = new class {
+     class sh extends kh.Component {
```

#### 47. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L581-L601` → after: `L830-L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L830-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L830-L833) · [Before (L581-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L581-L601)

```diff
-         this.loaded = ZZ, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
-       }
-       load() {
-         if (null === this.latin) {
-           this.latin = new FontFace(qZ, `url(${(0,uZ.g)()}) format("woff2")`, {
-             unicodeRange: zZ
-           }).load().then((ZZ => {
-             document.fonts.add(ZZ), this.land("latin")
-           }), cZ("Latin"));
-           const ZZ = new FontFace(qZ, `url(${(0,uZ.h)()}) format("woff2")`, {
-             unicodeRange: hZ,
-             display: "swap"
-           });
-           document.fonts.add(ZZ), ZZ.loaded.then((() => {
-             this.land("rest")
-           }), cZ("rest")), this.rest = ZZ, this.restWanted && ZZ.load()
- ... (5 more removed lines; see GitHub link above)
+         super(hh), this.showQueue = [], this.slideDuration = 1, this.state = {
+           showQueue: [],
+           currState: null
+         }, this.currMessage = null, this.justShowed = !1
```

#### 48. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L603-L604` → after: `L835-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L835-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L835-L840) · [Before (L603-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L603-L604)

```diff
-       drawsWithout(ZZ, fZ) {
-         return !this.landed.has(ZZ) && ("latin" === ZZ || JZ.test(fZ) || fZ.includes("\\u"))
+       componentDidMount() {
+         this.sub = Th.i.subscribe("TopRightHelper", (hh => {
+           this.showQueue.push(hh), this.setState({
+             showQueue: this.showQueue
+           })
+         }))
```

#### 49. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L606-L608` → after: `L842-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L842-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L842-L843) · [Before (L606-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L606-L608)

```diff
-       loadRest() {
-         var ZZ;
-         this.restWanted || (this.restWanted = !0, null === (ZZ = this.rest) || void 0 === ZZ || ZZ.load())
+       componentWillUnmount() {
+         Th.i.unsubscribe(this.sub), clearTimeout(this.slideOutTimeout), clearTimeout(this.hidingMessageTimeout)
```

#### 50. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L610-L613` → after: `L845-L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L845-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L845-L857) · [Before (L610-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L610-L613)

```diff
-       async untilLoadedFor(ZZ) {
-         await this.load(), this.loadFor(ZZ), await document.fonts.load(`16px '${qZ}'`, ZZ).catch((fZ => {
-           console.warn("[bloxd-wasm-client] the text font did not load for", ZZ, fZ)
-         }))
+       componentDidUpdate(hh, bh) {
+         this.justShowed && (this.justShowed = !1, this.setState({
+           currState: "slideIn"
+         }), this.slideOutTimeout = setTimeout((() => {
+           this.setState({
+             currState: "slideOut"
+           })
+         }), 1e3 * ((this.currMessage.duration || 8) - 1)), this.hidingMessageTimeout = setTimeout((() => {
+           this.showQueue.shift(), this.currMessage = null, this.setState({
+             showQueue: this.showQueue,
+             currState: null
+           })
+         }), 1e3 * (this.currMessage.duration || 8)))
```

#### 51. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L615-L616` → after: `L859-L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L859-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L859-L897) · [Before (L615-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L615-L616)

```diff
-       loadFor(ZZ) {
-         !this.restWanted && JZ.test(ZZ) && this.loadRest()
+       render() {
+         let hh, bh, Bh, xh, Vh, kh = !0;
+         if (this.state.showQueue.length > 0 && null === this.state.currState ? (this.currMessage = this.state.showQueue[0], this.justShowed = !0, hh = "slideIn") : "slideOut" === this.state.currState ? hh = "slideOut" : null === this.currMessage && (kh = !1), this.currMessage) {
+           const kh = this.currMessage.color || "rgb(102, 102, 102)";
+           bh = {
+             width: this.currMessage.width || "250px",
+             height: this.currMessage.height || "70px",
+             animation: "1s " + ("slideOut" === hh ? "HelperSlideKeyFrameReverse" : "HelperSlideKeyFrame")
+           }, Bh = {
+             backgroundColor: kh
+           }, xh = {
+             animation: "2s " + ("slideOut" === hh ? "CloseNotification" : "ExpandNotification")
+           }, Vh = {
+             fontSize: this.currMessage.fontSize || "16px",
+             animation: "2s " + ("slideOut" === hh ? "textDisappear" : "textAppear")
+           }
+ ... (23 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L629-L639` → after: `L933-L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L933-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L933-L950) · [Before (L629-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L629-L639)

```diff
-       if (ZZ === FZ) return;
-       const fZ = FZ;
-       FZ = ZZ,
-         function(ZZ) {
-           if (SZ) return !0;
-           const fZ = ZZ.flatMap((ZZ => null === ZZ ? [] : [(0, vZ.hc)(ZZ)]));
-           for (const QZ of WZ)
-             for (const ZZ of fZ)
-               if (QZ.includes(ZZ)) return !0;
-           return !1
-         }([fZ, ZZ]) && wZ()
+       let {
+         idx: bh,
+         draggedInfo: Bh,
+         specialItemInfo: xh,
+         craftFlyHoldbackInfo: Vh,
+         ...kh
+       } = hh;
+       const Oh = bh === rh ? xh : null;
+       return (0, oh.jsx)(bb, {
+         idx: bh,
+         draggedHeld: Mh(Bh, bh),
+         specialHeld: Mh(xh, bh),
+         craftHeld: Mh(Vh, bh),
+         specialName: null === Oh || void 0 === Oh ? void 0 : Oh.name,
+         specialAmount: null === Oh || void 0 === Oh ? void 0 : Oh.amount,
+         specialAttributes: null === Oh || void 0 === Oh ? void 0 : Oh.attributes,
+ ... (2 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L643-L644` → after: `L1031-L1134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1031-L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1031-L1134) · [Before (L643-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L643-L644)

```diff
-       if ("none" === RZ || null === ZZ) return;
-       ZZ(DZ, "all" === RZ ? 0 : YZ, new Uint8Array(0)) && (RZ = "none")
+       var bh, Bh, xh, Vh;
+       let {
+         slotIdx: Oh
+       } = hh;
+       const Zh = (0, Ph.j)("hotbar", (hh => {
+           var bh;
+           return null !== (bh = hh.items[Oh]) && void 0 !== bh ? bh : null
+         })),
+         Wh = (0, Ph.j)("hotbar", (hh => hh.ammo)),
+         Th = (0, wh.e)("maxAuraLevel"),
+         Hh = (0, jh.d)(),
+         th = (0, qh.c)(),
+         fh = (0, kh.useMemo)((() => {
+           if (Zh) {
+             var hh, bh, Bh, xh;
+             const vh = Zh.displayName,
+ ... (88 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L646-L647` → after: `L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1136) · [Before (L646-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L646-L647)

```diff
-     const Qf = new Map,
-       af = new Map;
+     let kb = 0;
```

#### 55. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L650-L654` → after: `L1139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1139) · [Before (L650-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L650-L654)

```diff
-       af.clear();
-       for (const [ZZ, {
-           image: fZ
-         }] of Qf) null !== fZ && af.set(ZZ, fZ);
-       Qf.clear(), wZ(!1)
+       return kb += 1, kb
```

#### 56. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L657-L693` → after: `L1142-L1148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1142-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1142-L1148) · [Before (L657-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L657-L693)

```diff
-     function Gf(ZZ, fZ, QZ) {
-       var aZ;
-       const sZ = QZ ? `${ZZ}#${QZ.join(",")}` : ZZ,
-         GZ = Qf.get(sZ);
-       if (GZ) return GZ.image;
-       const pZ = {
-         image: null !== (aZ = af.get(sZ)) && void 0 !== aZ ? aZ : null
-       };
-       return Qf.set(sZ, pZ), fZ().then((async ZZ => {
-         if (null === ZZ) return null;
-         const fZ = new Image;
-         fZ.crossOrigin = "anonymous", fZ.src = ZZ, await fZ.decode();
-         const aZ = await createImageBitmap(fZ);
-         if (!QZ) return aZ;
-         try {
-           return function(ZZ, fZ) {
- ... (21 more removed lines; see GitHub link above)
+     function vb(hh, bh) {
+       let Bh = 0;
+       for (const xh of hh) "ingredient" !== xh.kind && xh.LZ === bh && (Bh += xh.amount);
+       return Bh > 0 ? {
+         idx: bh,
+         amount: Bh
+       } : null
```

#### 57. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L697-L758` → after: `L1152-L1199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1152-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1152-L1199) · [Before (L697-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L697-L758)

```diff
-       return pf.has(ZZ) ? Gf(`icon:${ZZ}`, (async () => {
-         var fZ, QZ;
-         return null !== (fZ = null === (QZ = (0, KZ.i)()) || void 0 === QZ ? void 0 : QZ.textureUrl(ZZ)) && void 0 !== fZ ? fZ : (await (0, LZ.d)()).ingameIconUrl(ZZ)
-       })) : null
-     }
-     let gf = "unasked";
-     const If = {
-       get canSeeRealPlayerNames() {
-         return gZ.featureFlags.canSeeRealPlayerNames
-       },
-       get canSeePlayerWrittenText() {
-         return gZ.featureFlags.canSeePlayerWrittenText
-       },
-       get localPlayerDbId() {
-         return FZ
-       },
- ... (46 more removed lines; see GitHub link above)
+       var bh, Bh;
+       let {
+         anim: xh,
+         onComplete: Vh
+       } = hh;
+       const Oh = null !== (bh = xh.delayMs) && void 0 !== bh ? bh : 0,
+         Zh = null !== (Bh = xh.durationMs) && void 0 !== Bh ? Bh : 350,
+         [Rh, nh] = (0, kh.useState)(xh.from),
+         [Wh, Th] = (0, kh.useState)(0 === Oh),
+         [Hh, th] = (0, kh.useState)(!1),
+         fh = (0, kh.useRef)(!1);
+       return (0, kh.useEffect)((() => {
+         let hh, bh;
+         const Bh = () => {
+             fh.current = !0, Th(!0), hh = requestAnimationFrame((() => {
+               bh = requestAnimationFrame((() => {
+ ... (32 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L760-L763` → after: `L1201-L1241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1201-L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1201-L1241) · [Before (L760-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L760-L763)

```diff
-   },
-   42213: (ZZ, fZ, QZ) => {
-     function aZ() {
-       return QZ(42221)
+     var Rb = Bh(1334),
+       nb = Bh(1342),
+       ob = Bh(419),
+       Wb = Bh(8262),
+       Tb = Bh(8254),
+       Hb = Bh(5002),
+       tb = Bh(6915),
+       fb = Bh(8231),
+       Xb = Bh(8199),
+       Kb = Bh(8246);
+     var mb = Bh(8208),
+       wb = Bh(1384);
+     const lb = "--touch-hotbar-moved-keys-reach";
+ 
+     function Cb(hh) {
+       var bh, Bh, xh;
+ ... (25 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L767` → after: `L1269-L1270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1269-L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1269-L1270) · [Before (L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L767)

```diff
-       return QZ(42230)
+       var hh, bh;
+       return null !== (hh = null === (bh = Nb) || void 0 === bh ? void 0 : bh.state) && void 0 !== hh ? hh : null
```

#### 60. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L771-L787` → after: `L1274-L1286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1274-L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1274-L1286) · [Before (L771-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L771-L787)

```diff
-       return ["pl", "ru", "tr", "uk", "vi"].includes(ZZ)
-     }
-     QZ.d(fZ, {
-       c: () => GZ,
-       g: () => aZ,
-       h: () => sZ
-     })
-   },
-   42120: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => aZ
-     });
-     const aZ = {
-       Nametag: 1,
-       MultilineText: 2,
-       Board: 3,
- ... (1 more removed lines; see GitHub link above)
+       const bh = function(hh) {
+           return ab.flatMap((bh => {
+             if ("draggedInfo" !== bh && "specialItemInfo" !== bh) return [hh[bh]];
+             const Bh = hh[bh];
+             return [Bh, ...Sb.map((hh => null === Bh || void 0 === Bh ? void 0 : Bh[hh]))]
+           }))
+         }(hh),
+         Bh = null === Nb || (xh = Nb.key, Vh = bh, !xh.every(((hh, bh) => Object.is(hh, Vh[bh]))));
+       var xh, Vh;
+       Nb = {
+         state: hh,
+         key: bh
+       }, Bh && Th.i.OW("inventoryDraggedItemUpdated", hh)
```

#### 61. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L802-L803` → after: `L1289-L1290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1289-L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1289-L1290) · [Before (L802-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L802-L803)

```diff
-     function rZ(ZZ) {
-       return Array.from(ZZ).length
+     function sb() {
+       Nb = null
```

#### 62. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L807-L840` → after: `L1578-L1581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1578-L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1578-L1581) · [Before (L807-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L807-L840)

```diff
-       const fZ = [""];
-       let QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         aZ = "";
-       const sZ = () => {
-         fZ.push(""), QZ = 0, aZ = ""
-       };
-       for (const GZ of ZZ.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
-         if (/^\r?\n$/.test(GZ)) sZ();
-         else if (/^\s+$/.test(GZ)) aZ += GZ;
-       else if (GZ.length > 0) {
-         const ZZ = Array.from(GZ);
-         QZ > 0 && QZ + aZ.length + ZZ.length > yZ && sZ(), fZ[fZ.length - 1] += aZ, QZ += aZ.length, aZ = "";
-         for (const aZ of ZZ) QZ >= yZ && sZ(), fZ[fZ.length - 1] += aZ, QZ++
-       }
-       return fZ[fZ.length - 1] += aZ, fZ
-     }
- ... (18 more removed lines; see GitHub link above)
+       let {
+         player: bh
+       } = hh;
+       return bh.some((hh => null !== hh && eh.mc.includes(hh.name)))
```

#### 63. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L844` → after: `L1585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1585) · [Before (L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L844)

```diff
-       return "object" === typeof ZZ && null !== ZZ
+       hh.creative || lh.e.getItem("LogInInventoryRedDotTutorialComplete") || (Db(hh) ? (Th.i.OW("RedDotOpenInventoryIcon", !0), Th.i.OW("TouchTutorialOpenInventoryIcon", !0)) : (Th.i.OW("RedDotOpenInventoryIcon", !1), Th.i.OW("TouchTutorialOpenInventoryIcon", !1)))
```

#### 64. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L847-L849` → after: `L1588-L1589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1588-L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1588-L1589) · [Before (L847-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L847-L849)

```diff
-     function oZ(ZZ, fZ) {
-       const QZ = "number" === typeof ZZ ? ZZ : "string" === typeof ZZ ? Number(ZZ.replace("px", "")) : NaN;
-       return Number.isFinite(QZ) && QZ > 0 ? QZ : fZ
+     function eb() {
+       (0, Yb.i)(), Rb.f.toggleDialog("inventory")
```

#### 65. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L853` → after: `L1631-L1651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1631-L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1631-L1651) · [Before (L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L853)

```diff
-       return hZ(ZZ) ? ZZ : void 0
+       const [bh, Bh, xh] = function(hh) {
+         const bh = parseInt(hh.substring(1), 16),
+           Bh = (bh >> 16) / 255,
+           xh = (bh >> 8 & 255) / 255,
+           Vh = (255 & bh) / 255,
+           kh = Math.max(Bh, xh, Vh),
+           Oh = Math.min(Bh, xh, Vh),
+           vh = (kh + Oh) / 2,
+           Zh = kh - Oh;
+         if (0 === Zh) return [0, 0, vh];
+         const Rh = Zh / (1 - Math.abs(2 * vh - 1));
+         let nh;
+         nh = kh === Bh ? (xh - Vh) / Zh % 6 : kh === xh ? (Vh - Bh) / Zh + 2 : (Bh - xh) / Zh + 4;
+         return [(60 * nh + 360) % 360, Rh, vh]
+       }(hh), Vh = 0 === Bh ? 0 : Math.min(.6, Bh + .03), kh = xh > .5 ? -1 : 1, Oh = Ab(xh + .09 * kh);
+       return {
+ ... (5 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L857-L858` → after: `L1655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1655) · [Before (L857-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L857-L858)

```diff
-       const fZ = "number" === typeof ZZ ? gZ.w[ZZ] : ZZ;
-       return "string" === typeof fZ && Object.hasOwn(gZ.i, fZ) ? gZ.i[fZ] : void 0
+       return Math.min(1, Math.max(0, hh))
```

#### 67. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L861-L862` → after: `L1658-L1665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1658-L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1658-L1665) · [Before (L861-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L861-L862)

```diff
-     function cZ(ZZ, fZ) {
-       return "string" === typeof ZZ ? ZZ : hZ(ZZ) ? "string" === typeof ZZ.translationKey ? fZ.translate(ZZ.translationKey, ZZ.params).map((ZZ => "string" === typeof ZZ ? ZZ : ZZ.icon)).join("") : "string" === typeof ZZ.entityName ? fZ.shownPlayerName(ZZ.entityName) : "" : void 0 … [truncated]
+     function Mb(hh, bh, Bh) {
+       const xh = (1 - Math.abs(2 * Bh - 1)) * bh,
+         Vh = xh * (1 - Math.abs(hh / 60 % 2 - 1)),
+         kh = Bh - xh / 2;
+       let Oh;
+       return Oh = hh < 60 ? [xh, Vh, 0] : hh < 120 ? [Vh, xh, 0] : hh < 180 ? [0, xh, Vh] : hh < 240 ? [0, Vh, xh] : hh < 300 ? [Vh, 0, xh] : [xh, 0, Vh], "#" + Oh.map((hh => function(hh) {
+         return Math.round(255 * hh).toString(16).padStart(2, "0")
+       }(hh + kh))).join("")
```

#### 68. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L865-L925` → after: `L1671-L1687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1671-L1687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1671-L1687) · [Before (L865-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L865-L925)

```diff
-     function bZ(ZZ, fZ, QZ, aZ) {
-       if (!Array.isArray(ZZ)) return [];
-       const sZ = [];
-       for (const gZ of ZZ) {
-         var GZ, pZ, yZ, rZ, NZ;
-         if (hZ(gZ) && "chatTag" in gZ) {
-           sZ.push({
-             kind: "rank",
-             rank: gZ
-           });
-           continue
-         }
-         if (hZ(gZ) && "icon" in gZ && !("mainRGB" in gZ)) {
-           const ZZ = nZ(gZ.style);
-           sZ.push({
-             kind: "icon",
- ... (45 more removed lines; see GitHub link above)
+     function bB() {
+       (0, kh.useEffect)((() => function(hh) {
+         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
+           Bh = null,
+           xh = -1 / 0,
+           Vh = null;
+         const kh = () => {
+           Vh = null;
+           const kh = (0, ub.g)((0, hB.d)());
+           kh !== Bh && (Bh = kh, xh = bh(), hh(kh))
+         };
+         kh();
+         const Oh = (0, hB.i)((() => {
+           null === Vh && (Vh = setTimeout(kh, Math.max(0, xh + 500 - bh())))
+         }));
+         return () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L927-L933` → after: `L1689-L1692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1689-L1692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1689-L1692) · [Before (L927-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L927-L933)

```diff
-         sZ.push({
-           kind: "text",
-           text: cZ(ZZ, QZ),
-           size: vZ,
-           colour: qZ,
-           face: zZ,
-           opacity: JZ
+       }((hh => {
+         Hh.gameBridge.send("setServerCookie", {
+           key: Eb.e,
+           value: hh
```

#### 70. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L935-L940` → after: `L1694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1694) · [Before (L935-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L935-L940)

```diff
-       }
-       return sZ
-     }
- 
-     function AZ(ZZ) {
-       return void 0 !== ZZ && "rank" !== ZZ.kind
+       }))), [])
```

#### 71. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L944-L950` → after: `L1711-L1713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1711-L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1711-L1713) · [Before (L944-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L944-L950)

```diff
-       const QZ = AZ(ZZ),
-         aZ = AZ(fZ);
-       return void 0 === ZZ && !aZ || !QZ && void 0 === fZ ? 0 : QZ !== aZ ? .5 * uZ.HORIZONTAL_PADDING : 0
-     }
- 
-     function SZ(ZZ) {
-       return "bar" === ZZ.kind ? ZZ.height : "rank" === ZZ.kind ? uZ.DEFAULT_FONT_SIZE : ZZ.size
+       for (let Bh = 0; Bh < hh.length; Bh++)
+         if (hh[Bh].identifier === bh) return hh[Bh];
+       return null
```

#### 72. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L953-L957` → after: `L1716-L1717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1716-L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1716-L1717) · [Before (L953-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L953-L957)

```diff
-     function LZ(ZZ, fZ, QZ) {
-       return "icon" === ZZ.kind ? ZZ.size : "bar" === ZZ.kind ? ZZ.width : "rank" === ZZ.kind ? ZZ.rank.icon === gZ.j ? KZ.b + uZ.HORIZONTAL_PADDING : function(ZZ, fZ) {
-         const QZ = fZ.rankIcon(ZZ.rank.icon);
-         return QZ ? qZ * (QZ.width / QZ.height) : qZ
-       }(ZZ, QZ) + uZ.HORIZONTAL_PADDING : (QZ.glyphsShown(ZZ.text), fZ.font = zZ(ZZ), fZ.measureText(ZZ.text).width)
+     function fB(hh, bh) {
+       return null !== tB(hh, bh)
```

#### 73. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L959-L972` → after: `L1719-L1753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1719-L1753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1719-L1753) · [Before (L959-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L959-L972)

```diff
- 
-     function eZ(ZZ, fZ, QZ) {
-       if (0 === ZZ.length) return {
-         width: 0,
-         height: 0,
-         sizes: []
-       };
-       let aZ = 0;
-       for (const pZ of ZZ) aZ = Math.max(aZ, SZ(pZ));
-       const sZ = [];
-       let GZ = WZ(void 0, ZZ[0]);
-       for (let pZ = 0; pZ < ZZ.length; pZ++) {
-         const aZ = GZ;
-         GZ += LZ(ZZ[pZ], fZ, QZ), GZ += WZ(ZZ[pZ], ZZ[pZ + 1]), sZ.push({
+     var XB = Bh(7420),
+       KB = Bh(1561);
+     const mB = ["touchstart", "touchend", "touchcancel"];
+     const wB = new class {
+       constructor() {
+         this.saved = null, this.touchesDown = 0, this.due = !1, this.settled = !1, this.countTouches = hh => {
+           this.touchesDown = hh.touches.length, this.due && 0 === this.touchesDown && this.putBack()
+         }
+       }
+       keyboardUp() {
+         if (!this.saved) {
+           this.saved = {
+             x: window.scrollX,
+             y: window.scrollY,
+             viewportTop: window.visualViewport.offsetTop,
+             viewportLeft: window.visualViewport.offsetLeft
+ ... (19 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L974-L975` → after: `L1755-L1764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1755-L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1755-L1764) · [Before (L974-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L974-L975)

```diff
-           width: GZ - aZ
-         })
+           y: bh,
+           viewportTop: Bh,
+           viewportLeft: xh
+         } = this.saved, Vh = window.visualViewport;
+         if (window.scrollX === hh && window.scrollY === bh && Vh.offsetTop === Bh && Vh.offsetLeft === xh || window.scrollTo(hh, bh), this.settled) {
+           this.saved = null, this.settled = !1;
+           for (const hh of mB) window.removeEventListener(hh, this.countTouches, {
+             capture: !0
+           })
+         }
```

#### 75. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L977-L980` → after: `L1766-L1921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1766-L1921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1766-L1921) · [Before (L977-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L977-L980)

```diff
-       return {
-         width: GZ,
-         height: aZ + uZ.VERTICAL_PADDING,
-         sizes: sZ
+     };
+     XB.d.onRelease((() => {
+       wB.keyboardSettled()
+     }));
+     var lB = Bh(13517),
+       CB = Bh(13511),
+       iB = Bh(1114);
+ 
+     function YB() {
+       const {
+         t: hh
+       } = (0, Ch.D)(), [bh, Bh] = (0, kh.useState)(!1), [xh, Vh] = (0, kh.useState)(0), [Oh, Zh] = (0, kh.useState)(null), Rh = (0, kh.useRef)(null), nh = (0, kh.useRef)(null), Wh = (0, lB.q)(), Th = (0, lB.p)();
+       (0, kh.useEffect)((() => {
+         if (!bh) return;
+         const hh = hh => {
+           var bh;
+ ... (140 more added lines; see GitHub link above)
```

#### 76. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L984-L989` → after: `L1928-L1935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1928-L1935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1928-L1935) · [Before (L984-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L984-L989)

```diff
-     function MZ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
-       fZ += WZ(void 0, ZZ[0]);
-       for (let yZ = 0; yZ < ZZ.length; yZ++) {
-         const rZ = XZ(ZZ[yZ], fZ, QZ, aZ, sZ, GZ, pZ);
-         fZ += 0 === rZ ? 0 : rZ + WZ(ZZ[yZ], ZZ[yZ + 1])
-       }
+     function FB() {
+       var hh, bh;
+       (0, nB.e)();
+       const Bh = null !== (hh = null === (bh = (0, Pb.g)()) || void 0 === bh ? void 0 : bh.getBoundButton("keyboardChannel")) && void 0 !== hh ? hh : null;
+       return Bh ? (0, oh.jsx)(RB.b, {
+         className: "ChatInputChannelGlyph",
+         glyph: Bh
+       }) : null
```

#### 77. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L992` → after: `L1938-L1952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1938-L1952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1938-L1952) · [Before (L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L992)

```diff
-     function XZ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ) {
+     function sB() {
+       const {
+         t: hh
+       } = (0, Ch.D)(), {
+         isTouchScreen: bh,
+         isChatFoldedByPostMatch: Bh,
+         isUiHiddenByPostMatch: xh,
+         isUiHiddenByCamera: Vh
+       } = (0, mh.m)(["isTouchScreen", "isChatFoldedByPostMatch", "isUiHiddenByPostMatch", "isUiHiddenByCamera"]), Oh = (0, aB.e)("experimentalNewHud"), Zh = Oh && bh && !xh && !Bh, Wh = (0, Jb.b)(), Th = bh && Wh, th = (0, Ah.w)(), [Xh, Kh] = (0, kh.useState)(!1), wh = (0, kh.use … [truncated]
+         lh.current = hh, Kh(hh)
+       }, Yh = (0, kh.useRef)(null), Qh = (0, IB.d)(Yh), {
+         messages: Lh,
+         reportedPlayers: dh,
+         channel: Ih
+       } = (0, oB.n)(), Jh = (0, kh.useRef)(0), Sh = (0, kh.useRef)(""), ah = (0, kh.useRef)(null);
```

#### 78. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L994-L1005` → after: `L1954-L1978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1954-L1978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1954-L1978) · [Before (L994-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L994-L1005)

```diff
-       if ("icon" === ZZ.kind) {
-         var NZ;
-         const aZ = QZ + uZ.VERTICAL_PADDING / 2,
-           yZ = null !== (NZ = ZZ.opacity) && void 0 !== NZ ? NZ : 1,
-           rZ = (0, vZ.c)(ZZ.icon);
-         var IZ;
-         if (rZ) return iZ(rZ, fZ, aZ, ZZ.size, null !== (IZ = ZZ.colour) && void 0 !== IZ ? IZ : "white", yZ, sZ), ZZ.size;
-         if ((0, vZ.j)(ZZ.icon, GZ.isItemName)) {
-           const QZ = GZ.rankIcon(ZZ.icon);
-           var hZ;
-           if (QZ) iZ(QZ, fZ, aZ, ZZ.size, null !== (hZ = ZZ.colour) && void 0 !== hZ ? hZ : "white", yZ, sZ);
-           return ZZ.size
+       Nh = ah, (0, kh.useEffect)((() => {
+         if (!(0, kB.isIOS)()) return;
+         const hh = Nh.current;
+         let bh = null;
+         const Bh = Bh => {
+             const xh = Bh.changedTouches[0];
+             bh = "none" === getComputedStyle(hh).pointerEvents ? {
+               id: xh.identifier,
+               y: xh.clientY
+             } : null
+           },
+           xh = Bh => {
+             const xh = bh,
+               Vh = xh && tB(Bh.changedTouches, xh.id);
+             Vh && (Bh.preventDefault(), hh.scrollBy({
+               top: xh.y - Vh.clientY,
+ ... (9 more added lines; see GitHub link above)
```

#### 79. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1007-L1014` → after: `L1980-L1986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1980-L1986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1980-L1986) · [Before (L1007-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1007-L1014)

```diff
-         const gZ = GZ.iconImage(ZZ.icon);
-         return gZ && pZ.push({
-           image: gZ,
-           x: fZ,
-           y: aZ,
-           size: ZZ.size,
-           opacity: yZ
-         }), ZZ.size
+       }), [Nh]);
+       const [Fh, sh] = (0, kh.useState)(!1), [qh, zh] = (0, kh.useState)(!1), ch = (0, kh.useRef)(Fh), Dh = (0, kh.useRef)(null), jh = (0, kh.useRef)(!1), Gh = (0, kh.useRef)(null), yh = (0, kh.useRef)(null), Ph = (0, kh.useRef)(null), rh = (0, kh.useRef)(null), Uh = (0, kh.useRe … [truncated]
+       Uh.current = bb;
+       const Mh = (0, fh.m)();
+ 
+       function Eh() {
+         ih(!0), rh.current.style.display = "flex", (0, kB.isIOS)() && Ph.current.focus()
```

#### 80. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1016-L1039` → after: `L1988-L1990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1988-L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1988-L1990) · [Before (L1016-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1016-L1039)

```diff
-       if ("bar" === ZZ.kind) return (0, CZ.m)(sZ, ZZ.bar, {
-         x: fZ,
-         y: QZ + (aZ - ZZ.height) / 2,
-         width: ZZ.width,
-         height: ZZ.height
-       }), ZZ.width;
-       if ("rank" === ZZ.kind) {
-         const pZ = null !== yZ && void 0 !== yZ ? yZ : LZ(ZZ, sZ, GZ);
-         return function(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
-           var yZ, rZ;
-           const {
-             rank: NZ
-           } = ZZ;
-           if (NZ.icon === gZ.j) return void(0, KZ.g)(GZ, fZ, QZ, aZ, sZ, ((ZZ, fZ, QZ, aZ, sZ, pZ) => {
-             HZ(GZ, ZZ, fZ, QZ, aZ, sZ, pZ)
-           }));
- ... (8 more removed lines; see GitHub link above)
+ 
+       function uh() {
+         wh.current = !1, ih(!1), Ph.current.blur()
```

#### 81. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1041-L1045` → after: `L1992-L2014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1992-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1992-L2014) · [Before (L1041-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1041-L1045)

```diff
-       if (0 === ZZ.text.length) return 0;
-       const oZ = zZ(ZZ);
-       sZ.font = oZ;
-       const nZ = null !== yZ && void 0 !== yZ ? yZ : sZ.measureText(ZZ.text).width;
-       return (0, CZ.u)(sZ, null !== (rZ = ZZ.opacity) && void 0 !== rZ ? rZ : 1, (() => {
+ 
+       function hb(hh) {
+         ch.current = hh, sh(hh)
+       }
+ 
+       function bb() {
+         const hh = Ph.current.value;
+         Ph.current.value = "", Bb(hh)
+       }
+ 
+       function Bb(hh) {
+         (0, oB.m)(hh), (0, QB.g)(), Jh.current = 0, hb(!1)
+       }
+ 
+       function xb(hh, bh) {
+         0 === Jh.current && (Sh.current = Ph.current.value);
+ ... (7 more added lines; see GitHub link above)
```

#### 82. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1047-L1054` → after: `L2016-L2239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2016-L2239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L2016-L2239) · [Before (L1047-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1047-L1054)

```diff
-         ! function(ZZ, fZ, QZ, aZ, sZ, GZ) {
-           const pZ = uZ.TEXT_SHADOW_WIDTH;
-           GZ.font = aZ, GZ.fillStyle = "black";
-           for (const yZ of [-1, 1])
-             for (const aZ of [-1, 1]) GZ.fillText(ZZ, fZ + pZ * yZ, QZ + pZ * aZ);
-           GZ.fillStyle = sZ, GZ.fillText(ZZ, fZ, QZ)
-         }(ZZ.text, fZ, dZ(QZ, aZ), oZ, null !== (GZ = ZZ.colour) && void 0 !== GZ ? GZ : "white", sZ)
-       })), nZ
+         let bh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         null === (hh = Gh.current) || void 0 === hh || hh.scroll(bh)
+       }
+       return (0, VB.b)(!0, Xh, "ChatComponent", !0), (0, dB.b)("ChatOpen", Xh), (0, kh.useEffect)((() => ((0, QB.t)(Xh), () => {
+           (0, QB.t)(!1)
+         })), [Xh]), (0, LB.l)(), (0, Rh.h)("appManagerUpdated|menuStack", (() => {
+           (0, vB.u)() && ih(!1)
+         })), (0, kh.useEffect)((() => {
+           Ph.current.addEventListener("blur", (hh => {
+             if (null === Ph.current) return;
+             Array.from(document.querySelectorAll(":hover")).some((hh => hh.classList.contains("ChatInputChannel") || hh.classList.contains("ChatMsgSelectWrapper"))) || ((0, kB.isMobile)() && wh.current && "" !== Ph.current.value && Uh.current(), ih(!1))
+           }));
+           const hh = hh => {
+             Yh.current.contains(hh.target) || (0, ZB.k)(hh.target) || ih(!1)
+           };
+           document.addEventListener("touchstart", hh, {
+ ... (208 more added lines; see GitHub link above)
```

#### 83. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1057-L1058` → after: `L2249-L2262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2249-L2262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L2249-L2262) · [Before (L1057-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1057-L1058)

```diff
-     function dZ(ZZ, fZ) {
-       return ZZ + fZ - uZ.VERTICAL_PADDING + 5
+     function yB(hh, bh, Bh, xh) {
+       hh.style.display = "";
+       const Vh = hh.offsetWidth,
+         kh = hh.offsetHeight,
+         Oh = Math.min(Math.max((bh.left + bh.right) / 2 - Vh / 2, 8), window.innerWidth - 8 - Vh);
+       let vh = bh.top - Bh - kh;
+       const Zh = [...xh].sort(((hh, bh) => bh.top - hh.top));
+       for (const Rh of Zh) Oh < Rh.right && Oh + Vh > Rh.left && vh < Rh.bottom && vh + kh > Rh.top && (vh = Rh.top - 8 - kh);
+       return vh < 8 ? (hh.style.display = "none", null) : (hh.style.transform = `translate(${Oh-bh.left}px, ${vh-bh.top}px)`, {
+         left: Oh,
+         top: vh,
+         right: Oh + Vh,
+         bottom: vh + kh
+       })
```

#### 84. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1061-L1064` → after: `L2265-L2270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2265-L2270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L2265-L2270) · [Before (L1061-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1061-L1064)

```diff
-     function EZ(ZZ, fZ, QZ, aZ) {
-       const sZ = dZ(fZ, QZ);
-       let GZ = fZ + QZ;
-       for (const pZ of ZZ) "text" === pZ.kind && pZ.text.length > 0 && (aZ.font = zZ(pZ), GZ = Math.max(GZ, sZ + Math.ceil(aZ.measureText(pZ.text).actualBoundingBoxDescent) + uZ.TEXT_SHADOW_WIDTH + 1));
+     function PB(hh) {
+       const bh = [];
+       for (const Bh of document.querySelectorAll(hh)) {
+         const hh = Bh.getBoundingClientRect();
+         hh.width > 0 && "visible" === getComputedStyle(Bh).visibility && bh.push(hh)
+       }
```

#### 85. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1069-L1078` → after: `L2275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L2275) · [Before (L1069-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1069-L1078)

```diff
-       for (const {
-           image: QZ,
-           x: aZ,
-           y: sZ,
-           size: GZ,
-           opacity: pZ
-         }
-         of ZZ) fZ.imageSmoothingEnabled = !1, (0, CZ.u)(fZ, pZ, (() => {
-         fZ.drawImage(QZ, aZ, sZ, GZ, GZ)
-       }))
+       return hh.clientX >= bh.left - 8 && hh.clientX <= bh.right + 8 && hh.clientY >= bh.top - 8 && hh.clientY <= bh.bottom + 8
```

#### 86. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1080-L1085` → after: `L2277-L2336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2277-L2336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L2277-L2336) · [Before (L1080-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1080-L1085)

```diff
- 
-     function iZ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
-       const yZ = aZ / Math.max(ZZ.width, ZZ.height);
-       (0, CZ.u)(pZ, GZ, (() => {
-         HZ(pZ, new Path2D(ZZ.path), fZ + (aZ - ZZ.width * yZ) / 2, QZ + (aZ - ZZ.height * yZ) / 2, yZ, sZ, "black")
-       }))
+     var UB = Bh(13667);
+     const AB = 1e3;
+     class MB {
+       constructor(hh) {
+         this.deps = hh, this.phase = "idle", this.armTimer = null, this.suspended = !1
+       }
+       get locked() {
+         return "locked" === this.phase
+       }
+       get offered() {
+         return "armed" === this.phase || "ready" === this.phase
+       }
+       target(hh) {
+         hh && "armed" === this.phase ? this.setPhase("ready") : hh || "ready" !== this.phase || this.setPhase("armed")
+       }
+       lift() {
+ ... (44 more added lines; see GitHub link above)
```

#### 87. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1088-L1092` → after: `L2340-L2349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2340-L2349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L2340-L2349) · [Before (L1088-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1088-L1092)

```diff
-     function HZ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
-       const yZ = uZ.TEXT_SHADOW_WIDTH;
-       for (const rZ of [-1, 1])
-         for (const GZ of [-1, 1]) PZ(ZZ, fZ, QZ + yZ * rZ, aZ + yZ * GZ, sZ, pZ);
-       PZ(ZZ, fZ, QZ, aZ, sZ, GZ)
+     function Bx(hh) {
+       return hh.animate([{
+         strokeDashoffset: 1
+       }, {
+         strokeDashoffset: 0
+       }], {
+         delay: 400,
+         duration: 600,
+         fill: "forwards"
+       })
```

#### 88. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1095-L1096` → after: `L2373-L2416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2373-L2416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L2373-L2416) · [Before (L1095-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1095-L1096)

```diff
-     function PZ(ZZ, fZ, QZ, aZ, sZ, GZ) {
-       ZZ.save(), ZZ.translate(QZ, aZ), ZZ.scale(sZ, sZ), ZZ.fillStyle = GZ, ZZ.fill(fZ), ZZ.restore()
+     function kx(hh, bh) {
+       const Bh = (0, kh.useRef)(bh);
+       Bh.current = bh;
+       const xh = (0, kh.useRef)(hh);
+       xh.current = hh, (0, kh.useEffect)((() => {
+         if (!hh) return;
+         const bh = hh => {
+             Bh.current(hh)
+           },
+           xh = () => {
+             "hidden" === document.visibilityState && bh({
+               cause: "hidden"
+             })
+           },
+           Vh = () => {
+             bh({
+ ... (28 more added lines; see GitHub link above)
```

#### 89. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1099-L1180` → after: `L2419-L2444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2419-L2444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L2419-L2444) · [Before (L1099-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1099-L1180)

```diff
-     function UZ(ZZ, fZ, QZ) {
-       const aZ = "object" === typeof ZZ && null !== ZZ ? ZZ : {},
-         sZ = function(ZZ, fZ, QZ) {
-           if (!Array.isArray(ZZ) || 0 === ZZ.length) return [];
-           const aZ = [{
-             width: 0,
-             height: 0,
-             y: 0,
-             items: []
-           }];
-           for (const GZ of bZ(ZZ, uZ.DEFAULT_FONT_SIZE, QZ)) {
-             if ("text" !== GZ.kind) {
-               aZ[aZ.length - 1].items.push({
-                 content: GZ,
-                 chars: 1,
-                 size: {
- ... (66 more removed lines; see GitHub link above)
+     function Ox(hh, bh) {
+       const Bh = (0, kh.useRef)(null),
+         xh = (0, kh.useRef)(bh);
+       return xh.current = bh, (0, kh.useEffect)((() => {
+         if (!hh) return;
+         const {
+           create: bh,
+           elementRef: Vh,
+           ringRef: kh,
+           classPrefix: Oh
+         } = xh.current, vh = {
+           charging: `${Oh}Charging`,
+           armed: `${Oh}Armed`,
+           ready: `${Oh}Ready`,
+           locked: `${Oh}Locked`
+         };
+ ... (10 more added lines; see GitHub link above)
```

#### 90. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1183` → after: `L2451-L2453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2451-L2453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L2451-L2453) · [Before (L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1183)

```diff
-           tZ(aZ, ZZ)
+         });
+         return Bh.current = Rh, () => {
+           Rh.cancel(), Bh.current = null
```

#### 91. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1187-L1196` → after: `L2504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L2504) · [Before (L1187-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1187-L1196)

```diff
-     const kZ = [{
-       healthFraction: .25,
-       colour: "#ff0000"
-     }, {
-       healthFraction: .5,
-       colour: "#ffaa00"
-     }, {
-       healthFraction: 1,
-       colour: "#00ff00"
-     }];
+     var nx = Bh(4997);
```

#### 92. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1198-L1203` → after: `L2506-L2539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2506-L2539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L2506-L2539) · [Before (L1198-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1198-L1203)

```diff
-     function VZ(ZZ, fZ) {
-       const QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.foregroundColour;
-       if ("string" === typeof QZ) return QZ;
-       const aZ = [...Array.isArray(QZ) && QZ.length > 0 ? QZ : kZ].sort(((ZZ, fZ) => ZZ.healthFraction - fZ.healthFraction)),
-         sZ = aZ.find((ZZ => fZ <= ZZ.healthFraction));
-       return (null !== sZ && void 0 !== sZ ? sZ : aZ[aZ.length - 1]).colour
+     function ox(hh, bh, Bh) {
+       const xh = function(hh, bh, Bh) {
+         const xh = Bh.map((Bh => ({
+             left: Math.max(0, Bh.left),
+             top: Math.max(0, Bh.top),
+             right: Math.min(hh, Bh.right),
+             bottom: Math.min(bh, Bh.bottom)
+           }))).filter((hh => hh.right > hh.left && hh.bottom > hh.top)),
+           Vh = [...new Set([0, bh, ...xh.flatMap((hh => [hh.top, hh.bottom]))])].sort(((hh, bh) => hh - bh)),
+           kh = [];
+         for (let Oh = 0; Oh < Vh.length - 1; Oh++) {
+           const bh = Vh[Oh],
+             Bh = Vh[Oh + 1],
+             vh = xh.filter((hh => hh.top <= bh && hh.bottom >= Bh)).map((hh => [hh.left, hh.right])).sort(((hh, bh) => hh[0] - bh[0]));
+           let Zh = 0;
+           for (const [hh, xh] of vh) hh > Zh && kh.push({
+ ... (18 more added lines; see GitHub link above)
```

#### 93. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1206-L1208` → after: `L2542-L2558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2542-L2558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L2542-L2558) · [Before (L1206-L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1206-L1208)

```diff
-     function DZ(ZZ, fZ) {
-       const QZ = ["#000000", "#ffffff"].map((QZ => (fZ.fillStyle = QZ, fZ.fillStyle = ZZ, fZ.fillStyle)));
-       return QZ[0] === QZ[1] && /^#[0-9a-f]{6}$/.test(QZ[0]) ? parseInt(`${QZ[0].slice(1)}ff`, 16) : null
+     function Wx(hh, bh, Bh) {
+       let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16;
+       const Vh = [],
+         kh = 2 * Bh / xh;
+       for (let Oh = 0; Oh < xh; Oh++) {
+         const xh = bh - Bh + Oh * kh,
+           vh = xh + kh,
+           Zh = Math.min(Math.max(bh, xh), vh) - bh,
+           Rh = Math.sqrt(Math.max(0, Bh * Bh - Zh * Zh));
+         Vh.push({
+           left: hh - Rh,
+           top: xh,
+           right: hh + Rh,
+           bottom: vh
+         })
+       }
+ ... (1 more added lines; see GitHub link above)
```

#### 94. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1212` → after: `L2563-L2601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2563-L2601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L2563-L2601) · [Before (L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1212)

```diff
-       return "number" === typeof ZZ ? Math.max(0, Math.min(1, ZZ)) : null
+       const bh = hh.getBoundingClientRect(),
+         Bh = {
+           left: bh.left,
+           top: bh.top,
+           right: bh.right,
+           bottom: bh.bottom
+         },
+         xh = (0, DB.i)(hh);
+       if (xh.whole) return [Bh];
+       const Vh = function(hh) {
+           const bh = hh.right - hh.left,
+             Bh = hh.bottom - hh.top,
+             xh = Math.min(bh, Bh) / 2,
+             Vh = (hh.left + hh.right) / 2,
+             kh = (hh.top + hh.bottom) / 2;
+           return bh >= Bh ? [{
+ ... (23 more added lines; see GitHub link above)
```

#### 95. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1229` → after: `L2605-L2606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2605-L2606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L2605-L2606) · [Before (L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1229)

```diff
-       return "object" !== typeof ZZ || null === ZZ || Array.isArray(ZZ) ? void 0 : ZZ
+       const bh = hh.getBoundingClientRect();
+       return 0 === bh.width && 0 === bh.height || "visible" !== getComputedStyle(hh).visibility ? [] : [(0, Tx.m)(bh, 44)]
```

#### 96. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1234` → after: `L2610-L2647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2610-L2647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L2610-L2647) · [Before (L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1234)

```diff
-       return "string" === typeof ZZ ? oZ(ZZ, fZ) : fZ
+       (0, kh.useEffect)((() => {
+         const Bh = hh.current;
+         if (!bh || !Bh) return;
+         const xh = () => {
+           const hh = Array.from(document.querySelectorAll(".TouchComponentsButtons .TouchKeyHit, .TouchInteractHit")),
+             bh = hh.find((hh => hh.classList.contains("TouchInteractHit")));
+           bh !== Vh && (Vh && kh.unobserve(Vh), Vh = bh, bh && kh.observe(bh));
+           const xh = Array.from(document.querySelectorAll(Hb.e)),
+             Oh = [...hh.flatMap((hh => Hx(hh))), ...xh.flatMap(tx)],
+             vh = function(hh, bh) {
+               const Bh = bh.map((bh => ({
+                 left: bh.left - hh.left,
+                 top: bh.top - hh.top,
+                 right: bh.right - hh.left,
+                 bottom: bh.bottom - hh.top
+               })));
+ ... (22 more added lines; see GitHub link above)
```

#### 97. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1238-L1239` → after: `L2652-L2714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2652-L2714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L2652-L2714) · [Before (L1238-L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1238-L1239)

```diff
-       return Gf(ZZ.width, wZ)
-     }
+       let {
+         onMove: bh,
+         mode: Bh,
+         speedCurve: xh,
+         autorun: Vh = !1,
+         keys: Oh
+       } = hh;
+       const vh = (0, kh.useRef)(null),
+         Zh = (0, kh.useRef)(null),
+         Rh = (0, kh.useRef)(null),
+         nh = (0, kh.useRef)(null),
+         Wh = (0, kh.useRef)(null),
+         th = (0, kh.useRef)(null),
+         fh = (0, kh.useRef)(null),
+         Xh = (0, kh.useRef)(new Rx).current,
+         Kh = (0, kh.useRef)(null),
+ ... (47 more added lines; see GitHub link above)
```

#### 98. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1241-L1245` → after: `L2716-L2719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2716-L2719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L2716-L2719) · [Before (L1241-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1241-L1245)

```diff
-     function yf(ZZ, fZ) {
-       var QZ;
-       const aZ = null !== (QZ = ZZ.applyTo) && void 0 !== QZ ? QZ : "both";
-       return "both" === aZ || aZ === fZ
-     }
+       function zh() {
+         const hh = Rh.current.getBoundingClientRect();
+         lh.current = yB(wh.current, hh, 80, PB(`.TouchInventoryKey, .TouchSprintKey, ${Hb.e}`)), ih.current = null !== lh.current && rB(Yh.current, lh.current)
+       }
```

#### 99. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1247-L1250` → after: `L2721-L2730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2721-L2730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L2721-L2730) · [Before (L1247-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1247-L1250)

```diff
-     function rf(ZZ) {
-       const fZ = pf(ZZ);
-       return "glow" === ZZ.style ? fZ * jZ : Math.ceil(fZ / 2) + 1
-     }
+       function ch() {
+         const {
+           innerWidth: hh,
+           innerHeight: bh
+         } = window, Bh = (0, Hb.O)(Fh, hh, bh, (0, Hb.X)(ph, hh, bh), Ih.current);
+         return {
+           left: Bh[3],
+           bottom: Bh[2]
+         }
+       }
```

#### 100. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1252-L1274` → after: `L2732-L2761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2732-L2761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L2732-L2761) · [Before (L1252-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1252-L1274)

```diff
-     function Nf(ZZ, fZ, QZ) {
-       var aZ, sZ;
-       const GZ = null !== (aZ = af(ZZ.info)) && void 0 !== aZ ? aZ : {},
-         pZ = "string" === typeof ZZ.name ? ZZ.name : "",
-         yZ = GZ.subtitle;
-       if (Array.isArray(GZ.content) && 0 === GZ.content.length && !(Array.isArray(yZ) && yZ.length > 0)) return null;
-       const rZ = "number" === typeof ZZ.hideNameSeed ? ZZ.hideNameSeed : null,
-         NZ = "" === pZ || !0 === ZZ.mesh ? pZ : (0, TZ.e)(pZ, !QZ.canSeeRealPlayerNames, rZ);
-       if (!NZ && !GZ.content) return null;
-       const IZ = "string" === typeof ZZ.colour ? ZZ.colour : "default",
-         KZ = Object.hasOwn(gZ.s, IZ) ? gZ.s[IZ] : void 0,
-         vZ = GZ.content ? bZ(GZ.content, uZ.DEFAULT_FONT_SIZE, QZ, KZ) : [{
-           kind: "text",
-           text: NZ,
-           size: uZ.DEFAULT_FONT_SIZE,
-           colour: KZ
- ... (7 more removed lines; see GitHub link above)
+       function Dh() {
+         const {
+           innerWidth: hh,
+           innerHeight: bh
+         } = window, Bh = ch(), xh = dh * hh / 100 + Bh.left, Vh = vh.current.offsetHeight || bh, kh = ((0, wb.i)(hh, bh) ? Xx.j : Xx.i) + Bh.bottom;
+         return {
+           x: Math.min(hh - sh, Math.max(sh, xh + Xx.m + Sh * hh)),
+           y: Math.min(Vh - sh, Math.max(sh, Vh - kh + ah * Vh))
+         }
+       }
+ 
+       function jh(hh) {
+         Rh.current.style.transform = `translate(${hh.x-sh}px, ${hh.y-sh}px)`
+       }
+ 
+       function eh(hh) {
+ ... (14 more added lines; see GitHub link above)
```

#### 101. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1276-L1280` → after: `L2763-L2767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2763-L2767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L2763-L2767) · [Before (L1276-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1276-L1280)

```diff
-       for (const gZ of Array.isArray(ZZ.ranks) ? ZZ.ranks : []) {
-         const ZZ = JZ(gZ);
-         null !== ZZ && void 0 !== ZZ && ZZ.nameTag && ZZ.visible && qZ.push({
-           kind: "rank",
-           rank: ZZ
+ 
+       function Ph() {
+         Lh ? eh("fixed_shown" === Bh) : "floating" === Bh && (Rh.current.style.display = "none"), bh({
+           x: 0,
+           y: 0
```

#### 102. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1283-L1419` → after: `L2770-L2794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2770-L2794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L2770-L2794) · [Before (L1283-L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1283-L1419)

```diff
-       qZ.push(...vZ);
-       const oZ = zZ && "" !== pZ ? QZ.socialBadge(pZ) : null;
-       null !== oZ && qZ.push({
-         kind: "rank",
-         rank: BZ.h[oZ]
-       }), "number" === typeof ZZ.lg && qZ.push({
-         kind: "text",
-         text: ` ${ZZ.lg}m`,
-         size: uZ.DEFAULT_FONT_SIZE,
-         colour: "#cef3ff"
-       });
-       const nZ = yZ ? bZ(yZ, uZ.DEFAULT_SUBTITLE_FONT_SIZE, QZ) : null,
-         cZ = af(GZ.healthbar),
-         AZ = af(GZ.border),
-         WZ = Array.isArray(ZZ.effects) ? ZZ.effects.filter((ZZ => "string" === typeof ZZ && sf.has(ZZ))) : [],
-         SZ = eZ(qZ, fZ, QZ),
- ... (121 more removed lines; see GitHub link above)
+ 
+       function rh() {
+         th.current = null, fh.current = null, Wh.current = null, Rh.current.classList.remove("Held"), nh.current.style.transform = "translate(-50%, -50%)"
+       }
+ 
+       function Uh(hh) {
+         rh();
+         const Bh = qh.current;
+         hh && null !== Bh && void 0 !== Bh && Bh.lift() ? bh({
+           x: 0,
+           y: -Bh.lockedSpeed
+         }) : (null === Bh || void 0 === Bh || Bh.cancel(), Ph())
+       }
+ 
+       function Ah(hh) {
+         var bh;
+ ... (9 more added lines; see GitHub link above)
```

#### 103. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1421-L1437` → after: `L2796-L2835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2796-L2835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L2796-L2835) · [Before (L1421-L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1421-L1437)

```diff
-         },
-         bar: (ZZ, fZ) => {
-           const {
-             y: QZ
-           } = Cf, aZ = Math.round(gf);
-           if (!vf || AZ || "never" === (null === cZ || void 0 === cZ ? void 0 : cZ.display) || Math.abs(aZ - gf) > 1e-6 || !Number.isInteger(QZ) || !Number.isInteger(OZ)) return null;
-           if (iZ <= 0 || aZ > 0 || aZ + Nf < Math.ceil(YZ)) return null;
-           if (zf ??= Math.max(EZ(qZ, If, SZ.height, fZ), EZ(null !== nZ && void 0 !== nZ ? nZ : [], If + SZ.height, LZ.height, fZ)), !(zf <= QZ)) return null;
-           const sZ = {
-             top: QZ,
-             rows: iZ
-           };
-           if (null === ZZ) return {
-             ...sZ,
-             split: 0,
-             fill: 0,
- ... (1 more removed lines; see GitHub link above)
+         } else {
+           Wh.current = {
+             x: hh.clientX,
+             y: hh.clientY
+           }, Rh.current.classList.remove("Resting", "Returning", "AutorunHome"), Rh.current.style.display = "block";
+           const bh = vh.current.getBoundingClientRect();
+           jh({
+             x: hh.clientX - bh.left,
+             y: hh.clientY - bh.top
+           }), Vh && (Yh.current = {
+             clientX: hh.clientX,
+             clientY: hh.clientY
+           }, zh())
+         }
+       }
+ 
+ ... (24 more added lines; see GitHub link above)
```

#### 104. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1439-L1447` → after: `L2837-L2838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2837-L2838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L2837-L2838) · [Before (L1439-L1447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1439-L1447)

```diff
-           const GZ = Kf(ZZ),
-             pZ = DZ(GZ.fill, fZ),
-             yZ = GZ.back ? DZ(GZ.back, fZ) : 0;
-           return null === pZ || null === yZ ? null : {
-             ...sZ,
-             split: Math.max(0, aZ + GZ.filled),
-             fill: pZ,
-             back: yZ
-           }
+           const hh = ih.current;
+           ih.current = rB(Vh, lh.current), ih.current !== hh && kh.target(ih.current)
```

#### 105. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1451` → after: `L2996-L2997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2996-L2997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L2996-L2997) · [Before (L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1451)

```diff
-     var gf = QZ(746);
+     const mx = .35,
+       wx = .22;
```

#### 106. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1454-L1455` → after: `L3000-L3029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3000-L3029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L3000-L3029) · [Before (L1454-L1455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1454-L1455)

```diff
-       const fZ = /(\d*\.?\d+)px/.exec(ZZ);
-       return fZ ? Number(fZ[1]) : null
+       if (hh < .1) return 0;
+       if (hh < mx) {
+         const bh = (hh - .1) / (mx - .1);
+         return .06 + .16 * bh * bh
+       }
+       return hh < .85 ? wx + .78 * (hh - mx) / .5 : 1
+     }
+     var Cx = Bh(42818);
+     class ix extends MB {
+       constructor() {
+         super(...arguments), this.start = {
+           x: 0,
+           y: 0
+         }, this.moved = !1
+       }
+       press(hh, bh) {
+ ... (14 more added lines; see GitHub link above)
```

#### 107. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1458-L1459` → after: `L3033-L3034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3033-L3034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L3033-L3034) · [Before (L1458-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1458-L1459)

```diff
-     function Cf(ZZ) {
-       return ZZ.split(/[\s,]+/).pop()
+     function Qx(hh, bh) {
+       return null === bh ? null : tB(hh.nativeEvent.changedTouches, bh.id)
```

#### 108. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1461-L1475` → after: `L3036-L3058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3036-L3058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L3036-L3058) · [Before (L1461-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1461-L1475)

```diff
-     let Kf = !1;
-     const vf = {
-         debug: !1,
-         align: "center",
-         vAlign: "middle",
-         fontSize: 14,
-         fontWeight: "",
-         fontStyle: "",
-         fontVariant: "",
-         font: "Arial",
-         lineHeight: null,
-         justify: !1,
-         drawText: function(ZZ, fZ, QZ, aZ, sZ, GZ) {
-           if (sZ <= 0 || GZ <= 0 || this.fontSize <= 0) return {
-             height: 0
+ 
+     function Lx(hh) {
+       let {
+         lockable: bh
+       } = hh;
+       const {
+         t: Bh
+       } = (0, Ch.D)(), xh = (0, kh.useRef)(!1);
+       (0, Cx.m)(zB.w.Jump, xh);
+       const Vh = (0, kh.useRef)(null),
+         Oh = (0, kh.useRef)(null),
+         vh = (0, kh.useRef)(null),
+         Zh = (0, kh.useRef)(null),
+         Rh = (0, kh.useRef)(null),
+         nh = (0, kh.useRef)(null),
+         Wh = (0, kh.useRef)(!1),
+ ... (7 more added lines; see GitHub link above)
```

#### 109. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1477-L1489` → after: `L3060-L3092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3060-L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L3060-L3092) · [Before (L1477-L1489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1477-L1489)

```diff
-           const {
-             contextPx: pZ,
-             scale: yZ
-           } = this.setFont(ZZ);
-           if (1 !== yZ) {
-             ZZ.save();
-             try {
-               return ZZ.scale(yZ, yZ), {
-                 height: this.drawLines(ZZ, fZ, QZ / yZ, aZ / yZ, sZ / yZ, GZ / yZ, pZ).height * yZ
-               }
-             } finally {
-               ZZ.restore()
-             }
+           xh.current && (Vh.current && (0, ib.h)(Vh.current, !1), Th(!1, hh))
+         },
+         th = Ox(bh, {
+           create: hh => new ix(hh),
+           elementRef: Vh,
+           ringRef: Oh,
+           classPrefix: "JumpLock",
+           keptBehindMovementPanels: !1,
+           resizeEnds: !1,
+           onArmed: () => {
+             const hh = Vh.current.getBoundingClientRect(),
+               bh = vh.current.parentElement,
+               Bh = bh.getBoundingClientRect(),
+               xh = {
+                 left: Bh.left + bh.clientLeft,
+                 top: Bh.top + bh.clientTop,
+ ... (17 more added lines; see GitHub link above)
```

#### 110. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1491` → after: `L3094-L3097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3094-L3097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L3094-L3097) · [Before (L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1491)

```diff
-           return this.drawLines(ZZ, fZ, QZ, aZ, sZ, GZ, pZ)
+         }),
+         fh = hh => {
+           var bh;
+           Zh.current = null, null === (bh = th.current) || void 0 === bh || bh.cancel(), Hh(hh)
```

#### 111. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1493-L1529` → after: `L3099-L3129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3099-L3129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L3099-L3129) · [Before (L1493-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1493-L1529)

```diff
-         setFont: function(ZZ) {
-           const {
-             fontStyle: fZ,
-             fontVariant: aZ,
-             fontWeight: sZ,
-             fontSize: GZ,
-             font: pZ
-           } = this, yZ = [fZ, aZ, sZ, `${GZ}px`, pZ].filter(Boolean).join(" "), rZ = [
-             [sZ, `${GZ}px`, Cf(pZ)].filter(Boolean).join(" "), `${GZ}px sans-serif`
-           ], NZ = ZZ.font, gZ = function(ZZ, fZ, QZ) {
-             for (const aZ of fZ) {
-               ZZ.font = aZ;
-               const fZ = If(ZZ.font),
-                 sZ = Cf(aZ);
-               if (null !== fZ && Math.abs(fZ - QZ) <= .5 && ZZ.font.toLowerCase().includes(sZ.toLowerCase())) return aZ
-             }
- ... (21 more removed lines; see GitHub link above)
+         Xh = (0, Yx.d)((() => {
+           fh()
+         })),
+         Kh = hh => {
+           const bh = Zh.current;
+           var Bh;
+           return null === bh ? null !== (Bh = th.current) && void 0 !== Bh && Bh.locked ? null : "lifted" : Qx(hh, bh) ? "lifted" : fB(hh.nativeEvent.touches, bh.id) ? null : "dropped"
+         };
+       return (0, oh.jsxs)(Cx.b, {
+         ref: Vh,
+         slot: Cx.e.Jump,
+         className: "JumpKey",
+         onTouchStart: hh => {
+           Xh.onTouchStart(hh), (0, ib.h)(hh.currentTarget, !0), null === Zh.current || fB(hh.nativeEvent.touches, Zh.current.id) || fh();
+           const bh = hh.changedTouches[0];
+           var Bh;
+ ... (15 more added lines; see GitHub link above)
```

#### 112. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1532-L1536` → after: `L3133-L3199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3133-L3199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L3133-L3199) · [Before (L1532-L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1532-L1536)

```diff
-         shrinkToFit: function(ZZ, fZ, QZ, aZ) {
-           const {
-             scale: sZ
-           } = this.setFont(ZZ), GZ = fZ => fZ.split("\n").reduce(((fZ, QZ) => Math.max(fZ, ZZ.measureText(QZ).width * sZ)), 0);
-           if (GZ((0, gf.Q)(fZ)) <= QZ) return 1;
+         onTouchEnd: hh => {
+           var bh;
+           Xh.onTouchEnd(hh);
+           const Bh = Kh(hh);
+           null !== Bh && ("dropped" !== Bh ? (Zh.current = null, null !== (bh = th.current) && void 0 !== bh && bh.lift() ? (0, ib.h)(hh.currentTarget, !1) : Hh(hh.nativeEvent)) : fh(hh.nativeEvent))
+         },
+         onTouchCancel: hh => {
+           Xh.onTouchCancel(hh), null !== Kh(hh) && fh(hh.nativeEvent)
+         },
+         children: [(0, oh.jsx)(gh.b, {
+           name: "arrow-up-from-line"
+         }), bh && (0, oh.jsxs)(oh.Fragment, {
+           children: [(0, oh.jsx)("span", {
+             className: "JumpLockBadge",
+             children: (0, oh.jsx)(gh.b, {
+               name: "lock"
+ ... (51 more added lines; see GitHub link above)
```

#### 113. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1538-L1550` → after: `L3201-L3214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3201-L3214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L3201-L3214) · [Before (L1538-L1550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1538-L1550)

```diff
-             text: pZ,
-             rows: yZ,
-             rowHeight: rZ
-           } = this.wrapLines(ZZ, fZ, QZ / sZ), NZ = pZ.split("\n"), gZ = ZZ => (ZZ + 1) * rZ * sZ, IZ = ZZ => "" !== ZZ.trim(), CZ = yZ.findIndex(IZ), KZ = [...yZ].reverse().findIndex(IZ), vZ = gZ(yZ.length - 2 * CZ) > aZ + .8 * this.fontSize, uZ = gZ(yZ.length - 2 * KZ - 2) > aZ … [truncated]
-           if (yZ.length === NZ.length || !vZ && !uZ) return 1;
-           const qZ = NZ.map((ZZ => ZZ.trim()));
-           return 1 === new Set(qZ.join("").replaceAll("\ufe0f", "")).size ? 1 : Math.max(.4, Math.min(.99 * QZ / GZ(pZ), aZ / gZ(NZ.length)))
-         },
-         drawLines: function(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
-           const yZ = QZ + sZ,
-             rZ = aZ + GZ;
-           let NZ, gZ = aZ + GZ / 2 + pZ / 2;
-           "right" === this.align ? (NZ = yZ, ZZ.textAlign = "right") : "left" === this.align ? (NZ = QZ, ZZ.textAlign = "left") : (NZ = QZ + sZ / 2, ZZ.textAlign = "center");
+             pointerId: Bh
+           } = bh, xh = hh => {
+             hh.pointerId !== Bh && Rh()
+           };
+           window.addEventListener("pointerdown", xh, {
+             capture: !0
+           });
+           let Vh = () => {};
+           if (null === Hh.gameBridge.untilState("hotbar")) {
+             const hh = Hh.gameBridge.latest("hotbar").selectedSlot;
+             Vh = Hh.gameBridge.subscribe("hotbar", (bh => {
+               bh.selectedSlot !== hh && Rh()
+             }))
+           }
```

#### 114. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1552-L1560` → after: `L3216-L3231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3216-L3231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L3216-L3231) · [Before (L1552-L1560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1552-L1560)

```diff
-             rows: IZ,
-             rowHeight: CZ
-           } = this.wrapLines(ZZ, fZ, sZ), KZ = CZ * (IZ.length - 1), vZ = KZ / 2;
-           let uZ = aZ;
-           "top" === this.vAlign ? gZ = aZ + pZ : "bottom" === this.vAlign ? (gZ = rZ - KZ, uZ = rZ) : (uZ = aZ + GZ / 2, gZ -= vZ), IZ.forEach((fZ => {
-             fZ = fZ.trim(), ZZ.fillText(fZ, NZ, gZ), gZ += CZ
-           })), this.debug && (ZZ.lineWidth = 3, ZZ.strokeStyle = "#00909e", ZZ.strokeRect(QZ, aZ, sZ, GZ), ZZ.lineWidth = 2, ZZ.strokeStyle = "#f6d743", ZZ.beginPath(), ZZ.moveTo(NZ, aZ), ZZ.lineTo(NZ, rZ), ZZ.stroke(), ZZ.strokeStyle = "#ff6363", ZZ.beginPath(), ZZ.moveTo(QZ, uZ … [truncated]
-           return {
-             height: KZ + CZ
+             isTrusted: kh
+           } = bh;
+           vh.current = {
+             pointerId: Bh,
+             ring: Bx(Oh.current),
+             stopWatching: () => {
+               window.removeEventListener("pointerdown", xh, {
+                 capture: !0
+               }), Vh()
+             },
+             timer: setTimeout((() => {
+               Zh(), (0, cB.i)(zB.w.DropStack, {
+                 isTrusted: kh,
+                 timeStamp: performance.now()
+               }) && UB.d.play("lockLocked")
+             }), AB)
```

#### 115. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1563-L1565` → after: `L3234-L3273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3234-L3273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L3234-L3273) · [Before (L1563-L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1563-L1565)

```diff
-         wrapLines: function(ZZ, fZ, QZ) {
-           for (const pZ of fZ) {
-             ZZ.measureText(pZ).width >= QZ && (fZ = fZ.replace(pZ, ""))
+         onPointerUp: nh,
+         onPointerCancel: nh,
+         onPointerMove: hh => {
+           null !== vh.current && (vh.current.pointerId !== hh.pointerId || rB(hh, hh.currentTarget.getBoundingClientRect()) || Rh())
+         },
+         children: [(0, oh.jsx)(gh.b, {
+           name: "hand-holding-box"
+         }), (0, oh.jsx)(xx, {
+           ref: Oh,
+           className: "DropKeyRing"
+         })]
+       }) : null
+     }
+     var Ix = Bh(13664);
+ 
+     function Jx(hh) {
+ ... (24 more added lines; see GitHub link above)
```

#### 116. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1567-L1589` → after: `L3275-L3336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3275-L3336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L3275-L3336) · [Before (L1567-L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1567-L1589)

```diff
-           fZ = (0, gf.Q)(fZ);
-           const aZ = [],
-             sZ = fZ.split("\n"),
-             GZ = this.justify ? ZZ.measureText("\u200a").width : 0;
-           return sZ.forEach((fZ => {
-             let sZ = ZZ.measureText(fZ).width;
-             if (sZ <= QZ) aZ.push(fZ);
-             else {
-               let pZ = fZ;
-               const yZ = QZ;
-               let rZ, NZ, gZ;
-               for (sZ = ZZ.measureText(pZ).width; sZ > yZ;) {
-                 for (rZ = 0, NZ = 0, gZ = ""; NZ < yZ;) rZ++, gZ = pZ.substr(0, rZ), NZ = ZZ.measureText(gZ).width;
-                 rZ--, gZ = gZ.substr(0, rZ);
-                 const fZ = rZ;
-                 if (" " !== pZ.substr(rZ, 1)) {
- ... (7 more removed lines; see GitHub link above)
+         }), [bh, hh]), [bh, () => {
+           Bh(!0)
+         }]
+       }(Wh);
+       return (0, kh.useEffect)((() => {
+         xh && !Vh || (0, Ix.j)(!0)
+       }), [xh, Vh]), (0, kh.useEffect)((() => () => {
+         (0, Ix.j)(!0)
+       }), []), nh || Th ? (0, oh.jsx)("div", {
+         ref: Wh,
+         className: nh ? vh()("TouchSprintHit", {
+           AtHome: bh
+         }) : void 0,
+         role: "switch",
+         "data-click-sound": "off",
+         "aria-checked": Oh,
+ ... (46 more added lines; see GitHub link above)
```

#### 117. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1591-L1594` → after: `L3338-L3346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3338-L3346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L3338-L3346) · [Before (L1591-L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1591-L1594)

```diff
-           })), {
-             text: fZ,
-             rows: aZ,
-             rowHeight: this.lineHeight ? this.lineHeight : this.getTextHeight(ZZ, fZ)
+         }, this.onMove = hh => {
+           this.releaseMissing(hh.touches);
+           for (let bh = 0; bh < hh.changedTouches.length; bh++) {
+             const {
+               identifier: Bh,
+               clientX: xh,
+               clientY: Vh
+             } = hh.changedTouches[bh], kh = this.followed.get(Bh);
+             kh && Nx(kh, xh, Vh)
```

#### 118. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1596-L1619` → after: `L3348-L3351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3348-L3351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L3348-L3351) · [Before (L1596-L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1596-L1619)

```diff
-         },
-         getTextHeight: function(ZZ, fZ) {
-           const QZ = ZZ.textBaseline;
-           ZZ.textBaseline = "bottom";
-           const {
-             actualBoundingBoxAscent: aZ
-           } = ZZ.measureText(fZ);
-           return ZZ.textBaseline = QZ, aZ
-         },
-         justifyLine: function(ZZ, fZ, QZ, aZ, sZ) {
-           const GZ = fZ.trim(),
-             pZ = ZZ.measureText(GZ).width,
-             yZ = GZ.split(/\s+/).length - 1,
-             rZ = Math.floor((sZ - pZ) / QZ);
-           if (yZ <= 0 || rZ <= 0) return GZ;
-           const NZ = Math.floor(rZ / yZ);
- ... (8 more removed lines; see GitHub link above)
+         }, this.onEnd = hh => {
+           for (let bh = 0; bh < hh.changedTouches.length; bh++) this.release(hh.changedTouches[bh].identifier)
+         }, this.onVisibilityChange = () => {
+           document.hidden && this.releaseAll()
```

#### 119. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1621-L1623` → after: `L3353-L3400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3353-L3400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L3353-L3400) · [Before (L1621-L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1621-L1623)

```diff
-       },
-       uf = 256,
-       qf = 1024,
+       }
+       start() {
+         const hh = {
+           passive: !0
+         };
+         return document.addEventListener("touchstart", this.onStart, hh), document.addEventListener("touchmove", this.onMove, hh), document.addEventListener("touchend", this.onEnd, hh), document.addEventListener("touchcancel", this.onEnd, hh), document.addEventListener("visibilit … [truncated]
+           document.removeEventListener("touchstart", this.onStart), document.removeEventListener("touchmove", this.onMove), document.removeEventListener("touchend", this.onEnd), document.removeEventListener("touchcancel", this.onEnd), document.removeEventListener("visibilitychang … [truncated]
+         }
+       }
+       releaseMissing(hh) {
+         for (const bh of [...this.followed.keys()]) fB(hh, bh) || this.release(bh)
+       }
+       releaseAll() {
+         for (const hh of [...this.followed.keys()]) this.release(hh)
+       }
+       release(hh) {
+ ... (32 more added lines; see GitHub link above)
```

#### 120. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1625-L1626` → after: `L3402-L3403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3402-L3403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L3402-L3403) · [Before (L1625-L1626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1625-L1626)

```diff
-         width: 1,
-         height: 7 / 8
+         android: "touchHint:threeFingerAndroid",
+         ios: "touchHint:threeFingerIos"
```

#### 121. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1628-L1630` → after: `L3405-L3463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3405-L3463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L3405-L3463) · [Before (L1628-L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1628-L1630)

```diff
-     var hf = QZ(8271);
-     const of = {
-       leaderboard: ""
+     let qx = 0,
+       zx = !1;
+ 
+     function cx() {
+       const hh = new Set;
+       let bh = -1 / 0,
+         Bh = -1 / 0,
+         xh = null,
+         kh = 0;
+       const Oh = () => {
+           hh.clear()
+         },
+         vh = Oh => {
+           if (Oh.touches.length > 0) return;
+           for (let bh = 0; bh < Oh.changedTouches.length; bh++) hh.add(Oh.changedTouches[bh].identifier);
+           const vh = hh.size;
+ ... (43 more added lines; see GitHub link above)
```

#### 122. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1632-L1645` → after: `L3465-L3598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3465-L3598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L3465-L3598) · [Before (L1632-L1645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1632-L1645)

```diff
-     var nf = QZ(42205),
-       Jf = QZ(42120);
-     const bf = 2048,
-       Af = 256,
-       Wf = 10,
-       Sf = 4,
-       Lf = 65536,
-       ef = new TextDecoder;
-     let Mf = nf.v,
-       Xf = -1;
-     const df = new Map,
-       Ef = new Map;
-     let tf = 0;
-     const Hf = new TextEncoder;
+ 
+     function ex(hh) {
+       (0, DB.m)(hh.x, hh.y), 0 === hh.x && 0 === hh.y || Th.i.OW("stickMoved")
+     }
+     const Gx = (0, kh.memo)((function() {
+         const hh = jx(),
+           bh = (0, Jb.b)(),
+           {
+             joystickMode: Bh,
+             touchSpeedCurve: xh,
+             autorun: Vh
+           } = (0, mh.m)(["clientEscMenuOptions"]).clientEscMenuOptions;
+         return (0, kh.useEffect)((() => ((0, jB.e)(zB.z.TouchControls, zB.z.TouchControls), () => {
+           (0, jB.e)(zB.z.TouchControls, 0), (0, DB.m)(0, 0)
+         })), []), (0, kh.useEffect)(cx, []), (0, oh.jsx)("div", {
+           className: vh()("TouchMovementWrapper", {
+ ... (118 more added lines; see GitHub link above)
```

#### 123. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1648-L1650` → after: `L3601-L22270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3601-L22270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L3601-L22270) · [Before (L1648-L1650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1648-L1650)

```diff
-       const QZ = Hf.encode(JSON.stringify(fZ)),
-         aZ = new Uint8Array(QZ.length + 1);
-       return aZ[0] = ZZ, aZ.set(QZ, 1), aZ
+       return {
+         id: "fly",
+         render: Bh => (0, oh.jsx)(xV, {
+           slot: Bh,
+           flying: hh,
+           label: bh
+         })
+       }
+     }
+ 
+     function xV(hh) {
+       let {
+         slot: bh,
+         flying: Bh,
+         label: xh
+       } = hh;
+ ... (18654 more added lines; see GitHub link above)
```

#### 124. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1653-L1660` → after: `L22299-L22315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR22299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L22299-L22315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L22299-L22315) · [Before (L1653-L1660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1653-L1660)

```diff
-         name: "Ag",
-         info: null,
-         colour: "default",
-         ranks: [],
-         effects: [],
-         health: .5,
-         lg: null,
-         hideNameSeed: null
+         redTeam: kh.f,
+         blueTeam: fh.d,
+         greenTeam: mh.i,
+         yellowTeam: Xh.i,
+         cyanTeam: Zh.e,
+         whiteTeam: Th.faPlus,
+         pinkTeam: nh.d,
+         grayTeam: oh.d,
+         blackTeam: th.g,
+         orangeTeam: Kh.d,
+         lilacTeam: Oh.f,
+         purpleTeam: Wh.f,
+         magentaTeam: vh.h,
+         brownTeam: xh.e,
+         limeTeam: Vh.faBolt,
+         lightGrayTeam: Rh.f,
+ ... (1 more added lines; see GitHub link above)
```

#### 125. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1662-L1682` → after: `L22317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR22317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L22317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L22317) · [Before (L1662-L1682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1662-L1682)

```diff
-       kf = [Pf(Jf.c.Nametag, Uf), Pf(Jf.c.Nametag, {
-         ...Uf,
-         info: {
-           content: [{
-             str: "Ag"
-           }],
-           subtitle: ["Ag"]
-         }
-       }), Pf(Jf.c.MultilineText, {
-         box: {
-           content: ["Ag"]
-         },
-         shown: null
-       }), ...aZ.b.map(((ZZ, fZ) => Pf(Jf.c.Board, {
-         shared: {
-           text: "Ag",
- ... (5 more removed lines; see GitHub link above)
+       Ch = Object.fromEntries(Object.values(lh).map((hh => [ih(hh), hh])));
```

#### 126. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1685-L1710` → after: `L22320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR22320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L22320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L22320) · [Before (L1685-L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1685-L1710)

```diff
-       nf.l.load().then((() => {
-         if (ZZ()) return;
-         const fZ = "undefined" === typeof document ? (0, pZ.d)(1, 1, {
-           willReadFrequently: !0
-         }) : document.createElement("canvas").getContext("2d", {
-           willReadFrequently: !0
-         });
-         fZ && function(ZZ) {
-           const fZ = kf.map((fZ => xf(fZ, ZZ)));
-           Bf(kf[0], wf())
-         }(fZ.canvas)
-       }))
-     }
-     let Df = nf.B;
- 
-     function Yf() {
- ... (10 more removed lines; see GitHub link above)
+       return `team-${hh.iconName}`
```

#### 127. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1712-L1734` → after: `L22322-L22335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR22322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L22322-L22335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L22322-L22335) · [Before (L1712-L1734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1712-L1734)

```diff
- 
-     function Tf(ZZ, fZ) {
-       const {
-         rest: QZ,
-         health: aZ
-       } = function(ZZ) {
-         const fZ = ZZ.lastIndexOf(OZ) + OZ.length,
-           QZ = ZZ.indexOf(",", fZ),
-           aZ = ZZ.slice(fZ, QZ),
-           sZ = "null" === aZ ? null : Number(aZ);
-         return fZ < OZ.length || QZ < 0 || Number.isNaN(sZ) ? {
-           rest: ZZ,
-           health: YZ(JSON.parse(ZZ).health)
-         } : {
-           rest: ZZ.slice(0, fZ) + ZZ.slice(QZ),
-           health: YZ(sZ)
- ... (7 more removed lines; see GitHub link above)
+     const Yh = new Map;
+     for (const [Jh, Sh] of Object.entries(lh)) {
+       const hh = ih(Sh),
+         bh = wh.q[Jh];
+       bh && Yh.set(bh.toLowerCase(), {
+         icon: hh,
+         mainRGB: "transparent",
+         chatTag: [],
+         nameTag: {
+           iconRGB: "white",
+           iconShadowRGB: "black"
+         },
+         visible: !0
+       })
```

#### 128. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1737-L1766` → after: `L22340-L22343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR22340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L22340-L22343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L22340-L22343) · [Before (L1737-L1766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1737-L1766)

```diff
-     function Rf(ZZ, fZ, QZ) {
-       if (ZZ === Jf.c.Nametag) {
-         const {
-           layout: ZZ,
-           health: aZ
-         } = Tf(fZ, QZ);
-         return ZZ && {
-           width: ZZ.width,
-           height: ZZ.height,
-           draw: fZ => {
-             ZZ.draw(fZ, aZ)
-           }
-         }
-       }
-       if (ZZ === Jf.c.MultilineText) {
-         var sZ;
- ... (14 more removed lines; see GitHub link above)
+     function ph(hh) {
+       if (hh !== Qh) {
+         Qh = hh;
+         for (const hh of Lh) hh()
```

#### 129. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1829-L1830` → after: `L22347-L22349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR22347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L22347-L22349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L22347-L22349) · [Before (L1829-L1830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1829-L1830)

```diff
-     function mf(ZZ, fZ) {
-       tf < Wf && (tf++, console.warn(`[bloxd-wasm-client] ${ZZ}`, fZ))
+     function dh(hh) {
+       var bh;
+       return "string" === typeof hh && Qh && null !== (bh = Yh.get(hh.toLowerCase())) && void 0 !== bh ? bh : null
```

#### 130. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1834-L1884` → after: `L22352-L22354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR22352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L22352-L22354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L22352-L22354) · [Before (L1834-L1884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1834-L1884)

```diff
-     function xf(ZZ, fZ) {
-       let QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         aZ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       try {
-         if (ZZ.length < 2) return [0, 0];
-         const rZ = (0, pZ.c)(fZ);
-         if (!rZ) return [0, 0];
-         const NZ = Df();
-         NZ !== Xf && (Xf = NZ, Yf());
-         const [gZ] = ZZ, IZ = ef.decode(ZZ.subarray(1));
-         gZ !== Jf.c.Board && gZ !== Jf.c.Leaderboard || (Mf.boardDrawn(IZ, gZ === Jf.c.Leaderboard), Mf.canSeePlayerWrittenText && Mf.glyphsShown(IZ));
-         const CZ = gZ === Jf.c.Leaderboard && (0, GZ.l)("boards") ? performance.now() : null;
-         let KZ;
-         rZ.save();
-         try {
-           KZ = Rf(gZ, IZ, rZ)
- ... (35 more removed lines; see GitHub link above)
+     function Ih(hh) {
+       return Lh.add(hh), () => {
+         Lh.delete(hh)
```

#### 131. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1888-L1889` → after: `L22366-L22367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR22366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L22366-L22367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L22366-L22367) · [Before (L1888-L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1888-L1889)

```diff
-     function wf() {
-       return Df() >>> 0
+     function kh(hh) {
+       Vh = hh
```

#### 132. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1893` → after: `L22370-L22373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR22370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L22370-L22373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L22370-L22373) · [Before (L1893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1893)

```diff
-     function Bf(ZZ, fZ) {
+     function Oh() {
+       const hh = Vh;
+       if (void 0 === (null === hh || void 0 === hh ? void 0 : hh.Wy)) return null;
+       if ((0, xh.h)(hh)) return !1;
```

#### 133. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1895-L1903` → after: `L22375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR22375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L22375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L22375) · [Before (L1895-L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1895-L1903)

```diff
-         if (fZ !== wf() || fZ !== Xf >>> 0) return null;
-         if (jf ??= (0, pZ.d)(1, 1), !jf) return null;
-         const {
-           layout: QZ,
-           health: aZ
-         } = Tf(ef.decode(ZZ.subarray(1)), jf);
-         if (!QZ || QZ.width > bf || QZ.height > bf) return null;
-         const sZ = QZ.bar(aZ, jf);
-         return sZ && Uint32Array.of(sZ.top, sZ.rows, sZ.split, sZ.fill, sZ.back)
+         return hh.Wy()
```

#### 134. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1905-L1917` → after: `L22377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR22377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L22377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L22377) · [Before (L1905-L1917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1905-L1917)

```diff
-         return mf("could not work out a health bar", QZ), null
-       }
-     }
-     xf.barRows = Bf, xf.textStamp = wf
-   },
-   10258: (ZZ, fZ, QZ) => {
-     function aZ(ZZ) {
-       let fZ = GZ[ZZ];
-       const QZ = ZZ.split(" ");
-       if (QZ.splice(QZ.length - 2, 2), QZ.length > 0) {
-         const ZZ = QZ.join(" "),
-           aZ = sZ[ZZ];
-         aZ && (fZ = aZ)
+         return (0, xh.l)(hh, bh), !1
```

#### 135. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1951` → after: `L22381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR22381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L22381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L22381) · [Before (L1951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1951)

```diff
-   42202: (ZZ, fZ, QZ) => {
+   42027: (hh, bh, Bh) => {
```

#### 136. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1954-L1960` → after: `L22384-L22387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR22384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L22384-L22387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L22384-L22387) · [Before (L1954-L1960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1954-L1960)

```diff
-       E: () => IZ,
-       G: () => oZ,
-       J: () => zZ,
-       L: () => hZ,
-       P: () => JZ,
-       b: () => sZ,
-       f: () => vZ,
+       B: () => Ch,
+       F: () => Yh,
+       c: () => Sh,
+       g: () => mh,
```

#### 137. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1962` → after: `L22389-L22390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR22389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L22389-L22390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L22389-L22390) · [Before (L1962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1962)

```diff
-       m: () => uZ,
+       l: () => Qh,
+       n: () => lh,
```

#### 138. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1964` → after: `L22392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR22392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L22392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L22392) · [Before (L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1964)

```diff
-       r: () => CZ,
+       s: () => wh,
```

#### 139. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1968-L1984` → after: `L22396-L22434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR22396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L22396-L22434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L22396-L22434) · [Before (L1968-L1984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1968-L1984)

```diff
-     var aZ = QZ(2586);
-     const sZ = [{
-       numLines: 7,
-       charsPerLine: 16,
-       uiFontSize: 3.3,
-       ingameFontSize: 25
-     }, {
-       numLines: 5,
-       charsPerLine: 11,
-       uiFontSize: 4.6,
-       ingameFontSize: 36
-     }, {
-       numLines: 3,
-       charsPerLine: 7,
-       uiFontSize: 7.5,
-       ingameFontSize: 58
- ... (1 more removed lines; see GitHub link above)
+     var xh = Bh(7639);
+     const Vh = 30,
+       kh = 4,
+       Oh = 10,
+       vh = 5,
+       Zh = 3;
+     let Rh = 0,
+       nh = [],
+       oh = !1,
+       Wh = !1,
+       Th = null,
+       Hh = !1,
+       th = Number.NEGATIVE_INFINITY,
+       fh = [],
+       Xh = [],
+       Kh = [];
+ ... (23 more added lines; see GitHub link above)
```

#### 140. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1987` → after: `L22437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR22437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L22437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L22437) · [Before (L1987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1987)

```diff
-       return (0, aZ.o)(ZZ.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
+       hh && !Wh && (Wh = !0, Th = performance.now())
```

#### 141. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1990-L1995` → after: `L22440-L22441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR22440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L22440-L22441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L22440-L22441) · [Before (L1990-L1995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L1990-L1995)

```diff
-     function pZ(ZZ, fZ) {
-       const {
-         numLines: QZ,
-         charsPerLine: aZ
-       } = sZ[fZ];
-       return bZ(ZZ, QZ, aZ, !1)
+     function Ch() {
+       return Th
```

#### 142. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2001-L2005` → after: `L22444-L22445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR22444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L22444-L22445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L22444-L22445) · [Before (L2001-L2005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L2001-L2005)

```diff
-     function gZ(ZZ, fZ) {
-       return {
-         width: Math.min(ZZ, NZ) - 2 * rZ,
-         height: Math.min(fZ, NZ) - 2 * rZ
-       }
+     function ih(hh) {
+       Hh = hh
```

#### 143. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2008-L2017` → after: `L22448-L22449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR22448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L22448-L22449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L22448-L22449) · [Before (L2008-L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L2008-L2017)

```diff
-     function IZ(ZZ, fZ, QZ) {
-       const aZ = gZ(ZZ, fZ),
-         {
-           numLines: GZ,
-           charsPerLine: pZ
-         } = sZ[QZ];
-       return {
-         numLines: Math.max(1, Math.floor(GZ / yZ * aZ.height)),
-         charsPerLine: Math.max(1, Math.floor(pZ * aZ.width))
-       }
+     function Yh() {
+       return Hh
```

#### 144. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2020-L2025` → after: `L22452-L22457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR22452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L22452-L22457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L22452-L22457) · [Before (L2020-L2025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L2020-L2025)

```diff
-     function CZ(ZZ, fZ, QZ, aZ) {
-       const {
-         numLines: sZ,
-         charsPerLine: GZ
-       } = IZ(QZ, aZ, fZ);
-       return bZ(ZZ, sZ, GZ, !1)
+     function Qh(hh) {
+       oh = hh
+     }
+ 
+     function Lh() {
+       return Rh > 0
```

#### 145. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2037` → after: `L22461-L22467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR22461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L22461-L22467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L22461-L22467) · [Before (L2037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L2037)

```diff
-       return ZZ.slice(0, vZ)
+       if ((0, xh.c)(hh), Rh + nh.length > 0) {
+         const bh = Ih() ? Xh.length < Zh ? 0 : Math.min(...Xh) : 0;
+         if (oh || hh - th < function(hh, bh) {
+             return Math.max(1e3 / hh, Oh * bh)
+           }(Math.min(Rh > 0 ? Vh : 1 / 0, ...nh.map((hh => hh.fps))), bh) - kh) return !1
+       }
+       return th = hh, !0
```

#### 146. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2044-L2045` → after: `L22471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR22471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L22471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L22471) · [Before (L2044-L2045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L2044-L2045)

```diff
-       const fZ = Math.max(0, hZ - ZZ);
-       return Math.min(qZ, fZ)
+       return hh.costAware
```

#### 147. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2048-L2049` → after: `L22474-L22475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR22474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L22474-L22475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L22474-L22475) · [Before (L2048-L2049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L2048-L2049)

```diff
-     function nZ(ZZ, fZ) {
-       return ZZ.slice(0, oZ(fZ))
+     function Ih() {
+       return 0 === Rh && nh.length > 0 && nh.every(dh)
```

#### 148. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2069-L2074` → after: `L22478-L22484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR22478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L22478-L22484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L22478-L22484) · [Before (L2069-L2074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L2069-L2074)

```diff
-     function cZ(ZZ, fZ) {
-       const {
-         numLines: QZ,
-         charsPerLine: aZ
-       } = JZ[fZ];
-       return bZ(ZZ, QZ, aZ, !1)
+     function Jh() {
+       const hh = {
+         draws: 0,
+         costMs: 0,
+         maxMs: 0
+       };
+       return Kh.push(hh), () => (Kh = Kh.filter((bh => bh !== hh)), hh)
```

#### 149. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2077-L2085` → after: `L22487-L22490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR22487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L22487-L22490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L22487-L22490) · [Before (L2077-L2085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L2077-L2085)

```diff
-     function bZ(ZZ, fZ, QZ, aZ, sZ) {
-       (sZ || aZ) && (ZZ = ZZ.slice(0, null !== sZ && void 0 !== sZ ? sZ : fZ * QZ));
-       const GZ = ZZ.split("\n");
-       if (GZ.length > fZ && GZ.splice(fZ, GZ.length - fZ), !aZ)
-         for (let pZ = 0; pZ < GZ.length; pZ++) {
-           const ZZ = GZ[pZ];
-           ZZ.length > QZ && (GZ[pZ] = ZZ.substring(0, QZ), GZ.length < fZ && GZ.splice(pZ + 1, 0, ZZ.substring(QZ)))
-         }
-       return GZ.join("\n")
+     function Sh(hh) {
+       return fh.push(hh), () => {
+         fh = fh.filter((bh => bh !== hh))
+       }
```

#### 150. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2109` → after: `L22494-L22508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR22494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L22494-L22508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L22494-L22508) · [Before (L2109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L2109)

```diff
-       return ZZ < pZ ? rZ[ZZ + 1] - rZ[ZZ] : GZ
+       Ih() && (Xh.push(hh), Xh.length > vh && Xh.shift());
+       for (const xh of Kh) xh.draws++, xh.costMs += hh, xh.maxMs = Math.max(xh.maxMs, hh);
+       if (0 === fh.length) return;
+       const bh = fh;
+       fh = [];
+       for (const xh of bh) try {
+         xh()
+       } catch (Bh) {
+         console.warn("[bloxd-previews] an after-draw callback threw", Bh)
+       }
+     }
+   },
+   43093: (hh, bh, Bh) => {
+     function xh(hh) {
+       return hh.includes("Leaf Bed")
```

#### 151. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2113` → after: `L22512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR22512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L22512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L22512) · [Before (L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L2113)

```diff
-       return ZZ <= pZ ? rZ[Math.max(ZZ, 1)] : rZ[pZ] + (ZZ - pZ) * GZ
+       return / Bed(?: Head)?(?:\||$)/.test(hh) && !xh(hh)
```

#### 152. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2117-L2146` → after: `L22516-L22517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR22516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L22516-L22517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L22516-L22517) · [Before (L2117-L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L2117-L2146)

```diff
-       let fZ;
-       if (ZZ >= rZ[pZ]) fZ = pZ + Math.floor((ZZ - rZ[pZ]) / GZ);
-       else
-         for (fZ = 1; rZ[fZ + 1] <= ZZ;) fZ++;
-       return {
-         level: fZ,
-         xpIntoLevel: ZZ - gZ(fZ),
-         xpForNextLevel: NZ(fZ)
-       }
-     }
-     const CZ = [
-         ["plain", 1],
-         ["bronze", 10],
-         ["silver", 20],
-         ["gold", 30],
-         ["diamond", 40],
- ... (14 more removed lines; see GitHub link above)
+       return hh.includes(" Strongbed")
+     }
```

#### 153. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2149-L2155` → after: `L22520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR22520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L22520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L22520) · [Before (L2149-L2155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L2149-L2155)

```diff
-       return KZ[function(ZZ) {
-         var fZ;
-         return (null !== (fZ = CZ.findLast((fZ => {
-           let [, QZ] = fZ;
-           return ZZ >= QZ
-         }))) && void 0 !== fZ ? fZ : CZ[0])[0]
-       }(ZZ)]
+       return xh(hh) || Vh(hh) || kh(hh)
```

#### 154. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2161-L2165` → after: `L22523-L22527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR22523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L22523-L22527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L22523-L22527) · [Before (L2161-L2165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L2161-L2165)

```diff
-       e: () => aZ,
-       h: () => sZ
-     });
-     const aZ = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrow … [truncated]
-       sZ = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack",  … [truncated]
+       c: () => Oh,
+       g: () => xh,
+       k: () => kh,
+       n: () => Vh
+     })
```

#### 155. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2167` → after: `L22529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR22529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L22529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L22529) · [Before (L2167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L2167)

```diff
-   39965: (ZZ, fZ, QZ) => {
+   43091: (hh, bh, Bh) => {
```

#### 156. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2169` → after: `L22531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR22531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L22531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L22531) · [Before (L2169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L2169)

```diff
-       b: () => aZ
+       d: () => vh
```

#### 157. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2171` → after: `L22533-L22569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR22533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L22533-L22569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L22533-L22569) · [Before (L2171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L2171)

```diff
-     const aZ = 10
+     var xh = Bh(43093),
+       Vh = Bh(10287);
+     let kh = null;
+ 
+     function Oh() {
+       if (null !== kh) return kh;
+       const hh = [],
+         bh = [],
+         Bh = [],
+         Oh = [];
+       for (const kh of Object.keys(Vh.p))(0, xh.g)(kh) ? hh.push(kh) : (0, xh.n)(kh) && bh.push(kh), (0, xh.k)(kh) && Bh.push(kh), (kh.includes(" Bed Head") || kh.includes(" Strongbed Head")) && Oh.push(kh);
+       return kh = {
+         leafBeds: hh,
+         woolBeds: bh,
+         strongBeds: Bh,
+         beds: [...hh, ...bh, ...Bh],
+ ... (21 more added lines; see GitHub link above)
```

#### 158. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2173-L2177` → after: `L22571-L22584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR22571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L22571-L22584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L22571-L22584) · [Before (L2173-L2177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L2173-L2177)

```diff
-   8407: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => aZ
-     });
-     const aZ = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "R … [truncated]
+   14835: hh => {
+     hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAICAYAAADA+m62AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAHklEQVR4nGNY3x/6nxjMQH2Fcyq8/hODaWA11d0IAPvLyX36T0UzAAAAAElFTkSuQmCC"
+   },
+   22944: hh => {
+     hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJUAAAC4CAYAAADqkK6nAAAAAXNSR0IArs4c6QAAAuxJREFUeJzt1jFOFHEchuEfxpqeaGusuYDhCpbewMbEwmNYmNBwA0quYLgAtaGF2HuBtVpEWHBNXnBXnqeanUzxT+bNtzMDsOl21nhm8eCnYBvd2c6zxzwFT8N9S7WYmfn0am9mZl6+2H2M87DhLi5/zMzM5/Pvy1u3GrJU5FYt1WJm … [truncated]
+   },
+   24936: hh => {
+     hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJUlEQVR4nGMwsIpkIAYz0FThfyjGymcgVSFMEJtCsBjJCgcgeABOGmAZtndiFgAAAABJRU5ErkJggg=="
+   },
+   24940: hh => {
+     hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJ0lEQVR4nGMwsIpkIAYzQBn/kTBWMQYsgtgwA+0UMuBTNIgU4g1wAE6xgffL0CuLAAAAAElFTkSuQmCC"
+   },
+   24948: hh => {
+     hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJElEQVR4nGMwsIpkIAYzkKrwPxLGKsZAc4UMaJh8hdQPHoIKAboeZhN3YNlSAAAAAElFTkSuQmCC"
```

#### 159. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2179-L2180` → after: `L22586-L22587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR22586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L22586-L22587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L22586-L22587) · [Before (L2179-L2180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L2179-L2180)

```diff
-   42221: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
+   24954: hh => {
+     hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAMUlEQVR4nGMwsIpkIAYzoAn8R8MM2BSiK/qPrJiQov8wxWQrxMkm2USiPUNS8OANcADc3H37DfNNQQAAAABJRU5ErkJggg=="
```

#### 160. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2182-L2183` → after: `L22589-L22590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR22589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L22589-L22590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L22589-L22590) · [Before (L2182-L2183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/112.js#L2182-L2183)

```diff
-   42230: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
+   24957: hh => {
+     hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAKElEQVR4nGMwsIpkIAYzIHH+48AMyApxKfoPU0yRQgZsYkNJIcEABwCQU3/5LLo7QwAAAABJRU5ErkJggg=="
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/113.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/113.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787)

#### 1. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/113.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/113.js#L2)

```diff
- export const ids = [113];
+ export const ids = [113, 296, 315];
```

#### 2. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L4-L6` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/113.js#L4-L11) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/113.js#L4-L6)

```diff
-   8287: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       reportCarriedGlLossWait: () => sZ
+   8276: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => vh,
+       f: () => Zh,
+       j: () => Wh,
+       n: () => Oh,
+       p: () => Th,
+       r: () => Hh
```

#### 3. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L8` → after: `L13-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L13-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/113.js#L13-L106) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/113.js#L8)

```diff
-     var aZ = QZ(7329);
+     var xh = Bh(1748),
+       Vh = Bh(8281);
+     const kh = "skyblock_hub";
+ 
+     function Oh() {
+       var hh;
+       const bh = (0, xh.c)();
+       return bh.gameNameWithVariation !== kh || null === bh.websocketUrl ? null : `${bh.websocketUrl} ${null!==(hh=bh.lobbyName)&&void 0!==hh?hh:""}`
+     }
+     const vh = new Map([
+         ["richest", "rich"],
+         ["skill_level_v2_foraging", "forag"],
+         ["skill_level_v2_combat", "combat"],
+         ["skill_level_v2_mining", "mining"],
+         ["skill_level_v2_farming", "farm"],
+         ["skill_level_v2_fishing", "fish"]
+ ... (78 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L12` → after: `L134-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/113.js#L134-L135) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/113.js#L12)

```diff
-         (0, aZ.b)(ZZ.message, ZZ.code, void 0, {}, {})
+         const Bh = JSON.parse(hh);
+         return Bh && "object" === typeof Bh ? Bh : bh
```

#### 5. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14` → after: `L137-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L137-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/113.js#L137-L149) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/113.js#L14)

```diff
-         console.warn("Couldn't report the last page's WebGL context wait", fZ)
+         return void 0 !== Bh && console.error(`Couldn't parse ${Bh}`, xh), bh
+       }
+     }
+ 
+     function oh(hh) {
+       return nh(hh, null, "a leaderboard's rows")
+     }
+ 
+     function Wh(hh, bh) {
+       var Bh, xh;
+       return null !== bh && void 0 !== bh ? bh : {
+         status: null !== (Bh = hh.status) && void 0 !== Bh ? Bh : "loading",
+         entries: null !== (xh = hh.entries) && void 0 !== xh ? xh : []
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/114.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/114.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731)

#### 1. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L4-L332` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/114.js#L4-L6) · [Before (L4-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/114.js#L4-L332)

```diff
-   8304: ZZ => {
-     function fZ(ZZ) {
-       return ZZ instanceof Map ? ZZ.clear = ZZ.delete = ZZ.set = function() {
-         throw new Error("map is read-only")
-       } : ZZ instanceof Set && (ZZ.add = ZZ.clear = ZZ.delete = function() {
-         throw new Error("set is read-only")
-       }), Object.freeze(ZZ), Object.getOwnPropertyNames(ZZ).forEach((QZ => {
-         const aZ = ZZ[QZ],
-           sZ = typeof aZ;
-         "object" !== sZ && "function" !== sZ || Object.isFrozen(aZ) || fZ(aZ)
-       })), ZZ
-     }
-     class QZ {
-       constructor(ZZ) {
-         void 0 === ZZ.data && (ZZ.data = {}), this.data = ZZ.data, this.isMatchIgnored = !1
-       }
- ... (313 more removed lines; see GitHub link above)
+   8290: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       reportCarriedGlLossWait: () => Vh
```

#### 2. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L334-L450` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/114.js#L8) · [Before (L334-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/114.js#L334-L450)

```diff
- 
-     function VZ(ZZ, fZ) {
-       "." === ZZ.input[ZZ.index - 1] && fZ.ignoreMatch()
-     }
- 
-     function DZ(ZZ, fZ) {
-       void 0 !== ZZ.className && (ZZ.scope = ZZ.className, delete ZZ.className)
-     }
- 
-     function YZ(ZZ, fZ) {
-       fZ && ZZ.beginKeywords && (ZZ.KC = "\\b(" + ZZ.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", ZZ.__beforeBegin = VZ, ZZ.keywords = ZZ.keywords || ZZ.beginKeywords, delete ZZ.beginKeywords, void 0 === ZZ.relevance && (ZZ.relevance = 0))
-     }
- 
-     function OZ(ZZ, fZ) {
-       Array.isArray(ZZ.illegal) && (ZZ.illegal = uZ(...ZZ.illegal))
-     }
- ... (101 more removed lines; see GitHub link above)
+     var xh = Bh(7370);
```

#### 3. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L453-L477` → after: `L11-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/114.js#L11-L14) · [Before (L453-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/114.js#L453-L477)

```diff
-       function fZ(fZ, QZ) {
-         return new RegExp(gZ(fZ), "m" + (ZZ.case_insensitive ? "i" : "") + (ZZ.unicodeRegex ? "u" : "") + (QZ ? "g" : ""))
-       }
-       class QZ {
-         constructor() {
-           this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
-         }
-         addRule(ZZ, fZ) {
-           fZ.position = this.position++, this.matchIndexes[this.matchAt] = fZ, this.regexes.push([fZ, ZZ]), this.matchAt += qZ(ZZ) + 1
-         }
-         compile() {
-           0 === this.regexes.length && (this.exec = () => null);
-           const ZZ = this.regexes.map((ZZ => ZZ[1]));
-           this.matcherRe = fZ(hZ(ZZ, {
-             joinWith: "|"
-           }), !0), this.lastIndex = 0
- ... (9 more removed lines; see GitHub link above)
+       try {
+         (0, xh.b)(hh.message, hh.code, void 0, {}, {})
+       } catch (bh) {
+         console.warn("Couldn't report the last page's WebGL context wait", bh)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/115.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/115.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387)

#### 1. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L4-L18` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/115.js#L4) · [Before (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/115.js#L4-L18)

```diff
-   8316: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => uZ
-     });
-     const aZ = '# Callbacks\n\nPlayers can use World Code in custom worlds get functions they\'ve written to run when game events happen. These special functions are called callbacks. The world code can be viewed by pressing F8 by default. Initially the world code will have this  … [truncated]
-       sZ = '# Client Options\n\nA player\'s "Client Options" impact what they are capable of doing in the world. For example you can give them a double jump by setting the player\'s `airJumpCount` to `1`. Alternatively their health bar can be increased by setting their `maxHealth … [truncated]
-       GZ = '# Entity Settings\n\nAn "Entity Setting" impacts how a player sees or interacts with another player or entity.\nE.g. Player 1 could have an otherEntitySetting for entity 2 as opacity set to 0.5. This means player 1 sees entity 2 as partly see-through. Player1 is the r … [truncated]
-       pZ = '# Mob Settings\n\nThese impact the behaviour of mobs, what they look like, and how they sound. These can either be set on a per-mob basis or the default can be set for all mobs of a particular type.\nThese API methods allow you to modify mob settings:\n\n```js\n/**\n  … [truncated]
-       yZ = '# Vehicle Settings\n\nA vehicle is something you get into and ride, like a boat or a kart. A physics type is a list of settings describing how something moves - its weight, speed, steering, and so on. The two are separate: riding a vehicle normally changes your physic … [truncated]
-       rZ = "# API Reference\n\n## addCustomKillfeedMessage\nAdd a custom killfeed message to the killfeed\n\n### Parameters:\n| Parameter | Type | Description |\n|-----------|------|-------------|\n| killer | ` { eId: EntityId } \\| { name: string; colour: string } ` | The entity … [truncated]
-     var NZ = QZ(8321),
-       gZ = QZ(8323);
-     const IZ = '# How-Tos\n\nThis contains a quick list of tutorials for some features that may be harder to understand on first glance.\n\n## Variations\n\nCustom games now support *variations*, which allow you to create your own alterations of gameplay.\n\n### Custom Games\n\nI … [truncated]
-       CZ = '# Snippets\n\nShort pieces of code to copy into a code block and change to suit your world. In a code block or board, `myId` is the player who ran it. In World Code, use the player ID a callback is given instead.\n\n## Make the player jump\n\nSets the player\'s veloci … [truncated]
- 
+   8306: hh => {
```

#### 2. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20` → after: `L6-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L6-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/115.js#L6-L22) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/115.js#L20)

```diff
-       return ZZ.split("\n").filter((ZZ => ZZ.startsWith("## "))).map((ZZ => ZZ.replace(/^## (.+)$/gm, "$1").trim()))
+       return hh instanceof Map ? hh.clear = hh.delete = hh.set = function() {
+         throw new Error("map is read-only")
+       } : hh instanceof Set && (hh.add = hh.clear = hh.delete = function() {
+         throw new Error("set is read-only")
+       }), Object.freeze(hh), Object.getOwnPropertyNames(hh).forEach((Bh => {
+         const xh = hh[Bh],
+           Vh = typeof xh;
+         "object" !== Vh && "function" !== Vh || Object.isFrozen(xh) || bh(xh)
+       })), hh
+     }
+     class Bh {
+       constructor(hh) {
+         void 0 === hh.data && (hh.data = {}), this.data = hh.data, this.isMatchIgnored = !1
+       }
+       ignoreMatch() {
+         this.isMatchIgnored = !0
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/115.js#L26) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/115.js#L24)

```diff
-       return ZZ.split("\n").map(((ZZ, fZ) => 0 === fZ ? ZZ.trim() : ZZ.trim().replace(/^# ?/gm, " "))).join("\n\n")
+       return hh.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
```

#### 4. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L131-L134` → after: `L30-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/115.js#L30-L140) · [Before (L131-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/115.js#L131-L134)

```diff
-       try {
-         return decodeURIComponent(ZZ.slice(1))
-       } catch {
-         return ZZ.slice(1)
+       const bh = Object.create(null);
+       for (const kh in hh) bh[kh] = hh[kh];
+       for (var Bh = arguments.length, xh = new Array(Bh > 1 ? Bh - 1 : 0), Vh = 1; Vh < Bh; Vh++) xh[Vh - 1] = arguments[Vh];
+       return xh.forEach((function(hh) {
+         for (const Bh in hh) bh[Bh] = hh[Bh]
+       })), bh
+     }
+     const kh = hh => !!hh.scope;
+     class Oh {
+       constructor(hh, bh) {
+         this.buffer = "", this.classPrefix = bh.classPrefix, hh.walk(this)
+       }
+       addText(hh) {
+         this.buffer += xh(hh)
+       }
+       openNode(hh) {
+ ... (95 more added lines; see GitHub link above)
```
