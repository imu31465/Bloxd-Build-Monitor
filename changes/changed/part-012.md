# Changed — Bundle Modifications Report (Part 012 / 084)

- **Updated at**: `2026-12-24T23:35 JST`
- **Part**: `12 / 84` (**316** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 011](part-011.md) · [Part 013 →](part-013.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/158.js` (teh2lt.de3f7299 → 4rici8.5a649d89 · continued)

- **File**: `bundles/bloxd.io/chunks/js/158.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056)

#### 1. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/158.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/158.js#L2)

```diff
- export const ids = [158, 159];
+ export const ids = [158];
```

#### 2. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L4-L7` → after: `L4-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L4-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/158.js#L4-L446) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/158.js#L4-L7)

```diff
-   8101: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => fV,
-       c: () => lV
+   10704: (ii, ui, Ui) => {
+     function ei(ii) {
+       return ei = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
+         return typeof ii
+       } : function(ii) {
+         return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
+       }, ei(ii)
+     }
+     Object.defineProperty(ui, "__esModule", {
+       value: !0
+     }), ui.default = void 0;
+     var Ri = Si(Ui(1320)),
+       Wi = function(ii, ui) {
+         if (!ui && ii && ii.__esModule) return ii;
+         if (null === ii || "object" !== ei(ii) && "function" !== typeof ii) return {
+           default: ii
+ ... (427 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L9-L28` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/158.js#L448-L449) · [Before (L9-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/158.js#L9-L28)

```diff
-     var kV = FV(1572),
-       iV = FV(2019);
-     async function lV(VV, GV) {
-       try {
-         return await iV.e.getGame(VV, GV, !0)
-       } catch (FV) {
-         if ((0, iV.f)(FV)) throw FV;
-         return console.error("Failed to get game, asking again", FV), await iV.e.getGame(VV, GV, !0)
-       }
-     }
-     async function fV(VV) {
-       const GV = await fetch(`${kV.clientSideServerUrls.s3Url}/${VV}`, {
-         headers: {
-           Accept: "application/json"
-         }
-       });
- ... (4 more removed lines; see GitHub link above)
+     var ti = Oi;
+     ui.default = ti
```

#### 4. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L30-L36` → after: `L451-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L451-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/158.js#L451-L520) · [Before (L30-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/158.js#L30-L36)

```diff
-   13157: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => MV,
-       h: () => yV,
-       l: () => IV,
-       n: () => XV,
-       q: () => LV
+   10698: (ii, ui, Ui) => {
+     var ei;
+     ui.e = void 0;
+     var Ri = ((ei = Ui(10704)) && ei.__esModule ? ei : {
+       default: ei
+     }).default;
+     ui.e = Ri
+   },
+   10716: (ii, ui) => {
+     Object.defineProperty(ui, "__esModule", {
+       value: !0
+     }), ui.capitalize = function(ii) {
+       return ii.charAt(0).toUpperCase() + ii.substr(1)
+     }, ui.clamp = function(ii, ui, Ui) {
+       return Math.min(Math.max(ii, ui), Ui)
+     }
+ ... (54 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L38-L104` → after: `L522-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L522-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/158.js#L522-L794) · [Before (L38-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/158.js#L38-L104)

```diff
-     var kV = FV(453),
-       iV = FV(1614),
-       lV = FV(2459);
-     const fV = 5e3;
- 
-     function KV(VV) {
-       return VV.code !== kV.o.REQUEST_TO_MATCHMAKING || !0 === VV.debugResult.uG ? null : void 0 !== VV.debugResult.error ? (0, lV.c)(VV.debugResult.error) ? "unreachable" : null : VV.message === kV.p || VV.message === kV.m ? "noServer" : null
-     }
- 
-     function yV(VV, GV) {
-       return iV.c.errorWithCode(VV, kV.o.REQUEST_TO_MATCHMAKING, {
-         severity: "low",
-         ...void 0 !== GV && Number.isFinite(GV) ? {
-           retryAfterMs: GV
-         } : {}
-       })
- ... (51 more removed lines; see GitHub link above)
+     var ei = function() {
+         if ("undefined" !== typeof Map) return Map;
+ 
+         function ii(ii, ui) {
+           var Ui = -1;
+           return ii.some((function(ii, ei) {
+             return ii[0] === ui && (Ui = ei, !0)
+           })), Ui
+         }
+         return function() {
+           function ui() {
+             this.__entries__ = []
+           }
+           return Object.defineProperty(ui.prototype, "size", {
+             get: function() {
+               return this.__entries__.length
+ ... (257 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L106-L248` → after: `L796-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L796-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/158.js#L796-L799) · [Before (L106-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/158.js#L106-L248)

```diff
-         if (!kV.result.isError()) return FV.placed(), kV;
-         const VV = kV.result.asError(),
-           {
-             retryAfterMs: IV,
-             ...dV
-           } = VV.debugResult,
-           XV = void 0 === IV ? KV(VV) : null;
-         if (void 0 === IV && null === XV) return kV;
-         const MV = await FV.waitToAskAgain(null !== IV && void 0 !== IV ? IV : fV, null === XV ? null : null !== (yV = kV.askedAt) && void 0 !== yV ? yV : kV.at);
-         if ("left" === MV) return null;
-         if ("over" === MV) {
-           if (null !== XV && !lV) return kV;
-           return {
-             result: iV.c.errorWithCode(VV.message, VV.code, {
-               ...dV,
-               serverWaitEnded: !0
- ... (127 more removed lines; see GitHub link above)
+         return (ui = ti.get(this))[ii].apply(ui, arguments)
+       }
+     }));
+     const qi = "undefined" !== typeof Wi.ResizeObserver ? Wi.ResizeObserver : Ti
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/159.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/159.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb)

#### 1. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L4` → after: `L5-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L5-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/159.js#L5-L343) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/159.js#L4)

```diff
-   8101: (VV, GV, FV) => {
+   41658: (ii, ui) => {
+     var Ui = "anchor",
+       ei = [9875],
+       Ri = "f13d",
+       Wi = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
+     ui.d = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [576, 512, ei, Ri, Wi]
+     }, ui.e = ui.d
+   },
+   11019: (ii, ui) => {
+     Object.defineProperty(ui, "__esModule", {
+       value: !0
+     });
+     var Ui = "bolt",
+ ... (323 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L6-L7` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/159.js#L345) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/159.js#L6-L7)

```diff
-       b: () => fV,
-       c: () => lV
+       d: () => mi
```

#### 3. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L9-L17` → after: `L347-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L347-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/159.js#L347-L366) · [Before (L9-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/159.js#L9-L17)

```diff
-     var kV = FV(1572),
-       iV = FV(2019);
-     async function lV(VV, GV) {
-       try {
-         return await iV.e.getGame(VV, GV, !0)
-       } catch (FV) {
-         if ((0, iV.f)(FV)) throw FV;
-         return console.error("Failed to get game, asking again", FV), await iV.e.getGame(VV, GV, !0)
-       }
+     var ei = Ui(80);
+     const Ri = ei.useLayoutEffect;
+     const Wi = function(ii) {
+       var ui = (0, ei.useRef)(ii);
+       return Ri((function() {
+         ui.current = ii
+       })), ui
+     };
+     var mi = function(ii) {
+       var ui = Wi(ii);
+       (0, ei.useEffect)((function() {
+         var ii = function(ii) {
+           var Ui;
+           if (null != ui.current && (Ui = ui.current(ii)), ii.defaultPrevented && (ii.returnValue = ""), "string" === typeof Ui) return ii.returnValue = Ui, Ui
+         };
+         return window.addEventListener("beforeunload", ii),
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L19-L41` → after: `L368-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L368-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/159.js#L368-L482) · [Before (L19-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/159.js#L19-L41)

```diff
-     async function fV(VV) {
-       const GV = await fetch(`${kV.clientSideServerUrls.s3Url}/${VV}`, {
-         headers: {
-           Accept: "application/json"
-         }
-       });
-       if (404 === GV.status || 403 === GV.status) return null;
-       if (!GV.ok) throw new Error(`Failed to download the texture pack (${GV.status})`);
-       return await GV.json()
-     }
-   },
-   44358: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       gamePackSource: () => iV
-     });
-     var kV = FV(8101);
- ... (7 more removed lines; see GitHub link above)
+   },
+   42328: ii => {
+     var ui, Ui = "undefined" !== typeof window ? window.navigator.userAgent : "",
+       ei = /OS X/.test(Ui),
+       Ri = /Opera/.test(Ui),
+       Wi = !/like Gecko/.test(Ui) && !Ri,
+       mi = ii.exports = {
+         0: ei ? "<menu>" : "<UNK>",
+         1: "<mouse 1>",
+         2: "<mouse 2>",
+         3: "<break>",
+         4: "<mouse 3>",
+         5: "<mouse 4>",
+         6: "<mouse 5>",
+         8: "<backspace>",
+         9: "<tab>",
+ ... (99 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/160.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/160.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786)

#### 1. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/160.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/160.js#L2)

```diff
- export const ids = [160, 165, 202];
+ export const ids = [160, 161];
```

#### 2. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4-L55` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/160.js#L4) · [Before (L4-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/160.js#L4-L55)

```diff
-   8133: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => dV,
-       c: () => IV
-     });
-     var kV = FV(76),
-       iV = FV(1979),
-       lV = FV(1565),
-       fV = FV(116),
-       KV = FV(6088),
-       yV = FV(1444);
- 
-     function IV() {
-       return !(0, fV.isMobile)()
-     }
- 
- ... (36 more removed lines; see GitHub link above)
+   8353: (ii, ui, Ui) => {
```

#### 3. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L58-L94` → after: `L7-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L7-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/160.js#L7-L92) · [Before (L58-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/160.js#L58-L94)

```diff
-       f: () => yV
-     });
-     var kV = FV(1897),
-       iV = FV(8115),
-       lV = FV(1444);
-     const fV = {
-       strict: "shaderPack:variantStrict",
-       nonStrict: "shaderPack:variantNonStrict",
-       terrain: "shaderPack:variantTerrain",
-       liquid: "shaderPack:variantLiquid",
-       model: "shaderPack:variantModel",
-       sky: "shaderPack:variantSky"
-     };
- 
-     function KV(VV) {
-       let {
- ... (21 more removed lines; see GitHub link above)
+       g: () => Wi
+     });
+     var ei = Ui(1478),
+       Ri = Ui(1996);
+     async function Wi(ii, ui) {
+       try {
+         return await Ri.d.getGame(ii, ui, !0)
+       } catch (Ui) {
+         if ((0, Ri.f)(Ui)) throw Ui;
+         return console.error("Failed to get game, asking again", Ui), await Ri.d.getGame(ii, ui, !0)
+       }
+     }
+     async function mi(ii) {
+       const ui = await fetch(`${ei.clientSideServerUrls.s3Url}/${ii}`, {
+         headers: {
+           Accept: "application/json"
+ ... (70 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L96-L220` → after: `L94-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L94-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/160.js#L94-L124) · [Before (L96-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/160.js#L96-L220)

```diff
-             })]
-           }, GV)
-         })), FV > 0 && (0, lV.jsx)("li", {
-           children: kV("shaderPack:moreErrors", {
-             count: String(FV)
-           })
-         })]
-       })
-     }
- 
-     function yV(VV) {
-       let {
-         className: GV,
-         label: FV,
-         diagnostics: iV,
-         t: fV
- ... (109 more removed lines; see GitHub link above)
+             }))
+           }(Ui, this.joinSignal) ? "again" : "left")
+       }
+       placed() {
+         this.shownWaiting && this.onWaiting(!1)
+       }
+     }
+     async function Di(ii, ui, Ui) {
+       let ei = ii,
+         Wi = !1;
+       for (;;) {
+         var Gi;
+         if (!ei.result.isError()) return Ui.placed(), ei;
+         const ii = ei.result.asError(),
+           {
+             retryAfterMs: Ii,
+ ... (15 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L226-L279` → after: `L131-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L131-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/160.js#L131-L141) · [Before (L226-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/160.js#L226-L279)

```diff
-   8115: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => KV,
-       d: () => fV,
-       f: () => lV
-     });
-     var kV = FV(8120);
-     const iV = [VV => VV.strict ? "strict" : "nonStrict", VV => VV.program];
- 
-     function lV(VV, GV) {
-       let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const kV = {};
-       for (const iV in FV) kV[iV] = `\0${iV}\0`;
-       return VV(GV, kV).replace(/\0(\w+)\0/g, ((VV, GV) => FV[GV]))
-     }
- 
- ... (38 more removed lines; see GitHub link above)
+   44338: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       gamePackSource: () => Ri
+     });
+     var ei = Ui(8353);
+ 
+     function Ri(ii) {
+       return {
+         packKey: async ui => (await (0, ei.g)(ii, ui)).customTexturePackKey,
+         fetchPack: ei.d
+       }
```

#### 6. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L282-L333` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/160.js#L144) · [Before (L282-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/160.js#L282-L333)

```diff
-   10423: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => MV
-     });
-     var kV = FV(76),
-       iV = FV(7961),
-       lV = FV(1565),
-       fV = FV(7957),
-       KV = FV(1444);
-     const yV = "\ue000",
-       IV = "\ue001",
-       dV = new RegExp(`([${yV}${IV}])`);
- 
-     function XV(VV) {
-       let {
-         href: GV,
- ... (36 more removed lines; see GitHub link above)
+   55511: (ii, ui, Ui) => {
```

#### 7. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L335-L572` → after: `L146-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L146-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/160.js#L146-L185) · [Before (L335-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/160.js#L335-L572)

```diff
-       ShaderPackPublishForm: () => oV
-     });
-     var kV = FV(76),
-       iV = FV(7961),
-       lV = FV(770),
-       fV = FV(8124),
-       KV = FV(1897),
-       yV = FV(1979),
-       IV = FV(2351),
-       dV = FV(1472),
-       XV = FV(10360),
-       MV = FV(10369),
-       LV = FV(2019),
-       jV = FV(1565),
-       RV = FV(10375),
-       eV = FV(10405),
- ... (222 more removed lines; see GitHub link above)
+       fetchGuestContext: () => Zi,
+       guestJoinTarget: () => Oi,
+       guestJoinWithPack: () => Qi,
+       guestPackForGame: () => Xi,
+       invalidateGuestTrafficCode: () => si
+     });
+     var ei = Ui(1515),
+       Ri = Ui(1478),
+       Wi = Ui(1996),
+       mi = Ui(121),
+       li = Ui(42206),
+       Gi = Ui(13466),
+       Ii = Ui(1399),
+       vi = Ui(41858),
+       Si = Ui(44338),
+       Pi = Ui(44078);
+ ... (24 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L575-L606` → after: `L188-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L188-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/160.js#L188-L198) · [Before (L575-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/160.js#L575-L606)

```diff
- 
-     function fV() {
-       return lV ??= Promise.all([FV.e(100), FV.e(176)]).then((() => FV(43867))).then((VV => {
-         let {
-           FORMER_BLOCK_IMAGE_NAMES: GV,
-           textureNameToIndex: FV,
-           textureAnimationData: lV
-         } = VV;
-         return iV ??= (0, kV.o)(FV, lV, GV), iV
-       })), lV
-     }
- 
-     function KV() {
-       if (null === iV) throw new Error("Shader pack textures read before loadShaderPackTextures");
-       return iV
-     }
- ... (16 more removed lines; see GitHub link above)
+     async function di() {
+       if ((null === zi || zi.hasExpired()) && (Yi ??= (0, Ii.fetchAnonymousUserContext)(!0, {
+           canPrompt: !1
+         }).then((ii => {
+           zi = ii
+         })).finally((() => {
+           Yi = null
+         })), await Yi), null === zi) throw new Error("no guest context to post as");
+       return zi.getMetricsCookies()
+     }
+     async function si() {
```

#### 9. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L608-L683` → after: `L200-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L200-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/160.js#L200-L217) · [Before (L608-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/160.js#L608-L683)

```diff
-       const FV = null !== (GV = VV.warnings) && void 0 !== GV ? GV : [],
-         kV = VV.errors.length > 0 && 0 === VV.moreErrors && VV.errors.every((VV => null !== VV.file && IV.some((GV => VV.message.includes(GV))) && FV.some((GV => GV.file === VV.file && GV.line === VV.line))));
-       return kV ? {
-         forWarnings: kV,
-         errors: FV,
-         warnings: []
-       } : {
-         forWarnings: kV,
-         errors: VV.errors,
-         warnings: FV
-       }
-     }
- 
-     function XV(VV, GV, FV) {
-       let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, KV.F)();
-       return MV(VV, VV.eW(GV, (0, fV.shaderPackTextures)()), FV, kV)
- ... (60 more removed lines; see GitHub link above)
+       await (null === (ii = zi) || void 0 === ii ? void 0 : ii.invalidateTrafficCode())
+     }
+     async function Oi(ii, ui, Ui) {
+       let mi = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+       Di();
+       const vi = null !== mi && void 0 !== mi ? mi : await (0, Ii.fetchAnonymousUserContext)(!0, {
+         canPrompt: !1
+       });
+       if (zi = vi, vi.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
+       const Si = await async function(ii, ui, Ui) {
+         const Ri = async Ri => {
+           const mi = performance.now();
+           let Ii;
+           try {
+             const mi = await Wi.d.matchmakePlayer(ii, ui, Ui, (0, li.b)(), Ri);
+             Ii = "gameServerHost" in mi ? ei.c.value(mi) : (0, Gi.g)(mi.failReason)
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L685-L689` → after: `L219-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L219-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/160.js#L219-L239) · [Before (L685-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/160.js#L685-L689)

```diff
-         };
-       return await (0, lV.replaceShaderPack)(VV, XV, GV) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), XV
-     }
- 
-     function jV(VV, GV, FV) {
+           return {
+             result: Ii,
+             at: performance.now(),
+             askedAt: mi
+           }
+         }, mi = new Gi.c((new AbortController).signal, (() => {})), Ii = await (0, Gi.m)(await Ri(!1), Ri, mi);
+         if (!Ii.result.isError()) return Ii.result.getValue();
+         const vi = Ii.result.asError(),
+           {
+             error: Si
+           } = vi.debugResult;
+         if (Si instanceof Error) throw Si;
+         if (void 0 !== Si) throw new Error(vi.message);
+         throw new Error(`matchmaking refused: ${vi.message}`)
+       }(vi, ui, ii), Zi = performance.now(), Xi = Ri.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(Si.gameServerHost);
+       if (Xi.isError()) throw new Error(`no socket URL for ${Si.gameServerHost}: ${Xi.asError().message}`);
+ ... (5 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L691-L803` → after: `L241-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L241-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/160.js#L241-L243) · [Before (L691-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/160.js#L691-L803)

```diff
-         headerVersion: (0, lV.pageShaderPackValidationVersion)(VV),
-         ok: 0 === GV.length,
-         errors: GV.slice(0, yV),
-         moreErrors: Math.max(0, GV.length - yV),
-         offInStrict: FV.offInStrict,
-         warnings: FV.warnings
-       }
-     }
-   },
-   8124: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => KV,
-       h: () => fV,
-       l: () => kV,
-       o: () => RV,
-       p: () => XV,
- ... (97 more removed lines; see GitHub link above)
+         target: {
+           ...await (0, Pi.d)(vi, Qi, Ui, !1),
+           postCookies: di
```

#### 12. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L805-L878` → after: `L245-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/160.js#L245-L246) · [Before (L805-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/160.js#L805-L878)

```diff
-         KV = new Set(iV.map((VV => {
-           let [GV] = VV;
-           return fV(GV)?.root ?? GV
-         }))),
-         yV = (VV, FV) => {
-           const kV = VV.replace(/_?0$/, "");
-           return (GV[FV]?.numAnimStates ?? 0) > 1 && !KV.has(kV) ? kV : VV
-         },
-         IV = new Map;
-       for (const [jV, RV] of iV) IV.set(RV, yV(fV(jV)?.root ?? jV, RV));
-       const dV = iV.reduce(((VV, GV) => {
-           let [, FV] = GV;
-           return Math.max(VV, FV + 1)
-         }), 0),
-         XV = Array.from({
-           length: dV
- ... (58 more removed lines; see GitHub link above)
+         matchedAt: Zi,
+         freshMs: Pi.c
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/161.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/161.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907)

#### 1. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/161.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/161.js#L2)

```diff
- export const ids = [161, 292];
+ export const ids = [161];
```

#### 2. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L4-L16230` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/161.js#L4) · [Before (L4-L16230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/161.js#L4-L16230)

```diff
-   39356: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => fV
-     });
-     var kV = FV(76);
-     const iV = 2e3,
-       lV = 10;
- 
-     function fV(VV) {
-       let {
-         waiting: GV,
-         store: FV,
-         data: fV,
-         arrived: KV,
-         onArrived: yV,
-         onGaveUp: IV
- ... (16211 more removed lines; see GitHub link above)
+   8353: (ii, ui, Ui) => {
```

#### 3. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L16233-L16235` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/161.js#L7) · [Before (L16233-L16235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/161.js#L16233-L16235)

```diff
-       e: () => IV,
-       g: () => RV,
-       j: () => jV
+       g: () => Wi
```

#### 4. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L16237-L16301` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/161.js#L9-L10) · [Before (L16237-L16301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/161.js#L16237-L16301)

```diff
-     var kV = FV(453),
-       iV = FV(1634),
-       lV = FV(1572),
-       fV = FV(1475),
-       KV = FV(2421);
-     const yV = {
-       offline: "homePage:onboardingNameNoAccount",
-       outdated: "general:updatedReloading",
-       busy: "homePage:changeNameTooFast",
-       server: "homePage:changeNameFailed"
-     };
- 
-     function IV(VV) {
-       return yV[VV]
-     }
- 
- ... (49 more removed lines; see GitHub link above)
+     var ei = Ui(1478),
+       Ri = Ui(1996);
```

#### 5. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L16409-L16416` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/161.js#L13) · [Before (L16409-L16416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/161.js#L16409-L16416)

```diff
-         const VV = IV(),
-           GV = navigator.gpu;
-         if (void 0 === VV || void 0 === GV) return !1;
-         const FV = await (0, fV.o)(GV, {
-           seed: !1,
-           compatibility: VV
-         });
-         return "string" !== typeof FV && FV.compatibility && !(0, fV.i)(FV.adapter)
+         return await Ri.d.getGame(ii, ui, !0)
```

#### 6. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L16418-L16623` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/161.js#L15-L16) · [Before (L16418-L16623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/161.js#L16418-L16623)

```diff
-         return console.error("WebGPU compatibility-mode adapter request failed.", VV), !1
-       }
-     }
-   },
-   9784: (VV, GV, FV) => {
-     function kV(VV) {
-       let GV = lV[VV];
-       const FV = VV.split(" ");
-       if (FV.splice(FV.length - 2, 2), FV.length > 0) {
-         const VV = FV.join(" "),
-           kV = iV[VV];
-         kV && (GV = kV)
-       }
-       return GV
-     }
-     FV.d(GV, {
- ... (190 more removed lines; see GitHub link above)
+         if ((0, Ri.f)(Ui)) throw Ui;
+         return console.error("Failed to get game, asking again", Ui), await Ri.d.getGame(ii, ui, !0)
```

#### 7. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L16626-L17009` → after: `L19-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L19-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/161.js#L19-L22) · [Before (L16626-L17009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/161.js#L16626-L17009)

```diff
-   },
-   9974: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => iV,
-       f: () => fV
-     });
-     const kV = [{
-       threshold: 10n ** 180n,
-       suffix: "NoQig"
-     }, {
-       threshold: 10n ** 177n,
-       suffix: "OcQig"
-     }, {
-       threshold: 10n ** 174n,
-       suffix: "SpQig"
-     }, {
- ... (368 more removed lines; see GitHub link above)
+     async function mi(ii) {
+       const ui = await fetch(`${ei.clientSideServerUrls.s3Url}/${ii}`, {
+         headers: {
+           Accept: "application/json"
```

#### 8. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L17011-L17180` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/161.js#L24-L27) · [Before (L17011-L17180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/161.js#L17011-L17180)

```diff
-       };
- 
-     function fV(VV) {
-       var GV;
-       return null !== (GV = lV[VV]) && void 0 !== GV ? GV : {
-         translationKey: ""
-       }
-     }
-     const KV = {
-       "Wood Enchanting Table": [{
-         min: 1,
-         max: 2
-       }, {
-         min: 3,
-         max: 4
-       }, {
- ... (154 more removed lines; see GitHub link above)
+       });
+       if (404 === ui.status || 403 === ui.status) return null;
+       if (!ui.ok) throw new Error(`Failed to download the texture pack (${ui.status})`);
+       return await ui.json()
```

#### 9. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L17183-L17195` → after: `L30-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L30-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/161.js#L30-L32) · [Before (L17183-L17195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/161.js#L17183-L17195)

```diff
-   39415: () => {},
-   8124: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => KV,
-       h: () => fV,
-       l: () => kV,
-       o: () => RV,
-       p: () => XV,
-       q: () => iV,
-       t: () => lV,
-       u: () => IV,
-       v: () => dV,
-       y: () => MV
+   44338: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       gamePackSource: () => Ri
```

#### 10. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L17197-L17256` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/161.js#L34) · [Before (L17197-L17256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/161.js#L17197-L17256)

```diff
-     const kV = 5;
- 
-     function iV(VV) {
-       return VV === kV
-     }
- 
-     function lV(VV) {
-       return [...VV.features]
-     }
-     const fV = 262144,
-       KV = 256,
-       yV = 256;
- 
-     function IV(VV) {
-       if ("object" !== typeof VV || null === VV || Array.isArray(VV)) return "The pack has no files.";
-       const GV = [];
- ... (44 more removed lines; see GitHub link above)
+     var ei = Ui(8353);
```

#### 11. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L17351-L17362` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/161.js#L38-L39) · [Before (L17351-L17362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/161.js#L17351-L17362)

```diff
-         named: [...MV].sort(((VV, GV) => {
-           let [FV] = VV, [kV] = GV;
-           return FV < kV ? -1 : FV > kV ? 1 : 0
-         })).map((VV => {
-           let [GV, FV] = VV;
-           return {
-             name: GV,
-             id: FV
-           }
-         })),
-         aliases: [...LV.values()],
-         layers: XV
+         packKey: async ui => (await (0, ei.g)(ii, ui)).customTexturePackKey,
+         fetchPack: ei.d
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/162.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/162.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e)

#### 1. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/162.js#L2)

```diff
- export const ids = [162, 165, 202];
+ export const ids = [162, 167, 204];
```

#### 2. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/162.js#L4)

```diff
-   8120: (VV, GV, FV) => {
+   8386: (ii, ui, Ui) => {
```

#### 3. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L6-L10` → after: `L6-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L6-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L6-L561) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/162.js#L6-L10)

```diff
-       b: () => kV.l,
-       f: () => iV,
-       h: () => kV.q
-     });
-     var kV = FV(8124);
+       e: () => vi,
+       h: () => Ii
+     });
+     var ei = Ui(80),
+       Ri = Ui(1939),
+       Wi = Ui(1470),
+       mi = Ui(121),
+       li = Ui(6413),
+       Gi = Ui(1366);
+ 
+     function Ii() {
+       return !(0, mi.isMobile)()
+     }
+ 
+     function vi(ii) {
+       let {
+ ... (540 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L16` → after: `L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L567) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/162.js#L16)

```diff
-   43874: (VV, GV, FV) => {
+   10630: (ii, ui, Ui) => {
```

#### 5. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L18-L101` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L569) · [Before (L18-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/162.js#L18-L101)

```diff
-       d: () => LV,
-       installListedShaderPack: () => MV
-     });
-     var kV = FV(7961),
-       iV = FV(8124),
-       lV = FV(1572),
-       fV = FV(10375),
-       KV = FV(8120),
-       yV = FV(5846),
-       IV = FV(5860),
-       dV = FV(10411),
-       XV = FV(10405);
-     async function MV(VV) {
-       const GV = await (0, fV.loadPageShaderPackCompiler)();
-       if (null === GV) return {
-         kind: "failed",
- ... (68 more removed lines; see GitHub link above)
+       b: () => mi,
```

#### 6. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L104` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L572) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/162.js#L104)

```diff
-     var kV = FV(8124);
+     var ei = Ui(8383);
```

#### 7. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L109` → after: `L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L577) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/162.js#L109)

```diff
-       return lV ??= Promise.all([FV.e(100), FV.e(176)]).then((() => FV(43867))).then((VV => {
+       return Wi ??= Promise.all([Ui.e(101), Ui.e(178)]).then((() => Ui(43852))).then((ii => {
```

#### 8. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L115` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L583) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/162.js#L115)

```diff
-         return iV ??= (0, kV.o)(FV, lV, GV), iV
+         return Ri ??= (0, ei.j)(Ui, Wi, ui), Ri
```

#### 9. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L124` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L592) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/162.js#L124)

```diff
-   10405: (VV, GV, FV) => {
+   10641: (ii, ui, Ui) => {
```

#### 10. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L126-L134` → after: `L594-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L594-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L594-L602) · [Before (L126-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/162.js#L126-L134)

```diff
-       b: () => dV,
-       e: () => LV,
-       h: () => XV
-     });
-     var kV = FV(5868),
-       iV = FV(10409),
-       lV = FV(10411),
-       fV = FV(10393),
-       KV = FV(817);
+       c: () => vi,
+       g: () => Di,
+       i: () => Si
+     });
+     var ei = Ui(6174),
+       Ri = Ui(10646),
+       Wi = Ui(10652),
+       mi = Ui(10630),
+       li = Ui(792);
```

#### 11. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L140` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L608) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/162.js#L140)

```diff
-       const FV = null !== (GV = VV.warnings) && void 0 !== GV ? GV : [],
+       const Ui = null !== (ui = ii.warnings) && void 0 !== ui ? ui : [],
```

#### 12. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L154-L155` → after: `L622-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L622-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L622-L623) · [Before (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/162.js#L154-L155)

```diff
-       let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, KV.F)();
-       return MV(VV, VV.eW(GV, (0, fV.shaderPackTextures)()), FV, kV)
+       let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, li.z)();
+       return Pi(ii, ii.JF(ui, (0, mi.shaderPackTextures)()), Ui, ei)
```

#### 13. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L161` → after: `L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L629) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/162.js#L161)

```diff
-         return (0, KV.b)(VV, "validate the shader pack")
+         return (0, li.d)(ii, "validate the shader pack")
```

#### 14. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L164` → after: `L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L632) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/162.js#L164)

```diff
-       if (void 0 !== FV && (0, kV.w)(FV)) return jV(VV, [], GV);
+       if (void 0 !== Ui && (0, ei.y)(Ui)) return Zi(ii, [], ui);
```

#### 15. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L197` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L665) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/162.js#L197)

```diff
-         return yV ? null : jV(VV, VV.wW(FV.flat()), GV)
+         return Gi ? null : Zi(ii, ii.Rx(Ui.flat()), ui)
```

#### 16. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L206` → after: `L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L674) · [Before (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/162.js#L206)

```diff
-       let yV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => GV.eW((0, lV.storedShaderPackFiles)(VV), (0, fV.shaderPackTextures)());
+       let Gi = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => ui.JF((0, Wi.storedShaderPackFiles)(ii), (0, mi.shaderPackTextures)());
```

#### 17. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L208` → after: `L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L676) · [Before (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/162.js#L208)

```diff
-       const IV = await MV(GV, yV(), (0, iV.shippedPresetOf)(VV), (0, KV.F)());
+       const Ii = await Pi(ui, Gi(), (0, Ri.shippedPresetOf)(ii), (0, li.z)());
```

#### 18. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L213` → after: `L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L681) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/162.js#L213)

```diff
-           validation: dV ? IV : {
+           validation: vi ? Ii : {
```

#### 19. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L232` → after: `L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L700) · [Before (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/162.js#L232)

```diff
-   8124: (VV, GV, FV) => {
+   8383: (ii, ui, Ui) => {
```

#### 20. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L236-L237` → after: `L706-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L706-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L706-L707) · [Before (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/162.js#L236-L237)

```diff
-       l: () => kV,
-       o: () => RV,
+       j: () => Xi,
+       n: () => Si,
```

#### 21. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L239-L243` → after: `L709-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L709-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L709-L711) · [Before (L239-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/162.js#L239-L243)

```diff
-       q: () => iV,
-       t: () => lV,
-       u: () => IV,
-       v: () => dV,
-       y: () => MV
+       s: () => Wi,
+       w: () => Ii,
+       z: () => vi
```

#### 22. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L262` → after: `L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L730) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/162.js#L262)

```diff
-         if ("string" !== typeof kV) return `${FV} isn't text.`;
+         if ("string" !== typeof ei) return `${Ui} isn't text.`;
```

#### 23. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L271` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L739) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/162.js#L271)

```diff
-           if (VV.length > KV) return `The pack has more than ${KV} .wgsl files.`;
+           if (ii.length > li) return `The pack has more than ${li} .wgsl files.`;
```

#### 24. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L279` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L747) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/162.js#L279)

```diff
-             if (GV.has(FV)) return `The pack has two files at ${FV}.`;
+             if (ui.has(Ui)) return `The pack has two files at ${Ui}.`;
```

#### 25. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L282` → after: `L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L750) · [Before (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/162.js#L282)

```diff
-           return MV(VV) > fV ? `The pack's .wgsl files are over ${fV/1024} KB in total.` : null
+           return Pi(ii) > mi ? `The pack's .wgsl files are over ${mi/1024} KB in total.` : null
```

#### 26. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L307-L310` → after: `L775-L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L775-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L775-L778) · [Before (L307-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/162.js#L307-L310)

```diff
-       if (!VV.toLowerCase().endsWith(".wgsl")) return `${VV} isn't a .wgsl file.`;
-       if (VV.length > yV) return `A file path is over ${yV} characters.`;
-       if (VV.includes("\\") || /[\u0000-\u001f]/.test(VV)) return `${VV} isn't a valid file path.`;
-       return VV.split("/").some((VV => "" === VV || "." === VV || ".." === VV)) ? `${VV} isn't a valid file path.` : null
+       if (!ii.toLowerCase().endsWith(".wgsl")) return `${ii} isn't a .wgsl file.`;
+       if (ii.length > Gi) return `A file path is over ${Gi} characters.`;
+       if (ii.includes("\\") || /[\u0000-\u001f]/.test(ii)) return `${ii} isn't a valid file path.`;
+       return ii.split("/").some((ii => "" === ii || "." === ii || ".." === ii)) ? `${ii} isn't a valid file path.` : null
```

#### 27. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L343` → after: `L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L811) · [Before (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/162.js#L343)

```diff
-           return (GV[FV]?.numAnimStates ?? 0) > 1 && !KV.has(kV) ? kV : VV
+           return (ui[Ui]?.numAnimStates ?? 0) > 1 && !li.has(ei) ? ei : ii
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/163.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/163.js` (46 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838)

#### 1. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/163.js#L2)

```diff
- export const ids = [163, 165, 202, 203, 207];
+ export const ids = [163, 293];
```

#### 2. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/163.js#L4)

```diff
-   8120: (VV, GV, FV) => {
+   39395: (ii, ui, Ui) => {
```

#### 3. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L6-L8` → after: `L6-L16177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L6-L16177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L6-L16177) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/163.js#L6-L8)

```diff
-       b: () => kV.l,
-       f: () => iV,
-       h: () => kV.q
+       d: () => mi
+     });
+     var ei = Ui(80);
+     const Ri = 2e3,
+       Wi = 10;
+ 
+     function mi(ii) {
+       let {
+         waiting: ui,
+         store: Ui,
+         data: mi,
+         arrived: li,
+         onArrived: Gi,
+         onGaveUp: Ii
+       } = ii;
+       const vi = (0, ei.useRef)({
+ ... (16156 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L10-L14` → after: `L16179-L16187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16179-L16187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16179-L16187) · [Before (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/163.js#L10-L14)

```diff
-     var kV = FV(8124);
-     const iV = [!1, !0].flatMap((VV => ["terrain", "liquid", "model", "sky"].map((GV => ({
-       strict: VV,
-       program: GV
-     })))))
+     var ei = Ui(22);
+ 
+     function Ri(ii, ui) {
+       return ii && !ui
+     }
+ 
+     function Wi() {
+       return Ri(ei.c.get("isTouchScreen"), ei.c.get("clientEscMenuOptions").touchActionButtons)
+     }
```

#### 5. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L16-L45` → after: `L16189-L16214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16189-L16214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16189-L16214) · [Before (L16-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/163.js#L16-L45)

```diff
-   10411: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       forgetOwnShaderPack: () => OV,
-       forgetShaderPackActiveHint: () => UV,
-       isOtherApiVersion: () => BV,
-       isShaderPackActive: () => pV,
-       loadOwnShaderPack: () => oV,
-       pageShaderPackValidationVersion: () => mV,
-       reconcileStoredShaderPackHint: () => CV,
-       removeShaderPack: () => TV,
-       removeShaderPackIf: () => cV,
-       replaceShaderPack: () => tV,
-       restoreOwnShaderPack: () => wV,
-       saveShaderPack: () => gV,
-       shaderPackNeedsCheck: () => DV,
-       storedPackOutcome: () => aV,
- ... (14 more removed lines; see GitHub link above)
+   39367: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => ei
+     });
+     const ei = (0, Ui(1881).e)((ii => ii.PadLobbyShortcuts))
+   },
+   39361: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       C: () => Pi,
+       E: () => Gi,
+       I: () => vi,
+       L: () => Yi,
+       c: () => Wi,
+       g: () => Ri,
+       h: () => li,
+       k: () => Si,
+ ... (10 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L47-L54` → after: `L16216-L16219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16216-L16219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16216-L16219) · [Before (L47-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/163.js#L47-L54)

```diff
-     function LV(VV, GV, FV) {
-       return {
-         manifest: VV.manifest,
-         files: (0, kV.v)(VV.files),
-         validation: GV,
-         ...FV && {
-           listing: FV
-         }
+     function mi(ii) {
+       if ("" !== ii) return {
+         "--team": (0, ei.M)(ii),
+         "--teamText": (0, ei.N)(ii)
```

#### 7. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L59-L62` → after: `L16224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16224) · [Before (L59-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/163.js#L59-L62)

```diff
-       return Object.keys(VV.files).map((GV => ({
-         path: GV,
-         source: VV.files[GV]
-       })))
+       return `${(0,ei.K)(ii)} Bed`
```

#### 8. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L67-L68` → after: `L16228-L16229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16228-L16229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16228-L16229) · [Before (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/163.js#L67-L68)

```diff
-       const GV = RV.then(VV);
-       return RV = GV.catch((() => {})), GV
+       const ui = /^_?(\w+) Bed$/.exec(ii);
+       return ui ? (0, ei.B)(ui[1]) : null
```

#### 9. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L72-L75` → after: `L16233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16233) · [Before (L72-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/163.js#L72-L75)

```diff
-       return eV((async () => {
-         const FV = await qV(VV, GV);
-         return FV && void 0 === VV.preset && await lV.g.removeItem(XV), FV
-       }))
+       return ii(`${Ri}team_${ui}`)
```

#### 10. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L79-L82` → after: `L16237-L16247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16237-L16247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16237-L16247) · [Before (L79-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/163.js#L79-L82)

```diff
-       return eV((async () => {
-         const FV = await (0, IV.i)(!0);
-         return !(null !== FV && void 0 === FV.preset && !await lV.g.setItem(XV, FV)) && (null === VV ? (await AV(), !0) : qV(VV, GV))
-       }))
+       return [...ii.filter((ii => {
+         let [Ui] = ii;
+         return Ui === ui
+       })), ...ii.filter((ii => {
+         let [Ui] = ii;
+         return Ui !== ui
+       }))]
+     }
+ 
+     function Si(ii, ui) {
+       return ii(`${Ri}phase_${ui}`)
```

#### 11. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L86` → after: `L16251-L16309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16251-L16309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16251-L16309) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/163.js#L86)

```diff
-       return eV((async () => {
+       switch (ii) {
+         case "moonstone2":
+         case "moonstone3":
+           return "Moonstone";
+         case "diamond2":
+         case "diamond3":
+           return "Diamond";
+         case "centreGensRare":
+           return "Rare Lucky Block";
+         case "outerGensSuper":
+           return "Super Lucky Block";
+         case "bedsGone":
+           return "Red Bed";
+         case "unfortifyBeds":
+         case "slowerRespawns":
+           return null
+ ... (43 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L88-L89` → after: `L16311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16311) · [Before (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/163.js#L88-L89)

```diff
-         const FV = null !== (GV = await lV.g.getItem(XV)) && void 0 !== GV ? GV : null;
-         return null !== FV && await qV(FV, VV) ? (await lV.g.removeItem(XV), FV) : null
+         return (null === (Ri = ii[ui]) || void 0 === Ri ? void 0 : Ri.inventoryAmount) === Ui[ei]
```

#### 13. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L94` → after: `L16336-L16360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16336-L16360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16336-L16360) · [Before (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/163.js#L94)

```diff
-       return null !== (VV = await lV.g.getItem(XV)) && void 0 !== VV ? VV : null
+       let ui = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+       return null !== (ii = await ei.g.getItem(Ri, ui)) && void 0 !== ii ? ii : null
+     }
+   },
+   38974: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => Yi,
+       i: () => Ii,
+       l: () => Xi,
+       n: () => Zi
+     });
+     var ei = Ui(433),
+       Ri = Ui(1545),
+       Wi = Ui(1478),
+       mi = Ui(1399),
+       li = Ui(2363);
+ ... (9 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L97-L100` → after: `L16363-L16364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16363-L16364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16363-L16364) · [Before (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/163.js#L97-L100)

```diff
-     function OV() {
-       return eV((async () => {
-         await lV.g.removeItem(XV)
-       }))
+     function vi(ii) {
+       return (0, li.b)(ii) ? "outdated" : ii instanceof ei.d ? 429 === ii.httpCode ? "busy" : "server" : "offline"
```

#### 15. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L104` → after: `L16368-L16391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16368-L16391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16368-L16391) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/163.js#L104)

```diff
-       return eV((async () => JSON.stringify(await (0, IV.i)()) === JSON.stringify(VV) && (null === GV ? (await AV(), !0) : qV(GV, FV))))
+       return (0, mi.postJsonWithMetricsCookiesAndJsonResponse)(`${Wi.clientSideServerUrls.indexUrl}${ui}`, Ui, {
+         retries: 3
+       }, ii.getMetricsCookies()).catch((ii => (console.error("Bad response from the server when trying to change name:", ui, ii), {
+         outcome: "failed",
+         failure: vi(ii)
+       })))
+     }
+ 
+     function Pi(ii) {
+       return "outcome" in ii && "failed" === ii.outcome
+     }
+ 
+     function Di(ii) {
+       return console.error("Error when trying to get with new name from DB", ii), {
+         outcome: "refused",
+         message: ii
+ ... (8 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L107-L108` → after: `L16394-L16402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16394-L16402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16394-L16402) · [Before (L107-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/163.js#L107-L108)

```diff
-       const FV = await lV.g.setItem(IV.e, VV);
-       return FV && JV(VV, GV), FV
+       const Ui = await Si(ii, "/index/name/update", {
+         name: ui
+       });
+       return Pi(Ui) ? Ui : "err" in Ui ? Di(Ui.err) : Ui.nameExists ? {
+         outcome: "taken"
+       } : (ii.setPlayerName(ui), {
+         outcome: "changed",
+         name: ui
+       })
```

#### 17. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L110-L111` → after: `L16404-L16437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16404-L16437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16404-L16437) · [Before (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/163.js#L110-L111)

```diff
-     async function AV() {
-       await lV.g.removeItem(IV.e), (0, KV.i)(null)
+ 
+     function Qi(ii, ui) {
+       let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
+       const ei = 1 === ui ? 1 : 10 ** (ui - 1),
+         Wi = String(ei + Math.floor(Ui() * (10 ** ui - ei)));
+       return `${ii.slice(0,Ri.k-ui)}${Wi}`
+     }
+     const zi = [1, 2, 3, 4];
+     async function Yi(ii, ui) {
+       const Ui = await Xi(ii, ui);
+       if ("taken" !== Ui.outcome) return Ui;
+       for (const ei of zi) {
+         const Ui = Qi(ui, ei),
+           Ri = await Xi(ii, Ui);
+         if ("taken" !== Ri.outcome) return Ri
+       }
+ ... (18 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L114-L115` → after: `L16440-L16444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16440-L16444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16440-L16444) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/163.js#L114-L115)

```diff
-     function TV() {
-       return eV(AV)
+     function mi(ii) {
+       return null === Ri ? ii : {
+         horizontal: Math.min(ii.horizontal, Ri.horizontal),
+         vertical: Math.min(ii.vertical, Ri.vertical)
+       }
```

#### 19. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L119-L122` → after: `L16448-L16449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16448-L16449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16448-L16449) · [Before (L119-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/163.js#L119-L122)

```diff
-       return eV((async () => {
-         const GV = await (0, IV.i)(!0);
-         return !(null === GV || !VV(GV)) && (await AV(), !0)
-       }))
+       const [ui, Ui] = (0, ei.b)(ii);
+       return null === Ri ? [ui, Ui] : [Math.max(ii[0], Math.min(ui, Ri.horizontal)), Math.max(ii[1], Math.min(Ui, Ri.vertical))]
```

#### 20. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L125-L126` → after: `L16462-L16464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16462-L16464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16462-L16464) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/163.js#L125-L126)

```diff
-     function pV(VV, GV) {
-       return "active" === aV(VV, GV).kind
+     function li() {
+       var ii;
+       return null === (ii = ei.c.get("showDistantNametags")) || void 0 === ii || ii
```

#### 21. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L129` → after: `L16467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16467) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/163.js#L129)

```diff
-     function aV(VV, GV) {
+     function Gi() {
```

#### 22. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L131-L158` → after: `L16469-L16677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16469-L16677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16469-L16677) · [Before (L131-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/163.js#L131-L158)

```diff
-       if (null === VV) return {
-         kind: "none",
-         reason: "nothingStored"
-       };
-       if ((0, fV.p)(VV)) return {
-         kind: "active"
-       };
-       if (BV(VV)) return {
-         kind: "none",
-         reason: "otherApiVersion"
-       };
-       if (!1 === (null === (FV = VV.validation) || void 0 === FV ? void 0 : FV.ok) && (VV.validation.failedInGame || !VV.validation.fromRecheck)) return {
-         kind: "none",
-         reason: "failedWhenLoaded"
-       };
-       if (null === GV) return {
- ... (12 more removed lines; see GitHub link above)
+       return null !== (ii = function() {
+         const ii = new URLSearchParams(window.location.search).get(Wi),
+           ui = null === ii || "" === ii ? NaN : Number(ii);
+         return Number.isFinite(ui) && ui >= 0 ? Math.min(ui, mi) : null
+       }()) && void 0 !== ii ? ii : li() ? 0 : Ri
+     }
+   },
+   9990: (ii, ui, Ui) => {
+     function ei(ii) {
+       let ui = Wi[ii];
+       const Ui = ii.split(" ");
+       if (Ui.splice(Ui.length - 2, 2), Ui.length > 0) {
+         const ii = Ui.join(" "),
+           ei = Ri[ii];
+         ei && (ui = ei)
+       }
+ ... (193 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L163` → after: `L16869-L16895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16869-L16895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16869-L16895) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/163.js#L163)

```diff
-       return !(0, iV.h)(VV.manifest.apiVersion)
+       let ui, Ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
+       if ("number" === typeof ii) {
+         if (!Number.isFinite(ii)) return "0";
+         if (Math.abs(ii) < 100) {
+           const ui = ii < 0 ? "-" : "",
+             Ui = Math.abs(ii);
+           return Ui >= 10 ? `${ui}${Ui.toFixed(1).replace(/\.0$/,"")}` : `${ui}${Ui.toFixed(2).replace(/\.?0+$/,"")}`
+         }
+         ui = BigInt(Math.floor(ii))
+       } else ui = ii;
+       const Ri = ui < 0n ? -ui : ui,
+         Wi = ui < 0n ? "-" : "",
+         mi = Ri.toString();
+       if (mi.length <= Ui) return `${Wi}${mi}`;
+       const li = 3 * Math.floor((mi.length - 1) / 3);
+       if (li < 3) return `${Wi}${mi}`;
+ ... (11 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L167` → after: `L16914-L16926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16914-L16926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16914-L16926) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/163.js#L167)

```diff
-       return MV ??= VV.mJ((0, dV.shaderPackTextures)()), MV
+       const ui = Math.abs(ii),
+         Ui = ii < 0 ? "-" : "";
+       for (const {
+           threshold: ei,
+           suffix: Ri
+         }
+         of Wi)
+         if (ui >= ei) {
+           const ii = ui / ei;
+           if (ii >= 1e3) return `${Ui}${ui.toExponential(2).replace("e+","e")}`;
+           let Wi;
+           return Wi = ii >= 100 ? Math.floor(ii).toString() : ii >= 10 ? ii.toFixed(1).replace(/\.0$/, "") : ii.toFixed(2).replace(/\.?0+$/, ""), `${Ui}${Wi}${Ri}`
+         } return `${Ui}${ui}`
```

#### 25. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L170` → after: `L16935-L16955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16935-L16955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16935-L16955) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/163.js#L170)

```diff
-     function DV(VV, GV) {
+     function Ri(ii) {
+       return [Math.max(ei.e.maxChunkHorizAddDistance, ii[0]), Math.max(ei.e.maxChunkVertAddDistance, ii[1])]
+     }
+   },
+   9974: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => Qi,
+       h: () => zi,
+       i: () => Zi,
+       l: () => Si,
+       p: () => Pi
+     });
+     var ei = Ui(9982),
+       Ri = Ui(9997),
+       Wi = Ui(9990),
+       mi = Ui(159);
+ ... (5 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L172` → after: `L16957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16957) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/163.js#L172)

```diff
-       return (null === (FV = VV.validation) || void 0 === FV ? void 0 : FV.headerVersion) !== mV(GV)
+       return !li.has(ii) && !Gi.test(ii) && (null === (ui = (0, mi.e)(Ri.l, ii)) || void 0 === ui ? void 0 : ui.name) === ii
```

#### 27. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L176-L179` → after: `L16961-L16970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16961-L16970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16961-L16970) · [Before (L176-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/163.js#L176-L179)

```diff
-       return eV((async () => {
-         const GV = await (0, IV.i)(!0);
-         (null !== VV || null !== GV && null !== (0, fV.s)(GV)) && JV(GV, VV)
-       }))
+       return Ii.has(ii)
+     }
+ 
+     function Pi(ii) {
+       return vi(ii) || Si(ii)
+     }
+     const Di = ["SuperGem", "MemberCore"];
+ 
+     function Zi(ii) {
+       return Di.includes(ii)
```

#### 28. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L183-L185` → after: `L16975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16975) · [Before (L183-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/163.js#L183-L185)

```diff
-       return eV((async () => {
-         (0, KV.i)(null)
-       }))
+       return null === Xi && (Ri.i.finish(), Xi = Object.keys(Ri.l).filter(vi).sort(((ii, ui) => Number(void 0 === Ri.l[ii].type) - Number(void 0 === Ri.l[ui].type)))), Xi
```

#### 29. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L188-L189` → after: `L16978-L16980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16978-L16980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16978-L16980) · [Before (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/163.js#L188-L189)

```diff
-     function JV(VV, GV) {
-       null !== VV && pV(VV, GV) && !(0, yV.shaderPackPresetTestStopsForcing)(VV) ? (0, KV.i)(null !== (0, fV.s)(VV) ? "builtIn" : "active") : (0, KV.i)(null)
+     function zi(ii) {
+       var ui, Ui;
+       return ("GrayscaleArmour" === (null === (ui = (0, mi.e)(Ri.l, ii)) || void 0 === ui ? void 0 : ui.type) || Object.hasOwn(Wi.d, ii)) && null !== (Ui = (0, Wi.f)(ii)) && void 0 !== Ui ? Ui : null
```

#### 30. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L192` → after: `L16983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16983) · [Before (L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/163.js#L192)

```diff
-   10419: (VV, GV, FV) => {
+   39303: (ii, ui, Ui) => {
```

#### 31. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L195` → after: `L16986-L16988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16986-L16988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16986-L16988) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/163.js#L195)

```diff
-       i: () => lV
+       f: () => mi,
+       i: () => Ii,
+       j: () => Gi
```

#### 32. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L197-L199` → after: `L16990-L17067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16990-L17067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16990-L17067) · [Before (L197-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/163.js#L197-L199)

```diff
-     var kV = FV(36);
-     const iV = "shaderPack";
-     async function lV() {
+     var ei = Ui(171);
+     const Ri = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
+       Wi = {
+         Damage: {
+           translationKey: "enchantments:damageDescription"
+         },
+         "Attack Speed": {
+           translationKey: "enchantments:attackSpeedDescription"
+         },
+         "Critical Damage": {
+           translationKey: "enchantments:criticalDamageDescription"
+         },
+         Protection: {
+           translationKey: "enchantments:protectionDescription"
+         },
+         Health: {
+ ... (62 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L201-L202` → after: `L17069-L17173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R17069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L17069-L17173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L17069-L17173) · [Before (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/163.js#L201-L202)

```diff
-       let GV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-       return null !== (VV = await kV.g.getItem(iV, GV)) && void 0 !== VV ? VV : null
+       return null !== (ui = Wi[ii]) && void 0 !== ui ? ui : {
+         translationKey: ""
+       }
+     }
+     const li = {
+       "Wood Enchanting Table": [{
+         min: 1,
+         max: 2
+       }, {
+         min: 3,
+         max: 4
+       }, {
+         min: 5,
+         max: 6
+       }],
+       "Stone Enchanting Table": [{
+ ... (89 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L205` → after: `L17176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R17176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L17176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L17176) · [Before (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/163.js#L205)

```diff
-   10393: (VV, GV, FV) => {
+   9982: (ii, ui, Ui) => {
```

#### 35. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L208` → after: `L17179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R17179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L17179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L17179) · [Before (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/163.js#L208)

```diff
-       shaderPackTextures: () => KV
+       g: () => Ri
```

#### 36. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L210-L223` → after: `L17181-L17231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R17181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L17181-L17231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L17181-L17231) · [Before (L210-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/163.js#L210-L223)

```diff
-     var kV = FV(8124);
-     let iV = null,
-       lV = null;
- 
-     function fV() {
-       return lV ??= Promise.all([FV.e(100), FV.e(176)]).then((() => FV(43867))).then((VV => {
-         let {
-           FORMER_BLOCK_IMAGE_NAMES: GV,
-           textureNameToIndex: FV,
-           textureAnimationData: lV
-         } = VV;
-         return iV ??= (0, kV.o)(FV, lV, GV), iV
-       })), lV
-     }
+     const ei = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrow … [truncated]
+       Ri = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack",  … [truncated]
+   },
+   10132: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => Ri,
+       h: () => Wi
+     });
+     var ei = Ui(10042);
+     const Ri = "Air",
+       Wi = Object.freeze(new ei.f(Ri, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
+   },
+   39455: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => ei
+     });
+ ... (35 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L225-L227` → after: `L17233-L17234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R17233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L17233-L17234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L17233-L17234) · [Before (L225-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/163.js#L225-L227)

```diff
-     function KV() {
-       if (null === iV) throw new Error("Shader pack textures read before loadShaderPackTextures");
-       return iV
+     function Si(ii) {
+       return Math.ceil(ii / 16384 * 1e3)
```

#### 38. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L230` → after: `L17237-L17238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R17237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L17237-L17238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L17237-L17238) · [Before (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/163.js#L230)

```diff
-   8124: (VV, GV, FV) => {
+   39448: () => {},
+   8383: (ii, ui, Ui) => {
```

#### 39. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L234-L235` → after: `L17244-L17245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R17244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L17244-L17245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L17244-L17245) · [Before (L234-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/163.js#L234-L235)

```diff
-       l: () => kV,
-       o: () => RV,
+       j: () => Xi,
+       n: () => Si,
```

#### 40. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L237-L241` → after: `L17247-L17249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R17247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L17247-L17249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L17247-L17249) · [Before (L237-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/163.js#L237-L241)

```diff
-       q: () => iV,
-       t: () => lV,
-       u: () => IV,
-       v: () => dV,
-       y: () => MV
+       s: () => Wi,
+       w: () => Ii,
+       z: () => vi
```

#### 41. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L260` → after: `L17268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R17268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L17268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L17268) · [Before (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/163.js#L260)

```diff
-         if ("string" !== typeof kV) return `${FV} isn't text.`;
+         if ("string" !== typeof ei) return `${Ui} isn't text.`;
```

#### 42. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L269` → after: `L17277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R17277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L17277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L17277) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/163.js#L269)

```diff
-           if (VV.length > KV) return `The pack has more than ${KV} .wgsl files.`;
+           if (ii.length > li) return `The pack has more than ${li} .wgsl files.`;
```

#### 43. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L277` → after: `L17285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R17285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L17285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L17285) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/163.js#L277)

```diff
-             if (GV.has(FV)) return `The pack has two files at ${FV}.`;
+             if (ui.has(Ui)) return `The pack has two files at ${Ui}.`;
```

#### 44. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L280` → after: `L17288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R17288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L17288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L17288) · [Before (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/163.js#L280)

```diff
-           return MV(VV) > fV ? `The pack's .wgsl files are over ${fV/1024} KB in total.` : null
+           return Pi(ii) > mi ? `The pack's .wgsl files are over ${mi/1024} KB in total.` : null
```

#### 45. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L305-L308` → after: `L17313-L17316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R17313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L17313-L17316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L17313-L17316) · [Before (L305-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/163.js#L305-L308)

```diff
-       if (!VV.toLowerCase().endsWith(".wgsl")) return `${VV} isn't a .wgsl file.`;
-       if (VV.length > yV) return `A file path is over ${yV} characters.`;
-       if (VV.includes("\\") || /[\u0000-\u001f]/.test(VV)) return `${VV} isn't a valid file path.`;
-       return VV.split("/").some((VV => "" === VV || "." === VV || ".." === VV)) ? `${VV} isn't a valid file path.` : null
+       if (!ii.toLowerCase().endsWith(".wgsl")) return `${ii} isn't a .wgsl file.`;
+       if (ii.length > Gi) return `A file path is over ${Gi} characters.`;
+       if (ii.includes("\\") || /[\u0000-\u001f]/.test(ii)) return `${ii} isn't a valid file path.`;
+       return ii.split("/").some((ii => "" === ii || "." === ii || ".." === ii)) ? `${ii} isn't a valid file path.` : null
```

#### 46. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L341` → after: `L17349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R17349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L17349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L17349) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/163.js#L341)

```diff
-           return (GV[FV]?.numAnimStates ?? 0) > 1 && !KV.has(kV) ? kV : VV
+           return (ui[Ui]?.numAnimStates ?? 0) > 1 && !li.has(ei) ? ei : ii
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/164.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/164.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711)

#### 1. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/164.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/164.js#L2)

```diff
- export const ids = [164, 165, 202];
+ export const ids = [164, 167, 204];
```

#### 2. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/164.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/164.js#L4)

```diff
-   8120: (VV, GV, FV) => {
+   8378: (ii, ui, Ui) => {
```

#### 3. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L6-L8` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/164.js#L6-L8) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/164.js#L6-L8)

```diff
-       b: () => kV.l,
-       f: () => iV,
-       h: () => kV.q
+       c: () => ei.h,
+       e: () => Ri,
+       i: () => ei.p
```

#### 4. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/164.js#L10) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/164.js#L10)

```diff
-     var kV = FV(8124);
+     var ei = Ui(8383);
```

#### 5. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L16-L21` → after: `L16-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L16-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/164.js#L16-L19) · [Before (L16-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/164.js#L16-L21)

```diff
-   42096: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       ShaderPackPage: () => LV,
-       harnessShaderPackMode: () => gV,
-       setHarnessUrlShaderPack: () => eV,
-       shaderPackPage: () => RV
+   43869: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => Di,
+       installListedShaderPack: () => Pi
```

#### 6. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L23-L38` → after: `L21-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L21-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/164.js#L21-L58) · [Before (L23-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/164.js#L23-L38)

```diff
-     var kV = FV(116),
-       iV = (FV(5841), FV(5868)),
-       lV = FV(5846),
-       fV = (FV(8120), FV(5834)),
-       KV = FV(1114),
-       yV = FV(10419),
-       IV = FV(5822),
-       dV = FV(5860);
-     FV(10393);
-     const XV = {
-         status: "active",
-         pack: {
-           name: "Low Preset",
-           builtIn: "low",
-           preset: "low",
-           fromTestArm: !0
+     var ei = Ui(8217),
+       Ri = Ui(8383),
+       Wi = Ui(1478),
+       mi = Ui(10607),
+       li = Ui(8378),
+       Gi = Ui(6157),
+       Ii = Ui(6167),
+       vi = Ui(10652),
+       Si = Ui(10641);
+     async function Pi(ii) {
+       const ui = await (0, mi.loadPageShaderPackCompiler)();
+       if (null === ui) return {
+         kind: "failed",
+         reason: "compiler"
+       };
+       const Ui = await Di(ii, ui);
+ ... (22 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L40-L145` → after: `L60-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L60-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/164.js#L60-L96) · [Before (L40-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/164.js#L40-L145)

```diff
-       },
-       MV = {
-         status: "none"
-       };
-     class LV {
-       constructor() {
-         this.stored = null, this.compiling = null, this.pagePack = null, this.resolved = null, this.taken = !1
-       }
-       preload() {
-         if (null === this.stored) {
-           if ((0, fV.g)(kV.featureFlags.settings.canUseShaderPacks) && !(0, dV.shaderPackPresetV2StartsHere)()) return this.stored = Promise.resolve(null), jV().then((VV => {
-             VV && (0, KV.i)(null)
-           })), this.stored;
-           this.prefetchHint() && !(0, KV.f)() && this.compiler().catch((() => {})), this.stored = this.readStored()
-         }
-         return this.stored
- ... (90 more removed lines; see GitHub link above)
+       }(ii);
+       if (null === Ui) return {
+         kind: "failed",
+         reason: "download"
+       };
+       const {
+         apiVersion: mi,
+         keepCircleShadows: Gi
+       } = Ui;
+       if (!(0, li.i)(mi)) return {
+         kind: "failed",
+         reason: "apiVersion"
+       };
+       const Ii = (0, Ri.w)(Ui.files);
+       if ("string" === typeof Ii) return console.error(`A listed shader pack breaks the pack rules: ${Ii}`), {
+         kind: "failed",
+ ... (21 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L148` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/164.js#L99) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/164.js#L148)

```diff
-   10419: (VV, GV, FV) => {
+   10630: (ii, ui, Ui) => {
```

#### 9. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L150-L163` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/164.js#L101) · [Before (L150-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/164.js#L150-L163)

```diff
-       e: () => iV,
-       i: () => lV
-     });
-     var kV = FV(36);
-     const iV = "shaderPack";
-     async function lV() {
-       var VV;
-       let GV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-       return null !== (VV = await kV.g.getItem(iV, GV)) && void 0 !== VV ? VV : null
-     }
-   },
-   10393: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => fV,
+       b: () => mi,
```

#### 10. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L166` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/164.js#L104) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/164.js#L166)

```diff
-     var kV = FV(8124);
+     var ei = Ui(8383);
```

#### 11. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L171` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/164.js#L109) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/164.js#L171)

```diff
-       return lV ??= Promise.all([FV.e(100), FV.e(176)]).then((() => FV(43867))).then((VV => {
+       return Wi ??= Promise.all([Ui.e(101), Ui.e(178)]).then((() => Ui(43852))).then((ii => {
```

#### 12. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L177` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/164.js#L115) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/164.js#L177)

```diff
-         return iV ??= (0, kV.o)(FV, lV, GV), iV
+         return Ri ??= (0, ei.j)(Ui, Wi, ui), Ri
```

#### 13. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L186` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/164.js#L124) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/164.js#L186)

```diff
-   8124: (VV, GV, FV) => {
+   10641: (ii, ui, Ui) => {
```

#### 14. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L190-L191` → after: `L238-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/164.js#L238-L239) · [Before (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/164.js#L190-L191)

```diff
-       l: () => kV,
-       o: () => RV,
+       j: () => Xi,
+       n: () => Si,
```

#### 15. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L193-L197` → after: `L241-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L241-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/164.js#L241-L243) · [Before (L193-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/164.js#L193-L197)

```diff
-       q: () => iV,
-       t: () => lV,
-       u: () => IV,
-       v: () => dV,
-       y: () => MV
+       s: () => Wi,
+       w: () => Ii,
+       z: () => vi
```

#### 16. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L216` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/164.js#L262) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/164.js#L216)

```diff
-         if ("string" !== typeof kV) return `${FV} isn't text.`;
+         if ("string" !== typeof ei) return `${Ui} isn't text.`;
```

#### 17. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L225` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/164.js#L271) · [Before (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/164.js#L225)

```diff
-           if (VV.length > KV) return `The pack has more than ${KV} .wgsl files.`;
+           if (ii.length > li) return `The pack has more than ${li} .wgsl files.`;
```

#### 18. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L233` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/164.js#L279) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/164.js#L233)

```diff
-             if (GV.has(FV)) return `The pack has two files at ${FV}.`;
+             if (ui.has(Ui)) return `The pack has two files at ${Ui}.`;
```

#### 19. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L236` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/164.js#L282) · [Before (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/164.js#L236)

```diff
-           return MV(VV) > fV ? `The pack's .wgsl files are over ${fV/1024} KB in total.` : null
+           return Pi(ii) > mi ? `The pack's .wgsl files are over ${mi/1024} KB in total.` : null
```

#### 20. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L261-L264` → after: `L307-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L307-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/164.js#L307-L310) · [Before (L261-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/164.js#L261-L264)

```diff
-       if (!VV.toLowerCase().endsWith(".wgsl")) return `${VV} isn't a .wgsl file.`;
-       if (VV.length > yV) return `A file path is over ${yV} characters.`;
-       if (VV.includes("\\") || /[\u0000-\u001f]/.test(VV)) return `${VV} isn't a valid file path.`;
-       return VV.split("/").some((VV => "" === VV || "." === VV || ".." === VV)) ? `${VV} isn't a valid file path.` : null
+       if (!ii.toLowerCase().endsWith(".wgsl")) return `${ii} isn't a .wgsl file.`;
+       if (ii.length > Gi) return `A file path is over ${Gi} characters.`;
+       if (ii.includes("\\") || /[\u0000-\u001f]/.test(ii)) return `${ii} isn't a valid file path.`;
+       return ii.split("/").some((ii => "" === ii || "." === ii || ".." === ii)) ? `${ii} isn't a valid file path.` : null
```

#### 21. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L297` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/164.js#L343) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/164.js#L297)

```diff
-           return (GV[FV]?.numAnimStates ?? 0) > 1 && !KV.has(kV) ? kV : VV
+           return (ui[Ui]?.numAnimStates ?? 0) > 1 && !li.has(ei) ? ei : ii
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/165.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/165.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c)

#### 1. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/165.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/165.js#L2)

```diff
- export const ids = [165, 202];
+ export const ids = [165, 167, 204, 205, 209];
```

#### 2. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/165.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/165.js#L4)

```diff
-   10393: (VV, GV, FV) => {
+   8378: (ii, ui, Ui) => {
```

#### 3. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L9` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/165.js#L210) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/165.js#L9)

```diff
-     var kV = FV(8124);
+     var ei = Ui(8383);
```

#### 4. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L14` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/165.js#L215) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/165.js#L14)

```diff
-       return lV ??= Promise.all([FV.e(100), FV.e(176)]).then((() => FV(43867))).then((VV => {
+       return Wi ??= Promise.all([Ui.e(101), Ui.e(178)]).then((() => Ui(43852))).then((ii => {
```

#### 5. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L20` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/165.js#L221) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/165.js#L20)

```diff
-         return iV ??= (0, kV.o)(FV, lV, GV), iV
+         return Ri ??= (0, ei.j)(Ui, Wi, ui), Ri
```

#### 6. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L29` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/165.js#L230) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/165.js#L29)

```diff
-   8124: (VV, GV, FV) => {
+   8383: (ii, ui, Ui) => {
```

#### 7. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L33-L34` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/165.js#L236-L237) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/165.js#L33-L34)

```diff
-       l: () => kV,
-       o: () => RV,
+       j: () => Xi,
+       n: () => Si,
```

#### 8. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L36-L40` → after: `L239-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L239-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/165.js#L239-L241) · [Before (L36-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/165.js#L36-L40)

```diff
-       q: () => iV,
-       t: () => lV,
-       u: () => IV,
-       v: () => dV,
-       y: () => MV
+       s: () => Wi,
+       w: () => Ii,
+       z: () => vi
```

#### 9. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L59` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/165.js#L260) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/165.js#L59)

```diff
-         if ("string" !== typeof kV) return `${FV} isn't text.`;
+         if ("string" !== typeof ei) return `${Ui} isn't text.`;
```

#### 10. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L68` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/165.js#L269) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/165.js#L68)

```diff
-           if (VV.length > KV) return `The pack has more than ${KV} .wgsl files.`;
+           if (ii.length > li) return `The pack has more than ${li} .wgsl files.`;
```

#### 11. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L76` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/165.js#L277) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/165.js#L76)

```diff
-             if (GV.has(FV)) return `The pack has two files at ${FV}.`;
+             if (ui.has(Ui)) return `The pack has two files at ${Ui}.`;
```

#### 12. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L79` → after: `L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/165.js#L280) · [Before (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/165.js#L79)

```diff
-           return MV(VV) > fV ? `The pack's .wgsl files are over ${fV/1024} KB in total.` : null
+           return Pi(ii) > mi ? `The pack's .wgsl files are over ${mi/1024} KB in total.` : null
```

#### 13. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L104-L107` → after: `L305-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L305-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/165.js#L305-L308) · [Before (L104-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/165.js#L104-L107)

```diff
-       if (!VV.toLowerCase().endsWith(".wgsl")) return `${VV} isn't a .wgsl file.`;
-       if (VV.length > yV) return `A file path is over ${yV} characters.`;
-       if (VV.includes("\\") || /[\u0000-\u001f]/.test(VV)) return `${VV} isn't a valid file path.`;
-       return VV.split("/").some((VV => "" === VV || "." === VV || ".." === VV)) ? `${VV} isn't a valid file path.` : null
+       if (!ii.toLowerCase().endsWith(".wgsl")) return `${ii} isn't a .wgsl file.`;
+       if (ii.length > Gi) return `A file path is over ${Gi} characters.`;
+       if (ii.includes("\\") || /[\u0000-\u001f]/.test(ii)) return `${ii} isn't a valid file path.`;
+       return ii.split("/").some((ii => "" === ii || "." === ii || ".." === ii)) ? `${ii} isn't a valid file path.` : null
```

#### 14. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L140` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/165.js#L341) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/165.js#L140)

```diff
-           return (GV[FV]?.numAnimStates ?? 0) > 1 && !KV.has(kV) ? kV : VV
+           return (ui[Ui]?.numAnimStates ?? 0) > 1 && !li.has(ei) ? ei : ii
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/166.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/166.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122)

#### 1. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/166.js#L3)

```diff
- export const ids = [166];
+ export const ids = [166, 167, 204];
```

#### 2. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L5-L13` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L4-L8) · [Before (L5-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/166.js#L5-L13)

```diff
-   9560: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       Graph: () => WV,
-       debug: () => BF,
-       default: () => DF,
-       graphlib: () => lV,
-       layout: () => LF,
-       util: () => mF,
-       version: () => lG
+   8378: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => ei.h,
+       e: () => Ri,
+       i: () => ei.p
```

#### 3. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L15-L30` → after: `L10-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L10-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L10-L21) · [Before (L15-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/166.js#L15-L30)

```diff
-     var kV = Object.defineProperty,
-       iV = (VV, GV, FV) => ((VV, GV, FV) => GV in VV ? kV(VV, GV, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: FV
-       }) : VV[GV] = FV)(VV, "symbol" != typeof GV ? GV + "" : GV, FV),
-       lV = {};
-     ((VV, GV) => {
-       for (var FV in GV) kV(VV, FV, {
-         get: GV[FV],
-         enumerable: !0
-       })
-     })(lV, {
-       Graph: () => WV,
-       alg: () => gV
+     var ei = Ui(8383);
+     const Ri = [!1, !0].flatMap((ii => ["terrain", "liquid", "model", "sky"].map((ui => ({
+       strict: ii,
+       program: ui
+     })))))
+   },
+   42198: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       ShaderPackPage: () => Di,
+       harnessShaderPackMode: () => zi,
+       setHarnessUrlShaderPack: () => Qi,
+       shaderPackPage: () => Xi
```

#### 4. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L32-L240` → after: `L23-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L23-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L23-L38) · [Before (L32-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/166.js#L32-L240)

```diff
-     var fV = Object.defineProperty,
-       KV = (VV, GV) => {
-         for (var FV in GV) fV(VV, FV, {
-           get: GV[FV],
-           enumerable: !0
-         })
-       },
-       yV = class {
-         constructor(VV) {
-           this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () … [truncated]
-         }
-         isDirected() {
-           return this._isDirected
-         }
-         isMultigraph() {
-           return this._isMultigraph
- ... (193 more removed lines; see GitHub link above)
+     var ei = Ui(121),
+       Ri = (Ui(6149), Ui(6174)),
+       Wi = Ui(6157),
+       mi = (Ui(8378), Ui(6140)),
+       li = Ui(1085),
+       Gi = Ui(10660),
+       Ii = Ui(6131),
+       vi = Ui(6167);
+     Ui(10630);
+     const Si = {
+         status: "active",
+         pack: {
+           name: "Low Preset",
+           builtIn: "low",
+           preset: "low",
+           fromTestArm: !0
```

#### 5. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L243-L257` → after: `L44-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L44-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L44-L46) · [Before (L243-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/166.js#L243-L257)

```diff
- 
-     function IV(VV, GV) {
-       VV[GV] ? VV[GV]++ : VV[GV] = 1
-     }
- 
-     function dV(VV, GV) {
-       void 0 !== VV[GV] && !--VV[GV] && delete VV[GV]
-     }
- 
-     function XV(VV, GV, FV, kV) {
-       let iV = "" + GV,
-         lV = "" + FV;
-       if (!VV && iV > lV) {
-         let VV = iV;
-         iV = lV, lV = VV
+     class Di {
+       constructor() {
+         this.stored = null, this.compiling = null, this.pagePack = null, this.resolved = null, this.taken = !1
```

#### 6. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L259-L387` → after: `L48-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L48-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L48-L55) · [Before (L259-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/166.js#L259-L387)

```diff
-       return iV + "\x01" + lV + "\x01" + (void 0 === kV ? "\0" : kV)
-     }
- 
-     function MV(VV, GV) {
-       return XV(VV, GV.v, GV.w, GV.name)
-     }
- 
-     function LV(VV) {
-       let GV = {
-           options: {
-             directed: VV.isDirected(),
-             multigraph: VV.isMultigraph(),
-             compound: VV.isCompound()
-           },
-           nodes: jV(VV),
-           edges: RV(VV)
- ... (113 more removed lines; see GitHub link above)
+       preload() {
+         if (null === this.stored) {
+           if ((0, mi.f)(ei.featureFlags.settings.canUseShaderPacks) && !(0, vi.shaderPackPresetV2StartsHere)()) return this.stored = Promise.resolve(null), Zi().then((ii => {
+             ii && (0, li.j)(null)
+           })), this.stored;
+           this.prefetchHint() && !(0, li.g)() && this.compiler().catch((() => {})), this.stored = this.readStored()
+         }
+         return this.stored
```

#### 7. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L389-L530` → after: `L57-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L57-L58) · [Before (L389-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/166.js#L389-L530)

```diff
-       return VV.nodes().forEach((function(VV) {
-         GV = [], iV(VV), GV.length && kV.push(GV)
-       })), kV
-     }
-     var OV = class {
-         constructor() {
-           this._arr = [], this._keyIndices = {}
-         }
-         size() {
-           return this._arr.length
-         }
-         keys() {
-           return this._arr.map((VV => VV.key))
-         }
-         has(VV) {
-           return VV in this._keyIndices
- ... (126 more removed lines; see GitHub link above)
+       prefetchHint() {
+         return (0, mi.e)(ei.featureFlags.settings.canUseShaderPacks)
```

#### 8. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L532-L583` → after: `L60-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L60-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L60-L70) · [Before (L532-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/166.js#L532-L583)

```diff
-       return VV.nodes().forEach((function(VV) {
-         VV in kV || lV(VV)
-       })), iV
-     }
- 
-     function cV(VV) {
-       return TV(VV).filter((function(GV) {
-         var FV;
-         let kV = GV[0];
-         return !!kV && (GV.length > 1 || 1 === GV.length && (null != (FV = VV.outEdges(kV, kV)) ? FV : []).length > 0)
-       }))
-     }
-     var pV = () => 1;
- 
-     function aV(VV, GV, FV) {
-       return function(VV, GV, FV) {
- ... (36 more removed lines; see GitHub link above)
+       async loadActivePreset() {
+         const ii = await this.load();
+         return "active" === ii.status ? ii.pack : null
+       }
+       loadAhead() {
+         return this.loadOnce()
+       }
+       load() {
+         return !this.taken && (0, Wi.d)() && (this.stored = null, this.pagePack = null, this.resolved = null), this.taken = !0, this.loadOnce().then((ii => "active" === ii.status && (0, Ii.shaderPackPresetTestDroppedHere)(ii.pack) ? Pi : ii))
+       }
+       hasNone() {
```

#### 9. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L585-L590` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L72) · [Before (L585-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/166.js#L585-L590)

```diff
-         return null != (FV = VV.outEdges(GV)) ? FV : []
-       })
-     }
-     var BV = class extends Error {
-       constructor(VV) {
-         super(VV), this.name = "CycleException"
+         return "none" === (null === (ii = this.resolved) || void 0 === ii ? void 0 : ii.status)
```

#### 10. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L592-L611` → after: `L74-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L74-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L74-L76) · [Before (L592-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/166.js#L592-L611)

```diff
-     };
- 
-     function mV(VV) {
-       let GV = {},
-         FV = {},
-         kV = [];
-       if (VV.sinks().forEach((function iV(lV) {
-           var fV;
-           if (lV in FV) throw new BV;
-           lV in GV || (FV[lV] = !0, GV[lV] = !0, null == (fV = VV.predecessors(lV)) || fV.forEach(iV), delete FV[lV], kV.push(lV))
-         })), Object.keys(GV).length !== VV.nodeCount()) throw new BV;
-       return kV
-     }
- 
-     function DV(VV) {
-       try {
- ... (4 more removed lines; see GitHub link above)
+       presetLabel(ii) {
+         var ui, Ui;
+         return ii && "active" === (null === (ui = this.resolved) || void 0 === ui ? void 0 : ui.status) ? null !== (Ui = this.resolved.pack.preset) && void 0 !== Ui ? Ui : "custom" : "none"
```

#### 11. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L613-L661` → after: `L78-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L78-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L78-L83) · [Before (L613-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/166.js#L613-L661)

```diff
-       return !0
-     }
- 
-     function CV(VV, GV, FV, kV, iV) {
-       Array.isArray(GV) || (GV = [GV]);
-       let lV = GV => {
-           var FV;
-           return null != (FV = VV.isDirected() ? VV.successors(GV) : VV.neighbors(GV)) ? FV : []
-         },
-         fV = {};
-       return GV.forEach((function(GV) {
-         if (!VV.hasNode(GV)) throw new Error("Graph does not have node: " + GV);
-         iV = UV(VV, GV, "post" === FV, fV, lV, kV, iV)
-       })), iV
-     }
- 
- ... (33 more removed lines; see GitHub link above)
+       block(ii) {
+         this.resolved = {
+           status: "blocked",
+           messageKey: ii,
+           variants: null
+         }, this.pagePack = Promise.resolve(this.resolved)
```

#### 12. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L663-L674` → after: `L85-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L85-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L85-L88) · [Before (L663-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/166.js#L663-L674)

```diff
-       if (0 === VV.nodeCount()) return iV;
-       VV.nodes().forEach((function(VV) {
-         fV.add(VV, Number.POSITIVE_INFINITY), iV.setNode(VV)
-       }));
-       let IV = VV.nodes()[0];
-       void 0 !== IV && fV.decrease(IV, 0);
-       let dV = !1;
-       for (; fV.size() > 0;) {
-         if (kV = fV.removeMin(), kV in lV) iV.setEdge(kV, lV[kV]);
-         else {
-           if (dV) throw new Error("Input graph is not connected: " + VV);
-           dV = !0
+       loadOnce() {
+         if (null === this.pagePack) {
+           const ii = this.read().catch((ii => (console.error("Failed to load the shader pack", ii), Pi))).then((ui => (this.pagePack === ii && (this.resolved = ui), ui)));
+           this.pagePack = ii
```

#### 13. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L676` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L90) · [Before (L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/166.js#L676)

```diff
-         null == (FV = VV.nodeEdges(kV)) || FV.forEach(KV)
+         return this.pagePack
```

#### 14. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L678-L736` → after: `L92-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L92-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L92-L93) · [Before (L678-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/166.js#L678-L736)

```diff
-       return iV
-     }
- 
-     function ZV(VV, GV, FV, kV) {
-       return function(VV, GV, FV, kV) {
-         if (void 0 === FV) return qV(VV, GV, FV, kV);
-         let iV = !1,
-           lV = VV.nodes();
-         for (let fV = 0; fV < lV.length; fV++) {
-           let KV = lV[fV];
-           if (void 0 === KV) continue;
-           let yV = kV(KV);
-           for (let VV = 0; VV < yV.length; VV++) {
-             let GV = yV[VV];
-             if (!GV) continue;
-             let kV = GV.v === KV ? GV.v : GV.w;
- ... (43 more removed lines; see GitHub link above)
+       compiler() {
+         return this.compiling ??= Promise.all([Ui.e(105), Ui.e(200), Ui.e(201), Ui.e(208)]).then((() => Ui(54673))).then((ii => (ii.prefetchCompiler(), ii))), this.compiling
```

#### 15. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L738-L765` → after: `L95-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L95-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L95-L126) · [Before (L738-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/166.js#L738-L765)

```diff
-     }
- 
-     function HV(VV) {
-       let GV = VG(NV(VV) + 1).map((() => []));
-       return VV.nodes().forEach((FV => {
-         let kV = VV.node(FV),
-           iV = kV.rank;
-         void 0 !== iV && (GV[iV] || (GV[iV] = []), GV[iV][kV.order] = FV)
-       })), GV
-     }
- 
-     function nV(VV, GV, FV, kV) {
-       let iV = {
-         width: 0,
-         height: 0
-       };
- ... (12 more removed lines; see GitHub link above)
+       async readStored() {
+         const ii = await Zi();
+         if (!ii) return ii;
+         const ui = null !== (0, Ri.n)(ii);
+         void 0 === ii.preset || ui || Ui.e(338).then((() => Ui(43861))).catch((() => {}));
+         return (ui ? Ui.e(209).then((() => Ui(10652))).then((ii => {
+           let {
+             reconcileStoredShaderPackHint: ui
+           } = ii;
+           return () => ui(null)
+         })) : this.compiler().then((ii => ii.reconcileHint))).then((async ii => (await this.pagePack, ii()))).catch((ii => {
+           console.error("Failed to correct the shader pack hint", ii)
+         })), ii
+       }
+       async read() {
+         const ii = await this.preload();
+ ... (16 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L767-L769` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L128) · [Before (L767-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/166.js#L767-L769)

```diff
-           return FV
-         }(GV);
-         return VV(...FV.map((GV => VV(...GV))))
+         }
```

#### 17. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L781-L783` → after: `L131-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L131-L132) · [Before (L781-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/166.js#L781-L783)

```diff
- 
-     function zV(VV, GV) {
-       let FV = Date.now();
+     async function Zi() {
+       if (!(0, mi.g)(ei.featureFlags.settings.canUseShaderPacks)) return null;
```

#### 18. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L785-L787` → after: `L134-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L134-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L134-L137) · [Before (L785-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/166.js#L785-L787)

```diff
-         return GV()
-       } finally {
-         console.log(VV + " time: " + (Date.now() - FV) + "ms")
+         const ii = await (0, Gi.g)(!0);
+         return ii || (0, li.j)("none"), await (0, vi.startShaderPackPresetV2)(ii), ii
+       } catch (ii) {
+         return console.error("Failed to read the stored shader pack", ii), (0, li.j)(null), null
```

#### 19. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L791-L794` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L142) · [Before (L791-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/166.js#L791-L794)

```diff
-     function bV(VV, GV) {
-       return GV()
-     }
-     var hV = 0;
+     function Qi(ii, ui) {}
```

#### 20. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L796-L842` → after: `L144-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L144-L145) · [Before (L796-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/166.js#L796-L842)

```diff
-     function QV(VV) {
-       return VV + "" + ++hV
-     }
- 
-     function VG(VV, GV) {
-       let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       null == GV && (GV = VV, VV = 0);
-       let kV = VV => VV < GV;
-       FV < 0 && (kV = VV => GV < VV);
-       let iV = [];
-       for (let lV = VV; kV(lV); lV += FV) iV.push(lV);
-       return iV
-     }
- 
-     function GG(VV, GV) {
-       let FV = {};
- ... (31 more removed lines; see GitHub link above)
+     function zi() {
+       return null
```

#### 21. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L844-L955` → after: `L147-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L147-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L147-L155) · [Before (L844-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/166.js#L844-L955)

```diff
-     var lG = "3.1.1";
- 
-     function fG(VV) {
-       VV._prev._next = VV._next, VV._next._prev = VV._prev, delete VV._next, delete VV._prev
-     }
- 
-     function KG(VV, GV) {
-       if ("_next" !== VV && "_prev" !== VV) return GV
-     }
-     var yG = class {
-         constructor() {
-           iV(this, "_sentinel");
-           let VV = {};
-           VV._next = VV._prev = VV, this._sentinel = VV
-         }
-         dequeue() {
- ... (96 more removed lines; see GitHub link above)
+   },
+   10660: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => Ri,
+       g: () => Wi
+     });
+     var ei = Ui(45);
+     const Ri = "shaderPack";
+     async function Wi() {
```

#### 22. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L957-L1018` → after: `L157-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L157-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L157-L168) · [Before (L957-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/166.js#L957-L1018)

```diff
-       ("greedy" === VV.graph().acyclicer ? dG(VV, (FV = VV, VV => FV.edge(VV).weight)) : function(VV, GV) {
-         let FV = [],
-           kV = {},
-           iV = {};
- 
-         function lV(GV) {
-           Object.hasOwn(iV, GV) || (iV[GV] = !0, kV[GV] = !0, VV.outEdges(GV).forEach((VV => {
-             Object.hasOwn(kV, VV.w) ? FV.push(VV) : lV(VV.w)
-           })), delete kV[GV])
-         }
- 
-         function fV(lV) {
-           var KV;
-           Object.hasOwn(iV, lV) || (iV[lV] = !0, kV[lV] = !0, null == (KV = VV.outEdges(lV)) || KV.forEach((iV => {
-             var KV, yV;
-             Object.hasOwn(kV, iV.w) || (null == (KV = GV.node(lV)) ? void 0 : KV.rank) > (null == (yV = GV.node(iV.w)) ? void 0 : yV.rank) && function(VV, GV, FV) {
- ... (46 more removed lines; see GitHub link above)
+       let ui = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+       return null !== (ii = await ei.g.getItem(Ri, ui)) && void 0 !== ii ? ii : null
+     }
+   },
+   10630: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => mi,
+       shaderPackTextures: () => li
+     });
+     var ei = Ui(8383);
+     let Ri = null,
+       Wi = null;
```

#### 23. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1020-L1030` → after: `L170-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L170-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L170-L178) · [Before (L1020-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/166.js#L1020-L1030)

```diff
-     function RG(VV) {
-       let GV = {};
-       VV.sources().forEach((function FV(kV) {
-         let iV = VV.node(kV);
-         if (Object.hasOwn(GV, kV)) return iV.rank;
-         GV[kV] = !0;
-         let lV = VV.outEdges(kV),
-           fV = lV ? lV.map((GV => null == GV ? Number.POSITIVE_INFINITY : FV(GV.w) - VV.edge(GV).minlen)) : [],
-           KV = sV(Math.min, fV);
-         return KV === Number.POSITIVE_INFINITY && (KV = 0), iV.rank = KV
-       }))
+     function mi() {
+       return Wi ??= Promise.all([Ui.e(101), Ui.e(178)]).then((() => Ui(43852))).then((ii => {
+         let {
+           FORMER_BLOCK_IMAGE_NAMES: ui,
+           textureNameToIndex: Ui,
+           textureAnimationData: Wi
+         } = ii;
+         return Ri ??= (0, ei.j)(Ui, Wi, ui), Ri
+       })), Wi
```

#### 24. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1033-L1044` → after: `L181-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L181-L182) · [Before (L1033-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/166.js#L1033-L1044)

```diff
-     function eG(VV, GV) {
-       return VV.node(GV.w).rank - VV.node(GV.v).rank - VV.edge(GV).minlen
-     }
-     var gG = function(VV) {
-       let GV = new WV({
-           directed: !1
-         }),
-         FV = VV.nodes();
-       if (0 === FV.length) throw new Error("Graph must have at least one node");
-       let kV, iV, lV = FV[0],
-         fV = VV.nodeCount();
-       for (GV.setNode(lV, {}); YG(GV, VV) < fV && (kV = wG(GV, VV), kV);) iV = GV.hasNode(kV.v) ? eG(VV, kV) : -eG(VV, kV), oG(GV, VV, iV);
+     function li() {
+       if (null === Ri) throw new Error("Shader pack textures read before loadShaderPackTextures");
```

#### 25. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1065-L1072` → after: `L185-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L185-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L185-L199) · [Before (L1065-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/166.js#L1065-L1072)

```diff
- 
-     function oG(VV, GV, FV) {
-       VV.nodes().forEach((VV => GV.node(VV).rank += FV))
-     }
-     var {
-       preorder: OG,
-       postorder: tG
-     } = gV, qG = AG;
+   },
+   8383: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       A: () => Pi,
+       c: () => li,
+       e: () => mi,
+       h: () => ei,
+       j: () => Xi,
+       n: () => Si,
+       p: () => Ri,
+       s: () => Wi,
+       w: () => Ii,
+       z: () => vi
+     });
+     const ei = 5;
```

#### 26. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1075-L1136` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L202) · [Before (L1075-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/166.js#L1075-L1136)

```diff
-       VV = function(VV) {
-         let GV = (new WV).setGraph(VV.graph());
-         return VV.nodes().forEach((FV => GV.setNode(FV, VV.node(FV)))), VV.edges().forEach((FV => {
-           let kV = GV.edge(FV.v, FV.w) || {
-               weight: 0,
-               minlen: 1
-             },
-             iV = VV.edge(FV);
-           GV.setEdge(FV.v, FV.w, {
-             weight: kV.weight + iV.weight,
-             minlen: Math.max(kV.minlen, iV.minlen)
-           })
-         })), GV
-       }(VV), RG(VV);
-       let GV, FV, kV = gG(VV);
-       for (pG(kV), TG(kV, VV); GV = BG(kV);) FV = mG(kV, VV, GV), DG(kV, VV, GV, FV)
- ... (46 more removed lines; see GitHub link above)
+       return ii === ei
```

#### 27. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1140-L1168` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L206) · [Before (L1140-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/166.js#L1140-L1168)

```diff
-       return VV.edges().find((GV => VV.edge(GV).cutvalue < 0))
-     }
- 
-     function mG(VV, GV, FV) {
-       let kV = FV.v,
-         iV = FV.w;
-       GV.hasEdge(kV, iV) || (kV = FV.w, iV = FV.v);
-       let lV = VV.node(kV),
-         fV = VV.node(iV),
-         KV = lV,
-         yV = !1;
-       return lV.lim > fV.lim && (KV = fV, yV = !0), GV.edges().filter((GV => yV === CG(VV, VV.node(GV.v), KV) && yV !== CG(VV, VV.node(GV.w), KV))).reduce(((VV, FV) => eG(GV, FV) < eG(GV, VV) ? FV : VV))
-     }
- 
-     function DG(VV, GV, FV, kV) {
-       let iV = FV.v,
- ... (13 more removed lines; see GitHub link above)
+       return [...ii.features]
```

#### 28. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1170-L1193` → after: `L208-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L208-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L208-L210) · [Before (L1170-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/166.js#L1170-L1193)

```diff
- 
-     function CG(VV, GV, FV) {
-       return FV.low <= GV.lim && GV.lim <= FV.lim
-     }
-     AG.initLowLimValues = pG, AG.initCutValues = TG, AG.calcCutValue = cG, AG.leaveEdge = BG, AG.enterEdge = mG, AG.exchangeEdges = DG;
-     var UG = function(VV) {
-       let GV = VV.graph().ranker;
-       if ("function" == typeof GV) return GV(VV);
-       switch (GV) {
-         case "network-simplex":
-         default:
-           EG(VV);
-           break;
-         case "tight-tree":
-           ! function(VV) {
-             RG(VV), gG(VV)
- ... (8 more removed lines; see GitHub link above)
+     const mi = 262144,
+       li = 256,
+       Gi = 256;
```

#### 29. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1196-L1232` → after: `L213-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L213-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L213-L228) · [Before (L1196-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/166.js#L1196-L1232)

```diff
-       qG(VV)
-     }
-     var uG = function(VV) {
-       let GV = function(VV) {
-           let GV = {},
-             FV = 0;
- 
-           function kV(iV) {
-             let lV = FV;
-             VV.children(iV).forEach(kV), GV[iV] = {
-               low: lV,
-               lim: FV++
-             }
-           }
-           return VV.children(kG).forEach(kV), GV
-         }(VV),
- ... (21 more removed lines; see GitHub link above)
+       if ("object" !== typeof ii || null === ii || Array.isArray(ii)) return "The pack has no files.";
+       const ui = [];
+       for (const [Ui, ei] of Object.entries(ii)) {
+         if ("string" !== typeof ei) return `${Ui} isn't text.`;
+         ui.push({
+           path: Ui,
+           source: ei
+         })
+       }
+       return ui.sort(((ii, ui) => Si(ii.path, ui.path))),
+         function(ii) {
+           if (0 === ii.length) return "The pack has no .wgsl files.";
+           if (ii.length > li) return `The pack has more than ${li} .wgsl files.`;
+           const ui = new Set;
+           for (const {
+               path: Ui
```

#### 30. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1234-L1262` → after: `L230-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L230-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L230-L234) · [Before (L1234-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/166.js#L1234-L1262)

```diff
-           }(VV, GV, iV.v, iV.w),
-           fV = lV.path,
-           KV = lV.lca,
-           yV = 0,
-           IV = fV[yV],
-           dV = !0;
-         for (; FV !== iV.w;) {
-           if (kV = VV.node(FV), dV) {
-             for (;
-               (IV = fV[yV]) !== KV && VV.node(IV).maxRank < kV.rank;) yV++;
-             IV === KV && (dV = !1)
-           }
-           if (!dV) {
-             for (; yV < fV.length - 1 && VV.node(fV[yV + 1]).minRank <= kV.rank;) yV++;
-             IV = fV[yV]
-           }
- ... (13 more removed lines; see GitHub link above)
+             of ii) {
+             const ii = Di(Ui);
+             if (null !== ii) return ii;
+             if (ui.has(Ui)) return `The pack has two files at ${Ui}.`;
+             ui.add(Ui)
```

#### 31. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1264-L1363` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L236-L237) · [Before (L1264-L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/166.js#L1264-L1363)

```diff
-           return VV.children(kG).forEach((VV => FV(VV, 1))), GV
-         }(VV),
-         kV = Object.values(FV),
-         iV = sV(Math.max, kV) - 1,
-         lV = 2 * iV + 1;
-       VV.graph().nestingRoot = GV, VV.edges().forEach((GV => VV.edge(GV).minlen *= lV));
-       let fV = function(VV) {
-         return VV.edges().reduce(((GV, FV) => GV + VV.edge(FV).weight), 0)
-       }(VV) + 1;
-       VV.children(kG).forEach((kV => {
-         ZG(VV, GV, lV, fV, iV, FV, kV)
-       })), VV.graph().nodeRankFactor = lV
-     }
- 
-     function ZG(VV, GV, FV, kV, iV, lV, fV) {
-       var KV;
- ... (84 more removed lines; see GitHub link above)
+           return Pi(ii) > mi ? `The pack's .wgsl files are over ${mi/1024} KB in total.` : null
+         }(ui) ?? ui
```

#### 32. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1367-L1393` → after: `L241-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L241-L242) · [Before (L1367-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/166.js#L1367-L1393)

```diff
-       let GV = VV.x;
-       VV.x = VV.y, VV.y = GV
-     }
- 
-     function sG(VV) {
-       let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-         FV = {},
-         kV = VV.nodes().filter((GV => !VV.children(GV).length)),
-         iV = kV.map((GV => VV.node(GV).rank)),
-         lV = VG(sV(Math.max, iV) + 1).map((() => []));
-       return kV.sort(((GV, FV) => VV.node(GV).rank - VV.node(FV).rank)).forEach((function kV(iV) {
-         if (FV[iV]) return;
-         FV[iV] = !0;
-         let fV = VV.node(iV);
-         lV[fV.rank].push(iV);
-         let KV = VV.successors(iV);
- ... (11 more removed lines; see GitHub link above)
+       const ui = {};
+       for (const Ui of ii) ui[Ui.path] = Ui.source;
```

#### 33. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1424-L1462` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L247) · [Before (L1424-L1462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/166.js#L1424-L1462)

```diff
-       let FV = {};
-       return VV.forEach(((VV, GV) => {
-           let kV = {
-             indegree: 0,
-             in: [],
-             out: [],
-             vs: [VV.v],
-             i: GV
-           };
-           void 0 !== VV.barycenter && (kV.barycenter = VV.barycenter, kV.weight = VV.weight), FV[VV.v] = kV
-         })), GV.edges().forEach((VV => {
-           let GV = FV[VV.v],
-             kV = FV[VV.w];
-           void 0 !== GV && void 0 !== kV && (kV.indegree++, GV.out.push(kV))
-         })),
-         function(VV) {
- ... (23 more removed lines; see GitHub link above)
+       return ii < ui ? -1 : ii > ui ? 1 : 0
```

#### 34. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1465-L1496` → after: `L250-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L250-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L250-L254) · [Before (L1465-L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/166.js#L1465-L1496)

```diff
-     function hG(VV, GV, FV, kV, iV) {
-       let lV = {},
-         fV = null,
-         KV = null,
-         yV = iV;
-       "boolean" == typeof GV ? (yV = GV, lV = {}) : GV && (lV = GV, fV = null != FV ? FV : null, KV = null != kV ? kV : null);
-       let IV = function(VV, GV) {
-           let FV = {
-             lhs: [],
-             rhs: []
-           };
-           return VV.forEach((VV => {
-             GV(VV) ? FV.lhs.push(VV) : FV.rhs.push(VV)
-           })), FV
-         }(VV, (VV => Object.hasOwn(VV, "barycenter"))),
-         dV = IV.lhs,
- ... (16 more removed lines; see GitHub link above)
+     function Pi(ii) {
+       const ui = new TextEncoder;
+       let Ui = 0;
+       for (const {
+           source: ei
```

#### 35. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1498-L1514` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L256) · [Before (L1498-L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/166.js#L1498-L1514)

```diff
-       }(KV, fV, !!yV));
-       for (let [gV, YV] of Object.entries(lV)) {
-         let VV = dV.findIndex((VV => VV.vs[0] === gV));
-         dV.splice(VV + 1, 0, YV)
-       }
-       RV = QG(MV, XV, RV), dV.forEach((VV => {
-         RV += VV.vs.length, MV.push(VV.vs), LV += VV.barycenter * VV.weight, jV += VV.weight, RV = QG(MV, XV, RV)
-       }));
-       let eV = {
-         vs: MV.flat(1)
-       };
-       return jV && (eV.barycenter = LV / jV, eV.weight = jV), eV
-     }
- 
-     function QG(VV, GV, FV) {
-       let kV;
- ... (1 more removed lines; see GitHub link above)
+         of ii) Ui += ui.encode(ei).byteLength;
```

#### 36. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1645-L1699` → after: `L261-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L261-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L261-L264) · [Before (L1645-L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/166.js#L1645-L1699)

```diff
-       let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       if ("function" == typeof GV.customOrder) return void GV.customOrder(VV, FF);
-       let kV = NV(VV),
-         iV = kF(VV, VG(1, kV + 1), "inEdges"),
-         lV = kF(VV, VG(kV - 1, -1, -1), "outEdges"),
-         fV = sG(VV, FV);
-       if (lF(VV, fV), GV.disableOptimalOrderHeuristic) return;
-       let KV, yV = Number.POSITIVE_INFINITY,
-         IV = GV.constraints || [];
-       for (let dV = 0, XV = 0; XV < 4; ++dV, ++XV) {
-         iF(dV % 2 ? iV : lV, dV % 4 >= 2, IV, FV), fV = HV(VV);
-         let GV = NG(VV, fV);
-         GV < yV ? (XV = 0, KV = Object.assign({}, fV), yV = GV) : GV === yV && (KV = structuredClone(fV))
-       }
-       lF(VV, KV)
- ... (39 more removed lines; see GitHub link above)
+       if (!ii.toLowerCase().endsWith(".wgsl")) return `${ii} isn't a .wgsl file.`;
+       if (ii.length > Gi) return `A file path is over ${Gi} characters.`;
+       if (ii.includes("\\") || /[\u0000-\u001f]/.test(ii)) return `${ii} isn't a valid file path.`;
+       return ii.split("/").some((ii => "" === ii || "." === ii || ".." === ii)) ? `${ii} isn't a valid file path.` : null
```

#### 37. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1703-L1920` → after: `L269-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L269-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L269-L276) · [Before (L1703-L1920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/166.js#L1703-L1920)

```diff
-       Object.values(GV).forEach((GV => GV.forEach(((GV, FV) => VV.node(GV).order = FV))))
-     }
- 
-     function fF(VV, GV, FV) {
-       if (GV > FV) {
-         let VV = GV;
-         GV = FV, FV = VV
-       }
-       let kV = VV[GV];
-       kV || (VV[GV] = kV = {}), kV[FV] = !0
-     }
- 
-     function KF(VV, GV, FV) {
-       if (GV > FV) {
-         let VV = GV;
-         GV = FV, FV = VV
- ... (202 more removed lines; see GitHub link above)
+       let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
+       const ei = new Map;
+       ui.forEach(((ii, ui) => {
+         let {
+           numAnimStates: Ui,
+           animStartIdx: Ri
+         } = ii;
+         for (let Wi = 1; Wi < Ui; Wi++) ei.set(Ri + Wi - 1, ui)
```

#### 38. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1922-L2014` → after: `L278-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L278-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L278-L282) · [Before (L1922-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/166.js#L1922-L2014)

```diff
-       let fV = function(VV, GV) {
-         return Object.values(GV).reduce(((GV, FV) => {
-           let kV = Number.NEGATIVE_INFINITY,
-             iV = Number.POSITIVE_INFINITY;
-           Object.entries(FV).forEach((GV => {
-             let [FV, lV] = GV, fV = function(VV, GV) {
-               return VV.node(GV).width
-             }(VV, FV) / 2;
-             kV = Math.max(lV + fV, kV), iV = Math.min(lV - fV, iV)
-           }));
-           let lV = kV - iV;
-           return lV < GV[0] && (GV = [lV, FV]), GV
-         }), [Number.POSITIVE_INFINITY, null])[1]
-       }(VV, lV);
-       return function(VV, GV) {
-           let FV = Object.values(GV),
- ... (77 more removed lines; see GitHub link above)
+       const Ri = Object.entries(ii),
+         Wi = new Map;
+       for (const [Xi, Qi] of Ri) {
+         const ii = Zi.exec(Xi);
+         "1" === ii?.[2] && Wi.set(ii[1], Qi + 1)
```

#### 39. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L2016-L2077` → after: `L284-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L284-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L284-L298) · [Before (L2016-L2077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/166.js#L2016-L2077)

```diff
-     }
- 
-     function RF(VV, GV, FV) {
-       var kV;
-       let iV = VV.nodes().filter((GV => VV.children(GV).length)),
-         lV = {};
-       iV.forEach((kV => {
-         let iV = VV.node(kV);
-         if (iV && iV.rankdir) {
-           let fV = new WV({
-             multigraph: !0,
-             compound: !0
-           });
-           fV.setGraph({
-             rankdir: iV.rankdir
-           });
- ... (46 more removed lines; see GitHub link above)
+       const mi = ii => {
+           const ui = Zi.exec(ii);
+           return ui && Wi.has(ui[1]) ? {
+             root: ui[1],
+             rotation: Number(ui[2]) - 1
+           } : null
+         },
+         li = new Set(Ri.map((ii => {
+           let [ui] = ii;
+           return mi(ui)?.root ?? ui
+         }))),
+         Gi = (ii, Ui) => {
+           const ei = ii.replace(/_?0$/, "");
+           return (ui[Ui]?.numAnimStates ?? 0) > 1 && !li.has(ei) ? ei : ii
+         },
```

#### 40. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L2079-L2083` → after: `L300-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L300-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L300-L311) · [Before (L2079-L2083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/166.js#L2079-L2083)

```diff
-       iV.forEach((GV => {
-         let FV = VV.node(GV);
-         FV && FV.rankdir && lV[GV] && KV.set(GV, (VV.children(GV) || []).filter((VV => VV !== GV)))
-       }));
-       let yV = new Set([...KV.values()].flat()),
+       for (const [Zi, Xi] of Ri) Ii.set(Xi, Gi(mi(Zi)?.root ?? Zi, Xi));
+       const vi = Ri.reduce(((ii, ui) => {
+           let [, Ui] = ui;
+           return Math.max(ii, Ui + 1)
+         }), 0),
+         Si = Array.from({
+           length: vi
+         }, ((ii, ui) => ({
+           id: ui + 1,
+           rotation: 0
+         }))),
+         Pi = new Map,
```

#### 41. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L2085-L2177` → after: `L313-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L313-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L313-L337) · [Before (L2085-L2177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/166.js#L2085-L2177)

```diff
-       KV.forEach(((GV, FV) => {
-         yV.has(FV) || IV.set(FV, (GV => {
-           let FV = [],
-             kV = (VV.children(GV) || []).filter((VV => VV !== GV));
-           for (; kV.length > 0;) {
-             let GV = kV.shift();
-             FV.push(GV), (VV.children(GV) || []).filter((VV => VV !== GV)).forEach((VV => kV.push(VV)))
-           }
-           return FV
-         })(FV))
-       }));
-       let dV = new Set([...IV.values()].flat()),
-         XV = VV => {
-           for (let [GV, FV] of IV)
-             if (FV.includes(VV)) return GV;
-           return VV
- ... (77 more removed lines; see GitHub link above)
+       for (const [Zi, Xi] of Ri) {
+         const ii = mi(Zi),
+           ui = ei.get(Xi);
+         if (void 0 !== ui) {
+           const Ui = Ii.get(ui);
+           Di.set(Zi, {
+             name: Zi,
+             texture: Ui,
+             kind: "frame"
+           }), ii && !Di.has(ii.root) && Di.set(ii.root, {
+             name: ii.root,
+             texture: Ui,
+             kind: "frame"
+           });
+           continue
+         }
+ ... (9 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L2179-L2488` → after: `L339-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L339-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L339-L360) · [Before (L2179-L2488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/166.js#L2179-L2488)

```diff
-             node: kV,
-             parent: iV
-           } = GV;
-           VV.setNode(FV, kV), void 0 !== iV && VV.setParent(FV, iV)
-         })), fV.forEach((GV => {
-           let {
-             edge: FV,
-             label: kV
-           } = GV;
-           VV.setEdge(FV, kV)
-         })), kV.nodes().forEach((GV => {
-           if (GV === FV) return;
-           let iV = kV.node(GV),
-             lV = VV.node(GV);
-           lV && iV && "number" == typeof iV.x && "number" == typeof iV.y && (lV.x = dV + (iV.x - MV), lV.y = XV + (iV.y - LV))
-         })), delete IV._dagreClusterSubgraph
- ... (294 more removed lines; see GitHub link above)
+             rotation: ii.rotation
+           }, Pi.set(Ui, ui), Di.set(Zi, {
+             name: Zi,
+             texture: Ui,
+             kind: "rotation"
+           })
+         } else Pi.set(Ui, Xi + 1)
+       }
+       for (const Zi of Pi.keys()) Di.delete(Zi);
+       for (const [Zi, Xi] of Ui) {
+         const ii = Pi.get(Xi);
+         void 0 === ii || Pi.has(Zi) || (Pi.set(Zi, ii), Di.delete(Zi))
+       }
+       return {
+         named: [...Pi].sort(((ii, ui) => {
+           let [Ui] = ii, [ei] = ui;
+ ... (6 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L2490-L2493` → after: `L362-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L362-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L362-L364) · [Before (L2490-L2493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/166.js#L2490-L2493)

```diff
-         }))
-       }(VV))), {
-         graph: VV,
-         rawNodes: IV
+         })),
+         aliases: [...Di.values()],
+         layers: Si
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/167.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/167.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9)

#### 1. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/167.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/167.js#L2)

```diff
- export const ids = [167];
+ export const ids = [167, 204];
```

#### 2. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L4-L124` → after: `L4-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L4-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/167.js#L4-L77) · [Before (L4-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/167.js#L4-L124)

```diff
-     9620: (VV, GV, FV) => {
-       FV.d(GV, {
-         e: () => JV,
-         g: () => IV,
-         h: () => MV,
-         l: () => cV,
-         p: () => WV,
-         r: () => gV,
-         t: () => XV,
-         u: () => yV,
-         w: () => RV,
-         y: () => mV
-       });
-       var kV = FV(9577),
-         iV = FV(9626);
-       const lV = {
- ... (105 more removed lines; see GitHub link above)
+   10630: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => mi,
+       shaderPackTextures: () => li
+     });
+     var ei = Ui(8383);
+     let Ri = null,
+       Wi = null;
+ 
+     function mi() {
+       return Wi ??= Promise.all([Ui.e(101), Ui.e(178)]).then((() => Ui(43852))).then((ii => {
+         let {
+           FORMER_BLOCK_IMAGE_NAMES: ui,
+           textureNameToIndex: Ui,
+           textureAnimationData: Wi
+         } = ii;
+ ... (58 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L126-L154` → after: `L79-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L79-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/167.js#L79-L123) · [Before (L126-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/167.js#L126-L154)

```diff
-         }
-         return null
-       }
-       const LV = /^\s*api\.\w+\s*\(/,
-         jV = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;
- 
-       function RV(VV, GV, FV) {
-         if (null === VV || VV.length > kV.r) return null;
-         const iV = VV.split("\n"),
-           lV = [],
-           fV = [];
-         let KV = "";
-         for (const kV of iV) {
-           const VV = eV(kV) && !YV(KV) ? MV(kV, GV, FV) : null;
-           null !== VV && wV(kV, VV, FV) ? lV.push({
-             line: kV.trim(),
- ... (13 more removed lines; see GitHub link above)
+           return Pi(ii) > mi ? `The pack's .wgsl files are over ${mi/1024} KB in total.` : null
+         }(ui) ?? ui
+     }
+ 
+     function vi(ii) {
+       const ui = {};
+       for (const Ui of ii) ui[Ui.path] = Ui.source;
+       return ui
+     }
+ 
+     function Si(ii, ui) {
+       return ii < ui ? -1 : ii > ui ? 1 : 0
+     }
+ 
+     function Pi(ii) {
+       const ui = new TextEncoder;
+ ... (29 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L156-L179` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/167.js#L125) · [Before (L156-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/167.js#L156-L179)

```diff
-         if (null === GV) return !1;
-         const FV = gV(VV, GV[0].length);
-         return null !== FV && /^\s*;?\s*(?:\/\/.*)?$/.test(VV.slice(FV + 1))
-       }
- 
-       function gV(VV, GV) {
-         let FV = 0,
-           kV = null;
-         for (let iV = GV; iV < VV.length; iV++) {
-           const GV = VV[iV];
-           if (null !== kV) "\\" === GV ? iV++ : GV === kV && (kV = null);
-           else if ('"' === GV || "'" === GV || "`" === GV) kV = GV;
-           else if ("([{".includes(GV)) FV++;
-           else if (")]}".includes(GV)) {
-             if (0 === FV) return iV;
-             FV--
- ... (8 more removed lines; see GitHub link above)
+         "1" === ii?.[2] && Wi.set(ii[1], Qi + 1)
```

#### 5. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L181-L214` → after: `L127-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L127-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/167.js#L127-L132) · [Before (L181-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/167.js#L181-L214)

```diff
- 
-       function wV(VV, GV, FV) {
-         var kV, iV;
-         if (!fV.has(null !== (kV = EV(VV)) && void 0 !== kV ? kV : "") || null === GV.line) return !0;
-         const lV = dV(VV),
-           KV = vV(null !== (iV = null === FV || void 0 === FV ? void 0 : FV.constants) && void 0 !== iV ? iV : []);
-         return null !== lV && oV(lV, GV.line, KV)
-       }
- 
-       function oV(VV, GV, FV) {
-         var kV, iV;
-         let lV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         const fV = dV(GV);
-         if (null === fV) return !1;
-         const KV = null !== (kV = OV[null !== (iV = EV(GV)) && void 0 !== iV ? iV : ""]) && void 0 !== kV ? kV : [],
-           yV = VV => {
- ... (18 more removed lines; see GitHub link above)
+       const mi = ii => {
+           const ui = Zi.exec(ii);
+           return ui && Wi.has(ui[1]) ? {
+             root: ui[1],
+             rotation: Number(ui[2]) - 1
+           } : null
```

#### 6. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L216-L222` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/167.js#L134) · [Before (L216-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/167.js#L216-L222)

```diff
-         qV = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
-         AV = /`([^`\n]+)`/g,
-         TV = 1e3;
- 
-       function cV(VV, GV) {
-         if (null === GV || void 0 === GV || VV.length > TV || !VV.includes("api.")) return null;
-         const FV = new Set([...VV.matchAll(iV.h)].map((VV => {
+         li = new Set(Ri.map((ii => {
```

#### 7. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L224-L292` → after: `L136-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L136-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/167.js#L136-L156) · [Before (L224-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/167.js#L224-L292)

```diff
-           return GV
-         })));
-         if (FV.size > 1 || 0 === FV.size && !qV.test(VV)) return null;
-         const kV = 1 === FV.size ? [...FV][0] : "onPlayerJoin",
-           lV = vV(GV.constants);
-         for (const [, dV] of VV.matchAll(AV))
-           for (const VV of dV.matchAll(/\bapi\.(\w+)\s*\(/g)) {
-             var fV;
-             const FV = VV[1],
-               XV = Object.hasOwn(tV, FV) ? tV[FV] : void 0,
-               MV = void 0 === XV ? null : yV(dV, VV.index + VV[0].length),
-               LV = null === MV || void 0 === XV ? null : IV(MV[XV], lV);
-             if (null === LV) continue;
-             const jV = (null !== (fV = GV.calls) && void 0 !== fV ? fV : []).find((VV => {
-               var GV;
-               return VV.name === FV && (0, iV.i)(VV.where) === kV && (null === (GV = VV.strings[0]) || void 0 === GV ? void 0 : GV.trim().toLowerCase()) === LV.trim().toLowerCase()
- ... (53 more removed lines; see GitHub link above)
+           return mi(ui)?.root ?? ui
+         }))),
+         Gi = (ii, Ui) => {
+           const ei = ii.replace(/_?0$/, "");
+           return (ui[Ui]?.numAnimStates ?? 0) > 1 && !li.has(ei) ? ei : ii
+         },
+         Ii = new Map;
+       for (const [Zi, Xi] of Ri) Ii.set(Xi, Gi(mi(Zi)?.root ?? Zi, Xi));
+       const vi = Ri.reduce(((ii, ui) => {
+           let [, Ui] = ui;
+           return Math.max(ii, Ui + 1)
+         }), 0),
+         Si = Array.from({
+           length: vi
+         }, ((ii, ui) => ({
+           id: ui + 1,
+ ... (5 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L294-L317` → after: `L158-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L158-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/167.js#L158-L161) · [Before (L294-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/167.js#L294-L317)

```diff
-           iV = UV(GV);
-         return kV.size >= 2 && kV.size >= FV * iV.size && [...kV].every((VV => iV.has(VV)))
-       }
- 
-       function EV(VV) {
-         var GV, FV;
-         return void 0 === VV ? null : null !== (GV = null === (FV = /\bapi\.(\w+)/.exec(VV)) || void 0 === FV ? void 0 : FV[1]) && void 0 !== GV ? GV : null
-       }
-       const uV = .7,
-         rV = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
-         ZV = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;
- 
-       function WV(VV, GV, FV, fV, dV) {
-         var XV, LV;
-         if (null === VV || null === GV || null === dV || void 0 === dV || VV.length > kV.r) return null;
-         const jV = (null !== (XV = dV.messages) && void 0 !== XV ? XV : []).filter((VV => !VV.text.includes("\u2026"))),
- ... (8 more removed lines; see GitHub link above)
+           ui = ei.get(Xi);
+         if (void 0 !== ui) {
+           const Ui = Ii.get(ui);
+           Di.set(Zi, {
```

#### 9. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L319-L346` → after: `L163-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L163-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/167.js#L163-L174) · [Before (L319-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/167.js#L319-L346)

```diff
-             text: fV
-           })
-         }
-         if (/\breplace\b/i.test(GV)) {
-           var gV, YV, wV;
-           const VV = null === (gV = /`([^`\n]+)`/.exec(GV)) || void 0 === gV || null === (YV = gV[1]) || void 0 === YV ? void 0 : YV.replace(/\s+/g, " ").trim(),
-             FV = void 0 === VV ? void 0 : jV.find((GV => void 0 !== GV.line && GV.line.replace(/\s+/g, " ").trim() === VV));
-           return void 0 !== FV && 1 === eV.length && EV(FV.line) === eV[0].name && JV(eV[0].text, FV.text, uV) && KV(eV[0].text) !== KV(FV.text) ? {
-             kind: "sameWords",
-             where: FV.where,
-             line: null !== (wV = FV.line) && void 0 !== wV ? wV : null,
-             text: FV.text
-           } : null
-         }
-         const oV = new Set(dV.callbacks.map((VV => {
-             let {
- ... (12 more removed lines; see GitHub link above)
+             texture: Ui,
+             kind: "frame"
+           }), ii && !Di.has(ii.root) && Di.set(ii.root, {
+             name: ii.root,
+             texture: Ui,
+             kind: "frame"
+           });
+           continue
+         }
+         const Ui = Ii.get(Xi),
+           Ri = ii?.root ?? Zi;
+         if (Ui !== Ri && Di.set(Ri, {
```

#### 10. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L348-L385` → after: `L176-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L176-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/167.js#L176-L183) · [Before (L348-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/167.js#L348-L385)

```diff
-             text: iV
-           }
-           of eV) {
-           const VV = qV.find((VV => EV(VV.line) === kV && JV(iV, VV.text) && KV(iV) !== KV(VV.text)));
-           var AV;
-           if (void 0 !== VV) return {
-             kind: "sameWords",
-             where: VV.where,
-             line: null !== (AV = VV.line) && void 0 !== AV ? AV : null,
-             text: VV.text
-           }
-         }
-         const TV = qV.find((VV => void 0 !== VV.line && /\bapi\.sendMessage\b/.test(VV.line))),
-           cV = rV.test(`${null!==FV&&void 0!==FV?FV:""}\n${fV}`);
-         var pV;
-         if ("onPlayerJoin" === tV && void 0 !== TV && cV && eV.some((VV => {
- ... (22 more removed lines; see GitHub link above)
+             texture: Ui,
+             kind: "frame"
+           }), ii) {
+           const ui = Wi.get(ii.root);
+           Si[Xi] = {
+             id: ui,
+             rotation: ii.rotation
+           }, Pi.set(Ui, ui), Di.set(Zi, {
```

#### 11. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L387-L594` → after: `L185-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L185-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/167.js#L185-L203) · [Before (L387-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/167.js#L387-L594)

```diff
-             value: kV
-           } = VV;
-           const iV = null === (GV = /^(["'`])(.*)\1$/.exec(kV)) || void 0 === GV ? void 0 : GV[2];
-           return void 0 === iV ? [] : [
-             [FV, iV]
-           ]
-         })))
-       }
-     },
-     9626: (VV, GV, FV) => {
-       FV.d(GV, {
-         d: () => iV,
-         h: () => kV,
-         i: () => lV,
-         k: () => fV,
-         n: () => KV
- ... (192 more removed lines; see GitHub link above)
+             texture: Ui,
+             kind: "rotation"
+           })
+         } else Pi.set(Ui, Xi + 1)
+       }
+       for (const Zi of Pi.keys()) Di.delete(Zi);
+       for (const [Zi, Xi] of Ui) {
+         const ii = Pi.get(Xi);
+         void 0 === ii || Pi.has(Zi) || (Pi.set(Zi, ii), Di.delete(Zi))
+       }
+       return {
+         named: [...Pi].sort(((ii, ui) => {
+           let [Ui] = ii, [ei] = ui;
+           return Ui < ei ? -1 : Ui > ei ? 1 : 0
+         })).map((ii => {
+           let [ui, Ui] = ii;
+ ... (3 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L596-L1193` → after: `L205-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L205-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/167.js#L205-L213) · [Before (L596-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/167.js#L596-L1193)

```diff
-           return null
-         }(VV, GV, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) && void 0 !== FV ? FV : AV(VV, GV)
-       }
- 
-       function cV(VV, GV) {
-         var FV, kV;
-         return null !== (FV = null === (kV = TV(VV, GV, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) || void 0 === kV ? void 0 : kV.hint) && void 0 !== FV ? FV : null
-       }
-     },
-     9607: (VV, GV, FV) => {
-         FV.d(GV, {
-           B: () => JV,
-           F: () => RV,
-           I: () => eV,
-           J: () => PV,
-           K: () => YV,
- ... (582 more removed lines; see GitHub link above)
+         })),
+         aliases: [...Di.values()],
+         layers: Si
+       }
+     }
+   }
+ };
+ Object.freeze(modules);
+ for (const ii in modules) Object.freeze(modules[ii]);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/168.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/168.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf)

#### 1. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L4-L6` → after: `L5-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L5-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/168.js#L5-L13) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/168.js#L4-L6)

```diff
-   9598: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => kV
+   9761: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       Graph: () => Fi,
+       debug: () => VU,
+       default: () => EU,
+       graphlib: () => Wi,
+       layout: () => XU,
+       util: () => HU,
+       version: () => lu
```

#### 2. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L8-L47` → after: `L15-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L15-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/168.js#L15-L457) · [Before (L8-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/168.js#L8-L47)

```diff
-     const kV = {
-       canChange: !0,
-       blockReach: 6,
-       ezBridging: !0,
-       ezBridgingGrowMs: null,
-       ezTowering: !0,
-       ezToweringGrowMs: null,
-       speedMultiplier: 1,
-       crouchingSpeed: 2,
-       walkingSpeed: 4,
-       runningSpeed: 7,
-       jumpAmount: 8,
-       airJumpCount: 0,
-       jumpHoldThrust: null,
-       bunnyhopMaxMultiplier: 1.3,
-       music: null,
- ... (24 more removed lines; see GitHub link above)
+     var ei = Object.defineProperty,
+       Ri = (ii, ui, Ui) => ((ii, ui, Ui) => ui in ii ? ei(ii, ui, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: Ui
+       }) : ii[ui] = Ui)(ii, "symbol" != typeof ui ? ui + "" : ui, Ui),
+       Wi = {};
+     ((ii, ui) => {
+       for (var Ui in ui) ei(ii, Ui, {
+         get: ui[Ui],
+         enumerable: !0
+       })
+     })(Wi, {
+       Graph: () => Fi,
+       alg: () => zi
+ ... (427 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L50-L155` → after: `L460-L2529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L460-L2529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/168.js#L460-L2529) · [Before (L50-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/168.js#L50-L155)

```diff
-       lobbyTeamColumns: null,
-       canCustomiseChar: !0,
-       defaultBlock: "Block of Gold",
-       cantChangeError: "You cannot modify this block",
-       cantBreakError: null,
-       cantBuildError: null,
-       touchscreenActionButton: null,
-       strictFluidBuckets: !0,
-       strictLavaBuckets: !1,
-       preserveProtectedFluidSources: !1,
-       fillBrokenBlocksWithWater: !1,
-       fluidFlow: !1,
-       canUseZoomKey: !0,
-       canAltAction: !0,
-       canSeeNametagsThroughWalls: !0,
-       showBasicMovementControls: !0,
- ... (90 more removed lines; see GitHub link above)
+       ti = () => 1;
+ 
+     function Ti(ii, ui, Ui, ei) {
+       return function(ii, ui, Ui, ei) {
+         let Ri, Wi, mi = {},
+           li = new Oi,
+           Gi = function(ii) {
+             let ui = ii.v !== Ri ? ii.v : ii.w,
+               ei = mi[ui];
+             if (!ei) return;
+             let Gi = Ui(ii),
+               Ii = Wi.distance + Gi;
+             if (Gi < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + ii + " Weight: " + Gi);
+             Ii < ei.distance && (ei.distance = Ii, ei.predecessor = Ri, li.decrease(ui, Ii))
+           };
+         for (ii.nodes().forEach((function(ii) {
+ ... (2054 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L157-L184` → after: `L2531-L2549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR2531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L2531-L2549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/168.js#L2531-L2549) · [Before (L157-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/168.js#L157-L184)

```diff
-       spectatingPlayer: null,
-       lightingOverride: null,
-       skyLightColourOverride: null,
-       ambientLightColourOverride: null,
-       visionMinLightColour: null,
-       heldLightColourOverride: null,
-       heldLightRangeOverride: null,
-       heldLightConeAngleOverride: null,
-       dayNightSunOpacity: null,
-       dayNightMoonOpacity: null,
-       dayNightStarOpacity: null,
-       hideCoordinates: !1,
-       canRecordReplays: !0,
-       groundArrowPath: null,
-       _aura: 0,
-       _shield: 0,
- ... (12 more removed lines; see GitHub link above)
+       rU = ["labelpos"];
+ 
+     function kU(ii) {
+       let ui = new Fi({
+           multigraph: !0,
+           compound: !0
+         }),
+         Ui = nU(ii.graph());
+       return ui.setGraph(Object.assign({}, OU, jU(Ui, sU), eu(Ui, tU))), ii.nodes().forEach((Ui => {
+         let ei = jU(nU(ii.node(Ui)), TU);
+         Object.keys(qU).forEach((ii => {
+           void 0 === ei[ii] && (ei[ii] = qU[ii])
+         })), ui.setNode(Ui, ei);
+         let Ri = ii.parent(Ui);
+         void 0 !== Ri && ui.setParent(Ui, Ri)
+       })), ii.edges().forEach((Ui => {
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/169.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/169.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2)

#### 1. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L4-L172` → after: `L4-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L4-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L4-L23) · [Before (L4-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/169.js#L4-L172)

```diff
-   10505: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => fV,
-       e: () => KV
-     });
-     var kV = FV(116);
-     const iV = "AW-16469618203",
-       lV = !(0, kV.isMobileApp)();
- 
-     function fV() {
-       lV && window.gtag("config", iV)
-     }
- 
-     function KV() {
-       lV && (window.gtag ? window.gtag("event", "conversion", {
-         send_to: `${iV}/ipUBCJKWoJUZEJvcqa09`
- ... (153 more removed lines; see GitHub link above)
+     9819: (ii, ui, Ui) => {
+       Ui.d(ui, {
+         c: () => Ni,
+         e: () => Ii,
+         f: () => Pi,
+         i: () => ri,
+         l: () => Fi,
+         o: () => zi,
+         r: () => Si,
+         u: () => Gi,
+         w: () => Xi,
+         z: () => Vi
+       });
+       var ei = Ui(9783),
+         Ri = Ui(9824);
+       const Wi = {
+ ... (4 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L174-L347` → after: `L25-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L25-L28) · [Before (L174-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/169.js#L174-L347)

```diff
-         place_gone: {
-           ok: "retry_ok:place_gone",
-           failed: "retry_failed:place_gone",
-           unreadable: "retry_skipped_flag_unreadable:place_gone"
-         }
-       },
-       bV = new Set([...uV.b, "seat_timeout"]);
- 
-     function hV(VV, GV) {
-       if (!VV.isError() || GV.direct || GV.review) return null;
-       const {
-         code: FV,
-         debugResult: kV
-       } = VV.asError(), {
-         uG: lV,
-         gameRefused: fV,
- ... (158 more removed lines; see GitHub link above)
+         mi = new Set(["giveItem", "applyEffect"]);
+ 
+       function li(ii) {
+         return ii.toLowerCase().replace(/\s+/g, " ").replace(/[\s.!]+$/, "").trim()
```

#### 3. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L349-L422` → after: `L30-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L30-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L30-L44) · [Before (L349-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/169.js#L349-L422)

```diff
-     }
- 
-     function TG() {
-       return new Promise((VV => {
-         (0, eG.p)(VV)
-       }))
-     }
- 
-     function cG() {
-       (0, fV.d)() || (0, tG.loadWasmPlayAhead)().catch((VV => {
-         console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", VV)
-       }))
-     }
- 
-     function pG(VV) {
-       (0, OG.e)(), qG || (0, wG.c)({
- ... (58 more removed lines; see GitHub link above)
+ 
+       function Gi(ii, ui) {
+         const Ui = [];
+         let ei = 0,
+           Ri = null,
+           Wi = ui;
+         for (let mi = ui; mi < ii.length; mi++) {
+           const ui = ii[mi];
+           if (null !== Ri) "\\" === ui ? mi++ : ui === Ri && (Ri = null);
+           else if ('"' === ui || "'" === ui || "`" === ui) Ri = ui;
+           else if ("([{".includes(ui)) ei++;
+           else if (")]}".includes(ui)) {
+             if (0 === ei) return Ui.push(ii.slice(Wi, mi).trim()), Ui;
+             ei--
+           } else "," === ui && 0 === ei && (Ui.push(ii.slice(Wi, mi).trim()), Wi = mi + 1)
```

#### 4. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L424-L450` → after: `L46-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L46-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L46-L61) · [Before (L424-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/169.js#L424-L450)

```diff
-       }(), (0, tG.loadWasmPreviews)()
-     }
-     RG || (RG = !0, document.addEventListener("keydown", (VV => {
-       ! function(VV, GV) {
-         if (!lV.e.get("isKeydownEnabled") || VV.repeat || (0, XG.d)(VV)) return;
-         if ("Escape" !== VV.key && (0, XG.e)(VV.target)) return;
-         const FV = VV.code;
-         "Escape" === VV.key ? (0, MG.j)(VV) : LG.y.OpenSettingsPage.includes(FV) ? (0, MG.N)(VV, IG.j.SETTINGS) : LG.y.OpenSettings.includes(FV) ? (0, MG.M)(VV) : LG.y.OpenCharacterCustomization.includes(FV) ? (0, dG.e)() || (0, MG.N)(VV, IG.j.CUSTOMISATION, GV()) : LG.y.ShowDebu … [truncated]
-           showDebugOverlay: !lV.e.get("showDebugOverlay")
-         })
-       }(VV, jG)
-     }))), (0, KV.d)() ? (0, oG.d)((() => {
-       (0, IV.g)(aG)
-     })) : pG("save_data");
-     const ZG = lV.e.get("router");
-     null === ZG ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function VV(GV) {
- ... (11 more removed lines; see GitHub link above)
+         return null
+       }
+ 
+       function Ii(ii, ui) {
+         var Ui, ei, Ri, Wi;
+         const mi = null !== (Ui = null !== (ei = null === (Ri = /^\[\s*(.*?)\s*\]$/.exec(null !== ii && void 0 !== ii ? ii : "")) || void 0 === Ri ? void 0 : Ri[1]) && void 0 !== ei ? ei : ii) && void 0 !== Ui ? Ui : "",
+           li = /^(["'`])((?:(?!\1)[^\\$]|\\.)*)\1$/.exec(mi);
+         return null !== li ? li[2] : null !== (Wi = ui.get(mi)) && void 0 !== Wi ? Wi : null
+       }
+ 
+       function vi(ii) {
+         const ui = /\bapi\.\w+\s*\(/.exec(ii);
+         return null === ui ? null : Gi(ii, ui.index + ui[0].length)
+       }
+ 
+       function Si(ii, ui, Ui, ei) {
```

#### 5. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L452-L590` → after: `L63-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L63-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L63-L112) · [Before (L452-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/169.js#L452-L590)

```diff
-         (0, XV.j)(VV) && !(0, XV.g)(VV) && (GV = eV.j.getItem(YV), kV = Date.now(), "number" !== typeof GV || kV < GV || kV - GV >= wV) && (0, IV.g)((() => {
-           (async function() {
-             if ("landingPage" !== lV.e.get("gameState")) return;
-             const VV = await (0, gV.i)();
-             if (void 0 === (null === VV || void 0 === VV ? void 0 : VV.listing)) return;
-             eV.j.setItem(YV, Date.now());
-             const {
-               followListingUpdates: GV
-             } = await Promise.all([FV.e(104), FV.e(198), FV.e(199), FV.e(139)]).then((() => FV(54410)));
-             await GV(VV, VV.listing) || eV.j.removeItem(YV)
-           })().catch((VV => {
-             console.error("Failed to check the shader pack listing for an update", VV)
-           }))
-         }))
-       }(), MV.shaderPackPage.prefetchHint() && (0, KV.d)() && (0, IV.g)((() => {
-         (0, fV.d)() || (0, dV.d)() || (0, LV.shaderPackPresetTestUndecided)() || (0, jV.shaderPackPresetV2Undecided)() || (0, LV.shaderPackPresetTestLeftHere)() || (0, yV.e)() || ((0, XV.c)(!0), MV.shaderPackPage.loadAhead().finally((() => {
- ... (123 more removed lines; see GitHub link above)
+         const mi = null === (Ri = vi(ui)) || void 0 === Ri ? void 0 : Ri[0];
+         if (void 0 === ii || void 0 === mi) return !1;
+         if (ii.replace(/\s+/g, "") === mi.replace(/\s+/g, "")) return !0;
+         const li = null === (Wi = ei.callbacks.find((ii => {
+             let {
+               name: ui
+             } = ii;
+             return ui === Ui
+           }))) || void 0 === Wi ? void 0 : Wi.params,
+           Gi = (null !== li && void 0 !== li ? li : []).filter((ii => null !== ii && /player|id$|^p$/i.test(ii)));
+         return void 0 !== li && 1 === Gi.length
+       }
+ 
+       function Pi(ii, ui, Ui) {
+         let vi = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         if (null === ii || null === ui || null === Ui || void 0 === Ui || ii.length > ei.u || /\breplace\b/i.test(ui)) return null;
+ ... (34 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L592-L604` → after: `L114-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L114-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L114-L124) · [Before (L592-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/169.js#L592-L604)

```diff
-           if (JV.isError() && "retry" === nV && !yV.aborted && uV.d.takeAutoRetry()) {
-             if (!await uV.d.waitToRetry(yV)) return FG();
-             console.log("Joining through Cloudflare again"), XV.matchmadeAgain = !0;
-             const VV = await gV();
-             if (yV.aborted) return FG();
-             if (VV.isError()) return uV.d.afterAutoRetryFailed(null), JV.asError().forward();
-             if (JV = await wV(yV), JV.isError() && !yV.aborted) {
-               const VV = JV.asError().debugResult;
-               await uV.d.afterJoinFailed(LV.endpoint, VV, null), uV.d.afterAutoRetryFailed(VV)
-             } else if (!JV.isError()) {
-               var xV;
-               uV.d.afterAutoRetryJoined(null !== (xV = EV()) && void 0 !== xV ? xV : 0)
-             }
+           if (!mi.has(ui)) continue;
+           const Oi = Pi.flatMap((ii => {
+               const ui = Ii(ii, Xi);
+               return null === ui ? [] : [ui]
+             })),
+             ti = 0 === Oi.length ? void 0 : (null !== (Qi = Ui.calls) && void 0 !== Qi ? Qi : []).find((ii => ii.name === ui && (0, Ri.h)(ii.where) === Zi && ii.strings.join("\n") === Oi.join("\n") && (void 0 === ii.line || Si(Pi[0], ii.line, Zi, Ui)) && (vi || void 0 === ii.line … [truncated]
+           var di;
+           if (void 0 !== ti) return {
+             where: ti.where,
+             line: null !== (di = ti.line) && void 0 !== di ? di : null,
+             text: ti.strings.join(", ")
```

#### 7. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L614-L633` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L127) · [Before (L614-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/169.js#L614-L633)

```diff
-       }(VV);
-       return function() {
-         for (var VV = arguments.length, FV = new Array(VV), kV = 0; kV < VV; kV++) FV[kV] = arguments[kV];
-         const [iV, , lV, , fV, KV] = FV, yV = {
-           loadStartMarked: !1,
-           matchmadeAgain: !1,
-           serverWait: new PV.e(fV, (VV => {
-             TV.i.wX("waitingForServer", VV)
-           }))
-         };
-         return VG((VV => GV({
-           retrying: VV,
-           state: yV
-         }, ...FV)), {
-           direct: !(0, oV.E)(lV),
-           quickPlay: (0, oV.E)(iV),
- ... (4 more removed lines; see GitHub link above)
+         return null
```

#### 8. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L635-L654` → after: `L129-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L129-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L129-L151) · [Before (L635-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/169.js#L635-L654)

```diff
-     }((async function(VV, GV) {
-       let {
-         place: FV,
-         userContext: lV,
-         direct: fV,
-         matchedAt: KV,
-         rematch: yV
-       } = VV;
-       const IV = fV ? 1 / 0 : KV;
-       let dV;
-       try {
-         dV = await (0, tG.loadWasmPlay)()
-       } catch (XV) {
-         return console.error("The wasm client did not load:", XV), (0, CV.o)({
-           websocketUrl: null
-         }), kV.c.errorWithCode(String(XV), iV.o.CONNECT_TO_GAME_SERVER, {
- ... (4 more removed lines; see GitHub link above)
+       const Di = /^\s*api\.\w+\s*\(/,
+         Zi = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;
+ 
+       function Xi(ii, ui, Ui) {
+         if (null === ii || ii.length > ei.u) return null;
+         const Ri = ii.split("\n"),
+           Wi = [],
+           mi = [];
+         let li = "";
+         for (const ei of Ri) {
+           const ii = Qi(ei) && !Yi(li) ? Pi(ei, ui, Ui) : null;
+           null !== ii && di(ei, ii, Ui) ? Wi.push({
+             line: ei.trim(),
+             done: ii
+           }) : mi.push(ei), "" === ei.trim() || /^\s*\/\//.test(ei) || (li = ei)
+         }
+ ... (7 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L656-L685` → after: `L153-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L153-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L153-L158) · [Before (L656-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/169.js#L656-L685)

```diff
-       return dV.playWasmGame({
-         userContext: lV,
-         place: FV,
-         matchedAt: IV,
-         rematch: yV
-       }, GV)
-     }));
- 
-     function vG() {
-       return (0, tG.loadWasmPlay)().catch((() => {})), WG(...arguments)
-     }
-   },
-   9659: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => dV,
-       d: () => LV
- ... (14 more removed lines; see GitHub link above)
+ 
+       function Qi(ii) {
+         const ui = Di.exec(ii);
+         if (null === ui) return !1;
+         const Ui = zi(ii, ui[0].length);
+         return null !== Ui && /^\s*;?\s*(?:\/\/.*)?$/.test(ii.slice(Ui + 1))
```

#### 10. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L687-L692` → after: `L160-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L160-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L160-L174) · [Before (L687-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/169.js#L687-L692)

```diff
-       const GV = await VV.json().catch((() => null));
-       return "object" === typeof GV && null !== GV && Number.isFinite(GV.version) ? "ours" : "other"
-     }
-     const LV = new class {
-       constructor(VV) {
-         this.deps = VV, this.autoRetriesLeft = 1, this.aliasFailedAt = null
+ 
+       function zi(ii, ui) {
+         let Ui = 0,
+           ei = null;
+         for (let Ri = ui; Ri < ii.length; Ri++) {
+           const ui = ii[Ri];
+           if (null !== ei) "\\" === ui ? Ri++ : ui === ei && (ei = null);
+           else if ('"' === ui || "'" === ui || "`" === ui) ei = ui;
+           else if ("([{".includes(ui)) Ui++;
+           else if (")]}".includes(ui)) {
+             if (0 === Ui) return Ri;
+             Ui--
+           }
+         }
+         return null
```

#### 11. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L694-L695` → after: `L176-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L176-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L176-L179) · [Before (L694-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/169.js#L694-L695)

```diff
-       hostFor(VV) {
-         return (0, kV.n)(VV) && this.holdsAlias() ? (0, kV.f)(VV) : VV
+ 
+       function Yi(ii) {
+         const ui = ii.replace(/\/\/.*$/, "").trim();
+         return Zi.test(ui) && !/[{;]$/.test(ui)
```

#### 12. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L697-L701` → after: `L181-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L181-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L181-L187) · [Before (L697-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/169.js#L697-L701)

```diff
-       async afterJoinFailed(VV, GV) {
-         let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         if (!this.deps.enabled) return null;
-         const iV = new URL(VV).hostname;
-         return (0, kV.l)(iV) ? await this.afterAliasJoinFailed(iV, GV, FV) : void 0 !== GV.gameServerUnreachable && this.checksJoinsTo(iV) && this.settle(await this.check(iV)) ? "reroute" : null
+ 
+       function di(ii, ui, Ui) {
+         var ei, Ri;
+         if (!mi.has(null !== (ei = yi(ii)) && void 0 !== ei ? ei : "") || null === ui.line) return !0;
+         const Wi = vi(ii),
+           li = xi(null !== (Ri = null === Ui || void 0 === Ui ? void 0 : Ui.constants) && void 0 !== Ri ? Ri : []);
+         return null !== Wi && si(Wi, ui.line, li)
```

#### 13. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L703-L704` → after: `L189-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L189-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L189-L207) · [Before (L703-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/169.js#L703-L704)

```diff
-       holdsAlias() {
-         return this.deps.enabled && "cloudflare" === this.heldRoute()
+ 
+       function si(ii, ui, Ui) {
+         var ei, Ri;
+         let Wi = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         const mi = vi(ui);
+         if (null === mi) return !1;
+         const li = null !== (ei = Oi[null !== (Ri = yi(ui)) && void 0 !== Ri ? Ri : ""]) && void 0 !== ei ? ei : [],
+           Gi = ii => {
+             var ui;
+             return null !== (ui = Ii(ii, Ui)) && void 0 !== ui ? ui : ii.replace(/\s+/g, "").replace(/'/g, '"')
+           };
+         for (let vi = 1; vi < Math.max(ii.length, mi.length); vi++) {
+           var Si, Pi;
+           const ui = null !== (Si = ii[vi]) && void 0 !== Si ? Si : li[vi],
+             ei = null !== (Pi = mi[vi]) && void 0 !== Pi ? Pi : li[vi];
+           if (void 0 === ui || void 0 === ei) return !1;
+ ... (3 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L706-L707` → after: `L209-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L209-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L209-L248) · [Before (L706-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/169.js#L706-L707)

```diff
-       aliasFailurePending() {
-         return null !== this.aliasFailedAt
+       const Oi = {
+           giveItem: [void 0, void 0, "1"]
+         },
+         ti = {
+           giveItem: 1,
+           applyEffect: 1
+         },
+         Ti = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
+         qi = /`([^`\n]+)`/g,
+         gi = 1e3;
+ 
+       function ri(ii, ui) {
+         if (null === ui || void 0 === ui || ii.length > gi || !ii.includes("api.")) return null;
+         const Ui = new Set([...ii.matchAll(Ri.d)].map((ii => {
+           let [ui] = ii;
+           return ui
+ ... (24 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L709-L710` → after: `L250-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L250-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L250-L278) · [Before (L709-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/169.js#L709-L710)

```diff
-       hasAutoRetry() {
-         return this.autoRetriesLeft > 0
+       const ki = 4,
+         ji = 2,
+         ni = 50;
+ 
+       function Vi(ii) {
+         var ui, Ui;
+         if (null === ii || void 0 === ii) return null;
+         const ei = (null !== (ui = ii.calls) && void 0 !== ui ? ui : []).flatMap((ii => {
+             let {
+               name: ui,
+               strings: Ui,
+               where: ei
+             } = ii;
+             return "onPlayerJoin" !== (0, Ri.h)(ei) || void 0 === Ui[0] ? [] : "giveItem" === ui ? [Ui[0]] : "applyEffect" === ui ? [`the ${Ui[0]} effect`] : []
+           })),
+           Wi = (null !== (Ui = ii.messages) && void 0 !== Ui ? Ui : []).filter((ii => {
+ ... (13 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L712-L713` → after: `L280-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L280-L283) · [Before (L712-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/169.js#L712-L713)

```diff
-       takeAutoRetry() {
-         return !(this.autoRetriesLeft <= 0) && (this.autoRetriesLeft--, !0)
+ 
+       function Hi(ii) {
+         var ui;
+         return ii.length <= 1 ? null !== (ui = ii[0]) && void 0 !== ui ? ui : "" : `${ii.slice(0,-1).join(", ")} and ${ii[ii.length-1]}`
```

#### 17. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L715-L717` → after: `L285-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L285-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L285-L288) · [Before (L715-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/169.js#L715-L717)

```diff
-       async waitToRetry(VV) {
-         const GV = 1e3 + 2e3 * this.deps.random();
-         return await this.deps.sleep(GV, VV).then((() => !0), (() => !1))
+       const Ei = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));
+ 
+       function fi(ii) {
+         return new Set(ii.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((ii => "" === ii || Ei.has(ii) ? [] : /^(?:minutes?|mins?)$/.test(ii) ? ["min"] : /^(?:seconds?|secs?)$/.test(ii) ? ["sec"] : [ii.length > 3 && ii … [truncated]
```

#### 18. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L719-L720` → after: `L290-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L290-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L290-L295) · [Before (L719-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/169.js#L719-L720)

```diff
-       afterAutoRetryJoined(VV) {
-         this.deps.enabled && this.deps.report("game_server_route", "cf_retry_joined", VV)
+ 
+       function Ni(ii, ui) {
+         let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         const ei = fi(ii),
+           Ri = fi(ui);
+         return ei.size >= 2 && ei.size >= Ui * Ri.size && [...ei].every((ii => Ri.has(ii)))
```

#### 19. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L722-L728` → after: `L297-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L297-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L297-L300) · [Before (L722-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/169.js#L722-L728)

```diff
-       afterAutoRetryFailed(VV) {
-         if (!this.deps.enabled) return;
-         if (null === VV) return void this.deps.report("game_server_route", "cf_retry_failed:matchmake", 0);
-         const {
-           joinFailure: GV
-         } = VV;
-         void 0 === GV ? this.deps.report("game_server_route", "cf_retry_failed:other", 0) : "refused" === GV.at ? this.deps.report("game_server_route", "cf_retry_failed:refused", GV.code) : this.deps.report("game_server_route", `cf_retry_failed:${GV.at}`, GV.code)
+ 
+       function yi(ii) {
+         var ui, Ui;
+         return void 0 === ii ? null : null !== (ui = null === (Ui = /\bapi\.(\w+)/.exec(ii)) || void 0 === Ui ? void 0 : Ui[1]) && void 0 !== ui ? ui : null
```

#### 20. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L730-L733` → after: `L302-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L302-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L302-L379) · [Before (L730-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/169.js#L730-L733)

```diff
-       afterMatchmade(VV) {
-         if (!this.deps.enabled || null === this.aliasFailedAt) return;
-         const GV = (0, kV.l)(new URL(VV).hostname);
-         this.deps.report("game_server_route", GV ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
+       const Ki = .7,
+         ci = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
+         oi = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;
+ 
+       function Fi(ii, ui, Ui, mi, vi) {
+         var Si, Di;
+         if (null === ii || null === ui || null === vi || void 0 === vi || ii.length > ei.u) return null;
+         const Zi = (null !== (Si = vi.messages) && void 0 !== Si ? Si : []).filter((ii => !ii.text.includes("\u2026"))),
+           Xi = xi(vi.constants),
+           Qi = [];
+         for (const ei of ii.matchAll(/\bapi\.(\w+)\s*\(/g)) {
+           const ui = ei[1],
+             Ui = Object.hasOwn(Wi, ui) ? Wi[ui] : void 0,
+             Ri = void 0 === Ui ? null : Gi(ii, ei.index + ei[0].length),
+             mi = null === Ri || void 0 === Ui ? null : Ii(Ri[Ui], Xi);
+           null !== mi && Qi.push({
+ ... (62 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L735-L740` → after: `L381-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L381-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L381-L393) · [Before (L735-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/169.js#L735-L740)

```diff
-       async checkStalledJoin(VV, GV, FV) {
-         const kV = new URL(VV).hostname;
-         if (!this.deps.enabled || !this.checksJoinsTo(kV) || !await this.deps.seatLegs.whenSlow(GV)) return null;
-         const iV = this.deps.seatLegs.answered,
-           lV = await this.check(kV);
-         return FV() ? this.settle(lV) ? "blocked" : "reported" : "blocked" !== lV.outcome || GV.aborted || this.deps.seatLegs.answered !== iV ? null : (this.settle(lV), "blocked")
+ 
+       function xi(ii) {
+         return new Map(ii.flatMap((ii => {
+           var ui;
+           let {
+             name: Ui,
+             value: ei
+           } = ii;
+           const Ri = null === (ui = /^(["'`])(.*)\1$/.exec(ei)) || void 0 === ui ? void 0 : ui[2];
+           return void 0 === Ri ? [] : [
+             [Ui, Ri]
+           ]
+         })))
```

#### 22. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L742-L743` → after: `L395-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L395-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L395-L408) · [Before (L742-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/169.js#L742-L743)

```diff
-       afterAliasJoinLeft(VV) {
-         this.deps.enabled && this.deps.report("game_server_route", "cf_join_left", VV)
+     },
+     9824: (ii, ui, Ui) => {
+       Ui.d(ui, {
+         b: () => Ri,
+         d: () => ei,
+         h: () => Wi,
+         l: () => mi,
+         m: () => li
+       });
+       const ei = /\b(?:on[A-Z]\w*|tick)\b/g,
+         Ri = /tick|loop|update/i;
+ 
+       function Wi(ii) {
+         return ii.split(" > ")[0].trim()
```

#### 23. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L745-L755` → after: `L410-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L410-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L410-L412) · [Before (L745-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/169.js#L745-L755)

```diff
-       afterJoined(VV) {
-         if (!this.deps.enabled) return;
-         this.aliasFailedAt = null;
-         const GV = new URL(VV).hostname,
-           FV = (0, kV.l)(GV);
-         if (FV) this.deps.report("game_server_route", "cf_join", 0);
-         else if (!(0, kV.n)(GV) || this.deps.random() >= .01) return;
-         const iV = FV ? (0, kV.h)(GV) : GV;
-         this.deps.delay(2e4).then((async () => {
-           await this.reportRtt(iV, "direct", "direct_failed"), await this.reportRtt((0, kV.f)(iV), "cf", "cf_failed")
-         }))
+ 
+       function mi(ii) {
+         return ii.replace(/\s*\(\+\d+ more\)\s*$/, "").split(";").map((ii => ii.split(">").map((ii => ii.trim()))))
```

#### 24. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L757` → after: `L414-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L414-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L414-L415) · [Before (L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/169.js#L757)

```diff
-       async afterAliasJoinFailed(VV, GV, FV) {
+ 
+       function li(ii) {
```

#### 25. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L759-L766` → after: `L417-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L417-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L417-L423) · [Before (L759-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/169.js#L759-L766)

```diff
-         let {
-           gameServerUnreachable: iV,
-           joinFailure: lV
-         } = GV;
-         return void 0 === lV ? null : "refused" === lV.at ? (this.deps.report("game_server_route", "cf_join_refused", lV.code), null) : (this.deps.report("game_server_route", `cf_join_failed:${lV.at}`, lV.code), null !== FV && this.deps.report("game_server_route", "cf_failed_sinc … [truncated]
-           route: "direct",
-           until: this.deps.now() + 36e5
-         }), null))
+         const Ui = ii.trim(),
+           ei = null === (ui = /^\((.*)\)$/.exec(Ui)) || void 0 === ui ? void 0 : ui[1];
+         if (void 0 === ei) return Ui;
+         let Ri = 0;
+         for (const Wi of ei)
+           if (Ri += "(" === Wi ? 1 : ")" === Wi ? -1 : 0, Ri < 0) return Ui;
+         return ei.trim()
```

#### 26. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L768-L769` → after: `L425-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L425-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L425-L442) · [Before (L768-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/169.js#L768-L769)

```diff
-       checksJoinsTo(VV) {
-         return (0, kV.n)(VV) && "direct" !== this.heldRoute()
+     },
+     9813: (ii, ui, Ui) => {
+       Ui.d(ui, {
+         e: () => gi,
+         i: () => ri
+       });
+       var ei = Ui(9783),
+         Ri = Ui(8201);
+       const Wi = /(?:_MS|_MILLIS|_SECS?|_SECONDS|_TIME|_DURATION|_TICKS|[a-z](?:Ms|Millis|Secs?|Seconds|Time|Duration|Ticks))$/,
+         mi = /(<=|>=|<|>)\s*$/,
+         li = /^\s*(<=|>=|<|>)(?![<>=])/,
+         Gi = /^\s*(?:$|[)\]};,?:]|&&|\|\||[=!]==?)/,
+         Ii = /(?:^|[([{};,?:]|&&|\|\||(?:^|[^<>=!])=|[=!]==?|\breturn)\s*$/,
+         vi = 50,
+         Si = /^(?:now|Date\.now\(\)|\w*(?:[Tt]ime|[Tt]ick)\w*)\s*-\s*[\w$.[\]]+$/;
+ 
+ ... (2 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L771-L779` → after: `L444-L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L444-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L444-L463) · [Before (L771-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/169.js#L771-L779)

```diff
-       settle(VV) {
-         let {
-           outcome: GV,
-           cfMs: FV
-         } = VV;
-         return this.deps.report("game_server_route", GV, FV), "blocked" === GV && (this.store({
-           route: "cloudflare",
-           until: this.deps.now() + 1728e5
-         }), !0)
+ 
+       function Di(ii, ui, Ui) {
+         let ei = 0,
+           Ri = ui;
+         for (; Ri >= 0 && Ri < ii.length; Ri += Ui) {
+           const ui = ii[Ri],
+             Wi = 1 === Ui ? ")]}" : "([{";
+           if ((1 === Ui ? "([{" : ")]}").includes(ui)) ei++;
+           else if (Wi.includes(ui)) {
+             if (0 === ei) break;
+             ei--
+           } else if (0 === ei) {
+             const ei = 1 === Ui ? ii.slice(Ri, Ri + 2) : ii.slice(Ri - 1, Ri + 1),
+               Wi = ">" === ui && "=" === ii[Ri - 1];
+             if ("&&" === ei || "||" === ei || "?:,;".includes(ui) || "=" === ui && "<=" !== ei && ">=" !== ei || Wi) break;
+             if ("!" === ui && -1 === Ui && "=" !== ii[Ri + 1]) return null
+ ... (4 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L781-L785` → after: `L465-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L465-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L465-L505) · [Before (L781-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/169.js#L781-L785)

```diff
-       async check(VV) {
-         const GV = this.probeHost((0, kV.f)(VV));
-         if ("none" !== (await this.probeHost(VV)).answer) return {
-           outcome: "direct_reachable",
-           cfMs: 0
+       const Zi = {
+           bigger: "bigger = lasts longer",
+           smaller: "smaller = ends sooner"
+         },
+         Xi = {
+           bigger: "bigger = waits longer",
+           smaller: "smaller = waits less"
+         },
+         Qi = {
+           bigger: "bigger = happens more often",
+           smaller: "smaller = happens less often"
+         },
+         zi = /^Math\.random\(\)(?:\s*\*\s*[\w$.]+)?$/;
+ 
+       function Yi(ii) {
+         return ii.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
+ ... (25 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L787-L796` → after: `L507-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L507-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L507-L530) · [Before (L787-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/169.js#L787-L796)

```diff
-         const {
-           answer: FV,
-           ms: iV
-         } = await GV;
-         return "ours" !== FV && "ipv6Refused" !== FV ? {
-           outcome: "cf_unreachable",
-           cfMs: 0
-         } : "none" !== (await this.probeHost(VV)).answer ? {
-           outcome: "direct_reachable",
-           cfMs: iV
+         const li = `a bigger ${ii} makes \`${ui}\` true ${Ui?"more":"less"} often`,
+           Gi = function(ii, ui, Ui, ei) {
+             var Ri, Wi;
+             if (null === ui || ! function(ii) {
+                 const ui = Yi(ii);
+                 return ui.includes("void") || ui.includes("height") || "y" === ui.at(-1) && ui.some((ii => ti.test(ii)))
+               }(ii) || !Oi.test(ui)) return null;
+             const [mi, li] = ei ? ["sooner", "later"] : ["later", "sooner"], Gi = null !== Ui && /^-?\d+(?:\.\d+)?$/.test(Ui.trim()) ? Number(Ui) : null, Ii = null !== (Ri = null === Ui || void 0 === Ui || null === (Wi = Ui.trim().split(".")[1]) || void 0 === Wi ? void 0 : Wi.len … [truncated]
+             return {
+               bigger: `higher = players are caught ${mi}`,
+               smaller: `lower = players are caught ${li}`,
+               example: Si
+             }
+           }(ii, Ri, Wi, Ui !== mi);
+         var Ii;
+         return null === Gi ? Ui && null !== Ri && zi.test(Ri) ? {
+ ... (8 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L798-L799` → after: `L532-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L532-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L532-L534) · [Before (L798-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/169.js#L798-L799)

```diff
-           outcome: "ipv6Refused" === FV ? "blocked_ipv6" : "blocked",
-           cfMs: iV
+           hint: `${li}: ${Gi.bigger}${Gi.example}`,
+           bigger: Gi.bigger,
+           smaller: Gi.smaller
```

#### 31. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L802-L807` → after: `L537-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L537-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L537-L569) · [Before (L802-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/169.js#L802-L807)

```diff
-       async reportRtt(VV, GV, FV) {
-         const kV = "ours" === (await this.probeHost(VV)).answer ? await this.probeHost(VV) : null;
-         "ours" === (null === kV || void 0 === kV ? void 0 : kV.answer) ? this.deps.report("game_server_rtt", GV, kV.ms): this.deps.report("game_server_rtt", FV, 0)
-       }
-       probeHost(VV) {
-         return this.deps.probe(`https://${VV}/version`, 8e3)
+ 
+       function qi(ii, ui) {
+         const Ui = (0, ei.f)(ii);
+         if (function(ii, ui) {
+             const Ui = new RegExp(`^\\s*${(0,ei.f)(ii)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
+             return [...ui.matchAll(/\bsetTimeout\s*\(/g)].some((ii => {
+               const ei = function(ii, ui) {
+                 let Ui = 0,
+                   ei = null,
+                   Ri = -1;
+                 for (let Wi = ui; Wi < ii.length; Wi++) {
+                   const ui = ii[Wi];
+                   if (null !== ei) "\\" === ui ? Wi++ : ui === ei && (ei = null);
+                   else if ('"' === ui || "'" === ui || "`" === ui) ei = ui;
+                   else if ("([{".includes(ui)) Ui++;
+                   else if (")]}".includes(ui)) {
+ ... (17 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L809-L818` → after: `L571-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L571-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L571-L594) · [Before (L809-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/169.js#L809-L818)

```diff
-       stored() {
-         return function(VV) {
-           if ("object" !== typeof VV || null === VV) return null;
-           const {
-             route: GV,
-             until: FV
-           } = VV;
-           return "cloudflare" !== GV && "direct" !== GV || "number" !== typeof FV ? null : {
-             route: GV,
-             until: FV
+ 
+       function gi(ii, ui) {
+         var Ui;
+         return null !== (Ui = function(ii, ui, Ui) {
+           const Wi = `${(0,ei.f)(ii)}(?![\\w$])`,
+             vi = ii => (0, Ri.d)(ii, new RegExp(Wi), Ri.l).length > 0;
+           for (const ei of (0, Ri.d)(ui, new RegExp(Wi, "g"), Ri.l)) {
+             const Wi = ui.slice(0, ei.index),
+               Zi = ui.slice(ei.index + ii.length),
+               Xi = (0, Ri.d)(Wi, mi, (0, Ri.j)("<>=!"))[0];
+             if (void 0 !== Xi && Gi.test(Zi)) {
+               const ei = Xi[1],
+                 Ri = Di(ui, Wi.length - Xi[0].length - 1, -1);
+               if (null !== Ri && !vi(Ri)) {
+                 const ui = ei.startsWith(">") && Pi(ii) && Si.test(Ri);
+                 return Ti(ii, `${Ri} ${ei} ${ii}`, ei.startsWith("<"), ui, Ri, Ui, si.test(Zi))
+ ... (8 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L820` → after: `L596-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L596-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L596-L597) · [Before (L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/169.js#L820)

```diff
-         }(this.deps.storage.getItem(XV))
+           return null
+         }(ii, ui, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) && void 0 !== Ui ? Ui : qi(ii, ui)
```

#### 34. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L822-L827` → after: `L599-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L599-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L599-L602) · [Before (L822-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/169.js#L822-L827)

```diff
-       heldRoute() {
-         const VV = this.stored();
-         return null !== VV && VV.until > this.deps.now() ? VV.route : null
-       }
-       store(VV) {
-         this.deps.storage.setItem(XV, VV)
+ 
+       function ri(ii, ui) {
+         var Ui, ei;
+         return null !== (Ui = null === (ei = gi(ii, ui, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) || void 0 === ei ? void 0 : ei.hint) && void 0 !== Ui ? Ui : null
```

#### 35. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L829-L844` → after: `L604-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L604-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L604-L630) · [Before (L829-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/169.js#L829-L844)

```diff
-     }({
-       storage: iV.j,
-       probe: async function(VV, GV) {
-         const FV = performance.now(),
-           kV = await (0, fV.p)(VV, {
-             cache: "no-store"
-           }, GV, (async VV => {
-             const GV = Math.round(performance.now() - FV);
-             return {
-               answer: await MV(VV),
-               ms: GV
-             }
-           }));
-         return null !== kV && void 0 !== kV ? kV : {
-           answer: "none",
-           ms: 0
+     },
+     9807: (ii, ui, Ui) => {
+         Ui.d(ui, {
+           A: () => Xi,
+           C: () => Qi,
+           G: () => Ai,
+           H: () => Yi,
+           e: () => Zi,
+           f: () => vi,
+           g: () => xi,
+           k: () => Ki,
+           n: () => Gi,
+           r: () => ni,
+           u: () => Hi,
+           w: () => ti,
+           y: () => Ci,
+ ... (11 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L846-L991` → after: `L632-L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L632-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L632-L677) · [Before (L846-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/169.js#L846-L991)

```diff
-       },
-       report: IV.Q,
-       enabled: !(0, lV.isDiscordClient)(),
-       now: Date.now,
-       random: Math.random,
-       delay: VV => new Promise((GV => {
-         setTimeout(GV, VV)
-       })),
-       sleep: KV.d,
-       seatLegs: yV.g
-     })
-   },
-   42107: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => MV,
-       c: () => dV,
- ... (130 more removed lines; see GitHub link above)
+ 
+         function Ii(ii, ui) {
+           const Ui = ii.charCodeAt(ui - 1);
+           return ii.slice(0, Ui >= 55296 && Ui <= 56319 ? ui - 1 : ui)
+         }
+ 
+         function vi(ii, ui) {
+           return ii.length <= ui ? ii : `${Ii(ii,Math.max(0,ui-1))}\u2026`
+         }
+         const Si = /\b(updated?s?|upd|patch(es|ed)?|changelog|changes?|version|v\d+(\.\d+)*|\d+\.\d+(\.\d+)?|added|adds|new:|fixed|fix(es)?|bug ?fix(es)?|nerf(ed)?|buff(ed)?|removed|reworked|hotfix)\b/gi,
+           Pi = /^\W*(new )?(update|upd|patch|changelog|v\d|\d+\.\d+|added|fixed|removed|hotfix)/i,
+           Di = /\b(play(ers?|ing)?|collect|survive|build|fight|win|escape|explore|parkour|obby|levels?|race|shoot|kill|teams?|rounds?|maps?|quests?|find|reach|beat|jump|defend|craft|mine|farm|trade|battle|pvp|tycoon|simulator|story|adventure|puzzle|horror|friends)\b/gi;
+ 
+         function Zi(ii) {
+           var ui, Ui, ei, Ri;
+           const Wi = Gi(ii, 1 / 0);
+ ... (30 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L993-L1068` → after: `L679-L1193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L679-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L679-L1193) · [Before (L993-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/169.js#L993-L1068)

```diff
-           ...null !== CV && {
-             review: CV
-           }
-         };
-       return null !== mV && (0, IV.mc)(mV) ? (UV.lobbyName = (0, kV.g)(mV, (0, kV.r)(GV), FV), {
-         roomName: `classic_${dV.f}`,
-         joinOptions: UV
-       }) : {
-         roomName: GV,
-         joinOptions: UV
-       }
-     }
-   },
-   42140: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => iV
- ... (60 more removed lines; see GitHub link above)
+           si = .15,
+           Oi = 100,
+           ti = "Messages my game sends";
+ 
+         function Ti(ii) {
+           return ii.map((ii => {
+                 let {
+                   text: ui,
+                   where: Ui,
+                   line: ei
+                 } = ii;
+                 return void 0 === ei ? `- ${Ui}: ${JSON.stringify(vi(ui,Oi))}` : `- ${Ui}, current line ${Ri=ei,Ri.includes("`")?`\`\` ${Ri} \`\``: `\`${Ri}\``
+               }
+               `;var Ri}))}const qi=/[<>*/%+]|-\s*[\w(]|[!=]==?/,gi=.2;function ri(ii){return ii>=1e3?Math.round(ii/100)/10+"k":String(ii)}function ki(ii,ui){return ii.length>ui?`
+               $ {
+                 Ii(ii, ui - 2)
+ ... (499 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/170.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/170.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251)

#### 1. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/170.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/170.js#L4)

```diff
-   9662: (VV, GV, FV) => {
+   9804: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/170.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/170.js#L6-L8)

```diff
-       b: () => fV,
-       f: () => iV,
-       g: () => lV
+       b: () => ei
```

#### 3. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L173-L174` → after: `L9-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L9-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/170.js#L9-L48) · [Before (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/170.js#L173-L174)

```diff
-         targetBytes: fV,
-         leastBytes: yV
+       canChange: !0,
+       blockReach: 6,
+       ezBridging: !0,
+       ezBridgingGrowMs: null,
+       ezTowering: !0,
+       ezToweringGrowMs: null,
+       speedMultiplier: 1,
+       crouchingSpeed: 2,
+       walkingSpeed: 4,
+       runningSpeed: 7,
+       jumpAmount: 8,
+       airJumpCount: 0,
+       jumpHoldThrust: null,
+       bunnyhopMaxMultiplier: 1.3,
+       music: null,
+       musicVolumeLevel: .6,
+ ... (24 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L176-L416` → after: `L50-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L50-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/170.js#L50-L184) · [Before (L176-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/170.js#L176-L416)

```diff
-       OV = {
-         targetBytes: KV,
-         leastBytes: yV
-       };
- 
-     function tV(VV) {
-       return VV >= iV.b ? oV : OV
-     }
-     const qV = 2 * lV;
- 
-     function AV(VV, GV, FV) {
-       return VV + GV + qV > FV
-     }
-     const TV = {
-       now: () => performance.now(),
-       requestIdle: "function" === typeof requestIdleCallback ? VV => {
- ... (225 more removed lines; see GitHub link above)
+       lobbyTeamColumns: null,
+       canCustomiseChar: !0,
+       defaultBlock: "Block of Gold",
+       cantChangeError: "You cannot modify this block",
+       cantBreakError: null,
+       cantBuildError: null,
+       touchscreenActionButton: null,
+       strictFluidBuckets: !0,
+       strictLavaBuckets: !1,
+       preserveProtectedFluidSources: !1,
+       fillBrokenBlocksWithWater: !1,
+       fluidFlow: !1,
+       canUseZoomKey: !0,
+       canAltAction: !0,
+       canSeeNametagsThroughWalls: !0,
+       showBasicMovementControls: !0,
+ ... (119 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/171.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/171.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d)

#### 1. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L4` → after: `L4-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L4-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/171.js#L4-L104) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/171.js#L4)

```diff
-   42996: (VV, GV, FV) => {
+   10770: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => mi,
+       f: () => li
+     });
+     var ei = Ui(121);
+     const Ri = "AW-16469618203",
+       Wi = !(0, ei.isMobileApp)();
+ 
+     function mi() {
+       Wi && window.gtag("config", Ri)
+     }
+ 
+     function li() {
+       Wi && (window.gtag ? window.gtag("event", "conversion", {
+         send_to: `${Ri}/ipUBCJKWoJUZEJvcqa09`
+ ... (85 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L6` → after: `L106-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L106-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/171.js#L106-L111) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/171.js#L6)

```diff
-       getShaderKitDownloads: () => dV
+       loadCharacterCustomisationUI: () => Ku,
+       loadCharacterPreview: () => cu,
+       loadGameAheadOfCode: () => yu,
+       matchmakeAndPlay: () => au,
+       matchmakeForAhead: () => Gu,
+       setUpGame: () => ou
```

#### 3. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L8-L9` → after: `L113-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L113-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/171.js#L113-L180) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/171.js#L8-L9)

```diff
-     var kV = FV(9673);
-     const iV = "low high ultra".split(" ");
+     var ei = Ui(1515),
+       Ri = Ui(433),
+       Wi = Ui(22),
+       mi = Ui(7513),
+       li = Ui(42189),
+       Gi = Ui(1004),
+       Ii = Ui(2173),
+       vi = Ui(6157),
+       Si = Ui(6140),
+       Pi = Ui(42198),
+       Di = Ui(6131),
+       Zi = Ui(6167);
+     var Xi = Ui(121),
+       Qi = Ui(45),
+       zi = Ui(10660);
+     const Yi = "shaderPackListingCheckedAt",
+ ... (52 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L12-L13` → after: `L183-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L183-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/171.js#L183-L344) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/171.js#L12-L13)

```diff
-       var FV, kV;
-       const iV = null !== (FV = null === (kV = /^\/\/ ?(.*)$/m.exec(GV)) || void 0 === kV ? void 0 : kV[1]) && void 0 !== FV ? FV : "";
+       if (!ii.isError() || ui.direct || ui.review) return null;
+       const {
+         code: Ui,
+         debugResult: ei
+       } = ii.asError(), {
+         YU: Wi,
+         gameRefused: mi,
+         rematch: li,
+         gameServerUnreachable: Gi,
+         joinFailure: Ii,
+         error: vi
+       } = ei;
+       return !0 === Wi || !0 === mi || !0 === li ? null : Ui === Ri.i.REQUEST_TO_MATCHMAKING ? (0, Bi.e)(vi) && !ui.updateRejoin && !0 !== ei.serverWaitEnded ? "matchmake" : null : Ui !== Ri.i.CONNECT_TO_GAME_SERVER || void 0 === Ii ? null : "refused" === Ii.at ? Ii.code === Mi.d … [truncated]
+     }
+     const uu = {
+       readFlag: () => (0, wi.l)(bi.h, {
+ ... (146 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L15-L20` → after: `L346-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L346-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/171.js#L346-L347) · [Before (L15-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/171.js#L15-L20)

```diff
-         name: VV,
-         fileName: VV,
-         detail: /^[^.]*\.?/.exec(iV)[0],
-         blob: () => new Blob([GV], {
-           type: "text/plain"
-         })
+         joinStarted: mi.d,
+         language: du.d.get().getCurrentLanguageCode()
```

#### 6. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L25-L26` → after: `L364-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L364-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/171.js#L364-L367) · [Before (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/171.js#L25-L26)

```diff
-       const GV = iV.indexOf(VV.fileName.replace(/^preset_|\.zip$/g, ""));
-       return -1 === GV ? iV.length : GV
+       (0, Tu.e)(), hu || (0, Ou.b)({
+         step: "skip",
+         reason: ii
+       })
```

#### 7. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L30` → after: `L394-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L394-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/171.js#L394-L398) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/171.js#L30)

```diff
-       return VV.name.localeCompare(GV.name)
+       (Nu ??= (0, wi.l)(bi.H).then((ii => !0 === ii), (() => !1)), Nu).then((async Ui => {
+         if (!Ui || !ui()) return;
+         const ei = await (0, qu.loadWasmPlay)();
+         ui() && ei.loadGameAheadOfCode(ii, ui)
+       })).catch((() => {}))
```

#### 8. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L33-L41` → after: `L401-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L401-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/171.js#L401-L422) · [Before (L33-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/171.js#L33-L41)

```diff
-     function yV(VV) {
-       const GV = new Map,
-         FV = [];
-       for (const [kV, fV] of VV) {
-         var iV;
-         const VV = kV.indexOf("/");
-         if (-1 === VV) {
-           kV.endsWith(".wgsl") && FV.push(lV(kV, fV));
-           continue
+     function Ku() {
+       return Promise.all([Ui.e(271), Ui.e(276)]).then((() => Ui(54659)))
+     }
+ 
+     function cu() {
+       return Ui.e(271).then((() => Ui(54666)))
+     }
+     async function ou() {
+       return await async function() {
+         if ((0, Yu.d)()) {
+           if ((0, li.d)()) try {
+             await (0, Yu.n)("wasm loads ahead");
+             const ii = await (0, qu.importClientLoad)();
+             hu = !0, (0, tu.j)("prefetch"), await Promise.race([ii.startLoadAheadOfJoin(gu()), ru()]), await (0, Yu.n)("wasm previews");
+             const {
+               pagePreviews: ui
+ ... (6 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L43-L65` → after: `L424-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L424-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/171.js#L424-L542) · [Before (L43-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/171.js#L43-L65)

```diff
-         const KV = kV.slice(0, VV),
-           yV = null !== (iV = GV.get(KV)) && void 0 !== iV ? iV : new Map;
-         yV.set(kV.slice(VV + 1), fV), GV.set(KV, yV)
-       }
-       const yV = [...GV].map((VV => {
-           let [GV, FV] = VV;
-           return function(VV, GV) {
-             var FV;
-             const iV = GV.get("pack.json");
-             return {
-               name: iV && null !== (FV = JSON.parse(iV).name) && void 0 !== FV ? FV : VV,
-               fileName: `${VV}.zip`,
-               detail: [...GV.keys()].join(", "),
-               blob: () => {
-                 const FV = (0, kV.c)([...GV].map((GV => {
-                   let [FV, kV] = GV;
- ... (7 more removed lines; see GitHub link above)
+       }(), (0, qu.loadWasmPreviews)()
+     }
+     zu || (zu = !0, document.addEventListener("keydown", (ii => {
+       ! function(ii, ui) {
+         if (!Wi.c.get("isKeydownEnabled") || ii.repeat || (0, Du.b)(ii)) return;
+         if ("Escape" !== ii.key && (0, Du.f)(ii.target)) return;
+         const Ui = ii.code;
+         "Escape" === ii.key ? (0, Zu.h)(ii) : Xu.x.OpenSettingsPage.includes(Ui) ? (0, Zu.T)(ii, Su.r.SETTINGS) : Xu.x.OpenSettings.includes(Ui) ? (0, Zu.Q)(ii) : Xu.x.OpenCharacterCustomization.includes(Ui) ? (0, Pu.e)() || (0, Zu.T)(ii, Su.r.CUSTOMISATION, ui()) : Xu.x.ShowDebu … [truncated]
+           showDebugOverlay: !Wi.c.get("showDebugOverlay")
+         })
+       }(ii, Qu)
+     }))), (0, li.d)() ? (0, tu.d)((() => {
+       (0, Ii.g)(nu)
+     })) : ju("save_data");
+     const Fu = Wi.c.get("router");
+     null === Fu ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function ii(ui) {
+ ... (103 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L69-L76` → after: `L577-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L577-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/171.js#L577-L633) · [Before (L69-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/171.js#L69-L76)

```diff
-           }(GV, FV)
-         })),
-         IV = VV => /^preset_/.test(VV.fileName),
-         dV = VV => Number(/^default\.zip$/.test(VV.fileName));
-       return {
-         packs: yV.filter((VV => !IV(VV))).sort(((VV, GV) => dV(GV) - dV(VV) || KV(VV, GV))),
-         presets: yV.filter(IV).sort(((VV, GV) => fV(VV) - fV(GV) || KV(VV, GV))),
-         apiFiles: FV
+           }(Di.endpoint, di, Gi);
+           let fi = null !== qi && void 0 !== qi ? qi : ji.blockedAt,
+             Ni = ji.result;
+           const yi = () => null === fi ? null : performance.now() - fi,
+             ai = Ni.isError() && !0 === Ni.asError().debugResult.rematch,
+             Mi = ai && !vi;
+           let bi = null;
+           if (!Ni.isError() || Yi || Gi.aborted || ai || null !== ji.blockedAt || ji.failureChecked || (bi = await Ki.g.afterJoinFailed(Di.endpoint, Ni.asError().debugResult, yi())), Ni.isError() && !Yi && ("reroute" === bi || !Gi.aborted && (Mi || null !== ji.blockedAt))) {
+             if (ai || (fi ??= performance.now(), gi.h.dS("gameServerRouteSwitched")), Gi.aborted) return eu(fi), Ru();
+             console.log("Matchmaking again"), Si.matchmadeAgain = !0;
+             const ii = await zi();
+             if (ii.isError()) return ii.asError().forward();
+             if (Gi.aborted) return eu(fi), Ru();
+             Ni = await di(Gi), bi = null, !Ni.isError() || Gi.aborted || ai && !Ti() || (bi = await Ki.g.afterJoinFailed(Di.endpoint, Ni.asError().debugResult, yi()))
+           }
+           if (Ni.isError() && "retry" === bi && !Gi.aborted && Ki.g.takeAutoRetry()) {
+ ... (41 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L78-L79` → after: `L635-L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L635-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/171.js#L635-L662) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/171.js#L78-L79)

```diff
-     }
-     const IV = FV(43001);
+     }((async function(ii, ui) {
+       let {
+         place: Ui,
+         userContext: Wi,
+         direct: mi,
+         matchedAt: li,
+         rematch: Gi
+       } = ii;
+       const Ii = mi ? 1 / 0 : li;
+       let vi;
+       try {
+         vi = await (0, qu.loadWasmPlay)()
+       } catch (Si) {
+         return console.error("The wasm client did not load:", Si), (0, Ei.p)({
+           websocketUrl: null
+         }), ei.c.errorWithCode(String(Si), Ri.i.CONNECT_TO_GAME_SERVER, {
+ ... (12 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L82` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/171.js#L665) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/171.js#L82)

```diff
-       return yV(new Map(IV.keys().filter((VV => VV.startsWith("./"))).sort().map((VV => [VV.slice(2), IV(VV)]))))
+       return (0, qu.loadWasmPlay)().catch((() => {})), xu(...arguments)
```

#### 13. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L85` → after: `L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/171.js#L668) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/171.js#L85)

```diff
-   9673: (VV, GV, FV) => {
+   9851: (ii, ui, Ui) => {
```

#### 14. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L87` → after: `L670-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L670-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/171.js#L670-L671) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/171.js#L87)

```diff
-       c: () => lV
+       e: () => vi,
+       g: () => Di
```

#### 15. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L89-L95` → after: `L673-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L673-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/171.js#L673-L875) · [Before (L89-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/171.js#L89-L95)

```diff
-     const kV = Array.from({
-       length: 256
-     }, ((VV, GV) => {
-       let FV = GV;
-       for (let kV = 0; kV < 8; kV++) FV = 1 & FV ? 3988292384 ^ FV >>> 1 : FV >>> 1;
-       return FV >>> 0
-     }));
+     var ei = Ui(9862),
+       Ri = Ui(45),
+       Wi = Ui(829),
+       mi = Ui(1495),
+       li = Ui(2487),
+       Gi = Ui(9859),
+       Ii = Ui(2427);
+     const vi = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
+       Si = "gameServerRoute";
+     async function Pi(ii) {
+       if (!ii.ok) {
+         const ui = await ii.text().catch((() => ""));
+         return 403 === ii.status && ui === ei.b ? "ipv6Refused" : "other"
+       }
+       const ui = await ii.json().catch((() => null));
+       return "object" === typeof ui && null !== ui && Number.isFinite(ui.version) ? "ours" : "other"
+ ... (187 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L97-L100` → after: `L877-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L877-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/171.js#L877-L888) · [Before (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/171.js#L97-L100)

```diff
-     function iV(VV) {
-       let GV = 4294967295;
-       for (const FV of VV) GV = kV[255 & (GV ^ FV)] ^ GV >>> 8;
-       return (4294967295 ^ GV) >>> 0
+     function vi() {
+       let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mi.l;
+       (0, Wi.i)(ii, li)
+     }
+ 
+     function Si() {
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mi.l).setItem(Ii, !0)
+     }
+ 
+     function Pi() {
+       let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mi.l;
+       return (0, Wi.e)(ii, li)
```

#### 17. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L104-L105` → after: `L892-L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L892-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/171.js#L892-L954) · [Before (L104-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/171.js#L104-L105)

```diff
-       let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date;
-       const FV = new TextEncoder,
+       let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mi.l;
+       const Ui = (0, Wi.e)(ui, li),
+         vi = function(ii) {
+           const ui = ii.getItem(Gi);
+           return "string" !== typeof ui ? null : ui
+         }(ui),
+         Si = function() {
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mi.l).getItem(Ii)
+         }(ui);
+       let Pi;
+       return Pi = null !== Ui && null !== vi && (0, Wi.h)(ui, li) && function(ii, ui, Ui) {
+           const Ri = (0, ei.Lb)(ii),
+             Wi = (0, ei.Lb)(ui),
+             mi = (0, ei.Fb)(ii),
+             li = (0, ei.Fb)(ui);
+           return !(Ri !== Wi || !Ui) || Ri === Wi && mi === li
+ ... (47 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L107-L108` → after: `L956-L995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L956-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/171.js#L956-L995) · [Before (L107-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/171.js#L107-L108)

```diff
-           time: (lV = GV).getHours() << 11 | lV.getMinutes() << 5 | Math.floor(lV.getSeconds() / 2),
-           date: Math.max(1980, lV.getFullYear()) - 1980 << 9 | lV.getMonth() + 1 << 5 | lV.getDate()
+           cookies: (0, Qi.getAllCookiesForGameNameWithVariation)(ui),
+           isMobile: (0, Zi.isMobile)(),
+           isUsingCustomGameTexturePack: null !== Vi && ni(Vi),
+           generalCookies: {
+             joinDiscord: !!di.i.getItem("DiscordPressed"),
+             newGo: Di.c,
+             ...(0, Oi.g)(ii.getMetricsCookies()),
+             trafficCode: ji,
+             compliance: Zi.compliance,
+             [mi.e]: String(!(0, gi.e)())
+           },
+           browserInfo: {
+             ua: window.navigator.userAgent,
+             name: (0, Zi.getBrowserName)(),
+             version: (0, Zi.getBrowserVersion)(),
+             platform: navigator.platform,
+ ... (24 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L110-L121` → after: `L997-L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L997-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/171.js#L997-L1002) · [Before (L110-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/171.js#L110-L121)

```diff
-       var lV;
-       const fV = [],
-         KV = [];
-       let yV = 0;
-       for (const LV of VV) {
-         const VV = FV.encode(LV.name),
-           GV = FV.encode(LV.text),
-           lV = iV(GV),
-           IV = new DataView(new ArrayBuffer(30));
-         IV.setUint32(0, 67324752, !0), IV.setUint16(4, 20, !0), IV.setUint16(6, 2048, !0), IV.setUint16(8, 0, !0), IV.setUint16(10, kV.time, !0), IV.setUint16(12, kV.date, !0), IV.setUint32(14, lV, !0), IV.setUint32(18, GV.length, !0), IV.setUint32(22, GV.length, !0), IV.setUint1 … [truncated]
-         const dV = new DataView(new ArrayBuffer(46));
-         dV.setUint32(0, 33639248, !0), dV.setUint16(4, 20, !0), dV.setUint16(6, 20, !0), dV.setUint16(8, 2048, !0), dV.setUint16(10, 0, !0), dV.setUint16(12, kV.time, !0), dV.setUint16(14, kV.date, !0), dV.setUint32(16, lV, !0), dV.setUint32(20, GV.length, !0), dV.setUint32(24, G … [truncated]
+       return null !== Vi && (0, Ii.zc)(Vi) ? (fi.lobbyName = (0, ei.i)(Vi, (0, ei.r)(ui), Ui), {
+         roomName: `classic_${vi.g}`,
+         joinOptions: fi
+       }) : {
+         roomName: ui,
+         joinOptions: fi
```

#### 20. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L132-L181` → after: `L1006-L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L1006-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/171.js#L1006-L1010) · [Before (L132-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/171.js#L132-L181)

```diff
-   43001: (VV, GV, FV) => {
-     var kV = {
-       "./bloxd-api.wgsl": 7798,
-       "./clouds/clouds.wgsl": 43008,
-       "./clouds/pack.json": 43012,
-       "./clouds/pack.wgsl": 43021,
-       "./crack/pack.json": 43030,
-       "./crack/pack.wgsl": 43037,
-       "./default/pack.json": 43039,
-       "./default/pack.wgsl": 7807,
-       "./dissolve/pack.json": 43043,
-       "./dissolve/pack.wgsl": 43052,
-       "./invert/pack.json": 43054,
-       "./invert/pack.wgsl": 43061,
-       "./preset_high/clouds.wgsl": 43069,
-       "./preset_high/common.wgsl": 43075,
- ... (34 more removed lines; see GitHub link above)
+   42240: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => Ri
+     });
+     var ei = Ui(1612);
```

#### 21. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L184-L185` → after: `L1013-L1025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR1013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L1013-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/171.js#L1013-L1025) · [Before (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/171.js#L184-L185)

```diff
-       var GV = lV(VV);
-       return FV(GV)
+       const ui = Math.round(performance.now());
+       if ("finish" === ii.step) {
+         const {
+           tookMs: Ui,
+           ...Ri
+         } = ii;
+         (0, ei.logClientMeasurement)("wasm_load_ahead", {
+           ms: ui,
+           took: Math.round(Ui)
+         }, Ri)
+       } else(0, ei.logClientMeasurement)("wasm_load_ahead", {
+         ms: ui
+       }, ii)
```

#### 22. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L189-L193` → after: `L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR1039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/171.js#L1039) · [Before (L189-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/171.js#L189-L193)

```diff
-       if (!FV.o(kV, VV)) {
-         var GV = new Error("Cannot find module '" + VV + "'");
-         throw GV.code = "MODULE_NOT_FOUND", GV
-       }
-       return kV[VV]
+       return `${ei}${ii}`
```

#### 23. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L195-L326` → after: `L1041-L1053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR1041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L1041-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/171.js#L1041-L1053) · [Before (L195-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/171.js#L195-L326)

```diff
-     iV.keys = function() {
-       return Object.keys(kV)
-     }, iV.resolve = lV, VV.exports = iV, iV.id = 43001
-   },
-   43008: VV => {
-     VV.exports = "// The clouds pack.wgsl's switches choose between: a flat layer, two layers,\n// or two joined by their sides into blocks, with smooth edges or not.\n\n// Where the sky's walks skip clear sky (skipShare), the cloud texture holds\n// each texel's density less CLO … [truncated]
-   },
-   43012: VV => {
-     VV.exports = '{ "apiVersion": 5, "name": "Clouds", "author": "Bloxd" }\n'
-   },
-   43021: VV => {
-     VV.exports = "// Clouds drift across the sky, and water can reflect them. The switches\n// choose how they look; clouds.wgsl draws them.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n#define SKY_CLOUDS                        // Clouds in the s … [truncated]
-   },
-   43030: VV => {
-     VV.exports = '{ "apiVersion": 5, "name": "Crack", "author": "Bloxd" }\n'
-   },
- ... (116 more removed lines; see GitHub link above)
+ 
+     function Wi(ii) {
+       return ii.slice(ei.length)
+     }
+ 
+     function mi(ii) {
+       return ii.startsWith(Ri("game-server-"))
+     }
+ 
+     function li(ii) {
+       return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(ii)
+     }
+     const Gi = "ipv6_unsupported"
```

#### 24. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L328-L329` → after: `L1055-L1064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR1055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L1055-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/171.js#L1055-L1064) · [Before (L328-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/171.js#L328-L329)

```diff
-   43252: VV => {
-     VV.exports = "// Water ripples, reflects the sky, glints in the sun and darkens with depth.\n\n// Replace the default colour with our own depth-based colour and alpha.\nconst DEFAULT_TINT = vec3f(0.5, 0.5, 0.8);  // RGB tint of untextured water.\nconst TEXTURE_TINT = vec3f(0. … [truncated]
+   42224: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => Ri
+     });
+     var ei = Ui(143);
+ 
+     function Ri(ii) {
+       var ui, Ui;
+       return null !== (ui = null === (Ui = (0, ei.t)(ii)) || void 0 === Ui ? void 0 : Ui.defaultListedVariation) && void 0 !== ui ? ui : ii
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/172.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/172.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413)

#### 1. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L4` → after: `L4-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L4-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/172.js#L4-L67) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/172.js#L4)

```diff
-   42215: (VV, GV, FV) => {
+   9859: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => mi,
+       g: () => Ri,
+       j: () => Wi
+     });
+     var ei = Ui(1129);
+     class Ri extends Error {
+       constructor(ii) {
+         super("The game server didn't answer in time"), this.leg = ii, this.name = "SeatRequestTimedOut"
+       }
+     }
+     const Wi = new class {
+       constructor() {
+         this.count = 0, this.answers = 0, this.waiting = new Set
+       }
+ ... (48 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L8-L13` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/172.js#L71) · [Before (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/172.js#L8-L13)

```diff
-       l: () => dV,
-       m: () => KV,
-       q: () => XV,
-       t: () => jV,
-       x: () => fV,
-       z: () => LV
+       k: () => Wi
```

#### 3. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L15-L56` → after: `L73-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L73-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/172.js#L73-L77) · [Before (L15-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/172.js#L15-L56)

```diff
-     var kV = FV(2423);
-     let iV = !1;
-     const lV = [];
- 
-     function fV(VV) {
-       if (VV !== iV) {
-         iV = VV;
-         for (const VV of lV) VV()
-       }
-     }
- 
-     function KV(VV) {
-       lV.push(VV)
-     }
- 
-     function yV() {
- ... (26 more removed lines; see GitHub link above)
+     const ei = 1024,
+       Ri = 1024 * ei;
+ 
+     function Wi(ii) {
+       return (ii / Ri).toFixed(1)
```

#### 4. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L59-L430` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/172.js#L80) · [Before (L59-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/172.js#L59-L430)

```diff
-   12846: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => fV,
-       f: () => lV
-     });
-     var kV = FV(2626);
-     const iV = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
-       lV = VV => "string" === typeof VV.icon && "" !== VV.icon && "string" === typeof VV.keycode && iV.test(VV.keycode),
-       fV = VV => "Space" === VV ? "_" : kV.h[VV]
-   },
-   42131: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => lV,
-       h: () => fV,
-       i: () => KV
-     });
- ... (356 more removed lines; see GitHub link above)
+   41828: (ii, ui, Ui) => {
```

#### 5. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L437` → after: `L86-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L86-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/172.js#L86-L87) · [Before (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/172.js#L437)

```diff
-       o: () => MV
+       n: () => Ii,
+       p: () => vi
```

#### 6. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L439-L544` → after: `L89-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L89-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/172.js#L89-L133) · [Before (L439-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/172.js#L439-L544)

```diff
-     var kV = FV(42234);
-     const iV = "data-camera-fade",
-       lV = "data-catches-game-presses",
-       fV = "data-camera-fade-layer";
- 
-     function KV(VV) {
-       return VV instanceof Element && VV.hasAttribute(lV)
-     }
-     let yV = null;
- 
-     function IV(VV) {
-       yV = VV
-     }
- 
-     function dV() {
-       const VV = document.createElement("div"),
- ... (90 more removed lines; see GitHub link above)
+     var ei = Ui(914);
+     const Ri = 32 * Ui(41550).h,
+       Wi = 6144,
+       mi = 4608,
+       li = 512,
+       Gi = function() {
+         const ii = Pi(ei.e.maxChunkHorizAddDistance + 1, ei.e.maxChunkVertAddDistance + 1);
+         let ui = ii;
+         for (; Si(ui) < ii;) ui++;
+         return ui
+       }();
+ 
+     function Ii(ii) {
+       return Math.floor(Ri * ii / Wi)
+     }
+ 
+ ... (29 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L547-L555` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/172.js#L136) · [Before (L547-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/172.js#L547-L555)

```diff
-   42234: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => kV,
-       d: () => iV
-     });
-     const kV = .12,
-       iV = 1 - 2 * kV
-   },
-   42809: (VV, GV, FV) => {
+   41840: (ii, ui, Ui) => {
```

#### 8. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L558-L588` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/172.js#L139) · [Before (L558-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/172.js#L558-L588)

```diff
-       g: () => KV,
-       i: () => yV
-     });
-     const kV = new Map,
-       iV = [];
- 
-     function lV() {
-       for (const VV of iV) VV()
-     }
- 
-     function fV(VV) {
-       var GV;
-       return kV.set(VV, (null !== (GV = kV.get(VV)) && void 0 !== GV ? GV : 0) + 1), lV(), () => {
-         const GV = kV.get(VV) - 1;
-         0 === GV ? kV.delete(VV) : kV.set(VV, GV), lV()
-       }
- ... (15 more removed lines; see GitHub link above)
+       j: () => ti,
```

#### 9. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L596` → after: `L144-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L144-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/172.js#L144-L171) · [Before (L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/172.js#L596)

```diff
-     var kV = FV(41457);
+     var ei = Ui(41550),
+       Ri = Ui(41828);
+     const Wi = 64 * ei.d,
+       mi = 40 * ei.h,
+       li = 36 * ei.h,
+       Gi = 20 * ei.h,
+       Ii = 2 * ei.h,
+       vi = 5 * ei.h,
+       Si = 3 * ei.h;
+ 
+     function Pi(ii) {
+       return "footprint" !== ii && "gcPressure" !== ii
+     }
+ 
+     function Di(ii) {
+       return Pi(ii) ? "wasm memory was refused" : "gcPressure" === ii ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
+ ... (12 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L598-L599` → after: `L173-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L173-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/172.js#L173-L193) · [Before (L598-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/172.js#L598-L599)

```diff
-       memoryBytes: () => 0,
-       busy: () => !1
+         targetBytes: mi,
+         leastBytes: Gi
+       },
+       Oi = {
+         targetBytes: li,
+         leastBytes: Gi
+       };
+ 
+     function ti(ii) {
+       return ii >= Ri.e ? si : Oi
+     }
+     const Ti = 2 * Wi;
+ 
+     function qi(ii, ui, Ui) {
+       return ii + ui + Ti > Ui
+     }
+ ... (5 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L601-L711` → after: `L195-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L195-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/172.js#L195-L416) · [Before (L601-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/172.js#L601-L711)

```diff
-     let lV = null,
-       fV = null,
-       KV = null,
-       yV = iV;
- 
-     function IV(VV) {
-       lV = VV
-     }
- 
-     function dV() {
-       return lV
-     }
- 
-     function XV(VV) {
-       fV = VV, yV = null === VV ? iV : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iV
-     }
- ... (95 more removed lines; see GitHub link above)
+     class ri {
+       constructor(ii, ui, Ui) {
+         let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : gi;
+         this.memory = ii, this.readPeakStoredChunks = ui, this.onError = Ui, this.clock = ei, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt … [truncated]
+           reserves: 0,
+           allocations: 0
+         }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.shedUntilBallast = !1, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
+       }
+       setShed(ii, ui, Ui) {
+         this.shedding = {
+           shed: ii,
+           report: ui,
+           readDistanceInUse: Ui
+         }
+       }
+       setShedUntilBallast() {
+ ... (206 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/173.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/173.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e)

#### 1. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/173.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/173.js#L4)

```diff
-   43857: (VV, GV, FV) => {
+   42973: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/173.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/173.js#L6)

```diff
-       default: () => eG
+       getShaderKitDownloads: () => vi
```

#### 3. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L8-L79` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/173.js#L8-L9) · [Before (L8-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/173.js#L8-L79)

```diff
-     FV(7981), FV(9736), FV(9699);
-     var kV = FV(76),
-       iV = FV(7972),
-       lV = FV(1565),
-       fV = FV(7890),
-       KV = FV(1897),
-       yV = FV(1988),
-       IV = FV(2043),
-       dV = FV(1979),
-       XV = FV(2069),
-       MV = FV(9727),
-       LV = FV(9733),
-       jV = FV(7969),
-       RV = FV(9755),
-       eV = FV(1649),
-       gV = FV(1870),
- ... (56 more removed lines; see GitHub link above)
+     var ei = Ui(9869);
+     const Ri = "low high ultra".split(" ");
```

#### 4. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L81-L129` → after: `L11-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L11-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/173.js#L11-L21) · [Before (L81-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/173.js#L81-L129)

```diff
-     function CV(VV) {
-       let {
-         picked: GV,
-         assets: FV,
-         onPick: iV
-       } = VV;
-       const {
-         t: fV
-       } = (0, lV.D)(), [KV, yV] = (0, kV.useState)((() => (0, tV.m)(GV) ? "symbols" : "items")), [IV, dV] = (0, kV.useState)(""), XV = (0, pV.k)(IV), MV = "" !== XV, {
-         shown: LV,
-         total: jV
-       } = (0, kV.useMemo)((() => (0, pV.d)(KV, XV)), [KV, XV]), RV = (0, kV.useMemo)((() => [{
-         value: "items",
-         label: fV("creatorMonetise:iconKind_items")
-       }, {
-         value: "symbols",
- ... (33 more removed lines; see GitHub link above)
+     function Wi(ii, ui) {
+       var Ui, ei;
+       const Ri = null !== (Ui = null === (ei = /^\/\/ ?(.*)$/m.exec(ui)) || void 0 === ei ? void 0 : ei[1]) && void 0 !== Ui ? Ui : "";
+       return {
+         name: ii,
+         fileName: ii,
+         detail: /^[^.]*\.?/.exec(Ri)[0],
+         blob: () => new Blob([ui], {
+           type: "text/plain"
+         })
+       }
```

#### 5. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L139-L190` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/173.js#L25-L26) · [Before (L139-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/173.js#L139-L190)

```diff
-       let {
-         code: GV
-       } = VV;
-       const {
-         t: FV
-       } = (0, lV.D)(), [iV, fV] = (0, ZV.j)(), yV = (0, kV.useRef)(null), IV = FV(iV ? "general:copied" : "general:copy");
-       return (0, aV.jsxs)("div", {
-         className: "CodeSnippet",
-         children: [(0, aV.jsx)("pre", {
-           ref: yV,
-           className: "CodeSnippetText",
-           children: GV
-         }), (0, aV.jsx)("button", {
-           type: "button",
-           className: OV()("CodeSnippetCopy", {
-             CodeSnippetCopied: iV
- ... (36 more removed lines; see GitHub link above)
+       const ui = Ri.indexOf(ii.fileName.replace(/^preset_|\.zip$/g, ""));
+       return -1 === ui ? Ri.length : ui
```

#### 6. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L193-L219` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/173.js#L29-L30) · [Before (L193-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/173.js#L193-L219)

```diff
-     function HV(VV) {
-       let {
-         kind: GV,
-         sku: FV
-       } = VV;
-       const {
-         t: kV
-       } = (0, lV.D)();
-       return (0, aV.jsxs)(aV.Fragment, {
-         children: [(0, aV.jsx)(WV, {
-           code: PV(GV, FV, {
-             prompt: kV(`creatorMonetise:codePrompt_${GV}`),
-             grant: kV(`creatorMonetise:codeGrant_${GV}`)
-           })
-         }), (0, aV.jsxs)("a", {
-           className: "StudioMonetiseLink StudioMonetiseArrowLink",
- ... (11 more removed lines; see GitHub link above)
+     function li(ii, ui) {
+       return ii.name.localeCompare(ui.name)
```

#### 7. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L225-L284` → after: `L34-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L34-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/173.js#L34-L65) · [Before (L225-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/173.js#L225-L284)

```diff
-       let {
-         kind: GV,
-         product: FV,
-         statusAction: iV,
-         form: fV,
-         assets: yV,
-         skuFollowsName: IV,
-         iconFollowsName: XV,
-         showCode: MV,
-         problemOf: LV,
-         update: jV,
-         showProblem: eV,
-         onSkuTyped: gV,
-         onPickIcon: YV
-       } = VV;
-       const {
- ... (44 more removed lines; see GitHub link above)
+       const ui = new Map,
+         Ui = [];
+       for (const [ei, mi] of ii) {
+         var Ri;
+         const ii = ei.indexOf("/");
+         if (-1 === ii) {
+           ei.endsWith(".wgsl") && Ui.push(Wi(ei, mi));
+           continue
+         }
+         const li = ei.slice(0, ii),
+           Gi = null !== (Ri = ui.get(li)) && void 0 !== Ri ? Ri : new Map;
+         Gi.set(ei.slice(ii + 1), mi), ui.set(li, Gi)
+       }
+       const Gi = [...ui].map((ii => {
+           let [ui, Ui] = ii;
+           return function(ii, ui) {
+ ... (16 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L346-L393` → after: `L69-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L69-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/173.js#L69-L77) · [Before (L346-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/173.js#L346-L393)

```diff
-           }), !OV && (0, aV.jsx)("div", {
-             className: "CreatorProductEditorSkuText",
-             children: fV.sku
-           })]
-         }), MV && (0, aV.jsx)(JV.c, {
-           label: wV("creatorMonetise:codeLabel"),
-           children: (0, aV.jsx)(HV, {
-             kind: GV,
-             sku: fV.sku
-           })
-         })]
-       })
-     }
- 
-     function NV(VV) {
-       let {
- ... (32 more removed lines; see GitHub link above)
+           }(ui, Ui)
+         })),
+         Ii = ii => /^preset_/.test(ii.fileName),
+         vi = ii => Number(/^default\.zip$/.test(ii.fileName));
+       return {
+         packs: Gi.filter((ii => !Ii(ii))).sort(((ii, ui) => vi(ui) - vi(ii) || li(ii, ui))),
+         presets: Gi.filter(Ii).sort(((ii, ui) => mi(ii) - mi(ui) || li(ii, ui))),
+         apiFiles: Ui
+       }
```

#### 9. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L395-L397` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/173.js#L79) · [Before (L395-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/173.js#L395-L397)

```diff
-     var zV = FV(10003),
-       bV = FV(9964),
-       hV = FV(9741);
+     const Ii = Ui(42977);
```

#### 10. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L399-L558` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/173.js#L81-L82) · [Before (L399-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/173.js#L399-L558)

```diff
-     function QV(VV) {
-       let {
-         kind: GV,
-         game: FV,
-         product: iV,
-         assets: fV,
-         onSaved: KV,
-         close: yV
-       } = VV;
-       const {
-         t: IV
-       } = (0, lV.D)(), {
-         userContext: XV
-       } = (0, YV.e)(), MV = null === iV, [LV, jV] = (0, kV.useState)((() => null === iV ? (0, UV.G)(GV) : (0, UV.e)(iV))), [RV, eV] = (0, kV.useState)(new Set), [oV, OV] = (0, kV.useState)(!1), [tV, qV] = (0, kV.useState)(!1), [AV, TV] = (0, kV.useState)(!1), [cV, BV] = (0, kV.us … [truncated]
-       (0, kV.useEffect)((() => {
-         if (MV) return (0, wV.d)((() => {
- ... (144 more removed lines; see GitHub link above)
+     function vi() {
+       return Gi(new Map(Ii.keys().filter((ii => ii.startsWith("./"))).sort().map((ii => [ii.slice(2), Ii(ii)]))))
```

#### 11. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L560-L561` → after: `L84-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L84-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/173.js#L84-L95) · [Before (L560-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/173.js#L560-L561)

```diff
-     var VG = FV(9994);
-     const GG = ["emptyStepAdd_product", "emptyStepSell_product", "emptyStepReview_product"];
+   },
+   9869: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => Wi
+     });
+     const ei = Array.from({
+       length: 256
+     }, ((ii, ui) => {
+       let Ui = ui;
+       for (let ei = 0; ei < 8; ei++) Ui = 1 & Ui ? 3988292384 ^ Ui >>> 1 : Ui >>> 1;
+       return Ui >>> 0
+     }));
```

#### 12. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L564-L589` → after: `L98-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L98-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/173.js#L98-L100) · [Before (L564-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/173.js#L564-L589)

```diff
-       let {
-         JC: GV
-       } = VV;
-       const {
-         t: FV
-       } = (0, lV.D)();
-       return (0, aV.jsxs)(eV.e, {
-         level: 2,
-         surface: "card",
-         className: "CreatorProductEmpty",
-         children: [(0, aV.jsx)("ol", {
-           className: "CreatorProductEmptySteps",
-           children: GG.map(((VV, GV) => (0, aV.jsxs)("li", {
-             children: [(0, aV.jsx)("span", {
-               className: "CreatorProductEmptyStepNumber",
-               children: GV + 1
- ... (10 more removed lines; see GitHub link above)
+       let ui = 4294967295;
+       for (const Ui of ii) ui = ei[255 & (ui ^ Ui)] ^ ui >>> 8;
+       return (4294967295 ^ ui) >>> 0
```

#### 13. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L594-L961` → after: `L111-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L111-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/173.js#L111-L129) · [Before (L594-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/173.js#L594-L961)

```diff
-       let {
-         kind: FV,
-         game: iV,
-         countBySku: fV,
-         assets: yV,
-         canEdit: IV,
-         isDeveloper: XV,
-         onProduct: MV,
-         onDeleted: LV
-       } = VV;
-       const {
-         t: jV
-       } = (0, lV.D)(), [eV, gV] = (0, kV.useState)(void 0), YV = (0, kV.useMemo)((() => (0, bV.A)(iV.products.filter((VV => VV.kind === FV)))), [iV.products, FV]), wV = YV.filter((VV => "approved" === VV.status || "pendingReview" === VV.status)).length >= RV.l[FV], oV = IV && "pr … [truncated]
-         gV(VV)
-       }), []), tV = (0, kV.useCallback)((() => {
-         gV(null)
- ... (352 more removed lines; see GitHub link above)
+       const mi = [],
+         li = [];
+       let Gi = 0;
+       for (const Di of ii) {
+         const ii = Ui.encode(Di.name),
+           ui = Ui.encode(Di.text),
+           Wi = Ri(ui),
+           Ii = new DataView(new ArrayBuffer(30));
+         Ii.setUint32(0, 67324752, !0), Ii.setUint16(4, 20, !0), Ii.setUint16(6, 2048, !0), Ii.setUint16(8, 0, !0), Ii.setUint16(10, ei.time, !0), Ii.setUint16(12, ei.date, !0), Ii.setUint32(14, Wi, !0), Ii.setUint32(18, ui.length, !0), Ii.setUint32(22, ui.length, !0), Ii.setUint1 … [truncated]
+         const vi = new DataView(new ArrayBuffer(46));
+         vi.setUint32(0, 33639248, !0), vi.setUint16(4, 20, !0), vi.setUint16(6, 20, !0), vi.setUint16(8, 2048, !0), vi.setUint16(10, 0, !0), vi.setUint16(12, ei.time, !0), vi.setUint16(14, ei.date, !0), vi.setUint32(16, Wi, !0), vi.setUint32(20, ui.length, !0), vi.setUint32(24, u … [truncated]
+       }
+       const Ii = li.reduce(((ii, ui) => ii + ui.length), 0),
+         vi = new DataView(new ArrayBuffer(22));
+       vi.setUint32(0, 101010256, !0), vi.setUint16(8, ii.length, !0), vi.setUint16(10, ii.length, !0), vi.setUint32(12, Ii, !0), vi.setUint32(16, Gi, !0);
+       const Si = new Uint8Array(Gi + Ii + 22);
+ ... (3 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L964-L975` → after: `L132-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L132-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/173.js#L132-L181) · [Before (L964-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/173.js#L964-L975)

```diff
-   9716: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => XV,
-       f: () => dV,
-       j: () => IV
-     });
-     var kV = FV(9704),
-       iV = FV(786),
-       lV = FV(1565),
-       fV = FV(4260),
-       KV = FV(1878),
-       yV = FV(1444);
+   42977: (ii, ui, Ui) => {
+     var ei = {
+       "./bloxd-api.wgsl": 8050,
+       "./clouds/clouds.wgsl": 42984,
+       "./clouds/pack.json": 42993,
+       "./clouds/pack.wgsl": 42999,
+       "./crack/pack.json": 43001,
+       "./crack/pack.wgsl": 43003,
+       "./default/pack.json": 43012,
+       "./default/pack.wgsl": 8061,
+       "./dissolve/pack.json": 43015,
+       "./dissolve/pack.wgsl": 43023,
+       "./invert/pack.json": 43026,
+       "./invert/pack.wgsl": 43032,
+       "./preset_high/clouds.wgsl": 43038,
+       "./preset_high/common.wgsl": 43043,
+ ... (34 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L978-L982` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/173.js#L184-L185) · [Before (L978-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/173.js#L978-L982)

```diff
-       const GV = (0, kV.b)(VV);
-       return 0 === GV ? (0, iV.I)(Math.round(VV)) : VV.toLocaleString(void 0, {
-         minimumFractionDigits: GV,
-         maximumFractionDigits: GV
-       })
+       var ui = Wi(ii);
+       return Ui(ui)
```

#### 16. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L993-L1027` → after: `L189-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L189-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/173.js#L189-L193) · [Before (L993-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/173.js#L993-L1027)

```diff
-       let {
-         earnings: GV
-       } = VV;
-       const {
-         t: FV
-       } = (0, lV.D)();
-       return null === GV ? (0, yV.jsx)("td", {
-         children: "-"
-       }) : (0, yV.jsxs)("td", {
-         className: "StudioLeaderboardEarnings",
-         children: [(0, yV.jsx)("div", {
-           className: "StudioLeaderboardEarningsTotal",
-           children: IV(GV.total)
-         }), (0, yV.jsx)("div", {
-           className: "StudioLeaderboardEarningsParts",
-           children: dV.map((VV => {
- ... (19 more removed lines; see GitHub link above)
+       if (!Ui.o(ei, ii)) {
+         var ui = new Error("Cannot find module '" + ii + "'");
+         throw ui.code = "MODULE_NOT_FOUND", ui
+       }
+       return ei[ii]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/174.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/174.js` (76 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045)

#### 1. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L4-L6` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L4-L13) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L4-L6)

```diff
-   54804: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       onCreatorPurchaseGameMessage: () => PG
+   42307: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => Gi,
+       c: () => Xi,
+       e: () => vi,
+       g: () => li,
+       h: () => Si,
+       i: () => Zi,
+       m: () => mi,
+       q: () => Di
```

#### 2. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L8-L41` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L15-L17) · [Before (L8-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L8-L41)

```diff
-     var kV = FV(2645),
-       iV = FV(42162),
-       lV = FV(1863),
-       fV = FV(1996),
-       KV = FV(4964),
-       yV = FV(3249),
-       IV = FV(5679);
-     FV(4759);
-     var dV = FV(2727),
-       XV = FV(1565),
-       MV = FV(4713),
-       LV = FV(4260),
-       jV = FV(76),
-       RV = FV(1414),
-       eV = FV.n(RV),
-       gV = FV(1979);
- ... (18 more removed lines; see GitHub link above)
+     var ei = Ui(7205);
+     let Ri = !1;
+     const Wi = new Set;
```

#### 3. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L44-L63` → after: `L20-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L20-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L20-L22) · [Before (L44-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L44-L63)

```diff
-       const [GV, FV] = (0, jV.useState)(!1);
-       return (0, jV.useEffect)((() => {
-         VV.open();
-         const GV = setTimeout((() => {
-           FV(!0)
-         }), VV.delayMs);
-         return () => {
-           clearTimeout(GV)
-         }
-       }), [VV]), {
-         ready: GV,
-         wrapperProps: {
-           "data-pad-arming": GV ? void 0 : "",
-           onPointerDownCapture: () => {
-             VV.pressStarted()
-           },
- ... (4 more removed lines; see GitHub link above)
+       if (ii !== Ri) {
+         Ri = ii;
+         for (const ii of Wi) ii()
```

#### 4. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L70-L100` → after: `L27-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L27-L29) · [Before (L70-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L70-L100)

```diff
-       let {
-         disabled: GV = !1,
-         loading: FV = !1,
-         onBuy: kV,
-         analyticsClick: iV,
-         children: lV
-       } = VV;
-       const [KV] = (0, jV.useState)((() => new YV(OV, (() => performance.now())))), {
-         ready: yV,
-         wrapperProps: IV
-       } = wV(KV);
-       return (0, oV.jsxs)("div", {
-         className: eV()("CreatorPurchaseBuy", {
-           CreatorPurchaseBuyFilling: !yV
-         }),
-         ...IV,
- ... (15 more removed lines; see GitHub link above)
+       return Wi.add(ii), () => {
+         Wi.delete(ii)
+       }
```

#### 5. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L113-L124` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L32-L33) · [Before (L113-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L113-L124)

```diff
-     function UV(VV) {
-       let {
-         title: GV,
-         aside: FV
-       } = VV;
-       return (0, oV.jsxs)(BV.d, {
-         className: "CreatorPurchaseHeader",
-         children: [(0, oV.jsx)("span", {
-           className: "CreatorPurchaseTitle",
-           children: GV
-         }), FV]
-       })
+     function Gi() {
+       return Ri
```

#### 6. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L127-L141` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L37-L38) · [Before (L127-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L127-L141)

```diff
-     function JV(VV) {
-       let {
-         kind: GV
-       } = VV;
-       const {
-         t: FV
-       } = (0, XV.D)();
-       return (0, oV.jsxs)("div", {
-         className: "CreatorPurchaseTestNotice",
-         children: [(0, oV.jsx)("div", {
-           children: FV("creatorPurchase:testFree")
-         }), "membership" === GV && (0, oV.jsx)("div", {
-           children: FV("creatorPurchase:testMembershipEnds")
-         })]
-       })
+     function vi() {
+       for (const ii of Ii) ii()
```

#### 7. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L145-L157` → after: `L42-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L42-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L42-L44) · [Before (L145-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L145-L157)

```diff
-       let {
-         icon: GV,
-         className: FV
-       } = VV;
-       return (0, oV.jsxs)("div", {
-         className: FV,
-         children: [(0, aV.m)(GV) && (0, oV.jsx)(mV.e, {
-           name: GV
-         }), !(0, aV.m)(GV) && (0, oV.jsx)(DV.e, {
-           itemName: GV,
-           amount: 0
-         })]
-       })
+       return Ii.add(ii), () => {
+         Ii.delete(ii)
+       }
```

#### 8. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L161-L181` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L49) · [Before (L161-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L161-L181)

```diff
-       let {
-         prompt: GV,
-         price: FV
-       } = VV;
-       return (0, oV.jsxs)("div", {
-         className: eV()("PremiumCurrencyPurchaseCard", {
-           CreatorPurchaseCardPriced: Boolean(FV)
-         }),
-         children: [(0, oV.jsx)(EV, {
-           icon: GV.icon,
-           className: "PremiumCurrencyPurchaseIcon CreatorPurchaseIcon"
-         }), (0, oV.jsxs)("div", {
-           className: "PremiumCurrencyPurchaseCardText",
-           children: [(0, oV.jsx)("b", {
-             children: GV.name
-           }), "" !== GV.description && (0, oV.jsx)("span", {
- ... (5 more removed lines; see GitHub link above)
+       Pi = ii
```

#### 9. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L184-L198` → after: `L52-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L52-L53) · [Before (L184-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L184-L198)

```diff
-     function rV(VV) {
-       let {
-         hint: GV,
-         label: FV
-       } = VV;
-       return (0, oV.jsxs)(oV.Fragment, {
-         children: [(0, oV.jsx)("div", {
-           className: "CreatorPurchaseHint",
-           children: GV
-         }), (0, oV.jsx)(gV.h, {
-           loading: !0,
-           className: "CreatorPurchaseWait",
-           children: FV
-         })]
-       })
+     function Zi() {
+       null !== Pi ? Pi() : console.warn("Chat button tapped with no chat box mounted")
```

#### 10. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L201-L213` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L56-L58) · [Before (L201-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L201-L213)

```diff
-     function ZV(VV) {
-       let {
-         messageKey: GV,
-         onRetry: FV
-       } = VV;
-       return (0, oV.jsx)(cV.c, {
-         messageKey: GV,
-         retry: FV,
-         unwrapped: !0,
-         noticeClassName: "CreatorPurchaseNotice",
-         buttonClassName: "CreatorPurchaseRetry",
-         padDefaultFocus: !0
-       })
+     function Xi() {
+       let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
+       return Ri || (0, ei.h)(ii)
```

#### 11. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L217-L220` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L81) · [Before (L217-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L217-L220)

```diff
-       return (0, oV.jsx)("div", {
-         className: "CreatorPurchaseBundlesLoading",
-         children: (0, oV.jsx)(CV.c, {})
-       })
+       return ei
```

#### 12. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L224-L241` → after: `L85-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L85-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L85-L88) · [Before (L224-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L224-L241)

```diff
-       let {
-         ending: {
-           messageKey: GV,
-           tone: FV
-         },
-         item: kV
-       } = VV;
-       const {
-         t: iV
-       } = (0, XV.D)();
-       return (0, oV.jsx)("div", {
-         className: eV()("CreatorPurchaseNotice", {
-           CreatorPurchaseFailed: "failed" === FV
-         }),
-         children: iV(GV, {
-           item: kV
- ... (2 more removed lines; see GitHub link above)
+       if (ei === ii) return !1;
+       ei = ii;
+       for (const ui of Ri) ui();
+       return !0
```

#### 13. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L245-L328` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L92) · [Before (L245-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L245-L328)

```diff
-       var GV;
-       let {
-         shortBy: FV,
-         source: kV,
-         onPaid: iV,
-         onLogIn: lV,
-         onOpenStore: fV
-       } = VV;
-       const {
-         t: KV
-       } = (0, XV.D)(), {
-         bundles: yV,
-         loadFailed: IV,
-         retry: dV,
-         purchaseUnderWay: MV,
-         notice: RV,
- ... (68 more removed lines; see GitHub link above)
+       Ri.push(ii)
```

#### 14. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L330-L391` → after: `L94-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L94-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L94-L101) · [Before (L330-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L330-L391)

```diff
-     var PV = FV(3024),
-       HV = FV(39356);
- 
-     function nV(VV) {
-       let {
-         prompt: GV,
-         buy: FV,
-         store: kV,
-         data: iV,
-         spendable: lV,
-         shortOutcome: fV,
-         endings: KV,
-         gaveUp: yV,
-         onShort: IV
-       } = VV;
-       const dV = (0, PV.d)(),
- ... (46 more removed lines; see GitHub link above)
+   },
+   42823: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => ei
+     });
+     class ei {
+       constructor(ii) {
+         this.events = ii, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
```

#### 15. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L393-L409` → after: `L103-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L103-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L103-L116) · [Before (L393-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L393-L409)

```diff
-     }
- 
-     function xV(VV) {
-       let {
-         skip: GV = !1,
-         watch: FV
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const kV = (0, PV.d)(),
-         [iV, lV] = (0, jV.useState)(!GV),
-         fV = (0, jV.useCallback)((async () => {
-           lV(!0), await VV.refresh(), kV.current && lV(!1)
-         }), [kV, VV]);
-       return (0, jV.useEffect)((() => {
-         GV || fV()
-       }), [fV, GV]), (0, jV.useEffect)((() => GV || null === FV || void 0 === FV ? void 0 : FV()), [GV, FV]), {
-         reading: iV,
- ... (1 more removed lines; see GitHub link above)
+       addSample(ii, ui) {
+         if (null === ii) return this.recent.length = 0, void this.endEpisode(ui);
+         if (this.sampleSum += ii, this.sampleCount++, this.recent.push(ii), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, ii), this.episode.sum += ii, this.episode.count++), this.recent.length < 5) ret … [truncated]
+         const Ui = function(ii) {
+           let ui = 0;
+           for (const Ui of ii) ui += Ui;
+           return ui / ii.length
+         }(this.recent);
+         this.minWindowAvg = null === this.minWindowAvg ? Ui : Math.min(this.minWindowAvg, Ui), null === this.episode && Ui < 20 ? (this.episode = {
+           startedAtMs: ui - 5e3,
+           minFps: Math.min(...this.recent),
+           sum: 5 * Ui,
+           count: 5
+         }, this.events.onEpisodeStarted(Ui)) : null !== this.episode && Ui >= 25 && this.endEpisode(ui)
```

#### 16. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L411-L423` → after: `L118-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L118-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L118-L136) · [Before (L411-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L411-L423)

```diff
-     }
-     const sV = {
-         priceChanged: {
-           messageKey: "creatorPurchase:priceChanged",
-           tone: "failed"
-         },
-         unavailable: {
-           messageKey: "creatorPurchase:notForSale",
-           tone: "failed"
-         },
-         failed: {
-           messageKey: "creatorPurchase:failed",
-           tone: "failed"
+       endEpisode(ii) {
+         if (null === this.episode) return;
+         const {
+           startedAtMs: ui,
+           minFps: Ui,
+           sum: ei,
+           count: Ri
+         } = this.episode;
+         this.episode = null, this.events.onEpisodeEnded({
+           startedAtMs: ui,
+           durationMs: ii - ui,
+           minFps: Wi(Ui),
+           avgFps: Wi(ei / Ri)
+         })
+       }
+       getTags() {
+ ... (3 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L425-L432` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L138) · [Before (L425-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L425-L432)

```diff
-       },
-       NV = {
-         messageKey: "creatorPurchase:gemsOnTheWay",
-         tone: "info"
-       };
- 
-     function zV() {
-       return MV.premiumCurrencyWalletStore.refresh()
+       }
```

#### 18. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L436-L527` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L142) · [Before (L436-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L436-L527)

```diff
-       var GV, FV;
-       let {
-         prompt: kV,
-         buy: iV,
-         onLogIn: lV,
-         onOpenStore: fV
-       } = VV;
-       const {
-         t: KV
-       } = (0, XV.D)(), yV = (0, dV.usePurchasesAllowed)(), IV = (0, MV.usePremiumCurrencyWalletState)(), jV = null !== (GV = null === (FV = IV.data) || void 0 === FV ? void 0 : FV.balance) && void 0 !== GV ? GV : null, RV = xV(MV.premiumCurrencyWalletStore, {
-         skip: kV.isTest
-       }), {
-         step: eV,
-         purchase: gV,
-         onPaid: YV
-       } = nV({
- ... (76 more removed lines; see GitHub link above)
+       return ii < 15 ? "<15" : ii < 30 ? "15-30" : ii < 50 ? "30-50" : "50+"
```

#### 19. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L548-L617` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L146) · [Before (L548-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L548-L617)

```diff
-       let {
-         item: GV,
-         coresNeeded: FV,
-         sku: kV,
-         upgrading: iV,
-         heldPlan: lV,
-         noPlan: fV,
-         tooFewSold: KV,
-         onPaid: yV,
-         onLogIn: IV
-       } = VV;
-       const {
-         t: dV
-       } = (0, XV.D)(), {
-         plans: MV,
-         loadFailed: LV,
- ... (54 more removed lines; see GitHub link above)
+       return Math.round(10 * ii) / 10
```

#### 20. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L621-L643` → after: `L156-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L156-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L156-L161) · [Before (L621-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L621-L643)

```diff
-       var GV, FV;
-       let {
-         cores: kV,
-         appStorePlanChange: iV,
-         tooFewSold: lV,
-         ...fV
-       } = VV;
-       const KV = (0, XG.h)(IG.i, !0),
-         yV = (0, dG.k)(KV),
-         IV = null !== (GV = null === (FV = KV.subscription) || void 0 === FV ? void 0 : FV.storePage) && void 0 !== GV ? GV : null;
-       if (KV.loading) return (0, oV.jsx)(WV, {});
-       if (KV.loadFailed && !KV.loaded) return (0, oV.jsx)(ZV, {
-         messageKey: "creatorPurchase:planLoadFailed",
-         onRetry: KV.reload
-       });
-       if (null === yV) {
- ... (7 more removed lines; see GitHub link above)
+       if ("error" === ii.type) {
+         const {
+           error: ui,
+           filename: Ui
+         } = ii;
+         return ui instanceof Error && (Ui.startsWith(window.location.origin) || Ui.startsWith("wasm://"))
```

#### 21. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L645-L705` → after: `L163-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L163-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L163-L167) · [Before (L645-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L645-L705)

```diff
-       return (0, oV.jsx)(RG, {
-         ...fV,
-         upgrading: {
-           from: yV,
-           cores: kV
-         },
-         heldPlan: null,
-         tooFewSold: fV.noPlan
-       })
-     }
- 
-     function gG(VV) {
-       let {
-         url: GV,
-         cores: FV,
-         sku: kV,
- ... (45 more removed lines; see GitHub link above)
+       const ui = ii.reason;
+       if (ui instanceof Error) {
+         var Ui;
+         const ii = `${ui.name}: ${ui.message}`;
+         return !(0, ei.o)(null !== (Ui = ui.stack) && void 0 !== Ui ? Ui : "") && !(0, ei.l)(ii) && !(0, ei.m)(ii)
```

#### 22. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L707-L724` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L169) · [Before (L707-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L707-L724)

```diff
-     };
- 
-     function oG(VV) {
-       let {
-         shortfall: GV,
-         plural: FV
-       } = VV;
-       const {
-         t: kV,
-         selectedLanguage: iV
-       } = (0, XV.D)(), lV = wG.freeFrom[FV];
-       return (0, oV.jsx)("div", {
-         className: "CreatorPurchaseHint",
-         children: kV(lV, {
-           memberships: (0, lG.e)(iV.code, lV, GV.toEnd),
-           date: (0, FG.d)(iV.code, lV, GV.until)
- ... (2 more removed lines; see GitHub link above)
+       return "string" === typeof ui && !(0, ei.l)(ui)
```

#### 23. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L726-L832` → after: `L171-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L171-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L171-L193) · [Before (L726-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L726-L832)

```diff
- 
-     function OG(VV) {
-       let {
-         shortfall: GV,
-         price: FV,
-         item: kV,
-         sku: iV,
-         onOpenMemberCores: lV,
-         onPaid: fV,
-         onLogIn: KV
-       } = VV;
-       const {
-         t: yV
-       } = (0, XV.D)(), IV = (0, dV.useMemberCorePlansSold)(), MV = 1 === GV.shortBy ? "one" : "other", LV = wG["ownTooFew" === GV.kind ? "more" : "free"][MV], jV = (0, oV.jsx)("div", {
-         className: "CreatorPurchaseShort SmallTextBold",
-         children: yV(LV, {
- ... (91 more removed lines; see GitHub link above)
+   },
+   42809: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => Vi
+     });
+     var ei = Ui(22),
+       Ri = Ui(2633),
+       Wi = Ui(42232),
+       mi = Ui(31),
+       li = Ui(2190),
+       Gi = Ui(42811),
+       Ii = Ui(42307),
+       vi = Ui(13212),
+       Si = Ui(2280),
+       Pi = Ui(42315),
+       Di = Ui(42813),
+ ... (7 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L834-L835` → after: `L195-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L195-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L195-L204) · [Before (L834-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L834-L835)

```diff
-         messageKey: "creatorPurchase:membershipNotLaunched",
-         tone: "info"
+         forward: "forward",
+         backward: "backward",
+         left: "left",
+         right: "right",
+         jump: "jump",
+         sprint: "sprint",
+         crouch: "crouch",
+         "primary-fire": "primary",
+         "alt-fire": "secondary",
+         "mid-fire": "middle"
```
