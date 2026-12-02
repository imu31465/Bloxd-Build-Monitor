# Changed — Bundle Modifications Report (Part 015 / 079)

- **Updated at**: `2026-12-03T00:40 JST`
- **Part**: `15 / 79` (**291** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 014](part-014.md) · [Part 016 →](part-016.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/259.js` (31brog.767ccb17 → rnibpp.06cc369f · continued)

- **File**: `bundles/bloxd.io/chunks/js/259.js` (76 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b)

#### 73. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L855-L861` → after: `L8235-L8239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR8235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L8235-L8239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L8235-L8239) · [Before (L855-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L855-L861)

```diff
- 
-     function jr(rr) {
-       var Lr;
-       Br.delete(rr);
-       const tr = yr.get(rr);
-       if (tr) return tr.close(), void yr.delete(rr);
-       null === (Lr = Nr) || void 0 === Lr || Lr.KCr(rr)
+     class hU {
+       constructor(UU, oU) {
+         if (this.rootPath = UU, this.getTarget = oU, "string" !== typeof UU) throw new TypeError("rootPath must be a string.");
+         if ("function" !== typeof oU) throw new TypeError("getTarget must be a function.")
+       }
```

#### 74. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L864-L885` → after: `L8242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR8242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L8242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L8242) · [Before (L864-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L864-L885)

```diff
-   43462: (rr, Lr, tr) => {
-     rr.exports = tr.p + "static/media/bloxd_wasm_models_bg.dad78c9774691eaa2d35.wasm"
-   },
-   43454: (rr, Lr, tr) => {
-     rr.exports = tr.p + "static/media/bloxd_wasm_workers_bg.112633cd7cdf091dfa47.wasm"
-   },
-   40217: rr => {
-     rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
-   },
-   40203: rr => {
-     rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
-   },
-   40219: rr => {
-     rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
-   },
-   40201: rr => {
- ... (6 more removed lines; see GitHub link above)
+   42994: (UU, oU, yU) => {
```

#### 75. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L890-L893` → after: `L8246-L8256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR8246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L8246-L8256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L8246-L8256) · [Before (L890-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L890-L893)

```diff
-     const pr = {
-       name: "bloxd_wasm_workers",
-       url: function() {
-         return new tr.U(tr(43454))
+     const qU = "Mediabunny v1.61.3"
+   },
+   43006: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => RU
+     });
+     var qU = yU(42948);
+     class RU {
+       constructor(UU, oU) {
+         if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, UU._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
+         this.target = UU, UU._setMonotonicity(oU), UU._writerAcquired = !0
```

#### 76. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L895-L899` → after: `L8258-L8302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR8258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L8258-L8302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L8258-L8302) · [Before (L895-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L895-L899)

```diff
-     };
-     const sr = {
-       name: "bloxd_wasm_models",
-       url: function() {
-         return new tr.U(tr(43462))
+       start() {
+         (0, qU.S)(!this.started), this.target._start(), this.started = !0
+       }
+       write(UU) {
+         (0, qU.S)(this.started && !this.finalized), this.maybeTrackWrites(UU), this.target._write(UU, this.pos), this.pos += UU.byteLength
+       }
+       seek(UU) {
+         this.pos = UU
+       }
+       getPos() {
+         return this.pos
+       }
+       async flush() {
+         return (0, qU.S)(this.started && !this.finalized), this.target._flush()
+       }
+       async finalize() {
+ ... (29 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/260.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/260.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073)

#### 1. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/260.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/260.js#L4-L7)

```diff
-   42214: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => pr,
-       e: () => sr
+   44549: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       default: () => DU
```

#### 2. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L9-L260` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/260.js#L8-L9) · [Before (L9-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/260.js#L9-L260)

```diff
-     const pr = "The world isn't loaded, so no blocks can be seen.",
-       sr = "The world isn't loaded, so nothing in it can be seen."
-   },
-   41445: (rr, Lr, tr) => {
-     function pr(rr) {
-       return !(!rr.lobbyLeaderboardInfo && !rr.lobbyManage)
-     }
-     tr.d(Lr, {
-       d: () => pr
-     })
-   },
-   38957: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => sr,
-       c: () => pr
-     });
- ... (236 more removed lines; see GitHub link above)
+     var qU = yU(38577),
+       RU = yU.n(qU);
```

#### 3. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L263-L264` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/260.js#L12) · [Before (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/260.js#L263-L264)

```diff
-       var rr, Lr;
-       return null !== (rr = null === (Lr = (0, pr.g)()) || void 0 === Lr ? void 0 : Lr.itemBridgeSources) && void 0 !== rr ? rr : Kr.e
+       return RU()('/*! For license information please see replayMoments.worker.66662c32.worker.js.LICENSE.txt */\n(()=>{var UU={6:(UU,oU,yU)=>{var qU=yU(15),RU=yU(32);UU.exports={Protocol:qU.Service,assemble:qU.assembleProtocol},RU.copyOwnProperties(qU,UU.exports)},15:(UU,oU,yU)= … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L563-L730` → after: `L15-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/260.js#L15-L19) · [Before (L563-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/260.js#L563-L730)

```diff
-   43361: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => fr,
-       h: () => lr,
-       l: () => ur,
-       o: () => cr,
-       q: () => jr
-     });
-     var pr = tr(41614),
-       sr = tr(1362),
-       Kr = tr(2266),
-       Cr = tr(2275),
-       br = tr(4846),
-       kr = tr(38962),
-       Sr = tr(1516),
-       Rr = tr(38416),
- ... (152 more removed lines; see GitHub link above)
+   38577: UU => {
+     UU.exports = function(UU, oU, yU, qU) {
+       var RU = self || window;
+       try {
+         try {
```

#### 5. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L732-L739` → after: `L21-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L21-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/260.js#L21-L31) · [Before (L732-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/260.js#L732-L739)

```diff
-           let {
-             pos: tr,
-             lb: pr
-           } = rr;
-           null === (Lr = (0, Rr.g)()) || void 0 === Lr || Lr.send(qr.d.OpenIronChest, (0, qr.J)({
-             Ls: tr,
-             lb: pr
-           }))
+           try {
+             DU = new RU.Blob([UU])
+           } catch (ZU) {
+             (DU = new(RU.BlobBuilder || RU.WebKitBlobBuilder || RU.MozBlobBuilder || RU.MSBlobBuilder)).append(UU), DU = DU.getBlob()
+           }
+           var VU = RU.URL || RU.webkitURL,
+             kU = VU.createObjectURL(DU),
+             MU = new RU[oU](kU, yU);
+           return VU.revokeObjectURL(kU), MU
+         } catch (ZU) {
+           return new RU[oU]("data:application/javascript,".concat(encodeURIComponent(UU)), yU)
```

#### 6. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L817` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/260.js#L34-L35) · [Before (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/260.js#L817)

```diff
-         console.error("[bloxd-wasm-client] the game chunk's listener failed", tr)
+         if (!qU) throw Error("Inline worker is not supported");
+         return new RU[oU](qU, yU)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/261.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/261.js` (68 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9)

#### 1. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4-L9` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L4-L7) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L4-L9)

```diff
-   54894: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => er,
-       d: () => br,
-       f: () => Cr,
-       g: () => Sr
+   55957: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       loadGlbAsset: () => Go,
+       loadGlbTree: () => Jo
```

#### 2. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L11-L13` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L9-L11) · [Before (L11-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L11-L13)

```diff
-     var pr = tr(39402),
-       sr = tr(41056),
-       Kr = tr(41048);
+     var qU = yU(40832),
+       RU = yU(142),
+       DU = yU(1456);
```

#### 3. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L15-L33` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L13-L14) · [Before (L15-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L15-L33)

```diff
-     function Cr(rr, Lr, tr, pr) {
-       const sr = Kr.A;
-       Lr.fill(0), rr.gravity.toArray(Lr, sr.gravity), rr.colorDead.toArray(Lr, sr.colorDead), tr[sr.ramp] = rr.useRampGradients ? 1 : 0;
-       const Cr = rr.getColorGradients(),
-         br = yr(rr, Cr, "colour", pr);
-       tr[sr.colorCount] = br;
-       for (let Kr = 0; Kr < br; Kr++) {
-         var kr;
-         const rr = Cr[qr(Cr, Kr)];
-         Lr[sr.colorPositions + Kr] = rr.gradient, rr.color1.toArray(Lr, sr.color1 + 4 * Kr), (null !== (kr = rr.color2) && void 0 !== kr ? kr : rr.color1).toArray(Lr, sr.color2 + 4 * Kr)
-       }
-       const Sr = rr.getVelocityGradients(),
-         Rr = yr(rr, Sr, "De", pr);
-       tr[sr.velocityCount] = Rr;
-       for (let Kr = 0; Kr < Rr; Kr++) vr(Lr, sr.De + 4 * Kr, Sr[qr(Sr, Kr)]);
-       const Nr = rr.useRampGradients ? rr.getColorRemapGradients() : null,
- ... (3 more removed lines; see GitHub link above)
+     function VU(UU) {
+       return (0, RU.isDiscordClient)() ? `https://${DU.b.discordDomain}/${UU.href}` : UU.href
```

#### 4. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L37-L49` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L25) · [Before (L37-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L37-L49)

```diff
-       return {
-         key: [],
-         texels: new Uint8Array(4 * Kr.p)
-       }
-     }
-     const kr = [];
- 
-     function Sr(rr, Lr) {
-       return Rr(rr, kr), !Zr(kr, Lr.key) && (Lr.key.length = 0, Lr.key.push(...kr), Lr.key.length > 0 && function(rr, Lr) {
-         for (let tr = 0; tr < Kr.p; tr++) sr.g.GetCurrentGradient(tr / Kr.p, rr, ((rr, Lr, tr) => {
-           pr.Color3.LerpToRef(rr.color, Lr.color, tr, Nr)
-         })), Lr[4 * tr] = 255 * Nr.r, Lr[4 * tr + 1] = 255 * Nr.g, Lr[4 * tr + 2] = 255 * Nr.b, Lr[4 * tr + 3] = 255
-       }(rr.getRampGradients(), Lr.texels), !0)
+       return nU()('(()=>{class UU extends Error{}function oU(oU,yU){const qU=oU._malloc(yU);if(0===qU)throw new UU(`Draco: the decoder\'s heap refused ${yU} bytes`);return qU}function yU(yU,qU,RU,DU){let VU=null,kU=null,MU=null;try{VU=new yU.Decoder,kU=new yU.DecoderBuffer,kU.Ini … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L52-L58` → after: `L44-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L44-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L44-L72) · [Before (L52-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L52-L58)

```diff
-     function Rr(rr, Lr) {
-       Lr.length = 0;
-       const tr = rr.useRampGradients ? rr.getRampGradients() : null;
-       if (null !== tr && void 0 !== tr && tr.length) {
-         Lr.push(tr.length);
-         for (const rr of tr) Lr.push(rr.gradient, rr.color.r, rr.color.g, rr.color.b)
-       }
+     function aU() {
+       if (!wU) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
+       const {
+         scriptUrl: UU,
+         wasmBinaryUrl: oU
+       } = wU;
+       return KU ??= (0, MU.P)(oU), KU.catch((() => {
+         KU = null
+       })), sU.workersStarted++, Promise.all([KU, (0, pU.p)()]).then((oU => {
+         let [yU] = oU;
+         return new Promise(((oU, qU) => {
+           const RU = new TU;
+           RU.onerror = UU => {
+             RU.onmessage = null, RU.onerror = null, RU.terminate(), qU(new Error("Draco: the decode worker failed to start" + (UU.message ? `: ${UU.message}` : " (its script did not load)")))
+           }, RU.onmessage = UU => {
+             let {
+ ... (13 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L62-L63` → after: `L75-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L75-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L75-L78) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L62-L63)

```diff
-     function yr(rr, Lr, tr, pr) {
-       return Lr ? Lr.length > Kr.e ? (pr(`particleStops:${tr}`, `GPU particles use the first 2 and last ${Kr.e-2} of more than ${Kr.e} ${tr} gradient stops (${rr.name})`), Kr.e) : Lr.length : 0
+     function OU(UU) {
+       const oU = FU.indexOf(UU); - 1 !== oU && FU.splice(oU, 1);
+       const yU = eU.shift();
+       yU && GU(yU)
```

#### 7. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L67` → after: `L82-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L82-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L82-L117) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L67)

```diff
-       return Lr < 2 || rr.length <= Kr.e ? Lr : rr.length - Kr.e + Lr
+       UU.busy = !0, UU.releaseTimer && (clearTimeout(UU.releaseTimer), UU.releaseTimer = null);
+       UU.worker.then((yU => {
+         const qU = lU++;
+         yU.onmessage = RU => {
+           let {
+             data: DU
+           } = RU;
+           if (("decoded" === DU.id || "decodeError" === DU.id) && DU.seq === qU) {
+             if (yU.onmessage = null, yU.onerror = null, "decoded" === DU.id) return sU.decodes++, oU.resolve({
+               indices: DU.indices,
+               attributes: DU.attributes,
+               totalVertices: DU.totalVertices
+             }), void(() => {
+               const oU = eU.shift();
+               oU ? JU(UU, oU) : (UU.busy = !1, UU.releaseTimer = setTimeout((() => {
+                 const oU = FU.indexOf(UU); - 1 !== oU && FU.splice(oU, 1), UU.worker.then((UU => {
+ ... (20 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L72-L73` → after: `L120-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L120-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L120-L136) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L72-L73)

```diff
-     function er(rr, Lr, tr) {
-       return Cr(rr, Br, ar, tr), Lr && Zr(ar, Lr) ? null : ar.slice()
+     function GU(UU) {
+       const oU = FU.find((UU => !UU.busy));
+       if (oU) JU(oU, UU);
+       else {
+         if (rU ??= (0, PU.f)() ? 1 : function(UU, oU) {
+             const yU = UU ? Math.max(1, Math.min(Math.floor(.5 * UU), 4)) : 1;
+             return oU ? Math.min(yU, mU) : yU
+           }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, hU.isMobile)()), FU.length < rU) {
+           const oU = {
+             worker: aU(),
+             busy: !0,
+             releaseTimer: null
+           };
+           return FU.push(oU), sU.mostWorkers = Math.max(sU.mostWorkers, FU.length), void JU(oU, UU)
+         }
+         eU.push(UU)
+ ... (1 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L76-L80` → after: `L139-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L139-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L139-L148) · [Before (L76-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L76-L80)

```diff
-     function Zr(rr, Lr) {
-       if (rr.length !== Lr.length) return !1;
-       for (let tr = 0; tr < rr.length; tr++)
-         if (rr[tr] !== Lr[tr]) return !1;
-       return !0
+     function YU(UU, oU, yU) {
+       return new Promise(((qU, RU) => {
+         GU({
+           data: new Int8Array(UU.buffer, UU.byteOffset, UU.byteLength).slice(),
+           attributeIds: oU,
+           expected: yU,
+           resolve: qU,
+           reject: RU
+         })
+       }))
```

#### 10. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L83-L85` → after: `L162-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L162-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L162-L339) · [Before (L83-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L83-L85)

```diff
-     function vr(rr, Lr, tr) {
-       var pr;
-       rr[Lr] = tr.gradient, rr[Lr + 1] = tr.factor1, rr[Lr + 2] = null !== (pr = tr.factor2) && void 0 !== pr ? pr : tr.factor1
+     function NU(UU) {
+       const oU = (0, bU.h)(UU.byteLength);
+       if (oU) throw new HU.r(oU);
+       const {
+         json: yU,
+         bin: qU
+       } = (0, HU.J)(UU), RU = (0, bU.e)(yU, qU);
+       if (RU) throw new HU.r(RU);
+       try {
+         return function(UU, oU) {
+           var yU, qU, RU, DU, VU, kU, MU, ZU, nU, TU, hU, PU, pU, mU, CU;
+           const wU = new Map,
+             KU = yU => {
+               let qU = wU.get(yU);
+               if (!qU) {
+                 var RU;
+ ... (162 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L87-L109` → after: `L341-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L341-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L341-L359) · [Before (L87-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L87-L109)

```diff
-   },
-   43759: (rr, Lr, tr) => {
-     function pr(rr, Lr, tr) {
-       const pr = Lr * Lr * 4,
-         sr = rr[0].layers,
-         Kr = sr * (rr.length - 1) + rr[rr.length - 1].layers,
-         Cr = new Uint8Array(Kr * pr);
-       rr.forEach(((Lr, tr) => {
-         const Kr = tr + 1 < rr.length ? Math.min(Lr.layers, sr) : Lr.layers;
-         Cr.set(new Uint8Array(Lr.pixels.buffer, Lr.pixels.byteOffset, Kr * pr), tr * sr * pr)
-       }));
-       const br = Math.max(1, Math.min(Kr, tr || Kr));
-       if (br === Kr) return [{
-         pixels: Cr,
-         layers: Kr
-       }];
- ... (7 more removed lines; see GitHub link above)
+     async function zU(UU, oU) {
+       var yU, qU;
+       const RU = UU.draco;
+       if (!RU) throw new HU.n("not a Draco primitive");
+       let DU;
+       try {
+         DU = await oU(RU.bufferView.bytes, RU.attributeIds, RU.expected)
+       } catch (ZU) {
+         throw new HU.n(`Draco decoding failed: ${ZU instanceof Error?ZU.message:String(ZU)}`)
+       }
+       const {
+         vertices: VU,
+         indices: kU,
+         components: MU
+       } = RU.expected;
+       if (DU.totalVertices !== VU || (null !== (yU = null === (qU = DU.indices) || void 0 === qU ? void 0 : qU.length) && void 0 !== yU ? yU : 0) !== kU || DU.attributes.some((UU => UU.size !== MU[UU.kind] || UU.data.length !== VU * UU.size))) throw new HU.n("Draco decoding gave  … [truncated]
+ ... (3 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L119-L133` → after: `L365-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L365-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L365-L368) · [Before (L119-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L119-L133)

```diff
-     function Kr(rr, Lr, tr) {
-       var pr, Kr;
-       const Cr = null !== (pr = sr.get(rr)) && void 0 !== pr ? pr : new Map;
-       sr.set(rr, Cr);
-       const br = null !== (Kr = Cr.get(Lr[0])) && void 0 !== Kr ? Kr : [];
-       Cr.set(Lr[0], br);
-       const kr = br.find((rr => rr.urls.length === Lr.length && rr.urls.every(((rr, tr) => rr === Lr[tr]))));
-       if (kr) return kr.built;
-       const Sr = {
-         urls: [...Lr],
-         built: tr()
-       };
-       return br.push(Sr), Sr.built.catch((() => {
-         br.splice(br.indexOf(Sr), 1)
-       })), Sr.built
+     function tU(UU, oU) {
+       var yU;
+       const qU = null !== (yU = vU.get(UU)) && void 0 !== yU ? yU : oU(UU);
+       return vU.set(UU, qU), qU
```

#### 13. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L135-L142` → after: `L370-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L370-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L370-L376) · [Before (L135-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L135-L142)

```diff
-   },
-   54890: (rr, Lr, tr) => {
-     function pr() {
-       let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
-       const Lr = new Set;
-       return (tr, pr) => {
-         Lr.has(tr) || (Lr.add(tr), console.warn(rr + pr))
-       }
+ 
+     function gU(UU) {
+       const oU = UU.bufferView,
+         yU = 5125 === UU.componentType ? Uint32Array : Uint16Array,
+         qU = oU.bytes.buffer,
+         RU = oU.bytes.byteOffset + (UU.byteOffset || 0);
+       return RU % yU.BYTES_PER_ELEMENT !== 0 ? new yU(qU.slice(RU, RU + UU.count * yU.BYTES_PER_ELEMENT), 0) : new yU(qU, RU, UU.count)
```

#### 14. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L144-L185` → after: `L378-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L378-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L378-L388) · [Before (L144-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L144-L185)

```diff
-     tr.d(Lr, {
-       b: () => pr
-     })
-   },
-   54936: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       createLiteRendererAsync: () => QR,
-       liteBabylonBackend: () => or,
-       setPipelineFailureHook: () => bL
-     });
-     var pr = tr(39402),
-       sr = tr(39749),
-       Kr = tr(40142),
-       Cr = tr(39474),
-       br = tr(40152);
-     class kr extends br.d {
- ... (26 more removed lines; see GitHub link above)
+ 
+     function LU(UU, oU) {
+       if (UU.min && UU.max) return [new Float64Array(UU.min), new Float64Array(UU.max)];
+       const yU = oU.find((UU => {
+           let {
+             kind: oU
+           } = UU;
+           return "position" === oU
+         })),
+         qU = yU ? (0, AU.f)(yU, UU.count) : new Float32Array(0);
+       return (0, AU.r)(qU.length / 3, ((UU, oU) => qU[3 * UU + oU]))
```

#### 15. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L196-L198` → after: `L391-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L391-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L391-L427) · [Before (L196-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L196-L198)

```diff
-     function Zr(rr, Lr, tr, pr) {
-       let sr = 0;
-       return rr.isVerticesDataPresent("color") && (sr |= Nr), "none" !== Lr && (sr |= yr), "thin" === Lr && (sr |= qr, rr.isVerticesDataPresent("instanceColor") && (sr |= Br)), pr.fogEnabled && rr.applyFog && 0 !== pr.fogMode && (sr |= ar), tr >= 1 && (sr |= er), sr
+     function IU(UU) {
+       const oU = UU.attributes.map((UU => {
+           var oU, yU;
+           let {
+             kind: qU,
+             accessor: RU
+           } = UU;
+           const {
+             bufferView: DU,
+             numComponents: VU
+           } = RU;
+           if (!DU) {
+             return {
+               kind: qU,
+               data: tU(RU, (() => new Float32Array(VU * RU.count))),
+               offset: 0,
+ ... (21 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L202` → after: `L432-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L432-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L432-L451) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L202)

```diff
-       rr.updateColor4("color", Lr.color, Lr.alpha)
+       const yU = oU.attributes.map((UU => {
+         let {
+           kind: oU,
+           data: yU,
+           size: qU,
+           byteOffset: RU,
+           byteStride: DU,
+           normalized: VU
+         } = UU;
+         return {
+           kind: oU,
+           data: yU,
+           offset: RU,
+           stride: DU,
+           components: qU,
+           glType: 5120 + BU.indexOf(yU.constructor),
+ ... (4 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L204-L253` → after: `L453-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L453-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L453-L456) · [Before (L204-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L204-L253)

```diff
-     var wr = tr(40080),
-       xr = tr(39559);
-     var jr = tr(39492),
-       gr = tr(39423),
-       cr = tr(40065),
-       lr = tr(40075),
-       fr = tr(39457),
-       ur = tr(39466),
-       Hr = tr(39483);
-     const Er = gr.d.GLSL;
-     class Yr {
-       constructor(rr, Lr) {
-         this.name = rr, this.Se = Lr, this.uniqueId = void 0, this.checkReadyOnlyOnce = !1, this._blockDirtyMechanism = !1, this.disposers = [], this.pM = {
-           addOnce: rr => {
-             this.disposers.push(rr)
-           }
- ... (34 more removed lines; see GitHub link above)
+ 
+     function SU(UU) {
+       const oU = UU.lastIndexOf("/");
+       return oU < 0 ? UU : UU.substring(oU + 1)
```

#### 18. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L258` → after: `L460-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L460-L461) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L258)

```diff
-       return Fr.has(rr)
+       const oU = UU.lastIndexOf("/");
+       return oU < 0 ? "" : UU.substring(0, oU + 1)
```

#### 19. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L262` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L465) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L262)

```diff
-       Fr.add(rr)
+       return UU.name || `node${UU.index}`
```

#### 20. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L265-L281` → after: `L468-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L468-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L468-L469) · [Before (L265-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L265-L281)

```diff
-       create: (rr, Lr) => ((0, jr.l)(rr, new Yr(rr.name, Lr)), ur.c.defines()),
-       write: () => {},
-       addFeature: (rr, Lr) => {
-         const tr = rr.mirror;
-         Lr.feature === lr.k && Lr.state.dirLightCount > 0 && (rr.disableLighting = !0, (0, fr.bb)(rr)), "BLOXD_LIGHTING" in Lr.defines && (0, xr.i)(tr), Lr.feature === cr.i && ((0, wr.h)(Lr.state, Er), function(rr, Lr) {
-           const tr = rr.rM().zB();
-           setTimeout((() => {
-             tr.atlasArrays(Lr.sources).then((tr => {
-               (0, wr.d)(rr, Lr, tr.map((rr => ({
-                 atlas: rr,
-                 layers: rr.layers
-               }))), tr[0].layerWidth, Er)
-             })).catch((rr => {
-               console.error("Failed to build the atlas's texture arrays", rr)
-             }))
-           }))
- ... (1 more removed lines; see GitHub link above)
+         rotation: [0, 1, 0, 0],
+         scale: [1, 1, -1]
```

#### 21. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L283-L289` → after: `L471-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L471-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L471-L476) · [Before (L283-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L283-L289)

```diff
-       texture: (rr, Lr, tr) => {
-         let {
-           data: pr,
-           sets: sr
-         } = tr;
-         var Kr;
-         (nr(rr), pr) && (rr.uvSet = null !== (Kr = null === sr || void 0 === sr ? void 0 : sr.coordinatesIndex) && void 0 !== Kr ? Kr : 0, (0, jr.Y)(rr.matrix, null !== sr && void 0 !== sr ? sr : {}))
+       EU = {
+         9728: 12,
+         9729: 2,
+         9984: 9,
+         9985: 11,
+         9986: 10
```

#### 22. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L291-L357` → after: `L478-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L478-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L478-L485) · [Before (L291-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L291-L357)

```diff
-       cube: nr,
-       canvas: (rr, Lr, tr) => {
-         let {
-           width: pr,
-           height: sr,
-           mipmaps: Kr,
-           samplingMode: Cr = Hr.h.trilinear,
-           hasAlpha: br = !1,
-           wrap: kr = Hr.b.clamp
-         } = tr;
-         const Sr = function(rr) {
-             return rr.getContext("2d", {
-               willReadFrequently: !0
-             }), rr
-           }(rr.zB().createCanvas(pr, sr)),
-           Rr = new Hr.k("2d", {
- ... (51 more removed lines; see GitHub link above)
+       WU = {
+         9728: 1,
+         9729: 7,
+         9984: 4,
+         9985: 5,
+         9986: 8,
+         9987: 6
+       };
```

#### 23. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L359-L360` → after: `L487-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L487-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L487-L490) · [Before (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L359-L360)

```diff
-     function Pr() {
-       throw new Error("Lite has no WebGL engine, Babylon particles or Babylon picks")
+     function cU(UU) {
+       var oU, yU, qU, RU;
+       const DU = null !== (oU = UU.minFilter) && void 0 !== oU ? oU : 9987;
+       return 9729 === (null !== (yU = UU.magFilter) && void 0 !== yU ? yU : 9729) ? null !== (qU = EU[DU]) && void 0 !== qU ? qU : 3 : null !== (RU = WU[DU]) && void 0 !== RU ? RU : 4
```

#### 24. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L363-L380` → after: `L493-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L493-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L493-L494) · [Before (L363-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L363-L380)

```diff
-       sKr: Pr,
-       aSr: (rr, Lr) => {
-         const tr = new Wr(rr.engine, pr.d.FromArray(Lr.clearColor), pr.Color3.FromArray(Lr.ambientColor));
-         (0, Cr.e)(Dr, tr), rr.Se = tr,
-           function(rr, Lr) {
-             const tr = Object.assign((0, Tr.i)(rr, "camera"), {
-               layerMask: 268435455
-             });
-             rr.model.nodes.setWorldSource(tr.row, rr.model.view.worldMatrix), rr.camera = Lr.activeCamera = tr
-           }(rr, tr), (0, sr.h)(rr, ((rr, Lr, tr) => (0, Kr.h)(rr, Lr, tr, br.d)))
-       },
-       NSr: () => {},
-       setBabylonFog: () => {},
-       ZSr: Pr,
-       jSr: () => {},
-       linesFromArrays: (rr, Lr, tr) => (0, Kr.h)(rr, Lr, tr, kr),
- ... (2 more removed lines; see GitHub link above)
+       33071: 0,
+       33648: 2
```

#### 25. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L382-L410` → after: `L496-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L496-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L496-L499) · [Before (L382-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L382-L410)

```diff
-     var Or = tr(54981),
-       Ar = tr(54994),
-       dr = tr(55007);
-     class Ir {
-       constructor(rr) {
-         this.deviceLost = void 0, this.lost = !1, this.refusedFrames = 0, this.refused = void 0;
-         const Lr = new Promise((rr => {
-           this.refused = rr
-         }));
-         this.deviceLost = Promise.race([rr, Lr]), this.deviceLost.then((() => {
-           this.lost = !0
-         }))
-       }
-       frameDrawn() {
-         this.refusedFrames = 0
-       }
- ... (13 more removed lines; see GitHub link above)
+ 
+     function fU(UU) {
+       var oU;
+       return null !== (oU = iU[null !== UU && void 0 !== UU ? UU : 10497]) && void 0 !== oU ? oU : 1
```

#### 26. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L416` → after: `L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L503) · [Before (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L416)

```diff
-       return Math.max(4, 4 * Math.ceil(rr / 4))
+       return 9728 === UU.minFilter || 9729 === UU.minFilter
```

#### 27. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L419-L426` → after: `L506-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L506-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L506-L513) · [Before (L419-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L419-L426)

```diff
-     function mr(rr, Lr, tr, pr) {
-       const sr = rr.createBuffer({
-         label: pr,
-         size: hr(Lr.byteLength),
-         usage: tr,
-         mappedAtCreation: !0
-       });
-       return new Uint8Array(sr.getMappedRange(), 0, Lr.byteLength).set(new Uint8Array(Lr.buffer, Lr.byteOffset, Lr.byteLength)), sr.unmap(), sr
+     function oo(UU) {
+       var oU, yU, qU;
+       const RU = Float64Array.from(null !== (oU = UU.scale) && void 0 !== oU ? oU : [1, 1, 1]);
+       return UU.hasCamera && (RU[0] = -1), {
+         translation: Float64Array.from(null !== (yU = UU.translation) && void 0 !== yU ? yU : [0, 0, 0]),
+         rotation: Float64Array.from(null !== (qU = UU.rotation) && void 0 !== qU ? qU : [0, 0, 0, 1]),
+         scale: RU
+       }
```

#### 28. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L430` → after: `L517-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L517-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L517-L523) · [Before (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L430)

```diff
-       return Math.floor(Math.log2(Math.max(rr, Lr))) + 1
+       let {
+         translation: yU,
+         rotation: qU,
+         scale: RU
+       } = UU;
+       const DU = new Float32Array(16);
+       return (0, QU.b)(RU, 0, qU, 0, yU, 0, DU), oU && (0, QU.k)(DU, oU, 0, DU), DU
```

#### 29. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L432-L478` → after: `L525-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L525-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L525-L541) · [Before (L432-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L432-L478)

```diff
- 
-     function Qr(rr, Lr, tr, pr, sr, Kr) {
-       const Cr = rr.createTexture({
-           label: Kr,
-           size: {
-             width: tr,
-             height: pr,
-             depthOrArrayLayers: sr
-           },
-           format: "rgba8unorm",
-           mipLevelCount: Gr(tr, pr),
-           usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
-         }),
-         br = (Lr, tr, pr, Kr) => {
-           rr.queue.writeTexture({
-             texture: Cr,
- ... (31 more removed lines; see GitHub link above)
+     class qo {
+       constructor(UU, oU, yU, qU) {
+         this.model = UU, this.decode = oU, this.fileInfo = yU, this.uniqueRootUrl = qU, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
+         const RU = new Set,
+           DU = (oU, yU) => {
+             const qU = UU.nodes[oU];
+             if (this.parents.has(qU)) throw new HU.n(`/nodes/${oU}: Invalid recursive node hierarchy`);
+             this.parents.set(qU, yU);
+             const VU = null === qU.mesh ? [] : UU.meshes[qU.mesh].primitives,
+               kU = VU.map((UU => {
+                 const oU = VU.length > 1;
+                 return {
+                   name: oU ? `${uU(qU)}_primitive${UU.index}` : uU(qU),
+                   node: qU,
+                   primitive: UU,
+                   part: oU,
+ ... (1 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L480-L499` → after: `L543-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L543-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L543-L553) · [Before (L480-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L480-L499)

```diff
-               }
-             }
-             yield {
-               data: tr,
-               width: rr,
-               height: Lr
-             }, sr = tr, Kr = rr, Cr = Lr
-           }
-         }(Lr, tr, pr, sr)) br(Sr.data, kr++, Sr.width, Sr.height);
-       return Cr
-     }
-     const Vr = {
-       premultiplyAlpha: "none",
-       colorSpaceConversion: "none"
-     };
- 
- ... (4 more removed lines; see GitHub link above)
+               }));
+             this.uses.set(qU, kU);
+             const MU = null !== qU.mesh && RU.has(qU.mesh);
+             RU.add(qU.mesh), this.own.set(qU, MU ? [] : kU);
+             for (const UU of qU.children) DU(UU, qU)
+           };
+         for (const VU of UU.rootNodes) DU(VU, null);
+         this.primitives = UU.nodes.flatMap((UU => {
+           var oU;
+           return null !== (oU = this.own.get(UU)) && void 0 !== oU ? oU : []
+         }))
```

#### 31. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L501-L522` → after: `L555-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L555-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L555-L563) · [Before (L501-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L501-L522)

```diff
-       return rr.length > 80 ? `${rr.slice(0,80)}...` : rr
-     }
-     async function Ur(rr) {
-       const Lr = await fetch(rr);
-       if (!Lr.ok) throw new Error(`${zr(rr)}: ${Lr.status} ${Lr.statusText}`);
-       return createImageBitmap(await Lr.blob(), Vr)
-     }
-     async function rL(rr) {
-       const Lr = await Ur(rr),
-         tr = new OffscreenCanvas(Lr.width, Lr.height),
-         pr = tr.getContext("2d", {
-           willReadFrequently: !0
-         });
-       if (!pr) throw new Error("No 2D context to decode an image");
-       pr.drawImage(Lr, 0, 0);
-       const {
- ... (6 more removed lines; see GitHub link above)
+       decodeGeometries() {
+         const UU = new Map;
+         return Promise.all(this.primitives.map((async oU => {
+           const {
+             primitive: yU
+           } = oU, qU = yU.draco;
+           let RU = qU ? UU.get(qU.bufferView.index) : Promise.resolve(IU(yU));
+           RU || (RU = zU(yU, this.decode).then((UU => jU(yU, UU))), UU.set(qU.bufferView.index, RU)), oU.geometry = await RU
+         })))
```

#### 32. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L524-L547` → after: `L565-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L565-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L565-L598) · [Before (L524-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L524-L547)

```diff
-     }
- 
-     function LL(rr, Lr) {
-       return (0, Xr.i)(rr, Lr.urls, (async () => {
-         const tr = await Promise.all(Lr.urls.map((async (rr, tr) => {
-             var pr, sr, Kr, Cr, br;
-             return null !== (Cr = null !== (sr = null === (Kr = Lr.pixels) || void 0 === Kr ? void 0 : Kr[tr]) && void 0 !== sr ? sr : null, br = Lr.layerWidth, pr = null !== Cr && void 0 !== Cr && Cr.byteLength && br && Cr.byteLength % (br * br * 4) === 0 ? {
-               pixels: Cr,
-               layerWidth: br,
-               layers: Cr.byteLength / (br * br * 4)
-             } : null) && void 0 !== pr ? pr : await async function(rr) {
-               const {
-                 pixels: Lr,
-                 width: tr
-               } = await rL(rr);
-               return {
- ... (8 more removed lines; see GitHub link above)
+       parentOf(UU) {
+         var oU;
+         return null !== (oU = this.parents.get(UU)) && void 0 !== oU ? oU : null
+       }
+       meshesUnder(UU) {
+         const oU = this.model.nodes.filter((UU => this.uses.has(UU)));
+         for (const qU of oU) {
+           const oU = this.uses.get(qU),
+             yU = oU.find((oU => oU.name === UU));
+           if (yU) return 1 === oU.length ? this.subtree(qU) : this.own.get(qU).includes(yU) ? [yU] : []
+         }
+         const yU = oU.find((oU => 1 !== this.uses.get(oU).length && uU(oU) === UU));
+         return yU ? this.subtree(yU) : null
+       }
+       subtree(UU) {
+         return [...this.own.get(UU), ...UU.children.flatMap((UU => this.subtree(this.model.nodes[UU])))]
+ ... (18 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L549-L550` → after: `L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L600) · [Before (L549-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L549-L550)

```diff
-             pixels: Kr,
-             layers: Cr
+             name: qU
```

#### 34. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L552-L555` → after: `L602-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L602-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L602-L649) · [Before (L552-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L552-L555)

```diff
-           return {
-             texture: Qr(rr, Kr, pr, pr, Cr, `atlas-${sr}-${zr(Lr.urls[0])}`),
-             layerWidth: pr,
-             layers: Cr
+           return `data:${UU}${qU}#image${yU}`
+         }(this.uniqueRootUrl, this.fileInfo, UU)
+       }
+       textureDesc(UU, oU) {
+         var yU;
+         let {
+           texture: qU,
+           transform: RU
+         } = UU;
+         const {
+           sampler: DU,
+           image: VU
+         } = this.model.textures[qU], {
+           bufferView: kU,
+           mimeType: MU,
+           name: ZU
+ ... (32 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L557-L594` → after: `L651-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L651-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L651-L652) · [Before (L557-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L557-L594)

```diff
-         }))
-       }))
-     }
-     const tL = new Map([
-         [0, "zero"],
-         [1, "one"],
-         [768, "src"],
-         [769, "one-minus-src"],
-         [770, "src-alpha"],
-         [771, "one-minus-src-alpha"],
-         [772, "dst-alpha"],
-         [773, "one-minus-dst-alpha"],
-         [774, "dst"],
-         [775, "one-minus-dst"],
-         [776, "src-alpha-saturated"]
-       ]),
- ... (22 more removed lines; see GitHub link above)
+         }
+       }
```

#### 36. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L596-L604` → after: `L654-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L654-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L654-L694) · [Before (L596-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L596-L604)

```diff
- 
-     function KL(rr) {
-       const Lr = pL.get(rr);
-       if (!Lr) return null;
-       const [tr, pr, sr] = Lr;
-       return {
-         srcFactor: tL.get(tr),
-         dstFactor: tL.get(pr),
-         operation: sr
+     async function Ro(UU, oU, yU, qU, RU, DU) {
+       let VU = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
+       const kU = function(UU, oU, yU) {
+           return "string" !== typeof oU ? {
+             url: "",
+             rootUrl: UU,
+             name: yU()
+           } : oU ? oU.startsWith("data:") ? {
+             url: oU,
+             rootUrl: UU,
+             name: ""
+           } : UU ? {
+             url: UU + oU,
+             rootUrl: UU,
+             name: oU
+           } : {
+ ... (25 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L607` → after: `L697-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L697-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L697-L699) · [Before (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L607)

```diff
-     let CL = null;
+     var Do = yU(40389),
+       Vo = yU(40242),
+       ko = yU(40810);
```

#### 38. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L610` → after: `L702-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L702-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L702-L707) · [Before (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L610)

```diff
-       CL = rr
+       if (null === UU || void 0 === UU || !UU.min || !UU.max) return null;
+       const [oU, yU, qU] = UU.min, [RU, DU, VU] = UU.max, {
+         BoundingInfo: kU,
+         cp: MU
+       } = (0, Do.c)();
+       return new kU(new MU(oU, yU, qU), new MU(RU, DU, VU))
```

#### 39. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L615-L621` → after: `L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L711) · [Before (L615-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L615-L621)

```diff
-       return kL.has(rr)
-     }
- 
-     function RL(rr, Lr, tr, pr) {
-       let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
-       var Kr;
-       SL(rr) || (null === (Kr = CL) || void 0 === Kr || Kr(Lr, tr, pr, sr))
+       (0, Vo.d)(UU) || (UU.geometry && UU.geometry.useBoundingInfoFromGeometry ? UU._updateBoundingInfo() : UU.refreshBoundingInfo(!0, !0))
```

#### 40. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L624-L657` → after: `L714-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L714-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L714-L715) · [Before (L624-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L624-L657)

```diff
-       constructor(rr) {
-         this.resources = rr, this.matrixKey = {
-           Ky: 0
-         }, this.attributesKey = {
-           Ky: 0
-         }, this.inputs = Object.create(null);
-         for (let Lr = 0; Lr < 4; Lr++) this.inputs[`world${Lr}`] = new BL(this.matrixKey, 16 * Lr, 64, 4)
-       }
-       release() {
-         this.resources.liveUploads.delete(this), this.resources.bufferDeleted(this.matrixKey), this.resources.bufferDeleted(this.attributesKey)
-       }
-       bind(rr, Lr) {
-         this.resources.liveUploads.add(this), this.resources.vertexBufferCreated(this.matrixKey, rr, !0), Lr && this.resources.vertexBufferCreated(this.attributesKey, Lr, !0)
-       }
-     }
-     class yL extends NL {
- ... (18 more removed lines; see GitHub link above)
+       constructor(UU, oU) {
+         this.kC = UU, this.decode = oU, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
```

#### 41. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L659-L660` → after: `L717-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L717-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L717-L719) · [Before (L659-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L659-L660)

```diff
-       attach(rr, Lr) {
-         this.matrices = rr, this.attributes = Lr, this.bind(rr, Lr), this.mirror(rr, rr.length, rr.length / 16)
+       viewBytes(UU) {
+         let oU = this.viewData.get(UU.index);
+         return oU || (oU = this.bufferData.then((() => UU.bytes)), this.viewData.set(UU.index, oU)), oU
```

#### 42. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L662-L663` → after: `L721-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L721-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L721-L723) · [Before (L662-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L662-L663)

```diff
-       rebind() {
-         this.bind(this.matrices, this.attributes)
+       viewBuffer(UU) {
+         let oU = this.viewBuffers.get(UU.index);
+         return oU || (oU = this.viewBytes(UU).then((UU => new((0, Do.c)().ZT)(this.kC.Ep(), UU, !1))), this.viewBuffers.set(UU.index, oU)), oU
```

#### 43. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L665-L666` → after: `L725-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L725-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L725-L735) · [Before (L665-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L665-L666)

```diff
-       ktr(rr) {
-         this.matrices && this.resources.vertexBufferUpdated(this.matrixKey, this.matrices, 0, rr ? 64 * rr : void 0)
+       vertexBuffer(UU, oU) {
+         const {
+           kind: yU,
+           data: qU
+         } = oU, RU = `${UU.index}:${yU}`;
+         let DU = this.vertexBuffers.get(RU);
+         if (!DU) {
+           const VU = UU.bufferView;
+           DU = VU ? this.viewBuffer(VU).then((UU => this.layoutVertexBuffer(UU, oU))) : Promise.resolve(qU).then((UU => new((0, Do.c)().VertexBuffer)(this.kC.Ep(), UU, yU, !1))), this.vertexBuffers.set(RU, DU)
+         }
+         return DU
```

#### 44. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L668-L847` → after: `L737-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L737-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L737-L744) · [Before (L668-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L668-L847)

```diff
-       Str() {
-         this.attributes && this.resources.vertexBufferUpdated(this.attributesKey, this.attributes)
-       }
-       matrixRows(rr, Lr) {
-         this.resources.vertexBufferFloatsUpdated(this.matrixKey, this.matrices, 16 * rr, 16 * Lr)
-       }
-       attributeRows(rr, Lr) {
-         this.resources.vertexBufferFloatsUpdated(this.attributesKey, this.attributes, rr * this.rowStride, Lr * this.rowStride)
-       }
-       release() {
-         super.release(), this.matrices = null, this.attributes = null, this.mirror(null, 512, 0)
-       }
-       mirror(rr, Lr, tr) {
-         const pr = this.mesh._thinInstanceDataStorage;
-         pr.matrixData = rr, pr.matrixBufferSize = Lr, pr.worldMatrices = null, pr.instancesCount = tr
-       }
- ... (164 more removed lines; see GitHub link above)
+       layoutVertexBuffer(UU, oU) {
+         let {
+           kind: yU,
+           offset: qU,
+           stride: RU,
+           components: DU,
+           glType: VU,
+           isNormalized: kU
```

#### 45. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L849-L864` → after: `L746-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L746-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L746-L752) · [Before (L849-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L849-L864)

```diff
-         sr = rr.createRenderPipeline({
-           label: `placeholder ${pr}`,
-           layout: rr.createPipelineLayout({
-             bindGroupLayouts: []
-           }),
-           vertex: {
-             module: Cr,
-             entryPoint: "v"
-           },
-           fragment: {
-             module: Cr,
-             entryPoint: "f",
-             targets: [{
-               format: null !== (Kr = Lr._colorFormat) && void 0 !== Kr ? Kr : "bgra8unorm",
-               writeMask: 0
-             }]
+         const MU = this.kC.Ep();
+         return new((0, Do.c)().VertexBuffer)(MU, UU, yU, !1, void 0, RU, void 0, qU, DU, VU, kU, !0, void 0, !0)
+       }
+       load(UU, oU, yU) {
+         const qU = (0, Vo.d)(yU),
+           RU = UU => {
+             qU || (yU._delayInfo = yU._delayInfo || [], -1 === yU._delayInfo.indexOf(UU) && yU._delayInfo.push(UU))
```

#### 46. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L866-L872` → after: `L754-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L754-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L754-L790) · [Before (L866-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L866-L872)

```diff
-           depthStencil: Lr._depthStencilFormat ? {
-             format: Lr._depthStencilFormat,
-             depthCompare: "always",
-             depthWriteEnabled: !1
-           } : void 0,
-           multisample: {
-             count: Lr._sampleCount
+           DU = oU.draco;
+         if (DU) {
+           for (const UU in DU.attributeIds) RU(UU);
+           let VU = this.dracoGeometry.get(DU.bufferView.index);
+           return VU || (VU = this.viewBytes(DU.bufferView).then((async () => {
+             let RU;
+             try {
+               RU = await zU(oU, this.decode)
+             } catch (MU) {
+               throw new HU.n(`${UU}: ${MU instanceof Error?MU.message:String(MU)}`)
+             }
+             const DU = jU(oU, RU);
+             if (qU) return DU;
+             const VU = Mo(oU.position),
+               kU = new((0, Do.c)().MirroredGeometry)(yU.name, this.kC);
+             VU && (kU._boundingInfo = VU, kU.useBoundingInfoFromGeometry = !0), DU.indexData && kU.setIndices(DU.indexData);
+ ... (21 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L874-L961` → after: `L792-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L792-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L792-L794) · [Before (L874-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L874-L961)

```diff
-         }), tr.pipelines.set(pr, sr)
-       }
-       return sr
-     }
- 
-     function YL(rr, Lr, tr) {
-       const pr = Lr.eye,
-         sr = Lr.viewMatrix;
-       rr[0] = pr[0] + sr[2] * tr, rr[1] = pr[1] + sr[6] * tr, rr[2] = pr[2] + sr[10] * tr
-     }
-     var FL = tr(40197),
-       iL = tr(54890),
-       nL = tr(39439),
-       DL = tr(38449),
-       TL = tr(41107);
-     const JL = Math.PI,
- ... (72 more removed lines; see GitHub link above)
+           MU.setVerticesBuffer(UU, kU.vertexCount)
+         })));
+         return (0, ko.d)(oU) && (yU.hasVertexAlpha = !0), Promise.all(VU).then((() => (MU.link(kU), MU)))
```

#### 48. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L964-L989` → after: `L797-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L797-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L797-L803) · [Before (L964-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L964-L989)

```diff
-     const VL = [128, 64],
-       zL = {
-         texture: "earthSkyLut",
-         sampler: "earthSkyLutSampler"
-       };
- 
-     function UL(rr, Lr, tr) {
-       let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
-         sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : !pr;
-       const Kr = rr => mL(rr, pr),
-         {
-           position: Cr,
-           exposure: br,
-           turbidity: kr,
-           rayleigh: Sr,
-           zenithOffset: Rr,
- ... (10 more removed lines; see GitHub link above)
+     var To, ho = yU(40183),
+       Po = yU(39972),
+       po = yU(40824),
+       mo = yU(40077),
+       Co = yU(40157),
+       wo = yU(2794),
+       Ko = yU(40120);
```

#### 49. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L992` → after: `L806-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L806-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L806-L809) · [Before (L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L992)

```diff
-       return `fn ${rr}(fromEye: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = ${Lr}.y;\n\tlet fogEnd = ${Lr}.z;\n\tlet fogDensity = ${Lr}.w;\n\tlet dist = length(fromEye);\n\tif (3.0 == ${Lr}.x) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if … [truncated]
+       UU.metadata = UU.metadata || {};
+       const yU = UU._internalMetadata = UU._internalMetadata || {},
+         qU = yU.yE = yU.yE || {};
+       (qU.pointers = qU.pointers || []).push(oU)
```

#### 50. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1024-L1053` → after: `L813-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L813-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L813-L815) · [Before (L1024-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L1024-L1053)

```diff
-       const tr = new Map;
-       let pr = 0;
-       const sr = [],
-         Kr = [],
-         Cr = [];
-       for (const Sr of Lr) {
-         var br, kr;
-         const Lr = null !== (br = Sr.type.trim().split(/\s+/).pop()) && void 0 !== br ? br : Sr.type,
-           Rr = tt.get(Lr);
-         if (!Rr) throw new Error(`Lite: no uniform layout for ${Sr.name}: ${Sr.type}`);
-         const Nr = null !== (kr = Sr.arraySize) && void 0 !== kr ? kr : 0,
-           yr = Nr ? 4 : Rr.align;
-         pr = Math.ceil(pr / yr) * yr;
-         const qr = Nr ? 4 * Math.ceil(Rr.floats / 4) : Rr.floats;
-         if (tr.set(Sr.name, {
-             offset: pr,
- ... (14 more removed lines; see GitHub link above)
+       if (oU && Object.keys(oU).length > 0) {
+         const yU = UU.metadata = UU.metadata || {};
+         (yU.yE = yU.yE || {}).extras = oU
```

#### 51. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1153-L1167` → after: `L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L820) · [Before (L1153-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L1153-L1167)

```diff
-       const tr = `${DL.k}.lit != 0u`,
-         pr = {
-           ...Lr,
-           luminance: `${rr}.exposure`,
-           turbidity: `${rr}.turbidity`,
-           rayleigh: `${rr}.rayleigh`,
-           yCameraOffset: `${rr}.zenithOffset.y`,
-           fogColour: `${rr}.fogColour`,
-           sunOpacity: `${rr}.sunOpacity`,
-           moonOpacity: `${rr}.moonOpacity`,
-           starOpacity: `${rr}.starOpacity`,
-           skyLightColour: `select(vec3f(1.0), ${rr}.skyLightColour, ${tr})`,
-           ambientLightColour: `select(vec3f(1.0), ${rr}.ambientLightColour, ${tr})`
-         };
-       return `BloxdSkyIn(${Bt.map((rr=>pr[rr])).join(", ")})`
+       oU.position = UU.translation ? Po.cp.FromArray(UU.translation) : Po.cp.Zero(), oU.rotationQuaternion = UU.rotation ? Po.Quaternion.FromArray(UU.rotation) : Po.Quaternion.Identity(), oU.AT = UU.scale ? Po.cp.FromArray(UU.scale) : Po.cp.One()
```

#### 52. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1169-L1178` → after: `L822-L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L822-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L822-L833) · [Before (L1169-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L1169-L1178)

```diff
- 
-     function Zt(rr, Lr, tr) {
-       const pr = function(rr, Lr) {
-           return {
-             position: `${rr}.position`,
-             exposure: `${rr}.luminance`,
-             turbidity: `${rr}.turbidity`,
-             rayleigh: `${rr}.rayleigh`,
-             zenithOffset: `vec3f(${Lr}.zenithOffset.x, ${rr}.yCameraOffset, ${Lr}.zenithOffset.z)`,
-             tint: `${rr}.tint`
+     class ro {
+       constructor(UU, oU) {
+         if (this.kC = UU, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, oU) {
+           const oU = UU.Ep(),
+             yU = UU.fW.add((() => {
+               this.dispose()
+             })),
+             qU = oU.Xp.add((() => {
+               for (const UU of [...this.geometries, ...this.meshes, ...this.textures]) UU._rebuild()
+             }));
+           this.release = () => {
+             UU.fW.remove(yU), oU.Xp.remove(qU)
```

#### 53. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1228-L1247` → after: `L836-L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L836-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L836-L847) · [Before (L1228-L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L1228-L1247)

```diff
-         const Lr = rr[1],
-           Sr = rr[2].trim();
-         if ("ifdef" === Lr || "ifndef" === Lr || "if" === Lr) {
-           const rr = Kr(),
-             pr = "if" === Lr ? ft(Sr, tr) : tr.has(Sr) === ("ifdef" === Lr);
-           sr.push({
-             active: rr && pr,
-             parentActive: rr,
-             taken: pr
-           })
-         } else if ("elif" === Lr || "else" === Lr) {
-           const rr = sr[sr.length - 1];
-           if (!rr) throw new Error(`#${Lr} without #if`);
-           const pr = !rr.taken && ("else" === Lr || ft(Sr, tr));
-           rr.active = rr.parentActive && pr, rr.taken = rr.taken || pr
-         } else if ("endif" === Lr) {
- ... (4 more removed lines; see GitHub link above)
+       }
+       getNodes() {
+         return [...this.meshes, ...this.transformNodes]
+       }
+       addAllToScene() {
+         if (this.release) {
+           this.release(), this.release = null;
+           for (const UU of this.meshes) this.kC.vVU(UU);
+           for (const UU of this.materials) this.kC.addMaterial(UU);
+           for (const UU of this.geometries) this.kC.addGeometry(UU);
+           for (const UU of this.transformNodes) this.kC.addTransformNode(UU);
+           for (const UU of this.textures) this.kC.addTexture(UU)
```

#### 54. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1250-L1404` → after: `L850-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L850-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L850-L856) · [Before (L1250-L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L1250-L1404)

```diff
-       if (sr.length) throw new Error("Unterminated #if");
-       return pr.join("\n")
-     }
- 
-     function lt(rr, Lr, tr) {
-       return rr.replace(Lr, (rr => {
-         const Lr = tr.get(rr);
-         return "string" === typeof Lr ? Lr : rr
-       }))
-     }
- 
-     function ft(rr, Lr) {
-       var tr;
-       const pr = null !== (tr = rr.match(/defined|\d+(\.\d+)?|\w+|&&|\|\||==|!=|>=|<=|[()!<>]/g)) && void 0 !== tr ? tr : [];
-       let sr = 0;
-       const Kr = () => pr[sr],
- ... (139 more removed lines; see GitHub link above)
+       dispose() {
+         var UU;
+         for (const oU of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
+           for (const UU of oU.slice()) UU.dispose();
+           oU.length = 0
+         }
+         null === (UU = this.release) || void 0 === UU || UU.call(this), this.release = null
```

#### 55. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1408-L1409` → after: `L860-L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L860-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L860-L872) · [Before (L1408-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L1408-L1409)

```diff
-       constructor() {
-         this.words = new Uint32Array(Np), this.parts = 0, this.refs = 0, this.floats = new Float32Array(this.words.buffer), this.rects = new Int32Array(16384), this.counts = new Uint32Array(16384), this.inverse = new Float64Array(16), this.view = new Float32Array(8), this.viewAt  … [truncated]
+       constructor(UU, oU, yU, qU, RU, DU, VU) {
+         this.asset = UU, this.kC = oU, this.tree = yU, this.geometryData = RU, this.materials = DU, this.lite = VU, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = qU ? yU : null
+       }
+       create(UU) {
+         if (this.lite) return UU();
+         const oU = this.kC;
+         oU._blockEntityCollection = !!this.container;
+         try {
+           const oU = UU();
+           return this.container && (oU._parentContainer = this.container), oU
+         } finally {
+           oU._blockEntityCollection = !1
+         }
```

#### 56. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1411-L1417` → after: `L874-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L874-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L874-L875) · [Before (L1411-L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L1411-L1417)

```diff
-       FN(rr, Lr) {
-         this.parts = 0, this.refs = 0, this.view = rr, this.viewAt = Lr;
-         const tr = rr[Lr + 1] * rr[Lr + 6] - rr[Lr + 2] * rr[Lr + 5],
-           pr = rr[Lr + 2] * rr[Lr + 4] - rr[Lr] * rr[Lr + 6],
-           sr = rr[Lr] * rr[Lr + 5] - rr[Lr + 1] * rr[Lr + 4],
-           Kr = Math.hypot(tr, pr, sr) || 1;
-         this.light[0] = tr / Kr, this.light[1] = pr / Kr, this.light[2] = sr / Kr
+       node(UU, oU) {
+         return this.create((() => this.lite ? oU ? (0, po.f)(this.lite, UU) : (0, po.o)(this.lite, UU) : oU ? new((0, Do.c)().Mesh)(UU, this.kC) : new((0, Do.c)().TransformNode)(UU, this.kC)))
```

#### 57. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1419-L1454` → after: `L877-L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L877-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L877-L889) · [Before (L1419-L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L1419-L1454)

```diff
-       add(rr, Lr) {
-         let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         if (this.parts >= bp || ! function(rr, Lr, tr) {
-             const pr = rr[Lr],
-               sr = rr[Lr + 1],
-               Kr = rr[Lr + 2],
-               Cr = rr[Lr + 3],
-               br = rr[Lr + 4],
-               kr = rr[Lr + 5],
-               Sr = rr[Lr + 6],
-               Rr = rr[Lr + 7],
-               Nr = rr[Lr + 8],
-               yr = rr[Lr + 9],
-               qr = rr[Lr + 10],
-               Br = rr[Lr + 11],
-               ar = rr[Lr + 12],
- ... (20 more removed lines; see GitHub link above)
+       async load() {
+         var UU;
+         this.asset.model.json.nodes && this.createRoot();
+         const oU = this.lite ? null : this.kC,
+           yU = null !== (UU = null === oU || void 0 === oU ? void 0 : oU.blockMaterialDirtyMechanism) && void 0 !== UU && UU;
+         let qU;
+         oU && (oU.blockMaterialDirtyMechanism = !0);
+         try {
+           qU = this.loadScene()
+         } finally {
+           null === oU || void 0 === oU || oU._forceBlockMaterialDirtyMechanism(yU)
+         }
+         await qU;
```

#### 58. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1456-L1474` → after: `L891-L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L891-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L891-L903) · [Before (L1456-L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L1456-L1474)

```diff
-           view: pr,
-           viewAt: sr
-         } = this, Kr = tr;
-         let Cr = 1 / 0,
-           br = 1 / 0,
-           kr = -1 / 0,
-           Sr = -1 / 0,
-           Rr = -1 / 0;
-         const [Nr, yr, qr] = this.light;
-         for (let jr = 0; jr < 8; jr++) {
-           const tr = 1 & jr ? rr.hi[0] : rr.lo[0],
-             Br = 2 & jr ? rr.hi[1] : rr.lo[1],
-             ar = 4 & jr ? rr.hi[2] : rr.lo[2],
-             er = tr * Lr[Kr] + Br * Lr[Kr + 4] + ar * Lr[Kr + 8] + Lr[Kr + 12],
-             Zr = tr * Lr[Kr + 1] + Br * Lr[Kr + 5] + ar * Lr[Kr + 9] + Lr[Kr + 13],
-             vr = tr * Lr[Kr + 2] + Br * Lr[Kr + 6] + ar * Lr[Kr + 10] + Lr[Kr + 14],
- ... (3 more removed lines; see GitHub link above)
+           root: RU,
+           tree: DU
+         } = this;
+         RU && (RU.KJ(!0), DU.meshes.push(RU), DU.rootNodes.push(RU));
+         for (const kU of this.asset.model.nodes) {
+           const UU = this.nodeObjects.get(kU.index);
+           UU && ["TransformNode", "LiteNode"].includes(UU.getClassName()) && DU.transformNodes.push(UU);
+           for (const oU of null !== (VU = this.nodePrimitives.get(kU.index)) && void 0 !== VU ? VU : []) {
+             var VU;
+             DU.meshes.push(oU);
+             const UU = oU.geometry;
+             UU && !DU.geometries.includes(UU) && DU.geometries.push(UU)
+           }
```

#### 59. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1490-L1491` → after: `L906-L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L906-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L906-L994) · [Before (L1490-L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L1490-L1491)

```diff
-       finish() {
-         const rr = Cp,
+       createRoot() {
+         const UU = this.node("__root__", !0);
+         this.root = UU, UU.KJ(!1), this.kC.useRightHandedSystem || so(XU, UU)
+       }
+       loadScene() {
+         const UU = [];
+         for (const oU of this.asset.model.rootNodes) UU.push(this.loadNode(this.asset.model.nodes[oU], (UU => {
+           UU.parent = this.root
+         })));
+         return UU.push(Promise.resolve()), Promise.all(UU).then((() => {}))
+       }
+       loadNode(UU, oU) {
+         const yU = `/nodes/${UU.index}`,
+           qU = [],
+           RU = RU => {
+             if (Fo(RU, yU), so(UU, RU), UU.hasCamera && !this.kC.useRightHandedSystem) {
+ ... (73 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1493-L1525` → after: `L996-L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L996-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L996-L1019) · [Before (L1493-L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L1493-L1525)

```diff
-             counts: Lr,
-             rects: tr,
-             words: pr
-           } = this;
-         Lr.fill(0);
-         let sr = 0,
-           Kr = 0;
-         for (; Kr < this.parts; Kr++) {
-           const pr = 4 * Kr,
-             Cr = (tr[pr + 2] - tr[pr] + 1) * (tr[pr + 3] - tr[pr + 1] + 1);
-           if (sr + Cr > 65536) break;
-           sr += Cr;
-           for (let sr = tr[pr + 1]; sr <= tr[pr + 3]; sr++)
-             for (let Kr = tr[pr]; Kr <= tr[pr + 2]; Kr++) Lr[sr * rr + Kr]++
-         }
-         let Cr = 0;
- ... (17 more removed lines; see GitHub link above)
+             style: qU,
+             unlit: RU
+           } = this.materials;
+         let DU;
+         const VU = this.create((() => {
+           const VU = (0, Ko.b)({
+             name: yU,
+             kC: this.kC,
+             sets: {
+               ...(0, ko.c)(this.asset, UU, qU, RU),
+               fillMode: oU
+             },
+             unrendered: !0
+           });
+           return DU = VU.model, VU.mirror
+         }));
+ ... (8 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1528-L1577` → after: `L1023-L1025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1023-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L1023-L1025) · [Before (L1528-L1577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L1528-L1577)

```diff
-         this.refs = sr
-       }
-     }
- 
-     function Zp(rr) {
-       return Math.min(127, Math.max(0, Math.floor((.5 * rr + .5) * Cp)))
-     }
- 
-     function vp(rr, Lr, tr, pr, sr) {
-       for (let Kr = 0; Kr < 4; Kr++)
-         for (let Cr = 0; Cr < 4; Cr++) sr[4 * Kr + Cr] = rr[Lr + 4 * Kr] * tr[pr + Cr] + rr[Lr + 4 * Kr + 1] * tr[pr + 4 + Cr] + rr[Lr + 4 * Kr + 2] * tr[pr + 8 + Cr] + rr[Lr + 4 * Kr + 3] * tr[pr + 12 + Cr]
-     }
- 
-     function wp(rr, Lr, tr, pr, sr) {
-       const Kr = rr[0] - Lr,
-         Cr = rr[1] - tr,
- ... (34 more removed lines; see GitHub link above)
+         return this.tree.materials.push(VU), {
+           material: VU,
+           promise: kU
```

#### 62. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1608-L1652` → after: `L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L1031) · [Before (L1608-L1652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L1608-L1652)

```diff
-       const rr = lp;
-       return `${gp(rr)}${cp(rr,!1,!1,!0)}struct BloxdSpVolumeBox {\n\tlo: vec3i,\n\tfirst: u32,\n\tsize: vec3u,\n}\nstruct BloxdSpVolumeWork {\n\tlight: vec3f,\n\tboxes: u32,\n\tbox: array<BloxdSpVolumeBox, ${jp.e}>,\n}\n@group(${rr.group}) @binding(${rr.work}) var<uniform> bloxd … [truncated]
-     }
-     const Hp = 2;
-     const Ep = "fn bloxdSpNormalCode(n: vec3f) -> f32 {\n\tlet a = abs(n);\n\tif (a.x >= a.y && a.x >= a.z) {\n\t\treturn select(1.0, 0.0, n.x > 0.0);\n\t}\n\tif (a.y >= a.z) {\n\t\treturn select(3.0, 2.0, n.y > 0.0);\n\t}\n\treturn select(5.0, 4.0, n.z > 0.0);\n}\n";
- 
-     function Yp(rr, Lr) {
-       let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
-       const pr = `var<private> bloxdSpShadowPosition: vec3f;\nfn bloxdSpShadowLight() -> vec4f {\n\t// Towards the sun or moon, as the CPU works it out (sunShadowLight)\n\tlet bloxdSpLight = -${Lr.shadowDirection};\n\treturn vec4f(bloxdSpLight, smoothstep(0.0, 0.1, bloxdSpLight.y … [truncated]
-         sr = "trace" === tr || "lit" === tr,
-         Kr = "maskEdge" === tr ? "bloxdSpMaskEdge()" : "textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0).r",
-         Cr = sr ? `\tlet bloxdSpOrigin = bloxdSpShadowPosition + bloxdSpShadowNormal * 0.25;\n\tlet bloxdSpMarch = bloxdSpShadowMarch(bloxdSpOrigin, bloxdSpLight.xyz, ${Lr.renderOffset}, 64, true);\n\tvar bloxdSpLit = bloxdSpMarch.w;\n\tif (bloxdSpLit < 0.0) {\n\t\t// Out of step … [truncated]
-         br = rr.sunShadow ? `var<private> bloxdSpShadowNormal: vec3f;\nvar<private> bloxdSpShadowEmissive: bool;\nvar<private> bloxdSpShadowFirstPerson: bool;\n${sr?function(){const[rr,Lr,tr]=jp.q;return`fn bloxdSpRayFresh(o: vec3f, d: vec3f, offset: vec3i) -> bool {\n\tif (bloxd … [truncated]
-         kr = rr.airShadow ? `fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\tlet bloxdSpAt = mix(${Lr.eyePosition}, bloxdSpShadowPosition, clamp(bloxdSpT, 0.0, 1.0));\n\treturn bloxdSpLight.w * bloxdSpVolumeAt(bloxdSpAt, ${Lr.renderOffset} … [truncated]
-       return `${pr}${br}${kr}`
-     }
- ... (29 more removed lines; see GitHub link above)
+       ho.e.dracoDecodes = sU.decodes, ho.e.dracoWorkersStarted = sU.workersStarted, ho.e.dracoMostWorkers = sU.mostWorkers
```

#### 63. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1654-L1675` → after: `L1033-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1033-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L1033-L1044) · [Before (L1654-L1675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L1654-L1675)

```diff
-     const Ap = {
-       group: DL.f,
-       ...DL.w
-     };
- 
-     function dp(rr, Lr) {
-       let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
-       if (!op(rr)) return "";
-       if (Lr) {
-         const Lr = Ap,
-           sr = "trace" === tr || "lit" === tr;
-         let Kr = "";
-         rr.sunShadow && (Kr = sr ? `${cp(Lr,!0,"lit"===tr)}${pr=Lr,`@group(${pr.group}) @binding(${pr.entities}) var<storage, read> bloxdSpShadowEntities: array<u32>;\n@group(${pr.group}) @binding(${pr.entityGrids}) var<storage, read> bloxdSpShadowEntityGrids: array<u32>;\nfn blo … [truncated]
-           const pr = `@group(${rr}) @binding(${Lr}) var bloxdSpShadowMask: texture_2d<f32>;\nvar<private> bloxdSpShadowPixel: vec2i;\n`;
-           return tr ? `${pr}var<private> bloxdSpShadowZ: f32;\nvar<private> bloxdSpShadowDz: vec2f;\n${Ep}fn bloxdSpMaskEdge() -> f32 {\n\tlet code = bloxdSpNormalCode(bloxdSpShadowNormal);\n\tlet tolerance = abs(bloxdSpShadowDz.x) + abs(bloxdSpShadowDz.y) + 1e-7;\n\tlet m = text … [truncated]
-         }(Lr.group, DL.A, "maskEdge" === tr));
- ... (6 more removed lines; see GitHub link above)
+     async function Jo(UU, oU, yU, RU, DU) {
+       try {
+         return await async function(UU, oU, yU, RU, DU, VU) {
+           var kU;
+           let MU;
+           const ZU = null === (kU = (0, wo.g)()) || void 0 === kU ? void 0 : kU.bT,
+             nU = null !== ZU && void 0 !== ZU && ZU.wm && oU === ZU.iW() ? ZU : null,
+             TU = DU && !nU;
+           return await Ro(UU, oU, yU, RU, qU.c, (UU => (MU = new ro(oU, TU), new ao(UU, oU, MU, TU, new no(oU, RU), VU, nU).load())), !DU), MU
+         }(UU, oU, yU, YU, RU, DU)
+       } finally {
+         Oo()
```

#### 64. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1701-L1703` → after: `L1047-L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1047-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L1047-L1052) · [Before (L1701-L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L1701-L1703)

```diff
- 
-     function Qp(rr) {
-       return void 0 !== rr.uv
+     async function Go(UU, oU, yU, RU) {
+       try {
+         return await Ro(UU, oU, yU, YU, qU.c, (UU => RU(UU, new no(oU, YU))))
+       } finally {
+         Oo()
+       }
```

#### 65. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1705-L1740` → after: `L1054-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1054-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L1054-L1075) · [Before (L1705-L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L1705-L1740)

```diff
- 
-     function Vp(rr) {
-       let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
-       const tr = function(rr) {
-         if (!rr) return "fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn vec2u(1u);\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\treturn vec4f(1.0);\n}\n";
-         if (Qp(rr)) return function(rr) {
-           const {
-             texture: Lr,
-             cells: tr,
-             layers: pr
-           } = rr, sr = `textureDimensions(${Lr}, bloxdSpLevel)`, Kr = tr ? `max(vec2u(vec2f(${sr}) / ${tr}), vec2u(1u))` : sr, Cr = tr ? `fn bloxdSpOwnTexel(bloxdSpCellIndex: f32, bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${Kr};\n\tlet bloxdSpIndex = u3 … [truncated]
-           let br;
-           if (tr)
-             if (1 === pr.length) br = `\treturn bloxdSpOwnTexel(${pr[0]}, bloxdSpUv, bloxdSpLevel);\n`;
-             else {
-               const rr = pr.length - 1;
- ... (20 more removed lines; see GitHub link above)
+     To = kU, wU || (wU = {
+       scriptUrl: new URL(To.scriptUrl, location.href).href,
+       wasmBinaryUrl: new URL(To.wasmBinaryUrl, location.href).href
+     })
+   },
+   38577: UU => {
+     UU.exports = function(UU, oU, yU, qU) {
+       var RU = self || window;
+       try {
+         try {
+           var DU;
+           try {
+             DU = new RU.Blob([UU])
+           } catch (ZU) {
+             (DU = new(RU.BlobBuilder || RU.WebKitBlobBuilder || RU.MozBlobBuilder || RU.MSBlobBuilder)).append(UU), DU = DU.getBlob()
+           }
+ ... (6 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1742-L1777` → after: `L1077-L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1077-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L1077-L1079) · [Before (L1742-L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L1742-L1777)

```diff
-         u) {
-         \
-         n$ {
-           sr(Cr, "\t\t")
-         }\
-         t
-       }\
-       n`;return`
-       fn bloxdSpTurn(bloxdSpUv: vec2f) - > vec2f {
-         \
-         n\ tlet bloxdSpR = $ {
-           tr
-         };\
-         n\ tlet bloxdSpSwap = bloxdSpR == 1 u || bloxdSpR == 3 u;\
-         n\ tlet bloxdSpA = select(bloxdSpUv.x, bloxdSpUv.y, bloxdSpSwap);\
-         n\ tlet bloxdSpB = select(bloxdSpUv.y, bloxdSpUv.x, bloxdSpSwap);\
- ... (20 more removed lines; see GitHub link above)
+       } catch (ZU) {
+         if (!qU) throw Error("Inline worker is not supported");
+         return new RU[oU](qU, yU)
```

#### 67. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3075-L3546` → after: `L1083-L1084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1083-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L1083-L1084) · [Before (L3075-L3546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L3075-L3546)

```diff
-   oC = new WeakMap,
-   OC = new Float64Array(16);
- 
- function AC(rr, Lr, tr) {
-   var pr;
-   const sr = tr.worldMatrix;
-   rr.updateFloat3("viewFrom", sr[12], sr[13], sr[14]), rr.updateFloatsFrom("zenithOffset", Lr.cameraOffset, 0, 3), rr.updateFloatsFrom("up", Lr.up, 0, 3), Lr.luminance > 0 && oC.set(Lr, Lr.luminance);
-   const Kr = null !== (pr = oC.get(Lr)) && void 0 !== pr ? pr : 0;
-   var Cr;
-   rr.updateFloat("exposure", Kr), rr.updateFloat("exposureScale", Kr > 0 ? (Cr = Kr, Math.log2(2 / Math.pow(Cr, 4))) : 0), rr.updateFloat("turbidity", Lr.turbidity), rr.updateFloat("rayleigh", Lr.rayleigh), rr.updateFloat("mieStrength", Lr.mieCoefficient), rr.updateFloat("mieFocu … [truncated]
-   const br = Lr.sunPosition;
-   if (DC.set(br[0], br[1], br[2]), !Lr.useSunPosition) {
-     const rr = Math.PI * (Lr.inclination - .5),
-       tr = 2 * Math.PI * (Lr.azimuth - .5);
-     DC.set(Lr.distance * Math.cos(tr) * Math.cos(rr), Lr.distance * Math.sin(-rr), Lr.distance * Math.sin(tr) * Math.cos(rr)), nC.Quaternion.FromUnitVectorsToRef(nC.ra.UpReadOnly, TC.set(Lr.up[0], Lr.up[1], Lr.up[2]), JC), DC.rotateByQuaternionToRef(JC, DC)
-   }
- ... (456 more removed lines; see GitHub link above)
+   55966: (UU, oU, yU) => {
+     UU.exports = yU.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
```

#### 68. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3548-L10272` → after: `L1086-L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1086-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/261.js#L1086-L1087) · [Before (L3548-L10272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/261.js#L3548-L10272)

```diff
-   gb = new WeakMap;
- 
- function cb(rr) {
-   let Lr = gb.get(rr);
-   if (!Lr) {
-     const tr = DL.p,
-       pr = GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST,
-       sr = rr.createTexture({
-         label: "shader-pack-noise",
-         size: [tr, tr],
-         format: "rgba8unorm",
-         usage: pr
-       });
-     rr.queue.writeTexture({
-       texture: sr
-     }, (0, DL.J)(), {
- ... (6709 more removed lines; see GitHub link above)
+   55961: (UU, oU, yU) => {
+     UU.exports = yU.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/262.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/262.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e)

#### 1. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L4-L16` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/262.js#L4-L6) · [Before (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/262.js#L4-L16)

```diff
-   38487: (rr, Lr, tr) => {
-     function pr(rr) {
-       return "fetch" === rr || "timeout" === rr || "integrity" === rr ? "download" : "browser"
-     }
-     tr.d(Lr, {
-       e: () => sr,
-       i: () => kr,
-       k: () => Rr,
-       o: () => br,
-       r: () => Cr,
-       t: () => Sr,
-       u: () => pr,
-       v: () => Kr
+   55975: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       default: () => DU
```

#### 2. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L18-L79` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/262.js#L8-L9) · [Before (L18-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/262.js#L18-L79)

```diff
-     const sr = "https://discord.gg/playbloxd";
- 
-     function Kr(rr, Lr) {
-       return "download" === rr ? {
-         icon: "wifi",
-         title: "wasmScreens:downloadFailedTitle",
-         help: "wasmScreens:downloadFailedHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
-       } : "memory" === rr || "noContext" === rr || "graphicsLost" === rr ? {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${rr}Title`,
-         help: `wasmUnsupported:${rr}Help${Lr?"App":""}`,
-         helpValues: {},
- ... (46 more removed lines; see GitHub link above)
+     var qU = yU(38577),
+       RU = yU.n(qU);
```

#### 3. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L82-L90` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/262.js#L12) · [Before (L82-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/262.js#L82-L90)

```diff
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:turnstilePageTitle",
-         help: "wasmScreens:turnstilePageHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:ok",
-         cancel: null
-       }
+       return RU()('/*! For license information please see rnibpp.procGen.worker.1084d772.worker.js.LICENSE.txt */\n(()=>{var UU={62:UU=>{const oU="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,yU=()=>oU.now(),qU=UU=>UU===1/0||(UU= … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L92-L103` → after: `L14-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L14-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/262.js#L14-L35) · [Before (L92-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/262.js#L92-L103)

```diff
- 
-     function Rr(rr, Lr, tr) {
-       return {
-         icon: "wifi",
-         title: "wasmScreens:disconnectedTitle",
-         help: tr ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
-         helpValues: {
-           reason: rr.reason
-         },
-         discordLink: null === rr.name,
-         confirm: Lr ? "general:reconnect" : rr.requiresRefresh ? "general:reload" : "general:ok",
-         cancel: null
+   },
+   38577: UU => {
+     UU.exports = function(UU, oU, yU, qU) {
+       var RU = self || window;
+       try {
+         try {
+           var DU;
+           try {
+             DU = new RU.Blob([UU])
+           } catch (ZU) {
+             (DU = new(RU.BlobBuilder || RU.WebKitBlobBuilder || RU.MozBlobBuilder || RU.MSBlobBuilder)).append(UU), DU = DU.getBlob()
+           }
+           var VU = RU.URL || RU.webkitURL,
+             kU = VU.createObjectURL(DU),
+             MU = new RU[oU](kU, yU);
+           return VU.revokeObjectURL(kU), MU
+ ... (6 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/263.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/263.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2)

#### 1. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/263.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/263.js#L4)

```diff
-   38501: (rr, Lr, tr) => {
+   55984: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/263.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/263.js#L6)

```diff
-       CreateCustomLobby: () => Yr
+       default: () => DU
```

#### 3. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L8-L34` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/263.js#L8-L9) · [Before (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/263.js#L8-L34)

```diff
-     tr(38504);
-     var pr = tr(5780),
-       sr = tr(72),
-       Kr = tr(1920),
-       Cr = tr(1218),
-       br = tr.n(Cr),
-       kr = tr(4672),
-       Sr = tr(1244),
-       Rr = tr(1330),
-       Nr = tr(5741),
-       yr = tr(1678),
-       qr = tr(38510),
-       Br = tr(1317),
-       ar = tr(1534),
-       er = tr(1735),
-       Zr = tr(26),
- ... (11 more removed lines; see GitHub link above)
+     var qU = yU(38577),
+       RU = yU.n(qU);
```

#### 4. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L36-L503` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/263.js#L11-L12) · [Before (L36-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/263.js#L36-L503)

```diff
-     function Yr(rr) {
-       var Lr, tr, Cr, Yr;
-       let {
-         gameNameWithVariation: Fr,
-         close: ir,
-         initialDefaultGamemode: nr
-       } = rr;
-       const {
-         t: Dr
-       } = (0, Br.z)(), Tr = (0, er.useNavigatePreserveSearch)(), [Jr, Wr] = (0, sr.useState)("Enter"), [Pr, or] = (0, sr.useState)(""), Or = sr.useRef(null), Ar = null === (Lr = jr.b[Fr]) || void 0 === Lr ? void 0 : Lr.showWorldsInsteadOfCustomLobbies, dr = Ar ? 1 : null === (tr  … [truncated]
-       nr || (nr = "classic_creative" === Fr || "classic_creativeFlat" === Fr ? "creative" : "classic" === Fr ? "peaceful" : "survival");
-       const Mr = {
-         baseOptions: {
-           gameNameWithVariation: Ar ? "classic" : Fr,
-           name: "",
-           visibility: "unlisted"
- ... (452 more removed lines; see GitHub link above)
+     function DU() {
+       return RU()('(()=>{var UU={12:(UU,oU,yU)=>{UU.exports=yU.p+"static/media/bloxd_wasm_bg.3267ee614e06ae0f5025.wasm"},16:(UU,oU,yU)=>{UU.exports=yU.p+"static/media/bloxd_wasm_textures_bg.906ea12cde56c6a40882.wasm"},8:(UU,oU,yU)=>{UU.exports=yU.p+"static/media/zstdDecodeWorker. … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L506-L592` → after: `L15-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L15-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/263.js#L15-L24) · [Before (L506-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/263.js#L506-L592)

```diff
-   38510: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => Rr,
-       g: () => yr
-     });
-     var pr = tr(72),
-       sr = tr(1583),
-       Kr = tr(1317),
-       Cr = tr(1548),
-       br = tr(5076),
-       kr = tr(6185),
-       Sr = tr(1423);
- 
-     function Rr(rr) {
-       let {
-         loading: Lr,
- ... (71 more removed lines; see GitHub link above)
+   38577: UU => {
+     UU.exports = function(UU, oU, yU, qU) {
+       var RU = self || window;
+       try {
+         try {
+           var DU;
+           try {
+             DU = new RU.Blob([UU])
+           } catch (ZU) {
+             (DU = new(RU.BlobBuilder || RU.WebKitBlobBuilder || RU.MozBlobBuilder || RU.MSBlobBuilder)).append(UU), DU = DU.getBlob()
```

#### 6. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L594-L702` → after: `L26-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L26-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/263.js#L26-L36) · [Before (L594-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/263.js#L594-L702)

```diff
-         })]
-       })
-     }
- 
-     function yr(rr) {
-       let {
-         ownedSchematics: Lr,
-         currentWorldSchematicId: tr,
-         onClose: pr
-       } = rr;
-       sr.NotificationProvider.showCustomPopup({
-         body: rr => (0, Sr.jsx)(Nr, {
-           ownedSchematics: Lr,
-           currentWorldSchematicId: tr,
-           onClose: rr
-         }),
- ... (93 more removed lines; see GitHub link above)
+           var VU = RU.URL || RU.webkitURL,
+             kU = VU.createObjectURL(DU),
+             MU = new RU[oU](kU, yU);
+           return VU.revokeObjectURL(kU), MU
+         } catch (ZU) {
+           return new RU[oU]("data:application/javascript,".concat(encodeURIComponent(UU)), yU)
+         }
+       } catch (ZU) {
+         if (!qU) throw Error("Inline worker is not supported");
+         return new RU[oU](qU, yU)
+       }
```

#### 7. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L704-L705` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/263.js#L38) · [Before (L704-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/263.js#L704-L705)

```diff
-   },
-   38504: () => {}
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/264.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/264.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6)

#### 1. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L4` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/264.js#L4-L13) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/264.js#L4)

```diff
-   38510: (rr, Lr, tr) => {
+   38678: (UU, oU, yU) => {
+     function qU(UU, oU, yU) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(UU, oU).getContext("2d", yU);
+       const qU = document.createElement("canvas");
+       return qU.width = UU, qU.height = oU, qU.getContext("2d", yU)
+     }
+ 
+     function RU(UU, oU) {
+       return UU.getContext("2d", oU)
+     }
```

#### 2. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L6-L7` → after: `L15-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L15-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/264.js#L15-L21) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/264.js#L6-L7)

```diff
-       c: () => Rr,
-       g: () => yr
+       d: () => RU,
+       f: () => qU
+     })
+   },
+   38932: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => kU
```

#### 3. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L9-L15` → after: `L23-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L23-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/264.js#L23-L183) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/264.js#L9-L15)

```diff
-     var pr = tr(72),
-       sr = tr(1583),
-       Kr = tr(1317),
-       Cr = tr(1548),
-       br = tr(5076),
-       kr = tr(6185),
-       Sr = tr(1423);
+     const qU = 1 << 20,
+       RU = 1 << 21,
+       DU = 1024,
+       VU = 2048;
+ 
+     function kU(UU, oU, yU) {
+       const kU = UU + qU,
+         MU = oU + DU,
+         ZU = yU + qU;
+       return kU < 0 || kU >= RU || ZU < 0 || ZU >= RU || MU < 0 || MU >= VU ? -1 : (kU * RU + ZU) * VU + MU
+     }
+   },
+   38924: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => qU,
+       g: () => VU,
+ ... (145 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18-L51` → after: `L186-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L186-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/264.js#L186-L213) · [Before (L18-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/264.js#L18-L51)

```diff
-       let {
-         loading: Lr,
-         schematics: tr,
-         onSchematicPicked: pr,
-         selectedSchematicIdList: sr = [],
-         disableAutoExport: kr
-       } = rr;
-       const {
-         t: Rr
-       } = (0, Kr.z)();
-       return (0, Sr.jsxs)("div", {
-         className: "SchematicList",
-         children: [Lr && (0, Sr.jsx)(Cr.e, {}), !Lr && 0 === tr.length && (0, Sr.jsx)("div", {
-           className: "NoSchematicsText",
-           children: Rr("worldBuilder:noSavedSchematic")
-         }), !Lr && tr.map((rr => (0, Sr.jsx)(br.d, {
- ... (18 more removed lines; see GitHub link above)
+       if (0 === UU) return kU;
+       const oU = new DU.c(qU.$b);
+       for (let yU = 0; yU < qU.$b; yU++) oU[yU] = UU >>> 8 * yU & 255;
+       return oU
+     }
+     class ZU {
+       constructor(UU, oU) {
+         this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new VU(oU, {
+           ptr: () => UU.Kh(),
+           capacity: () => UU.OkU(),
+           reserve: oU => UU.WkU(oU)
+         }), this.net = new VU(oU, {
+           ptr: () => UU.zkU(),
+           capacity: () => UU.NkU(),
+           reserve: oU => UU.ckU(oU)
+         }), this.worker = new VU(oU, {
+ ... (12 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L55-L59` → after: `L269-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L269-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/264.js#L269-L284) · [Before (L55-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/264.js#L55-L59)

```diff
-       let {
-         ownedSchematics: Lr,
-         currentWorldSchematicId: tr,
-         onClose: sr
-       } = rr;
+       return HU.has(UU.site) ? UU.error instanceof WebAssembly.RuntimeError || (0, RU.j)(UU.error) : !tU.has(UU.site) && UU.error instanceof Error
+     }
+     const LU = "events",
+       IU = [],
+       BU = "debugLog",
+       jU = "terrainTextures",
+       SU = "sunShadowTextures",
+       dU = "joinWarm",
+       uU = {
+         Home: 0,
+         Play: 1,
+         Joined: 2
+       },
+       XU = new TextDecoder;
+ 
+     function EU(UU, oU) {
```

#### 6. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L61-L80` → after: `L286-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L286-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/264.js#L286-L717) · [Before (L61-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/264.js#L61-L80)

```diff
-         t: Cr
-       } = (0, Kr.z)(), [br, Nr] = (0, pr.useState)(null);
-       return (0, Sr.jsxs)("div", {
-         className: "SchematicListWindow",
-         children: [null === br && (0, Sr.jsxs)(Sr.Fragment, {
-           children: [(0, Sr.jsx)("h1", {
-             className: "SchematicPopupTitle",
-             children: Cr("worldBuilder:schematicList")
-           }), (0, Sr.jsx)("h2", {
-             className: "SchematicPopupSubtitle",
-             children: Cr("worldBuilder:clickSchematicForOptions")
-           }), (0, Sr.jsx)("div", {
-             className: "SchematicPopupSchematicListContainer",
-             children: (0, Sr.jsx)(Rr, {
-               loading: !1,
-               schematics: Lr,
- ... (4 more removed lines; see GitHub link above)
+         site: yU,
+         error: RU,
+         header: DU
+       } = UU, VU = DU ? (0, qU.je)(DU.lastError) : "noFrame", kU = `CORE-${yU===wU?VU:yU}`, MU = null === RU || void 0 === RU ? "" : ` ${(0,TU.j)(RU)}`, ZU = {
+         site: yU,
+         wasmBuild: oU.wasm,
+         clientVersion: oU.client
+       };
+       return DU && (ZU.status = String(DU.status), ZU.lastError = VU, ZU.lastErrorCode = String(DU.lastError), ZU.lastErrorDetail = String(DU.lastErrorDetail), ZU.errorCount = String(DU.errorCount), ZU.frameIndex = String(DU.frameIndex), ZU.tickIndex = String(DU.tickIndex)), {
+         code: kU,
+         message: `core ${yU}, last error ${VU};${MU}`,
+         details: ZU
+       }
+     }
+     class WU {
+       constructor(UU, oU, yU) {
+ ... (416 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L92-L93` → after: `L720-L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L720-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/264.js#L720-L831) · [Before (L92-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/264.js#L92-L93)

```diff
-         })]
-       })
+           nU = UU + (0, qU.we)(MU)
+         }
+         return DU
+       }
+       takeSends(UU) {
+         this.atSendsStop = !0;
+         try {
+           UU()
+         } catch (oU) {
+           this.crashOn(AU, oU)
+         } finally {
+           this.atSendsStop = !1
+         }
+         return !this.stopped
+       }
+       forEachNetOut(UU) {
+ ... (96 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L97-L111` → after: `L843-L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L843-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/264.js#L843-L857) · [Before (L97-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/264.js#L97-L111)

```diff
-       let {
-         ownedSchematics: Lr,
-         currentWorldSchematicId: tr,
-         onClose: pr
-       } = rr;
-       sr.NotificationProvider.showCustomPopup({
-         body: rr => (0, Sr.jsx)(Nr, {
-           ownedSchematics: Lr,
-           currentWorldSchematicId: tr,
-           onClose: rr
-         }),
-         middleScreenPopupClassName: "SchematicPopup",
-         onClose: pr,
-         unlockPointerKey: "schematicListPopup"
-       })
+       RU = {
+         scanned: !1
+       };
+       try {
+         return UU()
+       } finally {
+         RU = null
+       }
+     }
+ 
+     function VU() {
+       const UU = RU;
+       if (null === UU) return (0, qU.h)();
+       const oU = (0, qU.h)(!UU.scanned);
+       return UU.scanned = !0, oU
```

#### 9. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L114-L116` → after: `L860-L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L860-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/264.js#L860-L862) · [Before (L114-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/264.js#L114-L116)

```diff
-   54792: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       runClientGameMessage: () => Yr
+   39036: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => qU
```

#### 10. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L118-L131` → after: `L864-L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L864-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/264.js#L864-L873) · [Before (L118-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/264.js#L118-L131)

```diff
-     var pr = tr(2669),
-       sr = tr(2704),
-       Kr = tr(1516),
-       Cr = tr(38510),
-       br = tr(6224),
-       kr = tr(1218),
-       Sr = tr.n(kr),
-       Rr = tr(72),
-       Nr = tr(1583),
-       yr = tr(1678),
-       qr = tr(388),
-       Br = tr(1317),
-       ar = tr(1554),
-       er = tr(1423);
+     const qU = {
+       webgpu: "rust_webgpu",
+       webgl: "rust_webgl2",
+       webgl1: "rust_webgl1"
+     }
+   },
+   38774: (UU, oU, yU) => {
+     function qU() {
+       return yU(38778)
+     }
```

#### 11. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L133-L194` → after: `L875-L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L875-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/264.js#L875-L876) · [Before (L133-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/264.js#L133-L194)

```diff
-     function Zr(rr) {
-       let {
-         onFilePicked: Lr
-       } = rr;
-       const {
-         t: tr
-       } = (0, Br.z)(), [pr, sr] = (0, Rr.useState)(null), {
-         getRootProps: Kr,
-         getInputProps: Cr,
-         isDragActive: kr
-       } = (0, br.e)({
-         onDrop: rr => {
-           rr.length > 0 && sr(rr[0])
-         },
-         useFsAccessApi: !1
-       }), Nr = pr && pr.size > 1024 * qr.zd;
- ... (46 more removed lines; see GitHub link above)
+     function RU() {
+       return yU(38785)
```

#### 12. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L198-L238` → after: `L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/264.js#L880) · [Before (L198-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/264.js#L198-L238)

```diff
-       let {
-         ownedSchematics: Lr,
-         onClose: tr,
-         onChosenPreset: pr,
-         onChosenFile: sr
-       } = rr;
-       const {
-         t: Kr
-       } = (0, Br.z)();
-       return (0, er.jsxs)(er.Fragment, {
-         children: [(0, er.jsx)("h1", {
-           className: "SchematicPopupTitle",
-           children: Kr("worldBuilder:loadSchematic")
-         }), (0, er.jsx)("h2", {
-           className: "SchematicPopupSubtitle",
-           children: Kr("worldBuilder:chooseOneOfYourSchematics")
- ... (25 more removed lines; see GitHub link above)
+       return ["pl", "ru", "tr", "uk", "vi"].includes(UU)
```

#### 13. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L240-L243` → after: `L882-L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L882-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/264.js#L882-L897) · [Before (L240-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/264.js#L240-L243)

```diff
-     var wr = tr(6185),
-       xr = tr(1920),
-       jr = tr(5429),
-       gr = tr(1362);
+     yU.d(oU, {
+       d: () => DU,
+       e: () => qU,
+       h: () => RU
+     })
+   },
+   38603: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => kU,
+       c: () => ZU,
+       f: () => VU,
+       j: () => TU
+     });
+     var qU = yU(38591),
+       RU = yU(15);
+     const DU = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
```

#### 14. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L247-L305` → after: `L907-L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L907-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/264.js#L907-L912) · [Before (L247-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/264.js#L247-L305)

```diff
-       let {
-         ownedSchematics: tr,
-         onClose: pr,
-         onChosenEdit: sr,
-         onChosenNew: Kr,
-         onChosenDownload: br
-       } = rr;
-       const {
-         t: kr
-       } = (0, Br.z)(), [Sr, Nr] = (0, Rr.useState)("choose"), [qr, ar] = (0, Rr.useState)(null), [Zr, vr] = (0, Rr.useState)(null);
-       return (0, er.jsxs)(er.Fragment, {
-         children: [(0, er.jsx)("h1", {
-           className: "SchematicPopupTitle",
-           children: kr("worldBuilder:saveSchematic")
-         }), "choose" === Sr && (0, er.jsxs)(er.Fragment, {
-           children: [(0, er.jsx)("h2", {
- ... (43 more removed lines; see GitHub link above)
+       const VU = UU instanceof Error ? UU.name : "thrown",
+         kU = (UU instanceof Error && null !== (RU = UU.stack) && void 0 !== RU ? RU : "").split("\n").filter((UU => DU.test(UU))).slice(0, 8).map((UU => UU.trim())),
+         MU = null === oU ? "wasm memory unknown" : `wasm memory ${Math.round(oU/2**20)} MB`,
+         ZU = null === yU.panic ? "" : `, panic: ${(0,qU.i)(yU.panic)}`,
+         nU = `${VU}: ${UU instanceof Error?UU.message:String(UU)}`;
+       return `${(0,qU.o)(yU.kind,yU.refusedBytes)} ${nU} (${MU})${ZU}${kU.length>0?` | ${kU.join(" < ")}`:""}`
```

#### 15. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L309-L322` → after: `L917-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L917-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/264.js#L917-L921) · [Before (L309-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/264.js#L309-L322)

```diff
-       let {
-         type: Lr,
-         prepopName: tr,
-         ownedSchematics: pr,
-         onSubmit: sr,
-         onBack: Kr
-       } = rr;
-       const {
-         t: Cr
-       } = (0, Br.z)(), [br, kr] = (0, Rr.useState)(""), [Nr, qr] = (0, Rr.useState)(""), [ar, Zr] = (0, Rr.useState)(null), [vr, wr] = (0, Rr.useState)(!0), cr = rr => {
-         var sr;
-         rr = null !== (sr = rr) && void 0 !== sr ? sr : br;
-         const Kr = (0, gr.ub)(rr, "new" === Lr || "existing" === Lr && rr !== tr);
-         return Kr ? (Zr(Cr(Kr.translationKey, Kr.params)), !1) : "new" === Lr && pr.find((Lr => Lr.name === rr)) ? (Zr(Cr("worldBuilder:schematicAlreadyExists")), !1) : (Zr(null), !0)
+       var oU;
+       let yU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
+       if (!(UU instanceof Error) || !MU.test(UU.message)) return {};
+       if (!("detached" in yU)) return {
+         arrayBufferDetached: "absent"
```

#### 16. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L324-L389` → after: `L923-L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L923-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/264.js#L923-L940) · [Before (L324-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/264.js#L324-L389)

```diff
-       return (0, er.jsxs)("div", {
-         className: "SaveSchematicWindow",
-         children: [(0, er.jsx)("h2", {
-           className: "SchematicPopupSubtitle",
-           children: Cr("general:name")
-         }), (0, er.jsx)(xr.b, {
-           className: Sr()("SaveSchematicName", {
-             Error: ar
-           }),
-           forcedText: tr,
-           onValueChange: rr => {
-             kr(rr), cr(rr)
-           },
-           placeholderText: Cr("worldBuilder:schematicNamePlaceholder"),
-           maxLength: gr.kb
-         }), (0, er.jsx)("h2", {
- ... (50 more removed lines; see GitHub link above)
+       return {
+         arrayBufferDetached: (0, RU.W)(null === (oU = (0, RU.N)(yU, "detached")) || void 0 === oU ? void 0 : oU.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
+       }
+     }
+     const nU = 500;
+ 
+     function TU(UU) {
+       let oU = "[object Object]";
+       try {
+         oU = String(UU)
+       } catch {}
+       if ("[object Object]" !== oU) return oU;
+       try {
+         var yU, qU;
+         return null !== (yU = null === (qU = JSON.stringify(UU)) || void 0 === qU ? void 0 : qU.slice(0, nU)) && void 0 !== yU ? yU : oU
+       } catch {
+ ... (2 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L391-L394` → after: `L942-L957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L942-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/264.js#L942-L957) · [Before (L391-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/264.js#L391-L394)

```diff
-     var fr = tr(1330),
-       ur = tr(1995),
-       Hr = tr(38997),
-       Er = tr(1244);
+   },
+   38778: (UU, oU, yU) => {
+     UU.exports = yU.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
+   },
+   38785: (UU, oU, yU) => {
+     UU.exports = yU.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
+   },
+   38591: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => qU,
+       g: () => DU,
+       i: () => MU,
+       m: () => VU,
+       o: () => RU
+     });
+     const qU = /^alloc_failed (\d+) bytes$/;
```

#### 18. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L397-L542` → after: `L960-L981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L960-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/264.js#L960-L981) · [Before (L397-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/264.js#L397-L542)

```diff
-       if ("devDownloadJson" !== rr) ! function(rr, Lr) {
-         const tr = fr.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, Kr.b)().websocketUrl);
-         let br = !1;
-         const kr = async (rr, Lr) => {
-           if (br) return;
-           br = !0;
-           const {
-             gameNameWithVariation: pr,
-             lobbyName: Cr
-           } = (0, Kr.b)(), kr = {
-             gameNameWithVariation: pr,
-             lobbyName: Cr
-           };
-           return await (0, Er.postJsonWithMetricsCookiesAndJsonResponse)(`${tr}/schematic/${rr}`, sr.C[rr].toBuffer({
-             ...kr,
-             ...Lr
- ... (130 more removed lines; see GitHub link above)
+       return DU(UU, oU) ? `trap=alloc_failed ${oU} bytes` : `trap=${UU}`
+     }
+ 
+     function DU(UU, oU) {
+       return "unreachable" === UU && oU > 0
+     }
+ 
+     function VU(UU, oU, yU) {
+       const qU = function(UU) {
+         return UU instanceof WebAssembly.RuntimeError ? /unreachable/i.test(UU.message) ? "unreachable" : /out of bounds/i.test(UU.message) ? "out_of_bounds" : "runtime_error" : (UU instanceof RangeError || UU instanceof Error && "InternalError" === UU.name) && /call stack|recurs … [truncated]
+       }(UU);
+       if ("unreachable" !== qU) return {
+         kind: qU,
+         panic: null,
+         refusedBytes: 0
+       };
+ ... (6 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/265.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/265.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89)

#### 1. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/265.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/265.js#L2)

```diff
- export const ids = [63, 265];
+ export const ids = [265];
```

#### 2. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L4-L101` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/265.js#L4) · [Before (L4-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/265.js#L4-L101)

```diff
-   40987: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => sr,
-       f: () => Kr
-     });
-     const pr = new WeakMap;
- 
-     function sr(rr, Lr) {
-       return pr.set(rr, Lr), rr
-     }
- 
-     function Kr(rr) {
-       var Lr;
-       return null !== (Lr = pr.get(rr)) && void 0 !== Lr ? Lr : null
-     }
-   },
- ... (82 more removed lines; see GitHub link above)
+   38649: (UU, oU, yU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L103-L10462` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/265.js#L6-L10) · [Before (L103-L10462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/265.js#L103-L10462)

```diff
-       default: () => Pb
-     });
-     const pr = "island";
-     var sr = tr(40806);
- 
-     function Kr(rr, Lr, tr) {
-       const Kr = "local" === Lr,
-         br = rr.background,
-         kr = Lr => br ? (0, sr.b)(Lr[0] - rr.mapOrigin[0], Lr[2] - rr.mapOrigin[2], br.bounds) : [50, 50],
-         Sr = (rr.insideDungeon ? [] : rr.landmarks).map((rr => {
-           var Lr, pr;
-           return {
-             id: rr.id,
-             name: tr(rr.visited && rr.nameKey ? null !== (Lr = rr.mapLabelKey) && void 0 !== Lr ? Lr : rr.nameKey : "skyblockGame:mapUnknown"),
-             icon: rr.visited && null !== (pr = rr.icon) && void 0 !== pr ? pr : "unknown",
-             visited: rr.visited,
- ... (10344 more removed lines; see GitHub link above)
+       ITEM_FILES_WITHOUT_SPRITE: () => kU,
+       ITEM_SPRITES: () => DU,
+       ITEM_SPRITES_WITHOUT_FILE: () => VU,
+       ITEM_SPRITE_RUNS: () => RU,
+       MAX_SPRITE_ITEM_ID: () => qU
```

#### 4. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L10464-L10541` → after: `L12-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/265.js#L12-L16) · [Before (L10464-L10541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/265.js#L10464-L10541)

```diff
-     const pr = "skyblockSkills",
-       sr = "skills_test_gym"
-   },
-   40884: (rr, Lr, tr) => {
-     var pr = {
-       "./combat_1.png": 40893,
-       "./dungeon_crumbling_crypt.png": 40896,
-       "./dungeon_frozen_hollow.png": 40902,
-       "./dungeon_wildwood_grove.png": 40911,
-       "./dungeons.png": 40917,
-       "./farming_1.png": 40920,
-       "./fishing_1.png": 40927,
-       "./hub.png": 40931,
-       "./island.png": 40940,
-       "./mining_1.png": 40946,
-       "./mining_1_bridge.png": 40952,
- ... (62 more removed lines; see GitHub link above)
+     const qU = 10200,
+       RU = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
+       DU = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
+       VU = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
+       kU = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/266.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/266.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e)

#### 1. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4-L29` → after: `L4-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L4-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/266.js#L4-L298) · [Before (L4-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/266.js#L4-L29)

```diff
-   38523: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       default: () => lr
-     });
-     var pr = tr(1218),
-       sr = tr.n(pr),
-       Kr = tr(1746),
-       Cr = tr(1212),
-       br = tr(906),
-       kr = tr(1317),
-       Sr = tr(1678),
-       Rr = tr(1735),
-       Nr = tr(5157),
-       yr = tr(1554),
-       qr = tr(5076),
-       Br = tr(3893),
- ... (10 more removed lines; see GitHub link above)
+   44170: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => VU,
+       f: () => DU
+     });
+     var qU = yU(2720),
+       RU = yU(1320);
+ 
+     function DU(UU, oU) {
+       return null !== UU.gameSource && (0, qU.n)(oU, UU.gameSource)
+     }
+ 
+     function VU(UU, oU) {
+       if (null === UU.gameSource || "" === UU.gameSource || null === oU) return !0;
+       const yU = (0, RU.m)(oU) ? (0, RU.q)(oU) : null;
+       return null !== yU && DU(UU, yU)
+ ... (279 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L35-L37` → after: `L304-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L304-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/266.js#L304-L306) · [Before (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/266.js#L35-L37)

```diff
-         game: Lr,
-         disabled: tr,
-         showPlaceholder: pr
+         kind: oU,
+         index: yU,
+         word: qU
```

#### 3. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L39-L49` → after: `L308-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L308-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/266.js#L308-L326) · [Before (L39-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/266.js#L39-L49)

```diff
-       return null !== Lr ? (0, ar.jsx)(qr.d, {
-         source: Zr(Lr),
-         gameWidth: "100%",
-         useLongRatio: !0,
-         disabled: tr,
-         entrySource: "customGamePlace"
-       }) : pr ? (0, ar.jsx)(qr.b, {
-         gameWidth: "100%",
-         useLongRatio: !0
-       }) : null
-     }
+       return `${oU}:${yU}:${qU}`
+     }
+ 
+     function KU(UU, oU) {
+       if (null === UU) throw new DU.c("fetch", `no URL for image ${wU(oU)}`, {
+         cause: null
+       });
+       return UU
+     }
+ 
+     function FU(UU, oU, yU) {
+       var qU, RU, DU;
+       const VU = new Uint8Array(16),
+         kU = new DataView(VU.buffer);
+       return kU.setUint8(0, UU.kind), kU.setUint8(1, UU.index), kU.setUint8(2, oU), kU.setUint32(4, UU.word, !0), kU.setUint32(8, null !== (qU = null === yU || void 0 === yU ? void 0 : yU.id) && void 0 !== qU ? qU : 0, !0), kU.setUint16(12, Math.min(null !== (RU = null === yU ||  … [truncated]
+     }
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L53-L97` → after: `L330-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L330-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/266.js#L330-L541) · [Before (L53-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/266.js#L53-L97)

```diff
-       let {
-         category: tr,
-         title: pr,
-         tintColour: sr,
-         layout: Kr,
-         gameCount: Cr,
-         games: br,
-         landscape: kr = !1
-       } = rr;
-       const {
-         followsLeader: Sr
-       } = (0, Br.h)(), Nr = null !== (Lr = null === br || void 0 === br ? void 0 : br.slice(0, Cr)) && void 0 !== Lr ? Lr : [], qr = {
-         "--custom-game-place-tint": sr
-       }, Zr = Kr.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)", wr = Kr.bigTiles ? 1 : er;
-       return (0, ar.jsxs)("div", {
-         className: "CustomGamePlacePanel AnimFadeIn",
- ... (29 more removed lines; see GitHub link above)
+       const yU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength);
+       if (UU.byteLength < 20 || yU.getUint32(0, !0) !== eU || yU.getUint32(16, !0) !== lU) return [];
+       let qU, RU = 20 + yU.getUint32(12, !0);
+       try {
+         qU = JSON.parse((new TextDecoder).decode(UU.subarray(20, RU)))
+       } catch {
+         return []
+       }
+       for (; RU + 8 <= UU.byteLength && yU.getUint32(RU + 4, !0) !== sU;) RU += 8 + yU.getUint32(RU, !0);
+       const DU = null !== (oU = qU.images) && void 0 !== oU ? oU : [];
+       if (0 === DU.length || RU + 8 > UU.byteLength) return DU.map((() => null));
+       const VU = UU.subarray(RU + 8, Math.min(UU.byteLength, RU + 8 + yU.getUint32(RU, !0)));
+       return DU.map((UU => {
+         var oU, yU, RU;
+         const DU = void 0 === UU.bufferView || null === (oU = qU.bufferViews) || void 0 === oU ? void 0 : oU[UU.bufferView];
+         if (!DU || 0 !== (null !== (yU = DU.buffer) && void 0 !== yU ? yU : 0) || void 0 === DU.byteLength) return null;
+ ... (196 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L100-L160` → after: `L544-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L544-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/266.js#L544-L629) · [Before (L100-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/266.js#L100-L160)

```diff
-     const xr = {
-       parkourPlace: rr => (0, ar.jsxs)("div", {
-         className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
-         children: [(0, ar.jsxs)("div", {
-           className: "CustomGamePlaceUpper",
-           children: [(0, ar.jsxs)("div", {
-             className: "CustomGamePlaceMain",
-             children: [(0, ar.jsxs)("div", {
-               className: "CustomGamePlaceRow",
-               children: [rr(0), rr(2)]
-             }), rr(1)]
-           }), rr(4)]
-         }), (0, ar.jsxs)("div", {
-           className: "CustomGamePlaceRow",
-           children: [rr(3), rr(5)]
-         })]
- ... (45 more removed lines; see GitHub link above)
+     async function ZU() {
+       return await (0, DU.i)(void 0, !0), (0, qU.n)((0, kU.m)())
+     }
+   },
+   38659: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => CU,
+       g: () => nU,
+       i: () => PU,
+       j: () => TU,
+       m: () => wU,
+       q: () => pU,
+       s: () => mU,
+       v: () => hU
+     });
+     const qU = 30,
+ ... (70 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L164-L177` → after: `L633-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L633-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/266.js#L633-L634) · [Before (L164-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/266.js#L164-L177)

```diff
-       const {
-         t: Lr
-       } = (0, kr.z)(), tr = (0, Kr.x)(), pr = (0, cr.g)(), yr = (0, Nr.d)({
-         refresh: !0
-       }), qr = tr.customGamePlace;
-       if (!(0, Cr.p)(qr)) return (0, ar.jsx)(Rr.NavigatePreserveSearch, {
-         to: "/"
-       });
-       const Br = br.b[qr],
-         er = Cr.b[qr],
-         Zr = null !== (rr = null === yr || void 0 === yr ? void 0 : yr[qr]) && void 0 !== rr ? rr : null,
-         vr = gr[qr],
-         xr = er.map(((rr, tr) => {
-           var pr;
+       const oU = (0, VU.A)(),
+         yU = function(UU, oU) {
```

#### 7. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L179-L185` → after: `L636-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L636-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/266.js#L636-L638) · [Before (L179-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/266.js#L179-L185)

```diff
-             id: rr.id,
-             category: rr.category,
-             title: Lr(rr.displayTranslationKey),
-             tintColour: rr.tintColour,
-             layout: vr[tr],
-             gameCount: rr.maxGames,
-             games: null !== (pr = null === Zr || void 0 === Zr ? void 0 : Zr[rr.id]) && void 0 !== pr ? pr : null
+             sampleCount: UU.antiAliasing ? 4 : 1,
+             n: (0, VU.r)(UU.pixelScale, oU),
+             pixelated: (0, VU.p)(UU.pixelSmoothing)
```

#### 8. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L187-L215` → after: `L640-L900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L640-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/266.js#L640-L900) · [Before (L187-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/266.js#L187-L215)

```diff
-         }));
-       return (0, ar.jsxs)("div", {
-         className: sr()("CustomGamePlaceContainer", "AnimFadeIn", {
-           HolidayPlace: "holidayPlace" === qr
-         }),
-         children: [(0, ar.jsx)("div", {
-           className: "BackgroundImage",
-           style: {
-             backgroundImage: `url(/textures/games/${qr}/${Br.largePicture}.png)`
-           }
-         }), (0, ar.jsx)("h1", {
-           className: "VisuallyHidden",
-           children: Lr(Br.title)
-         }), (0, ar.jsx)("div", {
-           className: "CustomGamePlaceHeaderContainer",
-           children: (0, ar.jsx)(Sr.b, {
- ... (13 more removed lines; see GitHub link above)
+         }(RU.e.get("clientEscMenuOptions"), oU);
+       return yU.sampleCount > 1 && (0, MU.d)() && (yU.sampleCount = 1), yU.n = null !== (UU = (0, MU.m)()) && void 0 !== UU ? UU : yU.n, qU.f.includes((0, nU.getSoftwareRenderer)()) && (yU.sampleCount = 1, yU.n = Math.max(yU.n, (0, VU.r)(TU.n.pixelScale, oU))), yU
+     }
+     let PU = null,
+       pU = null;
+     const mU = new Set;
+     let CU = null;
+ 
+     function wU() {
+       for (const UU of mU) UU()
+     }
+ 
+     function KU() {
+       if (null === PU) {
+         const UU = document.createElement("div");
+         UU.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", UU.setAttribute("aria-hidden", "true"), document.body.append(UU), pU = UU, PU = new VU.b(UU, wU)
+ ... (245 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/267.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/267.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8)

#### 1. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/267.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/267.js#L4)

```diff
-   38546: (rr, Lr, tr) => {
+   38796: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/267.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/267.js#L6)

```diff
-       showInterestPopup: () => kr
+       b: () => kU,
+       c: () => VU
```

#### 3. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L8-L13` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/267.js#L9-L11) · [Before (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/267.js#L8-L13)

```diff
-     tr(5795);
-     var pr = tr(72),
-       sr = tr(1583),
-       Kr = tr(5797),
-       Cr = tr(5360),
-       br = tr(1423);
+     var qU = yU(5134);
+     let RU = null,
+       DU = null;
```

#### 4. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L17` → after: `L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/267.js#L818) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/267.js#L17)

```diff
-         saved: !1
+         image: null !== (qU = qo.get(RU)) && void 0 !== qU ? qU : null
```

#### 5. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L19-L30` → after: `L820-L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L820-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/267.js#L820-L836) · [Before (L19-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/267.js#L19-L30)

```diff
-       return sr.NotificationProvider.showCustomPopup({
-         body: Lr => (0, br.jsx)(Sr, {
-           onSave: tr => {
-             rr.saved = !0, (0, Cr.m)(tr), Lr()
-           },
-           onSkip: Lr
-         }),
-         middleScreenPopupClassName: "InterestPopup",
-         disableExitButton: !0,
-         ignoreBackgroundPress: !0,
-         onClose: () => {
-           rr.saved || (0, Cr.o)("popup")
+       return yo.set(RU, VU), oU().then((async UU => {
+         if (null === UU) return null;
+         const oU = new Image;
+         oU.crossOrigin = "anonymous", oU.src = UU, await oU.decode();
+         const qU = await createImageBitmap(oU);
+         if (!yU) return qU;
+         try {
+           return function(UU, oU) {
+             let [yU, qU, RU] = oU;
+             const DU = (0, ZU.f)(UU.width, UU.height),
+               {
+                 canvas: VU
+               } = DU;
+             return DU.drawImage(UU, 0, 0), DU.globalCompositeOperation = "multiply", DU.fillStyle = `rgb(${yU}, ${qU}, ${RU})`, DU.fillRect(0, 0, VU.width, VU.height), DU.globalCompositeOperation = "destination-in", DU.drawImage(UU, 0, 0), VU
+           }(qU, yU)
+         } finally {
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L32-L46` → after: `L838-L920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L838-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/267.js#L838-L920) · [Before (L32-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/267.js#L32-L46)

```diff
-       })
-     }
- 
-     function Sr(rr) {
-       let {
-         onSave: Lr,
-         onSkip: tr
-       } = rr;
-       return (0, pr.useEffect)((() => {
-         (0, Cr.k)()
-       }), []), (0, br.jsx)(Kr.b, {
-         onSave: Lr,
-         onSkip: tr,
-         padDefaultFocus: !0
-       })
+       })).then((UU => {
+         yo.get(RU) === VU && qo.delete(RU), UU !== VU.image && (VU.image = UU, cU(!1))
+       }), (oU => {
+         console.warn(`[bloxd-wasm-client] text icon ${UU} did not load`, oU), yo.get(RU) === VU && (yo.delete(RU), qo.delete(RU), null !== VU.image && cU(!1))
+       })), VU.image
+     }(0, PU.c)((() => {
+       qo.clear();
+       for (const [UU, {
+           image: oU
+         }] of yo) null !== oU && qo.set(UU, oU);
+       yo.clear(), cU(!1)
+     }));
+     const Do = new Set(qU.e),
+       Vo = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);
+ 
+     function ko() {
+ ... (67 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/268.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/268.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658)

#### 1. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/268.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/268.js#L4)

```diff
-   38565: (rr, Lr, tr) => {
+   42825: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L8-L14` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/268.js#L23) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/268.js#L8-L14)

```diff
-       i: () => qL,
-       l: () => RL,
-       o: () => BL,
-       s: () => yL,
-       u: () => xL,
-       x: () => NL,
-       y: () => eL
+       h: () => qU
```

#### 3. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L16-L70` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/268.js#L25) · [Before (L16-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/268.js#L16-L70)

```diff
-     const pr = JSON.parse('{"sounds":{"lavaFlow":{"src":["/sounds/generatedSounds/ambient/lavaFlow.ba535035cf.ogg","/sounds/generatedSounds/ambient/lavaFlow.40571c16d7.m4a"],"ms":34000}}}'),
-       sr = JSON.parse('{"sounds":{"carCrash":{"src":["/sounds/generatedSounds/cars/carCrash.e9cf35a412.ogg","/sounds/generatedSounds/cars/carCrash.378aeb32a4.m4a"],"ms":539.7732426303855},"carDoorClose":{"src":["/sounds/generatedSounds/cars/carDoorClose.792cfcf48d.ogg","/sounds/g … [truncated]
-       Kr = JSON.parse('{"sounds":{"crowdAmbience":{"src":["/sounds/generatedSounds/crowd/crowdAmbience.c8437e74dd.ogg","/sounds/generatedSounds/crowd/crowdAmbience.ea6c2e684d.m4a"],"ms":54935.51020408163},"crowdCheer":{"src":["/sounds/generatedSounds/crowd/crowdCheer.d4ed8b2c1c.o … [truncated]
-       Cr = JSON.parse('{"sounds":{"cryptWhoosh":{"src":["/sounds/generatedSounds/customGame_horror/cryptWhoosh.844ce087ed.ogg","/sounds/generatedSounds/customGame_horror/cryptWhoosh.c75574f860.m4a"],"ms":1700},"doorKnock":{"src":["/sounds/generatedSounds/customGame_horror/doorKno … [truncated]
-       br = JSON.parse('{"sounds":{"cloth1":{"src":["/sounds/generatedSounds/dig/cloth1.05a08dc4fb.ogg","/sounds/generatedSounds/dig/cloth1.f8fe54888d.m4a"],"ms":1671.8367346938776},"cloth2":{"src":["/sounds/generatedSounds/dig/cloth2.7829e18f4b.ogg","/sounds/generatedSounds/dig/c … [truncated]
-       kr = JSON.parse('{"sounds":{"extinguisherSpray":{"src":["/sounds/generatedSounds/fire/extinguisherSpray.a0ff717082.ogg","/sounds/generatedSounds/fire/extinguisherSpray.0d3a5c7316.m4a"],"ms":2598.7301587301586},"fireAlarmBell":{"src":["/sounds/generatedSounds/fire/fireAlarmB … [truncated]
-       Sr = JSON.parse('{"sounds":{"caughtFish":{"src":["/sounds/generatedSounds/fishing/caughtFish.6e9d3bcd83.ogg","/sounds/generatedSounds/fishing/caughtFish.720027e64c.m4a"],"ms":1976.7573696145125},"reel":{"src":["/sounds/generatedSounds/fishing/reel.0d8a9b6ef7.ogg","/sounds/g … [truncated]
-       Rr = JSON.parse('{"sounds":{"game_start_countdown_01":{"src":["/sounds/generatedSounds/gameStart/game_start_countdown_01.cf3394eef0.ogg","/sounds/generatedSounds/gameStart/game_start_countdown_01.3008ea2146.m4a"],"ms":1000.7709750566893},"game_start_countdown_02":{"src":["/ … [truncated]
-       Nr = JSON.parse('{"sounds":{"bullet_shell_bounce_general_07":{"src":["/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.1dee1c5e3e.ogg","/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.36191552b5.m4a"],"ms":823.0612244897959},"bullet_shell_bounce … [truncated]
-       yr = JSON.parse('{"sounds":{"pistol_cock_01":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_01.6bb1557b84.ogg","/sounds/generatedSounds/gunPistol/pistol_cock_01.213b7dc7b8.m4a"],"ms":510},"pistol_cock_02":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_02.61a … [truncated]
-       qr = JSON.parse('{"sounds":{"rifle_cock_01":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_01.7f2d42f56d.ogg","/sounds/generatedSounds/gunRifle/rifle_cock_01.7facd07e84.m4a"],"ms":705.3061224489796},"rifle_cock_02":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_ … [truncated]
-       Br = JSON.parse('{"sounds":{"semiAuto_cock_01":{"src":["/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.1bf3b423df.ogg","/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.c1262696d3.m4a"],"ms":500},"semiAuto_cock_02":{"src":["/sounds/generatedSounds/gunSem … [truncated]
-       ar = JSON.parse('{"sounds":{"shotgun_cock_01":{"src":["/sounds/generatedSounds/gunShotgun/shotgun_cock_01.c54ea385b9.ogg","/sounds/generatedSounds/gunShotgun/shotgun_cock_01.ee18a51143.m4a"],"ms":914.2857142857142},"shotgun_cock_02":{"src":["/sounds/generatedSounds/gunShotg … [truncated]
-       er = JSON.parse('{"sounds":{"submachine_cock_01":{"src":["/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.32e98c51f0.ogg","/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.afcbd0a497.m4a"],"ms":500},"submachine_cock_02":{"src":["/sounds/generatedSound … [truncated]
-       Zr = JSON.parse('{"sounds":{"waterDive":{"src":["/sounds/generatedSounds/liquid/waterDive.e96062c1cb.ogg","/sounds/generatedSounds/liquid/waterDive.c1d5b0de6c.m4a"],"ms":1950.4761904761904},"waterEnter1":{"src":["/sounds/generatedSounds/liquid/waterEnter1.a1b530ff00.ogg","/ … [truncated]
-       vr = JSON.parse('{"sounds":{"bearRoar1":{"src":["/sounds/generatedSounds/mobBear/bearRoar1.63c50e53db.ogg","/sounds/generatedSounds/mobBear/bearRoar1.035fff53ae.m4a"],"ms":1011.1791383219954},"bearRoar2":{"src":["/sounds/generatedSounds/mobBear/bearRoar2.78b4410ea2.ogg","/s … [truncated]
- ... (39 more removed lines; see GitHub link above)
+     const qU = 3,
```

#### 4. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L72-L140` → after: `L27-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L27-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/268.js#L27-L30) · [Before (L72-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/268.js#L72-L140)

```diff
-         ambient: pr,
-         cars: sr,
-         crowd: Kr,
-         customGame_horror: Cr,
-         dig: br,
-         fire: kr,
-         fishing: Sr,
-         gameStart: Rr,
-         gunMisc: Nr,
-         gunPistol: yr,
-         gunRifle: qr,
-         gunSemiAutomatic: Br,
-         gunShotgun: ar,
-         gunSubmachineGun: er,
-         liquid: Zr,
-         mobBear: vr,
- ... (53 more removed lines; see GitHub link above)
+         recording: !1,
+         clipping: !1,
+         hasClipBuffer: !1,
+         seconds: 0
```

#### 5. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L142-L145` → after: `L32-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L32-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/268.js#L32-L38) · [Before (L142-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/268.js#L142-L145)

```diff
-     const kL = new Map([...KL].map((rr => {
-       const Lr = Object.keys(CL).filter((Lr => Lr.startsWith(rr) && /^[A-Z]/.test(Lr.slice(rr.length))));
-       return [rr, Lr]
-     })));
+   },
+   39675: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => DU,
+       f: () => RU
+     });
+     let qU = () => null;
```

#### 6. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L148-L149` → after: `L41-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L41-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/268.js#L41-L76) · [Before (L148-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/268.js#L148-L149)

```diff
-       const Lr = bL.get(rr);
-       if (void 0 === Lr) throw new Error(`Invalid sound name ${rr} (not in any sound group)`);
+       qU = UU
+     }
+ 
+     function DU(UU, oU) {
+       return qU(UU, oU)
+     }
+   },
+   43972: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => mU,
+       e: () => FU,
+       f: () => KU,
+       j: () => CU
+     });
+     var qU = yU(28),
+       RU = yU(43976),
+ ... (20 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L154` → after: `L81-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L81-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/268.js#L81-L98) · [Before (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/268.js#L154)

```diff
-       return SL(rr).group
+       const oU = null !== PU && PU.key === TU(UU.pos) ? PU.type : null;
+       if (null === oU) return UU;
+       let yU = null;
+       if ("Iron" === oU) {
+         const {
+           cachedPasskey: oU,
+           ...qU
+         } = wU(UU.pos);
+         yU = {
+           zV: null !== oU && void 0 !== oU ? oU : [0, 0, 0, 0],
+           ...qU
+         }
+       }
+       return {
+         ...UU,
+         type: oU,
+ ... (2 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L158` → after: `L102-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L102-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/268.js#L102-L220) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/268.js#L158)

```diff
-       return SL(rr).file
+       const oU = nU(UU),
+         yU = null === oU || void 0 === oU ? void 0 : oU.ownerDbId,
+         qU = function(UU) {
+           var oU;
+           let yU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nU(UU);
+           const qU = TU(UU),
+             RU = hU.get(qU);
+           return RU ? RU.lastOpened < (null !== (oU = null === yU || void 0 === yU ? void 0 : yU.passkeyLastUpdated) && void 0 !== oU ? oU : 0) ? (hU.delete(qU), null) : [...RU.zV] : null
+         }(UU, oU);
+       return void 0 === yU ? {
+         cachedPasskey: qU
+       } : {
+         ownerDbId: yU,
+         cachedPasskey: qU
+       }
+     }(0, ZU.n)(VU.d, (UU => {
+ ... (103 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L162` → after: `L224-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L224-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/268.js#L224-L234) · [Before (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/268.js#L162)

```diff
-       return bL.has(rr)
+       const oU = (0, DU.j)();
+       if (null !== oU) return UU(oU);
+       let yU = null;
+       const qU = (0, RU.u)((() => {
+         const oU = (0, DU.j)();
+         null !== oU && null === yU && (qU(), yU = UU(oU))
+       }));
+       return () => {
+         var UU;
+         qU(), null === (UU = yU) || void 0 === UU || UU()
+       }
```

#### 10. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L165-L166` → after: `L237-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L237-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/268.js#L237-L264) · [Before (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/268.js#L165-L166)

```diff
-     function qL(rr, Lr) {
-       return BL(rr).includes(Lr)
+     function MU(UU, oU, yU) {
+       return {
+         current: () => {
+           const yU = (0, DU.j)();
+           return null === yU ? oU : UU(yU)()
+         },
+         watch: oU => kU((qU => {
+           const RU = UU(qU);
+           let DU = RU();
+           return oU(DU), yU((() => {
+             const UU = RU();
+             UU !== DU && (DU = UU, oU(UU))
+           }))
+         }))
+       }
+     }
+ ... (12 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L170-L171` → after: `L268-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L268-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/268.js#L268-L274) · [Before (L170-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/268.js#L170-L171)

```diff
-       if (!(rr in CL)) throw new Error(`Invalid sound group ${rr}`);
-       return Object.keys(CL[rr].sounds)
+       return {
+         current: () => VU().states[UU].current(),
+         watch: oU => (0, RU.j)((yU => {
+           const qU = yU.itemBridgeSources.states[UU];
+           return oU(qU.current()), qU.watch(oU)
+         }))
+       }
```

#### 12. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L176-L177` → after: `L278-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L278-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/268.js#L278-L313) · [Before (L176-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/268.js#L176-L177)

```diff
-       let Lr = aL.get(rr);
-       return void 0 === Lr && (Lr = [...bL.keys()].filter((Lr => Lr.startsWith(rr))), aL.set(rr, Lr)), Lr
+       return {
+         watch: oU => (0, RU.j)((yU => yU.itemBridgeSources.events[UU].watch(oU)))
+       }
+     }
+     const ZU = {
+       states: {
+         inventory: kU("inventory"),
+         hotbar: kU("hotbar"),
+         crafting: kU("crafting"),
+         heldItemAim: kU("heldItemAim")
+       },
+       events: {
+         hotbarSlotRequested: MU("hotbarSlotRequested"),
+         hotbarScrolled: MU("hotbarScrolled"),
+         numberKeyPressed: MU("numberKeyPressed"),
+         inventoryDropRequested: MU("inventoryDropRequested"),
+ ... (20 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L179-L180` → after: `L315-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L315-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/268.js#L315-L321) · [Before (L179-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/268.js#L179-L180)

```diff
-     const ZL = new Map,
-       vL = new Map;
+   },
+   44028: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => MU
+     });
+     var qU = yU(42825),
+       RU = yU(39671);
```

#### 14. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L183-L191` → after: `L324-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L324-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/268.js#L324-L326) · [Before (L183-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/268.js#L183-L191)

```diff
-       const Lr = eL(rr),
-         tr = Lr[Math.floor(Math.random() * Lr.length)];
-       if (Lr.length > 1) {
-         const Lr = function(rr, Lr) {
-           const tr = `${Lr}\n${rr}`;
-           let pr = vL.get(tr);
-           return void 0 === pr && (pr = eL(rr).filter((rr => bL.get(rr).group === Lr)), vL.set(tr, pr)), pr
-         }(rr, bL.get(tr).group);
-         Lr.length > 1 ? ZL.set(tr, Lr) : ZL.delete(tr)
+       return {
+         current: () => UU,
+         watch: () => () => {}
```

#### 15. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L193` → after: `L328-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L328-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/268.js#L328-L601) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/268.js#L193)

```diff
-       return tr
+     }
+ 
+     function VU() {}
+     const kU = Object.freeze([0, 0, 0]),
+       MU = {
+         states: {
+           health: DU({
+             health: null,
+             maxHealth: null,
+             shield: null,
+             maxShield: null
+           }),
+           inventory: DU({
+             player: [],
+             chestOrCreative: [],
+             chest: null,
+ ... (258 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L197` → after: `L605-L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L605-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/268.js#L605-L625) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/268.js#L197)

```diff
-       return ZL.get(rr)
+       var oU;
+       const yU = null === (oU = (0, nU.j)()) || void 0 === oU ? void 0 : oU.tables;
+       if (void 0 === yU || !KU(UU)) return;
+       const qU = {
+           displayName: yU.getDisplayName(UU)
+         },
+         RU = yU.getItemStat(UU, "description");
+       void 0 !== RU && null !== RU && (qU.description = RU);
+       const {
+         rootName: DU
+       } = yU.getMetaInfo(UU);
+       DU !== UU && (qU.rootName = DU);
+       const VU = yU.getItemStat(UU, "armourReduction");
+       return void 0 !== VU && null !== VU && (qU.armourReduction = VU), qU
+     }(0, nU.w)((UU => {
+       CU = UU
+ ... (5 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L200` → after: `L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/268.js#L746) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/268.js#L200)

```diff
-   38573: (rr, Lr, tr) => {
+   38915: (UU, oU, yU) => {
```

#### 18. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L203` → after: `L749-L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L749-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/268.js#L749-L753) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/268.js#L203)

```diff
-       d: () => Kr
+       f: () => nU,
+       g: () => VU,
+       j: () => RU,
+       l: () => kU,
+       m: () => ZU
```

#### 19. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L205-L206` → after: `L755-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L755-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/268.js#L755-L769) · [Before (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/268.js#L205-L206)

```diff
-     const pr = "__default",
-       sr = ["end", "stop", "playerror"];
+     class qU extends Error {
+       constructor() {
+         super(...arguments), this.name = "CoreCorruption"
+       }
+     }
+ 
+     function RU(UU) {
+       return UU instanceof RangeError && /call stack/i.test(UU.message) || UU instanceof Error && "InternalError" === UU.name && /recursion/i.test(UU.message)
+     }
+     const DU = /wasm:\/\/|wasm-function\[|\[wasm code\]/;
+ 
+     function VU(UU) {
+       var oU;
+       return UU instanceof WebAssembly.RuntimeError || UU instanceof qU || RU(UU) && DU.test(null !== (oU = UU.stack) && void 0 !== oU ? oU : "")
+     }
```

#### 20. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L209-L218` → after: `L772-L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L772-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/268.js#L772-L870) · [Before (L209-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/268.js#L209-L218)

```diff
-       const tr = () => {
-         if (function(rr) {
-             return "loaded" === rr.state() && !rr.playing() && !rr._playLock
-           }(rr)) {
-           for (const Lr of sr) rr.off(Lr, tr);
-           rr.unload(), null === Lr || void 0 === Lr || Lr()
-         }
-       };
-       for (const pr of sr) rr.on(pr, tr);
-       tr()
+       if (VU(UU)) throw UU;
+       console.error(oU, UU)
+     }
+ 
+     function MU(UU, oU, yU, RU, DU) {
+       if (oU % RU !== 0 || oU + yU > UU.byteLength) throw new qU(`${DU}: ${yU} bytes at ${oU}, ${RU}-aligned, outside ${UU.byteLength} bytes of memory`)
+     }
+ 
+     function ZU(UU, oU, yU, qU, RU) {
+       return 0 === yU ? null : (MU(oU, yU, qU * UU.BYTES_PER_ELEMENT, UU.BYTES_PER_ELEMENT, RU), new UU(oU, yU, qU))
+     }
+ 
+     function nU(UU, oU, yU, qU, RU) {
+       return 0 === oU ? null : (MU(UU, oU, yU, qU, RU), new DataView(UU, oU, yU))
+     }
+   },
+ ... (83 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/269.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/269.js` (71 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b)

#### 1. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L4)

```diff
-   41452: (rr, Lr, tr) => {
+   56051: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L6-L7` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L6-L9) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L6-L7)

```diff
-       d: () => br,
-       h: () => Kr
+       e: () => CU,
+       f: () => kU,
+       g: () => VU,
+       i: () => ZU
```

#### 3. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L9-L10` → after: `L11-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L11-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L11-L13) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L9-L10)

```diff
-     var pr = tr(3034);
-     let sr = null;
+     var qU = yU(40080),
+       RU = yU(41710),
+       DU = yU(41707);
```

#### 4. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L12-L13` → after: `L15-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L15-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L15-L33) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L12-L13)

```diff
-     function Kr(rr) {
-       return null !== sr && rr === sr
+     function VU(UU, oU, yU, qU) {
+       const RU = DU.t;
+       oU.fill(0), UU.gravity.toArray(oU, RU.gravity), UU.colorDead.toArray(oU, RU.colorDead), yU[RU.ramp] = UU.useRampGradients ? 1 : 0;
+       const VU = UU.getColorGradients(),
+         kU = hU(UU, VU, "colour", qU);
+       yU[RU.colorCount] = kU;
+       for (let DU = 0; DU < kU; DU++) {
+         var MU;
+         const UU = VU[PU(VU, DU)];
+         oU[RU.colorPositions + DU] = UU.gradient, UU.color1.toArray(oU, RU.color1 + 4 * DU), (null !== (MU = UU.color2) && void 0 !== MU ? MU : UU.color1).toArray(oU, RU.color2 + 4 * DU)
+       }
+       const ZU = UU.getVelocityGradients(),
+         nU = hU(UU, ZU, "HC", qU);
+       yU[RU.velocityCount] = nU;
+       for (let DU = 0; DU < nU; DU++) KU(oU, RU.HC + 4 * DU, ZU[PU(ZU, DU)]);
+       const TU = UU.useRampGradients ? UU.getColorRemapGradients() : null,
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L17-L63` → after: `L37-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L37-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L37-L39) · [Before (L17-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L17-L63)

```diff
-       this.Q_ = !1, this.stopPropagation = !1, this.U_ = !1, this.disabled = !1
-     }
-     class br {
-       constructor(rr, Lr) {
-         this.version = "0.7.0";
-         var tr = Object.assign({}, new Cr, Lr || {});
-         this.element = rr || document, this.Q_ = !!tr.Q_, this.stopPropagation = !!tr.stopPropagation, this.U_ = !!tr.U_, this.disabled = !!tr.disabled, this.filterEvents = (rr, Lr) => !0, this.ignoreEvent = rr => !1, this.down = new pr.EventEmitter, this.up = new pr.EventEmitter … [truncated]
-           dx: 0,
-           dy: 0,
-           Jpr: 0,
-           Wpr: 0,
-           Ppr: 0
-         }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
-           lastX: 0,
-           lastY: 0,
-           currID: null
- ... (31 more removed lines; see GitHub link above)
+       return {
+         key: [],
+         texels: new Uint8Array(4 * DU.l)
```

#### 6. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L67-L68` → after: `L44-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L44-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L44-L49) · [Before (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L67-L68)

```diff
-     function kr(rr) {
-       for (var Lr in rr) rr[Lr] = 0
+     function ZU(UU, oU) {
+       return nU(UU, MU), !wU(MU, oU.key) && (oU.key.length = 0, oU.key.push(...MU), oU.key.length > 0 && function(UU, oU) {
+         for (let yU = 0; yU < DU.l; yU++) RU.i.GetCurrentGradient(yU / DU.l, UU, ((UU, oU, yU) => {
+           qU.Color3.LerpToRef(UU.color, oU.color, yU, TU)
+         })), oU[4 * yU] = 255 * TU.r, oU[4 * yU + 1] = 255 * TU.g, oU[4 * yU + 2] = 255 * TU.b, oU[4 * yU + 3] = 255
+       }(UU.getRampGradients(), oU.texels), !0)
```

#### 7. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L71-L78` → after: `L52-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L52-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L52-L63) · [Before (L71-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L71-L78)

```diff
-     function Sr(rr) {
-       window.addEventListener("keydown", er.bind(null, rr, !0), !1), window.addEventListener("keyup", er.bind(null, rr, !1), !1);
-       var Lr = {
-         passive: !0
-       };
-       rr.element.addEventListener("touchstart", qr.bind(void 0, rr), {
-         passive: !1
-       }), rr.element.addEventListener("touchend", ar.bind(void 0, rr), Lr), rr.element.addEventListener("mousedown", Zr.bind(null, rr, !0), Lr), window.document.addEventListener("mouseup", Zr.bind(null, rr, !1), Lr), rr.element.addEventListener("touchmove", vr.bind(null, rr), Lr) … [truncated]
+     function nU(UU, oU) {
+       oU.length = 0;
+       const yU = UU.useRampGradients ? UU.getRampGradients() : null;
+       if (null !== yU && void 0 !== yU && yU.length) {
+         oU.push(yU.length);
+         for (const UU of yU) oU.push(UU.gradient, UU.color.r, UU.color.g, UU.color.b)
+       }
+     }
+     const TU = new qU.Color3;
+ 
+     function hU(UU, oU, yU, qU) {
+       return oU ? oU.length > DU.c ? (qU(`particleStops:${yU}`, `GPU particles use the first 2 and last ${DU.c-2} of more than ${DU.c} ${yU} gradient stops (${UU.name})`), DU.c) : oU.length : 0
```

#### 8. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L85` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L67) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L85)

```diff
-       Lr.preventDefault(), Br(Lr)
+       return oU < 2 || UU.length <= DU.c ? oU : UU.length - DU.c + oU
```

#### 9. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L88-L97` → after: `L72-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L72-L73) · [Before (L88-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L88-L97)

```diff
-     function Br(rr) {
-       let Lr = !1;
-       for (let tr = 0; tr < rr.touches.length; ++tr)
-         if (rr.touches[tr].identifier === yr) {
-           Lr = !0;
-           break
-         } if (!Lr) {
-         const Lr = rr.changedTouches[0];
-         Rr = Lr.clientX, Nr = Lr.clientY, yr = Lr.identifier
-       }
+     function CU(UU, oU, yU) {
+       return VU(UU, pU, mU, yU), oU && wU(mU, oU) ? null : mU.slice()
```

#### 10. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L101` → after: `L77-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L77-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L77-L80) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L101)

```diff
-       for (var tr = Lr.changedTouches, pr = 0; pr < tr.length; ++pr) tr[pr].identifier === yr && (yr = null)
+       if (UU.length !== oU.length) return !1;
+       for (let yU = 0; yU < UU.length; yU++)
+         if (UU[yU] !== oU[yU]) return !1;
+       return !0
```

#### 11. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L105-L109` → after: `L84-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L84-L85) · [Before (L105-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L105-L109)

```diff
-       if (!rr.ignoreEvent(tr)) try {
-         lr(rr, tr), Lr && tr.isTrusted && !tr.repeat && rr._keyStates[tr.code] && fr(rr, tr.code)
-       } finally {
-         ur(tr.code, Lr, rr, tr)
-       }
+       var qU;
+       UU[oU] = yU.gradient, UU[oU + 1] = yU.factor1, UU[oU + 2] = null !== (qU = yU.factor2) && void 0 !== qU ? qU : yU.factor1
```

#### 12. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L111` → after: `L87-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L87-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L87-L88) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L111)

```diff
- 
+   },
+   44520: (UU, oU, yU) => {
```

#### 13. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L113-L126` → after: `L90-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L90-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L90-L109) · [Before (L113-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L113-L126)

```diff
-       if (!rr.ignoreEvent(tr)) try {
-         lr(rr, tr)
-       } finally {
-         ! function(rr, Lr, tr) {
-           if ("pointerId" in tr)
-             if (Lr) {
-               if (null !== rr._touches.currID) return;
-               rr._touches.currID = tr.pointerId
-             } else {
-               if (rr._touches.currID !== tr.pointerId) return;
-               rr._touches.currID = null
-             } var pr = "button" in tr ? tr.button + 1 : 1;
-           ur("Mouse" + pr, Lr, rr, tr)
-         }(rr, Lr, tr)
+       const qU = oU * oU * 4,
+         RU = UU[0].layers,
+         DU = RU * (UU.length - 1) + UU[UU.length - 1].layers,
+         VU = new Uint8Array(DU * qU);
+       UU.forEach(((oU, yU) => {
+         const DU = yU + 1 < UU.length ? Math.min(oU.layers, RU) : oU.layers;
+         VU.set(new Uint8Array(oU.pixels.buffer, oU.pixels.byteOffset, DU * qU), yU * RU * qU)
+       }));
+       const kU = Math.max(1, Math.min(DU, yU || DU));
+       if (kU === DU) return [{
+         pixels: VU,
+         layers: DU
+       }];
+       const MU = [];
+       for (let ZU = 0; ZU < DU; ZU += kU) {
+         const UU = Math.min(DU, ZU + kU);
+ ... (4 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L130-L145` → after: `L119-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L119-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L119-L133) · [Before (L130-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L130-L145)

```diff
-     function vr(rr, Lr) {
-       var tr = Lr.movementX || Lr.mozMovementX || 0,
-         pr = Lr.movementY || Lr.mozMovementY || 0;
-       if (Lr.touches && 0 === (tr | pr)) {
-         var sr = function(rr) {
-           Br(rr);
-           for (let Lr = 0; Lr < rr.changedTouches.length; ++Lr)
-             if (rr.changedTouches[Lr].identifier == yr) {
-               const tr = rr.changedTouches[Lr],
-                 pr = [tr.clientX - Rr, tr.clientY - Nr];
-               return Rr = tr.clientX, Nr = tr.clientY, pr
-             } return console.error(`Did not find touch id ${yr}`), [0, 0]
-         }(Lr);
-         tr = sr[0], pr = sr[1]
-       }
-       rr.K9.dx += tr, rr.K9.dy += pr
+     function DU(UU, oU, yU) {
+       var qU, DU;
+       const VU = null !== (qU = RU.get(UU)) && void 0 !== qU ? qU : new Map;
+       RU.set(UU, VU);
+       const kU = null !== (DU = VU.get(oU[0])) && void 0 !== DU ? DU : [];
+       VU.set(oU[0], kU);
+       const MU = kU.find((UU => UU.urls.length === oU.length && UU.urls.every(((UU, yU) => UU === oU[yU]))));
+       if (MU) return MU.built;
+       const ZU = {
+         urls: [...oU],
+         built: yU()
+       };
+       return kU.push(ZU), ZU.built.catch((() => {
+         kU.splice(kU.indexOf(ZU), 1)
+       })), ZU.built
```

#### 15. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L147-L159` → after: `L135-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L135-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L135-L141) · [Before (L147-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L147-L159)

```diff
- 
-     function wr(rr, Lr) {
-       lr(rr, Lr);
-       var tr = 1;
-       switch (Lr.deltaMode) {
-         case 0:
-           tr = 1;
-           break;
-         case 1:
-           tr = 12;
-           break;
-         case 2:
-           tr = rr.element.clientHeight || window.innerHeight
+   },
+   56046: (UU, oU, yU) => {
+     function qU() {
+       let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
+       const oU = new Set;
+       return (yU, qU) => {
+         oU.has(yU) || (oU.add(yU), console.warn(UU + qU))
```

#### 16. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L181-L188` → after: `L144-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L144-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L144-L180) · [Before (L181-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L181-L188)

```diff
- 
-     function cr(rr, Lr) {
-       for (var tr in rr._modifiersHeldThroughBlur = {}, jr) rr._keyStates[tr] && (rr._modifiersHeldThroughBlur[tr] = !0);
-       Lr && Lr.isTrusted && function() {
-         try {
-           return window.self !== window.top
-         } catch (rr) {
-           return !0
+     yU.d(oU, {
+       c: () => qU
+     })
+   },
+   56084: (UU, oU, yU) => {
+     yU.d(oU, {
+       createLiteRendererAsync: () => Wn,
+       liteBabylonBackend: () => gU,
+       setPipelineFailureHook: () => ko
+     });
+     var qU = yU(40080),
+       RU = yU(40410),
+       DU = yU(40824),
+       VU = yU(40145),
+       kU = yU(40835);
+     class MU extends kU.c {
+ ... (21 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L190-L213` → after: `L182-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L182-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L182-L184) · [Before (L190-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L190-L213)

```diff
-       }() && (clearTimeout(rr._blurRelease), rr._blurRelease = setTimeout((function() {
-         if (!document.hasFocus())
-           for (var Lr in rr._modifiersHeldThroughBlur = {}, rr._keyStates) rr._keyStates[Lr] && !/^Mouse\d/.test(Lr) && fr(rr, Lr)
-       }), 0))
-     }
- 
-     function lr(rr, Lr) {
-       var tr = rr._modifiersHeldThroughBlur;
-       if (tr && Lr.isTrusted && document.hasFocus())
-         for (var pr in tr) delete tr[pr], rr._keyStates[pr] && pr !== Lr.code && (gr(Lr, pr) || fr(rr, pr))
-     }
- 
-     function fr(rr, Lr) {
-       const tr = {
-           code: Lr,
-           preventDefault: () => {},
- ... (8 more removed lines; see GitHub link above)
+       }
+       getClassName() {
+         return "LinesMesh"
```

#### 18. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L218-L233` → after: `L197-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L197-L198) · [Before (L218-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L218-L233)

```diff
-       var sr = tr._keyBindmap[rr];
-       sr && (Hr(tr._keyStates[rr], Lr) && (tr._keyStates[rr] = Lr, sr.forEach((rr => {
-         (!tr.filterEvents || tr.filterEvents(pr, rr)) && function(rr, Lr, tr, pr) {
-           var sr = Lr ? tr.pressCount : tr.releaseCount;
-           sr[rr] = (sr[rr] || 0) + 1;
-           var Kr = tr._bindPressCount[rr] || 0;
-           (Kr += Lr ? 1 : -1) < 0 && (Kr = 0);
-           tr._bindPressCount[rr] = Kr;
-           var Cr = tr.state[rr];
-           if (Hr(Cr, Kr)) {
-             tr.state[rr] = Kr > 0;
-             var br = Lr ? tr.down : tr.up;
-             tr.disabled || br.emit(rr, pr)
-           }
-         }(rr, Lr, tr, pr)
-       }))), "button" in pr || (tr.Q_ && !pr.defaultPrevented && pr.preventDefault(), tr.stopPropagation && pr.stopPropagation()))
+       let RU = 0;
+       return UU.isVerticesDataPresent("color") && (RU |= TU), "none" !== oU && (RU |= hU), "thin" === oU && (RU |= PU, UU.isVerticesDataPresent("instanceColor") && (RU |= pU)), qU.fogEnabled && UU.applyFog && 0 !== qU.fogMode && (RU |= mU), yU >= 1 && (RU |= CU), RU
```

#### 19. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L237` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L202) · [Before (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L237)

```diff
-       return rr ? !Lr : Lr
+       UU.updateColor4("color", oU.color, oU.alpha)
```

#### 20. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L239-L261` → after: `L204-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L204-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L204-L252) · [Before (L239-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L239-L261)

```diff
-   },
-   38884: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => ar,
-       d: () => er
-     });
-     var pr = tr(72),
-       sr = tr(1669),
-       Kr = tr(2282),
-       Cr = tr(38878),
-       br = tr(674),
-       kr = tr(1218),
-       Sr = tr.n(kr),
-       Rr = tr(1423);
-     const Nr = [yr()];
- 
- ... (7 more removed lines; see GitHub link above)
+     var FU = yU(40762),
+       eU = yU(40229);
+     var lU = yU(40157),
+       sU = yU(40100),
+       rU = yU(40745),
+       aU = yU(40755),
+       OU = yU(40134),
+       JU = yU(40141),
+       GU = yU(40151);
+     const YU = sU.c.GLSL;
+     class QU {
+       constructor(UU, oU) {
+         this.name = UU, this.kC = oU, this.uniqueId = void 0, this.checkReadyOnlyOnce = !1, this._blockDirtyMechanism = !1, this.disposers = [], this.fW = {
+           addOnce: UU => {
+             this.disposers.push(UU)
+           }
+ ... (33 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L266` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L258) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L266)

```diff
-       return Nr.find((Lr => null !== Lr.source && Lr.source === rr))
+       return AU.has(UU)
```

#### 22. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L270` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L262) · [Before (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L270)

```diff
-       clearTimeout(rr.timeout), rr.source = null, rr.direction = null, rr.writtenAngle = null, rr.mV && (rr.mV.style.rotate = "")
+       AU.add(UU)
```

#### 23. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L272-L274` → after: `L264-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L264-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L264-L283) · [Before (L272-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L272-L274)

```diff
-     const ar = (0, pr.memo)((function() {
-       const [, rr] = (0, pr.useReducer)((rr => rr + 1), 0);
-       return (0, sr.d)("damagedByOtherPlayer", (Lr => {
+     const xU = {
+       create: (UU, oU) => ((0, lU.r)(UU, new QU(UU.name, oU)), JU.e.defines()),
+       write: () => {},
+       addFeature: (UU, oU) => {
+         const yU = UU.mirror;
+         oU.feature === aU.h && oU.state.dirLightCount > 0 && (UU.disableLighting = !0, (0, OU.eb)(UU)), "BLOXD_LIGHTING" in oU.defines && (0, eU.i)(yU), oU.feature === rU.i && ((0, FU.m)(oU.state, YU), function(UU, oU) {
+           const yU = UU.iW().Ep();
+           setTimeout((() => {
+             yU.atlasArrays(oU.sources).then((yU => {
+               (0, FU.e)(UU, oU, yU.map((UU => ({
+                 atlas: UU,
+                 layers: UU.layers
+               }))), yU[0].layerWidth, YU)
+             })).catch((UU => {
+               console.error("Failed to build the atlas's texture arrays", UU)
+             }))
+ ... (4 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L276-L277` → after: `L285-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L285-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L285-L286) · [Before (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L276-L277)

```diff
-           CL: tr,
-           direction: pr
+           data: qU,
+           sets: RU
```

#### 25. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L279-L296` → after: `L288-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L288-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L288-L292) · [Before (L279-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L279-L296)

```diff
-         const sr = tr || "nonDirectional",
-           Kr = function(rr) {
-             var Lr;
-             const tr = null !== (Lr = qr(rr)) && void 0 !== Lr ? Lr : Nr.find((rr => null === rr.source));
-             if (tr) return tr;
-             const pr = {
-               source: null,
-               direction: null,
-               mV: null,
-               timeout: void 0,
-               writtenAngle: null
-             };
-             return Nr.push(pr), pr
-           }(sr);
-         clearTimeout(Kr.timeout), Kr.source = sr, Kr.direction = pr, Kr.timeout = setTimeout((() => {
-           Br(Kr), rr()
- ... (2 more removed lines; see GitHub link above)
+         var DU;
+         (bU(UU), qU) && (UU.uvSet = null !== (DU = null === RU || void 0 === RU ? void 0 : RU.coordinatesIndex) && void 0 !== DU ? DU : 0, (0, lU.eb)(UU.matrix, null !== RU && void 0 !== RU ? RU : {}))
+       },
+       cube: bU,
+       canvas: (UU, oU, yU) => {
```

#### 26. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L298-L299` → after: `L294-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L294-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L294-L299) · [Before (L298-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L298-L299)

```diff
-           killer: tr,
-           victim: pr
+           width: qU,
+           height: RU,
+           mipmaps: DU,
+           samplingMode: VU = GU.h.trilinear,
+           hasAlpha: kU = !1,
+           wrap: MU = GU.c.clamp
```

#### 27. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L301-L320` → after: `L301-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L301-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L301-L357) · [Before (L301-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L301-L320)

```diff
-         const sr = tr.local && qr(pr.id);
-         sr && (Br(sr), rr())
-       })), (0, pr.useEffect)((() => {
-         const rr = (0, Cr.f)("turnDamageIndicators", er);
-         return () => {
-           rr(), Nr.forEach(Br)
-         }
-       }), []), (0, Rr.jsx)("div", {
-         className: "DirectionalDamage",
-         children: Nr.map(((rr, Lr) => (0, Rr.jsx)("div", {
-           ref: Lr => {
-             rr.mV = Lr
-           },
-           className: Sr()("DamageIndicator", {
-             DamageIndicatorFullCircle: (0, br.R)(rr.direction),
-             DamageIndicatorIdle: null === rr.source
- ... (4 more removed lines; see GitHub link above)
+         const ZU = function(UU) {
+             return UU.getContext("2d", {
+               willReadFrequently: !0
+             }), UU
+           }(UU.Ep().createCanvas(qU, RU)),
+           nU = new GU.k("2d", {
+             kind: "canvas",
+             width: qU,
+             height: RU,
+             canvas: ZU
+           }, {
+             samplingMode: VU,
+             wrapU: MU,
+             wrapV: MU,
+             noMipmap: !DU,
+             invertY: !0
+ ... (41 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L322-L326` → after: `L359-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L359-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L359-L409) · [Before (L322-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L322-L326)

```diff
-     function er(rr) {
-       for (const Lr of Nr) {
-         if (null === Lr.source || (0, br.R)(Lr.direction)) continue;
-         const tr = Lr.direction - rr;
-         tr !== Lr.writtenAngle && (Lr.writtenAngle = tr, Lr.mV.style.rotate = `${tr}rad`)
+     function tU() {
+       throw new Error("Lite has no WebGL engine, Babylon particles or Babylon picks")
+     }
+     const gU = {
+       dDU: tU,
+       cZU: (UU, oU) => {
+         const yU = new vU(UU.engine, qU.c.FromArray(oU.clearColor), qU.Color3.FromArray(oU.ambientColor));
+         (0, VU.e)(xU, yU), UU.kC = yU,
+           function(UU, oU) {
+             const yU = Object.assign((0, NU.f)(UU, "camera"), {
+               layerMask: 268435455
+             });
+             UU.model.nodes.setWorldSource(yU.row, UU.model.view.worldMatrix), UU.camera = oU.activeCamera = yU
+           }(UU, yU), (0, RU.i)(UU, ((UU, oU, yU) => (0, DU.h)(UU, oU, yU, kU.c)))
+       },
+       uZU: () => {},
+ ... (35 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L329-L362` → after: `L412-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L412-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L412-L413) · [Before (L329-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L329-L362)

```diff
-   },
-   38889: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       d: () => Hr,
-       g: () => fr
-     });
-     var pr = tr(72),
-       sr = tr(26),
-       Kr = tr(38878),
-       Cr = tr(38897),
-       br = tr(38629),
-       kr = tr(38735),
-       Sr = tr(2237),
-       Rr = tr(2282),
-       Nr = tr(1423);
-     const yr = 20 * Math.PI / 180,
- ... (18 more removed lines; see GitHub link above)
+     var SU = yU(44520),
+       dU = yU(41719);
```

#### 30. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L365-L379` → after: `L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L416) · [Before (L365-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L365-L379)

```diff
-       const Lr = "combat" === rr.kind || "explosion" === rr.kind,
-         tr = null !== Zr && null !== rr.writtenAngle && function(rr, Lr, tr, pr) {
-           const sr = Lr.width / 3.8,
-             Kr = (pr ? .7 : .35) * sr + 1,
-             Cr = (pr ? .175 : .1) * sr + 1,
-             br = Lr.width / 2 - Cr,
-             kr = Math.sin(rr),
-             Sr = Math.cos(rr),
-             Rr = Lr.left + Lr.width / 2 + kr * br,
-             Nr = Lr.top + Lr.height / 2 - Sr * br,
-             yr = Math.abs(Sr) * Kr + Math.abs(kr) * Cr,
-             qr = Math.abs(kr) * Kr + Math.abs(Sr) * Cr;
-           return tr.some((rr => Rr + yr > rr.left - wr && Rr - yr < rr.right + wr && Nr + qr > rr.top - wr && Nr - qr < rr.bottom + wr))
-         }(rr.writtenAngle, Zr, vr, Lr);
-       tr !== rr.away && rr.mV && (rr.away = tr, rr.mV.classList.toggle("SoundCueAway", tr))
+       return Math.max(4, 4 * Math.ceil(UU / 4))
```

#### 31. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L383-L385` → after: `L419-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L419-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L419-L426) · [Before (L383-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L383-L385)

```diff
-     function gr(rr) {
-       var Lr;
-       clearTimeout(rr.timeout), null === (Lr = rr.fade) || void 0 === Lr || Lr.cancel(), rr.fade = null, rr.kind = null, rr.writtenAngle = null, rr.away = !1, rr.mV && (rr.mV.className = "SoundCue SoundCueIdle", rr.mV.style.rotate = "")
+     function XU(UU, oU, yU, qU) {
+       const RU = UU.createBuffer({
+         label: qU,
+         size: uU(oU.byteLength),
+         usage: yU,
+         mappedAtCreation: !0
+       });
+       return new Uint8Array(RU.getMappedRange(), 0, oU.byteLength).set(new Uint8Array(oU.buffer, oU.byteOffset, oU.byteLength)), RU.unmap(), RU
```

#### 32. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L389-L411` → after: `L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L430) · [Before (L389-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L389-L411)

```diff
-       var tr, pr, sr;
-       const Kr = performance.now();
-       if (Math.abs((0, Cr.I)(jr, Lr)) < yr || Kr - (null !== (tr = qr.get(rr)) && void 0 !== tr ? tr : -1 / 0) < 250) return;
-       qr.set(rr, Kr), null === (pr = er) || void 0 === pr || pr();
-       const br = function(rr, Lr) {
-           const tr = ar.find((tr => tr.kind === rr && Math.abs((0, Cr.I)(tr.direction, Lr)) < Br));
-           if (tr) return tr;
-           return ar.find((rr => null === rr.kind)) || ar.reduce(((rr, Lr) => Lr.shownAt < rr.shownAt ? Lr : rr))
-         }(rr, Lr),
-         kr = br.mV;
-       kr && (clearTimeout(br.timeout), null === (sr = br.fade) || void 0 === sr || sr.cancel(), br.kind = rr, br.direction = Lr, br.shownAt = Kr, kr.className = `SoundCue SoundCue-${rr}`, br.away = !1, lr(br, jr), xr(br), br.fade = kr.animate([{
-         opacity: 1
-       }, {
-         opacity: 1,
-         offset: .5
-       }, {
- ... (7 more removed lines; see GitHub link above)
+       return Math.floor(Math.log2(Math.max(UU, oU))) + 1
```

#### 33. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L414-L416` → after: `L433-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L433-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L433-L489) · [Before (L414-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L414-L416)

```diff
-     function lr(rr, Lr) {
-       const tr = rr.direction - Lr;
-       tr !== rr.writtenAngle && rr.mV && (rr.writtenAngle = tr, rr.mV.style.rotate = `${tr}rad`, xr(rr))
+     function WU(UU, oU, yU, qU, RU, DU) {
+       const VU = UU.createTexture({
+           label: DU,
+           size: {
+             width: yU,
+             height: qU,
+             depthOrArrayLayers: RU
+           },
+           format: "rgba8unorm",
+           mipLevelCount: EU(yU, qU),
+           usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
+         }),
+         kU = (oU, yU, qU, DU) => {
+           UU.queue.writeTexture({
+             texture: VU,
+             mipLevel: yU
+ ... (41 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L420-L421` → after: `L497-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L497-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L497-L501) · [Before (L420-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L420-L421)

```diff
-       jr = rr;
-       for (const Lr of ar) null !== Lr.kind && lr(Lr, rr)
+       if (UU.startsWith("data:")) {
+         const oU = UU.search(/[;,]/);
+         return `data:${oU>5?UU.slice(5,oU):""} URL of ${UU.length} characters`
+       }
+       return UU.length > 80 ? `${UU.slice(0,80)}...` : UU
```

#### 35. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L423-L427` → after: `L503-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L503-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L503-L534) · [Before (L423-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L423-L427)

```diff
-     const ur = (0, pr.memo)((function() {
-         const rr = (0, pr.useRef)(null);
-         return (0, pr.useEffect)((() => {
-           const Lr = rr.current,
-             tr = () => {
+     async function fU(UU) {
+       const oU = await fetch(UU);
+       if (!oU.ok) throw new Error(`${iU(UU)}: ${oU.status} ${oU.statusText}`);
+       return createImageBitmap(await oU.blob(), cU)
+     }
+     async function Uo(UU) {
+       const oU = await fU(UU),
+         yU = new OffscreenCanvas(oU.width, oU.height),
+         qU = yU.getContext("2d", {
+           willReadFrequently: !0
+         });
+       if (!qU) throw new Error("No 2D context to decode an image");
+       qU.drawImage(oU, 0, 0);
+       const {
+         data: RU
+       } = qU.getImageData(0, 0, oU.width, oU.height);
+ ... (16 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L429-L477` → after: `L536-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L536-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L536-L557) · [Before (L429-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L429-L477)

```diff
-                 anywhere: rr,
-                 boxes: tr
-               } = (0, kr.d)();
-               Lr.classList.toggle("SoundDirectionsHidden", rr), Zr = Lr.getBoundingClientRect(), vr = tr;
-               for (const Lr of ar) xr(Lr)
-             };
-           let pr = 0;
-           const sr = () => {
-             cancelAnimationFrame(pr), pr = requestAnimationFrame((() => {
-               pr = requestAnimationFrame(tr)
-             }))
-           };
-           tr(), er = tr, window.addEventListener("resize", sr);
-           const Kr = (0, kr.j)(tr),
-             Cr = new ResizeObserver(tr);
-           return Cr.observe(Lr), () => {
- ... (33 more removed lines; see GitHub link above)
+                 pixels: oU,
+                 width: yU
+               } = await Uo(UU);
+               return {
+                 pixels: oU,
+                 layerWidth: yU,
+                 layers: oU.byteLength / (yU * yU * 4)
+               }
+             }(UU)
+           }))),
+           qU = yU[0].layerWidth;
+         return (0, SU.c)(yU, qU, UU.limits.maxTextureArrayLayers).map(((yU, RU) => {
+           let {
+             pixels: DU,
+             layers: VU
+           } = yU;
+ ... (6 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L495-L506` → after: `L592-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L592-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L592-L594) · [Before (L495-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L495-L506)

```diff
-       let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-         tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       (0, pr.useEffect)((() => rr ? function() {
-         const rr = {
-           element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
-         };
-         return sr.add(rr), Cr(), () => {
-           sr.delete(rr) && Cr()
-         }
-       }(Lr) : void 0), [rr, Lr]), (0, pr.useEffect)((() => {
-         rr && Cr()
-       }), [rr, tr])
+       for (const oU of (0, dU.j)(UU))
+         if (!qo.has((0, dU.i)(oU))) return !1;
+       return !0
```

#### 38. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L509-L522` → after: `L597-L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L597-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L597-L600) · [Before (L509-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L509-L522)

```diff
-     function kr() {
-       const rr = [];
-       for (const {
-           element: tr
-         }
-         of sr) {
-         var Lr;
-         if (null === tr) return {
-           anywhere: !0,
-           boxes: []
-         };
-         const pr = null === (Lr = tr.current) || void 0 === Lr ? void 0 : Lr.getBoundingClientRect();
-         pr && pr.width > 0 && rr.push(pr)
-       }
+     function Do(UU) {
+       const oU = qo.get(UU);
+       if (!oU) return null;
+       const [yU, qU, RU] = oU;
```

#### 39. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L524-L525` → after: `L602-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L602-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L602-L604) · [Before (L524-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L524-L525)

```diff
-         anywhere: !1,
-         boxes: rr
+         srcFactor: yo.get(yU),
+         dstFactor: yo.get(qU),
+         operation: RU
```

#### 40. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L530-L532` → after: `L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L610) · [Before (L530-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L530-L532)

```diff
-       return Kr.add(rr), () => {
-         Kr.delete(rr)
-       }
+       Vo = UU
```

#### 41. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L534-L540` → after: `L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L612) · [Before (L534-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L534-L540)

```diff
-   },
-   38707: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => sr,
-       d: () => Kr
-     });
-     let pr = !1;
+     const Mo = new WeakSet;
```

#### 42. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L542-L543` → after: `L614-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L614-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L614-L615) · [Before (L542-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L542-L543)

```diff
-     function sr() {
-       return pr
+     function Zo(UU) {
+       return Mo.has(UU)
```

#### 43. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L546-L547` → after: `L618-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L618-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L618-L621) · [Before (L546-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L546-L547)

```diff
-     function Kr(rr) {
-       return pr !== rr && (pr = rr, !0)
+     function no(UU, oU, yU, qU) {
+       let RU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+       var DU;
+       Zo(UU) || (null === (DU = Vo) || void 0 === DU || DU(oU, yU, qU, RU))
```

#### 44. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L549-L612` → after: `L623-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L623-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L623-L645) · [Before (L549-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L549-L612)

```diff
-   },
-   43434: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       startPadGameplay: () => jr
-     });
-     tr(43318);
-     var pr = tr(43326),
-       sr = tr(2704),
-       Kr = tr(26),
-       Cr = tr(41409),
-       br = tr(2587),
-       kr = tr(41438),
-       Sr = tr(33),
-       Rr = tr(2600),
-       Nr = tr(40685),
-       yr = tr(10268),
- ... (48 more removed lines; see GitHub link above)
+     class To {
+       constructor(UU) {
+         this.resources = UU, this.matrixKey = {
+           capacity: 0
+         }, this.attributesKey = {
+           capacity: 0
+         }, this.inputs = Object.create(null);
+         for (let oU = 0; oU < 4; oU++) this.inputs[`world${oU}`] = new po(this.matrixKey, 16 * oU, 64, 4)
+       }
+       release() {
+         this.resources.liveUploads.delete(this), this.resources.bufferDeleted(this.matrixKey), this.resources.bufferDeleted(this.attributesKey)
+       }
+       bind(UU, oU) {
+         this.resources.liveUploads.add(this), this.resources.vertexBufferCreated(this.matrixKey, UU, !0), oU && this.resources.vertexBufferCreated(this.attributesKey, oU, !0)
+       }
+     }
+ ... (7 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L614-L715` → after: `L647-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L647-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L647-L652) · [Before (L614-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L614-L715)

```diff
-         }
-       };
-     var xr = tr(43344);
-     tr(39914), tr(10159);
-     tr(10171).b;
-     const jr = () => {
-       const rr = (0, xr.d)((() => {
-           const rr = {
-             x: 0,
-             y: 0,
-             magnitude: 0,
-             headingOffset: 0,
-             jumpHeld: !1,
-             jumpPressedSinceTick: !1,
-             crouchHeld: !1,
-             running: !1,
- ... (86 more removed lines; see GitHub link above)
+           of yU) RU += VU;
+         for (const {
+             name: VU,
+             offset: kU,
+             size: MU,
+             type: ZU
```

#### 46. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L717-L722` → after: `L654-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L654-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L654-L787) · [Before (L717-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L717-L722)

```diff
-         })()),
-         Lr = (0, pr.d)(),
-         tr = null,
-         Kr = null;
-       return () => {
-         rr(), Lr(), null === tr || void 0 === tr || tr(), null === Kr || void 0 === Kr || Kr()
+           of yU) qU[VU] = new po(this.attributesKey, 4 * kU, 4 * RU, MU, !0, ZU);
+         this.rowStride = RU, UU.JyU.set(oU, this);
+         const DU = oU.isVerticesDataPresent;
+         oU.isVerticesDataPresent = (UU, yU) => UU in qU || DU.call(oU, UU, yU)
+       }
+       attach(UU, oU) {
+         this.matrices = UU, this.attributes = oU, this.bind(UU, oU), this.mirror(UU, UU.length, UU.length / 16)
+       }
+       rebind() {
+         this.bind(this.matrices, this.attributes)
+       }
+       DqU(UU) {
+         this.matrices && this.resources.vertexBufferUpdated(this.matrixKey, this.matrices, 0, UU ? 64 * UU : void 0)
+       }
+       VqU() {
+         this.attributes && this.resources.vertexBufferUpdated(this.attributesKey, this.attributes)
+ ... (118 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L745` → after: `L792-L824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L792-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L792-L824) · [Before (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L745)

```diff
-       Lr.heading = rr.heading, Lr.pitch = rr.pitch
+       UU._renderables.push(oU)
+     }
+ 
+     function eo(UU) {
+       return UU._device
+     }
+ 
+     function so(UU) {
+       var oU, yU;
+       return null !== (oU = null === (yU = UU._frameGraph) || void 0 === yU ? void 0 : yU._tasks) && void 0 !== oU ? oU : []
+     }
+ 
+     function ro(UU) {
+       return UU._currentEncoder
+     }
+ 
+ ... (17 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L749-L750` → after: `L832-L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L832-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L832-L876) · [Before (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L749-L750)

```diff
-       const tr = Lr - rr;
-       return tr - sr * Math.floor((tr + Math.PI) / sr)
+       let yU = Yo.get(UU);
+       if (!yU) {
+         yU = {
+           module: UU.createShaderModule({
+             label: "placeholder",
+             code: "@vertex fn v() -> @builtin(position) vec4f { return vec4f(0.0, 0.0, 0.0, 1.0); }\n@fragment fn f() -> @location(0) vec4f { return vec4f(0.0); }"
+           }),
+           pipelines: new Map
+         }, Yo.set(UU, yU)
+       }
+       const qU = `${oU._colorFormat}|${oU._depthStencilFormat}|${oU._sampleCount}`;
+       let RU = yU.pipelines.get(qU);
+       if (!RU) {
+         var DU;
+         const {
+           module: VU
+ ... (29 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L754` → after: `L880-L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L880-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L880-L882) · [Before (L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L754)

```diff
-       return rr + br(rr, Lr) * tr
+       const qU = oU.eye,
+         RU = oU.viewMatrix;
+       UU[0] = qU[0] + RU[2] * yU, UU[1] = qU[1] + RU[6] * yU, UU[2] = qU[2] + RU[10] * yU
```

#### 50. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L757-L760` → after: `L901-L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L901-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L901-L917) · [Before (L757-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L757-L760)

```diff
-     function Sr(rr) {
-       if (!Number.isFinite(rr)) return rr;
-       const Lr = rr - sr * Math.floor(rr / sr);
-       return Lr < sr ? Lr : 0
+     function Io(UU, oU, yU) {
+       const {
+         up: qU,
+         mieDirectionalG: RU
+       } = UU, DU = 1 - So(1 - Math.exp(oU[1] / 45e4), 0, 1), VU = UU.rayleigh - (1 - DU), kU = Math.hypot(oU[0], oU[1], oU[2]), MU = kU > 0 ? 1 / kU : 0, ZU = yU.sunDir;
+       for (let PU = 0; PU < 3; PU++) ZU[PU] = oU[PU] * MU;
+       const nU = ZU[0] * qU[0] + ZU[1] * qU[1] + ZU[2] * qU[2],
+         TU = 1e3 * Math.max(0, 1 - Math.exp(-(to - Math.acos(So(nU, -1, 1))) / 1.5));
+       yU.sunE = TU;
+       const hU = .2 * UU.turbidity * 1e-17 * UU.mieCoefficient;
+       for (let PU = 0; PU < 3; PU++) {
+         const UU = go[PU] * VU,
+           oU = Lo[PU] * hU,
+           qU = TU / (UU + oU);
+         yU.inScatterR[PU] = UU * qU, yU.inScatterM[PU] = oU * qU, yU.extinctionBeta[PU] = 8400 * UU + 1250 * oU
+       }
+ ... (1 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L764` → after: `L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L947) · [Before (L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L764)

```diff
-       return rr + br(rr, Lr)
+       return oU ? `${oU}${UU[0].toUpperCase()}${UU.slice(1)}` : UU
```

#### 52. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L768` → after: `L951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L951) · [Before (L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L768)

```diff
-       return rr < .5 ? 4 * rr * rr * rr : 1 - (-2 * rr + 2) ** 3 / 2
+       return Xo.replace(new RegExp(`\\b(${Eo.join("|")})\\b`, "g"), (oU => Wo(oU, UU)))
```

#### 53. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L771-L772` → after: `L954-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L954-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L954-L962) · [Before (L771-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L771-L772)

```diff
-     function yr(rr) {
-       return Math.max(-pr, Math.min(pr, rr))
+     function io(UU, oU, yU) {
+       return {
+         position: oU,
+         exposure: `${UU}.exposure`,
+         turbidity: `${UU}.turbidity`,
+         rayleigh: `${UU}.rayleigh`,
+         zenithOffset: `${UU}.zenithOffset`,
+         tint: yU
+       }
```

#### 54. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L776-L777` → after: `L971-L988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L971-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L971-L988) · [Before (L776-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L776-L777)

```diff
-       const pr = Math.cos(Lr);
-       return tr[0] = pr * Math.sin(rr), tr[1] = -Math.sin(Lr), tr[2] = pr * Math.cos(rr), tr
+       let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
+         RU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : !qU;
+       const DU = UU => Wo(UU, qU),
+         {
+           position: VU,
+           exposure: kU,
+           turbidity: MU,
+           rayleigh: ZU,
+           zenithOffset: nU,
+           tint: TU
+         } = oU,
+         hU = `let radiance = ${DU("earthSkyRadiance")}(${DU("EarthSkyInput")}(normalize(toSky), normalize(toSky + ${nU}), ${UU}.sun, ${UU}.up, ${MU}, ${ZU}, ${UU}.mieStrength, ${UU}.mieFocus));`;
+       if (!RU) return `\tlet toSky = ${VU} - ${UU}.viewFrom;\n\t${hU}\n\t${yU} = ${DU("earthSkyColour")}(radiance, ${kU}) * ${TU};\n`;
+       const [PU, pU] = fo, {
+         texture: mU,
+         sampler: CU
+ ... (2 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L780-L782` → after: `L991-L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L991-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L991-L1054) · [Before (L780-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L780-L782)

```diff
-     function Br(rr, Lr, tr, pr) {
-       const sr = Math.sqrt(rr * rr + tr * tr);
-       return sr < Kr && Math.abs(Lr) < Kr || (sr >= Kr && (pr.heading = Math.atan2(rr, tr)), pr.pitch = yr(Math.atan2(-Lr, sr) + 0)), pr
+     function yy(UU, oU) {
+       return `fn ${UU}(fromEye: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = ${oU}.y;\n\tlet fogEnd = ${oU}.z;\n\tlet fogDensity = ${oU}.w;\n\tlet dist = length(fromEye);\n\tif (3.0 == ${oU}.x) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if … [truncated]
+     }
+     var qy = yU(8139);
+     const Ry = new Map([
+       ["float", {
+         wgsl: "f32",
+         align: 1,
+         floats: 1
+       }],
+       ["vec2", {
+         wgsl: "vec2f",
+         align: 2,
+         floats: 2
+       }],
+       ["vec3", {
+ ... (48 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L786` → after: `L1153-L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1153-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L1153-L1167) · [Before (L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L786)

```diff
-       return Br(rr[0], rr[1], rr[2], Lr)
+       const yU = `${No.j}.lit != 0u`,
+         qU = {
+           ...oU,
+           luminance: `${UU}.exposure`,
+           turbidity: `${UU}.turbidity`,
+           rayleigh: `${UU}.rayleigh`,
+           yCameraOffset: `${UU}.zenithOffset.y`,
+           fogColour: `${UU}.fogColour`,
+           sunOpacity: `${UU}.sunOpacity`,
+           moonOpacity: `${UU}.moonOpacity`,
+           starOpacity: `${UU}.starOpacity`,
+           skyLightColour: `select(vec3f(1.0), ${UU}.skyLightColour, ${yU})`,
+           ambientLightColour: `select(vec3f(1.0), ${UU}.ambientLightColour, ${yU})`
+         };
+       return `BloxdSkyIn(${Cy.map((UU=>qU[UU])).join(", ")})`
```

#### 57. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L790` → after: `L1171-L1184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1171-L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L1171-L1184) · [Before (L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L790)

```diff
-       return Br(Lr[0] - rr[0], Lr[1] - rr[1], Lr[2] - rr[2], tr)
+       const qU = function(UU, oU) {
+           return {
+             position: `${UU}.position`,
+             exposure: `${UU}.luminance`,
+             turbidity: `${UU}.turbidity`,
+             rayleigh: `${UU}.rayleigh`,
+             zenithOffset: `vec3f(${oU}.zenithOffset.x, ${UU}.yCameraOffset, ${oU}.zenithOffset.z)`,
+             tint: `${UU}.tint`
+           }
+         }("bloxdSpIn", UU),
+         RU = io(UU, qU.position, qU.tint),
+         DU = Object.keys(qU).filter((UU => qU[UU] !== RU[UU])).map((UU => `all(vec3f(${qU[UU]}) == vec3f(${RU[UU]}))`)),
+         VU = oy(UU, RU, "let bloxdSpPlain", !0 === yU ? "" : oU, yU);
+       return `fn ${qy.g}(bloxdSpIn: BloxdSkyIn) -> BloxdSky {\n\tif (${DU.join(" && ")}) {\n${VU.replace(/^\t/gm,"\t\t")}\t\treturn BloxdSky(bloxdSpPlain);\n\t}\n${oy(UU,qU,"let bloxdSpColour",oU)}\treturn BloxdSky(bloxdSpColour);\n}\n`
```

#### 58. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L792-L801` → after: `L1186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L1186) · [Before (L792-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L792-L801)

```diff
-   },
-   38701: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => kr
-     });
-     var pr = tr(375),
-       sr = tr(26),
-       Kr = tr(38707),
-       Cr = tr(1864),
-       br = tr(2309);
+     const Fy = "bloxdSpSkyPixel";
```

#### 59. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L804-L809` → after: `L1189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L1189) · [Before (L804-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L804-L809)

```diff
-       var tr, kr, Sr;
-       if (!sr.d.get("isKeydownEnabled") || rr.repeat) return;
-       const Rr = rr.code;
-       "Escape" === rr.key ? (0, Cr.j)(rr) : null !== (tr = br.u.OpenSettings) && void 0 !== tr && tr.includes(Rr) ? (0, Cr.P)(rr, pr.o.SETTINGS) : null !== (kr = br.u.OpenCharacterCustomization) && void 0 !== kr && kr.includes(Rr) ? (0, Kr.c)() || (0, Cr.P)(rr, pr.o.CUSTOMISATION … [truncated]
-         showDebugOverlay: !sr.d.get("showDebugOverlay")
-       })
+       return UU ? `\n\t${Fy} = ${oU};\n` : ""
```

#### 60. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L811-L823` → after: `L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L1191) · [Before (L811-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L811-L823)

```diff
-   },
-   38997: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => Br,
-       f: () => qr,
-       j: () => Nr,
-       l: () => yr
-     });
-     const pr = "Plugin|SeasonPass|RewardsCredited",
-       sr = 40;
-     const Kr = "Plugin|RankBenefits|Popup",
-       Cr = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
-       br = 32;
+     const ly = `\t\tlet bloxdSpBox = bloxdSpD * (0.5 / max(max(abs(bloxdSpD.x), abs(bloxdSpD.y)), abs(bloxdSpD.z)));\n\t\tvar bloxdSpUvw = (${py}.cubeMatrix * vec4f(bloxdSpBox, 1.0)).xyz;\n\t\tif (${py}.cubeOppositeZ != 0.0) {\n\t\t\tbloxdSpUvw.z = -bloxdSpUvw.z;\n\t\t}\n\t\tvar  … [truncated]
```

#### 61. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L825-L838` → after: `L1193-L1261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1193-L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L1193-L1261) · [Before (L825-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L825-L838)

```diff
-     function kr(rr) {
-       if ("object" !== typeof rr || null === rr) return null;
-       const {
-         benefit: Lr,
-         titleKey: tr,
-         textKey: pr,
-         params: sr,
-         lapsed: Kr,
-         textKeyNoPurchase: kr,
-         details: Sr,
-         noteKey: Rr,
-         onlyWhereSold: Nr
-       } = rr;
-       if (yr = Lr, !Cr.includes(yr) || "string" !== typeof tr || "string" !== typeof pr || "boolean" !== typeof Kr) return null;
+     function sy(UU, oU) {
+       if (!UU) return "";
+       const yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? "fn bloxdSetCloudCover(bloxdSpCover: f32) {\n}\n" : "";
+       if (!oU) return `fn ${qy.g}(bloxdSpIn: BloxdSkyIn) -> BloxdSky {\n\treturn BloxdSky(vec3f(0.0));\n}\nfn ${qy.f}(bloxdSpDirection: vec3f) -> vec3f {\n\treturn vec3f(0.0);\n}\n${yU}`;
+       const qU = No.e,
+         RU = No.u,
+         DU = py;
+       return `${Zy.wgsl}@group(${qU}) @binding(${RU.lookup}) var ${ny.texture}: texture_2d<f32>;\n@group(${qU}) @binding(${RU.lookupSampler}) var ${ny.sampler}: sampler;\n@group(${qU}) @binding(${RU.uniform}) var<uniform> ${DU}: ${ky};\n@group(${qU}) @binding(${RU.cube}) var blox … [truncated]
+     }
+     const ry = /^\s*#(ifdef|ifndef|if|elif|else|endif|define|undef)\b(.*)$/;
+ 
+     function ay(UU, oU) {
+       const yU = new Map(oU),
+         qU = [],
+         RU = [],
+         DU = () => 0 === RU.length || RU[RU.length - 1].active;
+ ... (53 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L840-L865` → after: `L1263-L1371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1263-L1371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L1263-L1371) · [Before (L840-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L840-L865)

```diff
-       const qr = {};
-       if ("object" === typeof sr && null !== sr)
-         for (const [Cr, br] of Object.entries(sr)) "string" !== typeof br && "number" !== typeof br || (qr[Cr] = br);
-       const Br = Array.isArray(Sr) ? Sr.filter((rr => "string" === typeof rr)).slice(0, br) : [];
-       return {
-         benefit: Lr,
-         titleKey: tr,
-         textKey: pr,
-         params: qr,
-         lapsed: Kr,
-         ..."string" === typeof kr ? {
-           textKeyNoPurchase: kr
-         } : {},
-         ...Br.length > 0 ? {
-           details: Br
-         } : {},
- ... (10 more removed lines; see GitHub link above)
+       const qU = null !== (yU = UU.match(/defined|\d+(\.\d+)?|\w+|&&|\|\||==|!=|>=|<=|[()!<>]/g)) && void 0 !== yU ? yU : [];
+       let RU = 0;
+       const DU = () => qU[RU],
+         VU = () => qU[RU++],
+         kU = UU => {
+           const yU = /^\d/.test(UU) ? UU : oU.get(UU);
+           return "string" === typeof yU ? parseInt(yU) : Number.NaN
+         },
+         MU = () => {
+           const UU = VU();
+           if ("!" === UU) return !MU();
+           if ("(" === UU) {
+             const UU = nU();
+             return VU(), UU
+           }
+           if ("defined" === UU) {
+ ... (93 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L868` → after: `L1374-L1580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1374-L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L1374-L1580) · [Before (L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L868)

```diff
-       Rr = rr
+       return Math.ceil(UU * UU / 32)
+     }
+     const qq = 8192,
+       Rq = 1 << 18,
+       Dq = 65536,
+       Vq = 294912,
+       kq = 128,
+       Mq = 4096,
+       Zq = 16,
+       nq = 16385,
+       Tq = 81921,
+       hq = 147457,
+       Pq = 4194304;
+     const pq = [0, 0, 0],
+       mq = [0, 0, 0];
+ 
+ ... (191 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L873` → after: `L1609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L1609) · [Before (L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L873)

```diff
-       return Rr = null, rr
+       return `${rq(UU)}${aq(UU,!1,!1,!0)}struct BloxdSpVolumeBox {\n\tlo: vec3i,\n\tfirst: u32,\n\tsize: vec3u,\n}\nstruct BloxdSpVolumeWork {\n\tlight: vec3f,\n\tboxes: u32,\n\tbox: array<BloxdSpVolumeBox, ${sq.c}>,\n}\n@group(${UU.group}) @binding(${UU.work}) var<uniform> bloxd … [truncated]
```

#### 65. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L877` → after: `L1627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L1627) · [Before (L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L877)

```diff
-       return "refetchCode" === rr || "devDownloadJson" === rr || rr.startsWith("Plugin")
+       return `u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(${UU.texture}) - 1u)))`
```

#### 66. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L880-L929` → after: `L1636-L1637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1636-L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L1636-L1637) · [Before (L880-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L880-L929)

```diff
-     function Br(rr, Lr) {
-       if ("refetchCode" !== rr)
-         if ("Plugin|MobAiPlugin|ShowPetUi" !== rr)
-           if (rr !== pr)
-             if (rr !== Kr) Promise.all([tr.e(126), tr.e(127), tr.e(123), tr.e(124), tr.e(264)]).then((() => tr(54792))).then((tr => {
-               let {
-                 runClientGameMessage: pr
-               } = tr;
-               pr(rr, Lr)
-             })).catch((Lr => {
-               console.error(`Game message ${rr} failed`, Lr)
-             }));
-             else {
-               const pr = kr(Lr);
-               if (null === pr) return;
-               Promise.all([tr.e(147), tr.e(237)]).then((() => tr(54790))).then((rr => {
- ... (34 more removed lines; see GitHub link above)
+     function zq(UU) {
+       return `bloxdSpFlags(${UU})`
```

#### 67. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L931-L932` → after: `L1639-L1640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1639-L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L1639-L1640) · [Before (L931-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L931-L932)

```diff
-   },
-   41338: (rr, Lr, tr) => {
+     const vq = `${No.j}.eyePosition`;
+ 
```

#### 68. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L934-L939` → after: `L1642-L1644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1642-L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L1642-L1644) · [Before (L934-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L934-L939)

```diff
-       var Kr = {};
-       return Object.keys(pr).forEach((function(rr) {
-         Kr[rr] = pr[rr]
-       })), Kr.enumerable = !!Kr.enumerable, Kr.configurable = !!Kr.configurable, ("value" in Kr || Kr.initializer) && (Kr.writable = !0), Kr = tr.slice().reverse().reduce((function(tr, pr) {
-         return pr(rr, Lr, tr) || tr
-       }), Kr), sr && void 0 !== Kr.initializer && (Kr.value = Kr.initializer ? Kr.initializer.call(sr) : void 0, Kr.initializer = void 0), void 0 === Kr.initializer && (Object.defineProperty(rr, Lr, Kr), Kr = null), Kr
+       const DU = UU.indexOf(oU);
+       if (DU < 0 || UU.indexOf(oU, DU + 1) >= 0) throw new Error(`Lite's ${RU} program changed at the shader pack ${qU} hook: ${DU<0?"no":"more than one"} anchor (lite/${RU}ShaderPack.ts)`);
+       return UU.slice(0, DU) + yU + UU.slice(DU + oU.length)
```

#### 69. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L941-L945` → after: `L1646-L1680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1646-L1680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L1646-L1680) · [Before (L941-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L941-L945)

```diff
-     tr.d(Lr, {
-       d: () => pr
-     })
-   },
-   41336: (rr, Lr, tr) => {
+ 
+     function gq(UU) {
+       return UU.sunShadow || UU.airShadow
+     }
+ 
+     function Lq(UU, oU) {
+       return oU && gq(UU)
+     }
+     const Iq = {
+       group: No.e,
+       ...No.y
+     };
+ 
+     function Bq(UU, oU) {
+       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
+       if (!gq(UU)) return "";
+ ... (19 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L947-L952` → after: `L1682-L1690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1682-L1690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L1682-L1690) · [Before (L947-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L947-L952)

```diff
-       tr && Object.defineProperty(rr, Lr, {
-         enumerable: tr.enumerable,
-         configurable: tr.configurable,
-         writable: tr.writable,
-         value: tr.initializer ? tr.initializer.call(pr) : void 0
-       })
+       let RU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "trace";
+       if (!oU) return "";
+       const DU = (VU = "fragmentInputs.vPositionW", kU = UU.sunShadow ? {
+         normal: yU,
+         flags: qU
+       } : null, `\n\tbloxdSpShadowPosition = ${VU};\n${kU?`\tbloxdSpShadowNormal = normalize(${kU.normal});\n\tbloxdSpShadowEmissive = (${kU.flags} & ${Ho.e.emissive}u) != 0u;\n\tbloxdSpShadowFirstPerson = (${kU.flags} & ${Ho.i}u) != 0u;\n`:""}`);
+       var VU, kU;
+       return UU.sunShadow && ("mask" === RU || "maskEdge" === RU) ? `${DU}${MU="fragmentInputs.position",ZU="maskEdge"===RU,`\n\tbloxdSpShadowPixel = vec2i(${MU}.xy);\n${ZU?`\tbloxdSpShadowZ = ${MU}.z;\n\tbloxdSpShadowDz = vec2f(dpdx(${MU}.z), dpdy(${MU}.z));\n`:""}`}` : DU;
+       var MU, ZU
```

#### 71. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L954-L956` → after: `L1692-L10272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1692-L10272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/269.js#L1692-L10272) · [Before (L954-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/269.js#L954-L956)

```diff
-     tr.d(Lr, {
-       c: () => pr
-     })
+     const Sq = "bloxdSpTextureRotation",
+       dq = "bloxdSpTextureLayers",
+       uq = "bloxdSpOwnLayer",
+       Xq = `@group(${No.e}) @binding(${No.C}) var<storage, read> ${dq}: array<u32>;\n`;
+ 
+     function Eq(UU) {
+       const oU = "vertexOutputs.vPackTexture";
+       return `\t${oU} = ${dq}[min(u32(${UU}), arrayLength(&${dq}) - 1u)];\n${arguments.length>1&&void 0!==arguments[1]&&arguments[1]?`\t${oU} |= select(0u, 0x80000000u, (${oU} & 0xffffu) == u32(${UU}) + 1u);\n`:""}`
+     }
+ 
+     function Wq(UU) {
+       return void 0 !== UU.uv
+     }
+ 
+     function cq(UU) {
+       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
+ ... (8565 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/270.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/270.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3)

#### 1. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L4-L912` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/270.js#L4) · [Before (L4-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/270.js#L4-L912)

```diff
-   43672: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       LobbyManageView: () => wL
-     });
-     var pr = tr(72),
-       sr = tr(1703),
-       Kr = tr(39192),
-       Cr = tr(3664),
-       br = tr(3669),
-       kr = tr(3644),
-       Sr = tr(38790);
- 
-     function Rr() {
-       const [rr, Lr] = (0, pr.useState)(new Map);
-       return {
-         get: Lr => rr.get(Lr),
- ... (893 more removed lines; see GitHub link above)
+   39029: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L914-L981` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/270.js#L6) · [Before (L914-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/270.js#L914-L981)

```diff
-       var Lr;
-       let {
-         manage: tr,
-         lobbyName: pr
-       } = rr;
-       const {
-         t: Kr
-       } = (0, qr.z)(), {
-         state: Cr
-       } = tr, br = Rr(), kr = null !== (Lr = Cr.whitelist) && void 0 !== Lr ? Lr : [];
-       return (0, ir.jsxs)("div", {
-         className: "LobbyManagePage",
-         children: [(0, ir.jsxs)("div", {
-           className: "LobbyManageBox",
-           children: [(0, ir.jsx)(er.e, {
-             label: Kr("worldSocial:whoCanJoin")
- ... (52 more removed lines; see GitHub link above)
+       return "fetch" === UU || "timeout" === UU || "integrity" === UU ? "download" : "browser"
```

#### 3. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L1655-L1658` → after: `L13-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L13-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/270.js#L13-L16) · [Before (L1655-L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/270.js#L1655-L1658)

```diff
-       n: () => Sr,
-       q: () => Cr,
-       t: () => pr,
-       u: () => Kr
+       l: () => VU,
+       o: () => ZU,
+       p: () => qU,
+       s: () => DU
```

#### 4. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L1660-L1692` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/270.js#L18) · [Before (L1660-L1692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/270.js#L1660-L1692)

```diff
-     const pr = 2;
- 
-     function sr(rr, Lr, tr) {
-       const pr = rr.filter((rr => rr.name !== Lr)),
-         sr = pr.filter((rr => "none" === rr.role)).sort(((rr, Lr) => Lr.at - rr.at)),
-         Kr = pr.filter((rr => "none" !== rr.role)).sort(((rr, Lr) => tr.indexOf(rr.role) - tr.indexOf(Lr.role) || Lr.at - rr.at));
-       return [...rr.some((rr => rr.name === Lr)) && null !== Lr ? [Lr] : [], ...[...sr, ...Kr].map((rr => rr.name))]
-     }
- 
-     function Kr(rr, Lr) {
-       const tr = rr.banned.map((rr => rr.name)),
-         pr = new Set(tr);
-       return {
-         here: sr(rr.here, Lr, rr.roles.map((rr => rr.role))),
-         away: rr.away.filter((rr => !pr.has(rr.name))).map((rr => rr.name)),
-         banned: tr
- ... (17 more removed lines; see GitHub link above)
+     const RU = "https://discord.gg/playbloxd";
```

#### 5. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L1695-L1708` → after: `L21-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L21-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/270.js#L21-L36) · [Before (L1695-L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/270.js#L1695-L1708)

```diff
-       const tr = rr.here.find((rr => rr.name === Lr));
-       if (tr) return {
-         section: "here",
-         player: tr
-       };
-       const pr = rr.banned.find((rr => rr.name === Lr));
-       if (pr) return {
-         section: "banned",
-         bannedAt: pr.at
-       };
-       const sr = rr.away.find((rr => rr.name === Lr));
-       return sr ? {
-         section: "away",
-         player: sr
+       return "download" === UU ? {
+         icon: "wifi",
+         title: "wasmScreens:downloadFailedTitle",
+         help: "wasmScreens:downloadFailedHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+       } : "memory" === UU || "noContext" === UU || "graphicsLost" === UU ? {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${UU}Title`,
+         help: `wasmUnsupported:${UU}Help${oU?"App":""}`,
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
```

#### 6. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L1710` → after: `L38-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L38-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/270.js#L38-L44) · [Before (L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/270.js#L1710)

```diff
-         section: "gone"
+         icon: "face-dizzy",
+         title: oU ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
+         help: oU ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === UU ? "noWebAssemblyHelp" : "help"),
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:ok",
+         cancel: null
```

#### 7. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L1737-L1742` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/270.js#L50-L51) · [Before (L1737-L1742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/270.js#L1737-L1742)

```diff
-         gamemode: Kr,
-         roles: sr,
-         fixedRole: 0 !== sr.length || "none" === tr.role && !Kr ? null : tr.role,
-         kick: pr && tr.can.kick,
-         ban: tr.can.ban,
-         unban: !1
+         ...DU(UU, oU),
+         help: oU ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${UU}StillHelp`
```

#### 8. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L1764-L2019` → after: `L56-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L56-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/270.js#L56-L64) · [Before (L1764-L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/270.js#L1764-L2019)

```diff
-       let {
-         label: Lr,
-         icon: tr,
-         placeholder: sr,
-         onSubmit: Nr
-       } = rr;
-       const yr = (0, pr.useRef)(null),
-         [qr, Br] = (0, pr.useState)(""),
-         [ar, er] = (0, pr.useState)("Enter"),
-         [Zr, vr] = (0, pr.useState)(null);
-       (0, pr.useEffect)((() => {
-         if ("Success" !== ar && "Error" !== ar) return;
-         const rr = setTimeout((() => {
-           "Success" === ar && yr.current && (yr.current.value = "", Br("")), er("Enter")
-         }), "Success" === ar ? 1e3 : 4e3);
-         return () => {
- ... (240 more removed lines; see GitHub link above)
+       return {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${UU}Title`,
+         help: "wasmScreens:noContextHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+       }
```

#### 9. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L2040-L2047` → after: `L69-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L69-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/270.js#L69-L77) · [Before (L2040-L2047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/270.js#L2040-L2047)

```diff
-         isError: !1,
-         name: rr,
-         ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
-         cosmetics: null !== Lr && void 0 !== Lr ? Lr : {},
-         nameColour: null !== (tr = null === Lr || void 0 === Lr ? void 0 : Lr.nameColour) && void 0 !== tr ? tr : pr.e,
-         location: {
-           status: "offline"
-         }
+         icon: "face-dizzy",
+         title: "wasmScreens:crashTitle",
+         help: oU ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
+         helpValues: {
+           code: UU.code
+         },
+         discordLink: oU,
+         confirm: "general:reload",
+         cancel: "general:back"
```

#### 10. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L2051-L2179` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/270.js#L81) · [Before (L2051-L2179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/270.js#L2051-L2179)

```diff
-     function yr(rr) {
-       let {
-         player: Lr,
-         isFriend: tr = !1,
-         status: pr,
-         showLocation: kr = void 0 === pr,
-         ON: Nr,
-         onSendFriendRequest: yr,
-         actions: qr,
-         zIndex: Br
-       } = rr;
-       const {
-         t: ar
-       } = (0, sr.z)();
-       let er = pr;
-       null !== Nr && void 0 !== Nr && Nr.on && (er = (0, Rr.jsxs)(Rr.Fragment, {
- ... (113 more removed lines; see GitHub link above)
+     function ZU() {
```

#### 11. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L2181-L2212` → after: `L83-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L83-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/270.js#L83-L89) · [Before (L2181-L2212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/270.js#L2181-L2212)

```diff
-         settings: tr,
-         loading: kr,
-         answered: Rr,
-         retry: vr,
-         refresh: wr,
-         change: async function(Lr, tr) {
-           let {
-             quiet: pr = !1,
-             onAnswer: Cr
-           } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-           const br = yr.current;
-           if (null === br) return !1;
-           xr(tr(br)), Br.current > 0 && (ar.current = !0), Br.current++;
-           const kr = await sr.c.setSocialSettings(rr, Lr);
-           Br.current--;
-           const Sr = !("error" in kr);
- ... (16 more removed lines; see GitHub link above)
+         icon: "face-dizzy",
+         title: "wasmScreens:turnstilePageTitle",
+         help: "wasmScreens:turnstilePageHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:ok",
+         cancel: null
```

#### 12. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L2291-L2292` → after: `L95-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L95-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/270.js#L95-L103) · [Before (L2291-L2292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/270.js#L2291-L2292)

```diff
-         ...rr,
-         whitelist: rr.whitelist.filter((rr => !pr(Lr, rr)))
+         icon: "wifi",
+         title: "wasmScreens:disconnectedTitle",
+         help: yU ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
+         helpValues: {
+           reason: UU.reason
+         },
+         discordLink: null === UU.name,
+         confirm: oU ? "general:reconnect" : UU.requiresRefresh ? "general:reload" : "general:ok",
+         cancel: null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/271.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/271.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c)

#### 1. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/271.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/271.js#L4-L7)

```diff
-   39099: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => jr,
-       c: () => xr
+   39047: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       CreateCustomLobby: () => QU
```

#### 2. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L9-L20` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/271.js#L8-L12) · [Before (L9-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/271.js#L9-L20)

```diff
-     var pr = tr(3341),
-       sr = tr(1669),
-       Kr = tr(72),
-       Cr = tr(7733),
-       br = tr(3195),
-       kr = tr(1429),
-       Sr = tr(2237),
-       Rr = tr(2207),
-       Nr = tr(1678),
-       yr = tr(1317),
-       qr = tr(39103),
-       Br = tr(1218),
+     yU(39050);
+     var qU = yU(5995),
+       RU = yU(68),
+       DU = yU(2028),
+       VU = yU(1350),
```

#### 3. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L22-L26` → after: `L14-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L14-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/271.js#L14-L34) · [Before (L22-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/271.js#L22-L26)

```diff
-       er = tr(1504),
-       Zr = tr(1554),
-       vr = tr(1415),
-       wr = tr(1423);
-     const xr = "SleepingOverlay";
+       MU = yU(4961),
+       ZU = yU(1377),
+       nU = yU(1449),
+       TU = yU(5962),
+       hU = yU(1799),
+       PU = yU(39056),
+       pU = yU(1440),
+       mU = yU(1683),
+       CU = yU(1870),
+       wU = yU(21),
+       KU = yU(1803),
+       FU = yU(734),
+       eU = yU(6401),
+       lU = yU(996),
+       sU = yU(1493),
+       rU = yU(1477),
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L28` → after: `L36-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L36-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/271.js#L36-L42) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/271.js#L28)

```diff
-     function jr() {
+     function QU(UU) {
+       var oU, yU, VU, QU;
+       let {
+         gameNameWithVariation: AU,
+         close: HU,
+         initialDefaultGamemode: bU
+       } = UU;
```

#### 5. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L31` → after: `L45-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L45-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/271.js#L45-L81) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/271.js#L31)

```diff
-       } = (0, yr.z)(), [Lr, tr] = (0, Kr.useState)(!1), [Br, jr] = (0, Kr.useState)(null), [cr, lr] = (0, Kr.useState)(1), [fr, ur] = (0, Kr.useState)(!1), [Hr, Er] = (0, Kr.useState)(!1), Yr = (0, Kr.useRef)(0), Fr = (0, Kr.useRef)(!1), ir = (0, Kr.useRef)(!1), nr = (0, Kr.useRe … [truncated]
+       } = (0, pU.J)(), NU = (0, CU.useNavigatePreserveSearch)(), [zU, vU] = (0, RU.useState)("Enter"), [tU, gU] = (0, RU.useState)(""), LU = RU.useRef(null), IU = null === (oU = lU.c[AU]) || void 0 === oU ? void 0 : oU.showWorldsInsteadOfCustomLobbies, BU = IU ? 1 : null === (yU  … [truncated]
+       bU || (bU = "classic_creative" === AU || "classic_creativeFlat" === AU ? "creative" : "classic" === AU ? "peaceful" : "survival");
+       const dU = {
+         baseOptions: {
+           gameNameWithVariation: IU ? "classic" : AU,
+           name: "",
+           visibility: "unlisted"
+         },
+         listedOptions: {
+           description: "",
+           color: "",
+           emojis: ""
+         },
+         mapOptions: {
+           mapType: "classic_creativeFlat" === AU ? "flat" : "default",
+           schematicIdList: []
+ ... (21 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L33-L35` → after: `L83-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L83-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/271.js#L83-L90) · [Before (L33-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/271.js#L33-L35)

```diff
-       function Tr() {
-         const rr = null !== Br && void 0 !== Br ? Br : "Rested Speed";
-         Sr.gameBridge.send("wakeUp", Hr ? rr : null), Dr.current = null, tr(!1), jr(null), lr(1), ur(!1), Er(!1)
+       function cU(UU, oU) {
+         XU({
+           ...uU,
+           baseOptions: {
+             ...uU.baseOptions,
+             [UU]: oU
+           }
+         })
```

#### 7. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L38-L39` → after: `L93-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L93-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/271.js#L93-L100) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/271.js#L38-L39)

```diff
-       function Jr() {
-         return !fr && (Tr(), !0)
+       function iU(UU, oU) {
+         XU({
+           ...uU,
+           listedOptions: {
+             ...uU.listedOptions,
+             [UU]: oU
+           }
+         })
```

#### 8. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L41-L46` → after: `L102-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L102-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/271.js#L102-L118) · [Before (L41-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/271.js#L41-L46)

```diff
-       return (0, sr.d)("PlayerPhysicsTypeUpdate", (rr => {
-         rr !== Dr.current && (Dr.current = rr, rr === Cr.k.SLEEPING ? (ir.current || (Yr.current = Sr.gameBridge.lookup("cameraZoom", null), ir.current = !0), Fr.current = !0, Sr.gameBridge.send("setCameraZoom", 3), tr(!0), lr(function() {
-           for (const rr of Sr.gameBridge.lookup("blocksStandingOn", null)) {
-             if (qr.c.leafBeds.includes(rr)) return console.log(`Found leaf bed: ${rr}`), 1;
-             if (qr.c.woolBeds.includes(rr)) return console.log(`Found woold bed: ${rr}`), 2;
-             if (qr.c.strongBeds.includes(rr)) return console.log(`Found strong bed ${rr}`), 3
+ 
+       function fU(UU, oU) {
+         XU({
+           ...uU,
+           worldOptions: {
+             ...uU.worldOptions,
+             [UU]: oU
+           }
+         })
+       }
+ 
+       function Uo(UU) {
+         XU({
+           ...uU,
+           mapOptions: {
+             ...uU.mapOptions,
+ ... (1 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L48-L51` → after: `L120-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L120-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/271.js#L120-L132) · [Before (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/271.js#L48-L51)

```diff
-           return 1
-         }())) : (ir.current = !1, tr(!1), jr(null), lr(1)))
-       })), (0, Kr.useEffect)((() => () => {
-         (0, kr.r)(xr)
+         })
+       }(0, RU.useEffect)((() => {
+         TU.d.getNewStarterName().then((UU => {
+           XU((oU => "" !== oU.baseOptions.name ? oU : {
+             ...oU,
+             baseOptions: {
+               ...oU.baseOptions,
+               name: UU
+             }
+           }))
+         })).catch((UU => {
+           console.error("Error getting new starter name:", UU)
+         }))
```

#### 10. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L53-L64` → after: `L134-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L134-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/271.js#L134-L176) · [Before (L53-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/271.js#L53-L64)

```diff
-         Lr ? (0, kr.u)(xr) : ((0, kr.r)(xr), Fr.current && (Sr.gameBridge.send("setCameraZoom", Yr.current), Fr.current = !1))
-       }), [Lr]), (0, vr.u)("overlay", nr, Jr, Lr), (0, wr.jsx)(pr.b, {
-         className: "SleepingOverlay",
-         "data-camera-keeper": "",
-         in: Lr,
-         timeout: 300,
-         nodeRef: nr,
-         unmountOnExit: !0,
-         children: (0, wr.jsx)("div", {
-           ref: nr,
-           onClick: rr => {
-             Jr() && rr.stopPropagation()
+         "customSchematic" === uU.mapOptions.mapType && null === EU && (0, ZU.postJsonWithMetricsCookiesAndJsonResponse)(`${nU.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
+           retries: 0,
+           minTimeout: 3e3
+         }).then((UU => {
+           WU(UU)
+         }))
+       }), [uU.mapOptions.mapType, EU]);
+       const oo = {
+           tpRequests: {
+             isEnabled: () => !uU.worldOptions.disableTpRequests,
+             KJ: UU => {
+               fU("disableTpRequests", !UU)
+             }
+           },
+           spawnProtection: {
+             isEnabled: () => uU.worldOptions.spawnProtection,
+ ... (27 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L67-L73` → after: `L233-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L233-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/271.js#L233-L275) · [Before (L67-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/271.js#L67-L73)

```diff
-             className: "SleepingOverlayBody",
-             children: [(0, wr.jsx)("div", {
-               className: "SleepingOverlayPerkList",
-               children: br.j.map((Lr => (0, wr.jsxs)(gr, {
-                 restedEffect: Lr,
-                 jC: Br,
-                 setChosenRestedEffect: jr,
+             className: "CreateCustomLobbyFields",
+             children: [!jU && qo, jU && (0, YU.jsxs)("div", {
+               className: "BloxdForm",
+               children: [(0, YU.jsx)("div", {
+                 className: "SectionTitle",
+                 children: xU("customLobby:generalOptions")
+               }), (0, YU.jsxs)("div", {
+                 className: "SectionBody",
+                 children: [qo, (0, YU.jsx)(eU.d, {
+                   label: "customLobby:visibility",
+                   circleInfoText: xU("customLobby:visibilityDescription"),
+                   disabled: "Enter" !== zU,
+                   children: (0, YU.jsx)(MU.c, {
+                     options: qU.q.map((UU => ({
+                       value: UU,
+                       label: qU.g[UU]
+ ... (27 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L75-L80` → after: `L277-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L277-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/271.js#L277-L280) · [Before (L75-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/271.js#L75-L80)

```diff
-                   className: "SleepingOverlayPerkTitle",
-                   children: [(0, wr.jsx)(Rr.c, {
-                     text: [{
-                       icon: Lr
-                     }]
-                   }), br.f[Lr].shortName]
+                   className: "SchematicListTitle AnimFadeIn",
+                   children: [IU && xU("customLobby:selectWorldSchematic"), !IU && xU("customLobby:selectCustomLobbySchematics", {
+                     schematicLimit: BU
+                   })]
```

#### 13. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L82-L84` → after: `L282-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L282-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/271.js#L282-L301) · [Before (L82-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/271.js#L82-L84)

```diff
-                   className: "SleepingOverlayPerkDescription",
-                   children: rr(br.f[Lr].description, {
-                     time: br.f[Lr].effectLevelDurations[cr] / 6e4
+                   className: kU()("SchematicListContainer AnimFadeIn", {
+                     SchematicListContainerDisabled: "Enter" !== zU
+                   }),
+                   children: (0, YU.jsx)(PU.d, {
+                     loading: null === EU,
+                     schematics: null !== EU && void 0 !== EU ? EU : [],
+                     onSchematicPicked: function(UU) {
+                       const oU = uU.mapOptions.schematicIdList;
+                       if (oU.includes(UU.schematicId)) Uo({
+                         schematicIdList: oU.filter((oU => oU !== UU.schematicId))
+                       });
+                       else {
+                         if (BU && uU.mapOptions.schematicIdList.length >= BU) return;
+                         Uo({
+                           schematicIdList: [...uU.mapOptions.schematicIdList, UU.schematicId]
+                         })
+ ... (4 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L87-L89` → after: `L304-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L304-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/271.js#L304-L306) · [Before (L87-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/271.js#L87-L89)

```diff
-               }, Lr)))
-             }), (0, wr.jsxs)("div", {
-               className: "SleepingOverlayPerkBottom",
+               })
+             }), jU && (0, YU.jsxs)("div", {
+               className: "BloxdForm",
```

#### 15. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L91-L104` → after: `L308-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L308-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/271.js#L308-L309) · [Before (L91-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/271.js#L91-L104)

```diff
-                 className: "SleepingOverlayPerkBottomSide"
-               }), (0, wr.jsxs)(Nr.d, {
-                 className: "SleepingOverlayWakeUpButton",
-                 onClick: rr => {
-                   Hr ? Tr() : (ur(!0), (0, er.X)((() => {
-                     ur(!1), Er(!0)
-                   }), !0)), rr.stopPropagation()
-                 },
-                 loading: fr,
-                 children: [!Hr && (0, wr.jsxs)(wr.Fragment, {
-                   children: [(0, wr.jsx)(Zr.d, {
-                     name: "film"
-                   }), " ", rr("classicGame:watchAdToGetRestedPerk")]
-                 }), Hr && rr("classicGame:wakeUp")]
+                 className: "SectionTitle",
+                 children: xU("customLobby:listedOptions")
```

#### 16. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L106-L110` → after: `L311-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L311-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/271.js#L311-L368) · [Before (L106-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/271.js#L106-L110)

```diff
-                 className: "SleepingOverlayPerkBottomSide",
-                 children: [(0, wr.jsx)("div", {
-                   className: ar()("SleepingOverlayBedIcon", {
-                     SleepingOverlayBedIconActive: 1 === cr
-                   }),
+                 className: "SectionBody",
+                 children: [(0, YU.jsx)(eU.d, {
+                   label: "general:description",
+                   className: "CustomLobbyDescription",
+                   disabled: "Enter" !== zU,
+                   children: (0, YU.jsx)(DU.d, {
+                     onValueChange: (UU, oU) => {
+                       iU("description", UU)
+                     },
+                     maxLength: 100,
+                     defaultValue: uU.listedOptions.description
+                   })
+                 }), (0, YU.jsx)(eU.d, {
+                   label: "general:color",
+                   circleInfoText: "customLobby:lobbyColorDescription",
+                   disabled: "Enter" !== zU,
+ ... (42 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L112-L114` → after: `L370-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L370-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/271.js#L370-L373) · [Before (L112-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/271.js#L112-L114)

```diff
-                     text: [{
-                       icon: "Leaf Bed"
-                     }]
+                     checked: uU.worldOptions.disableProtectors,
+                     setChecked: UU => {
+                       fU("disableProtectors", UU)
+                     }
```

#### 18. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L116-L119` → after: `L375-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L375-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/271.js#L375-L377) · [Before (L116-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/271.js#L116-L119)

```diff
-                 }), (0, wr.jsx)("div", {
-                   className: ar()("SleepingOverlayBedIcon", {
-                     SleepingOverlayBedIconActive: 2 === cr
-                   }),
+                 }), (0, YU.jsx)(eU.d, {
+                   label: "classic:disableTribeCreation",
+                   disabled: "Enter" !== zU,
```

#### 19. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L121-L123` → after: `L379-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L379-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/271.js#L379-L382) · [Before (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/271.js#L121-L123)

```diff
-                     text: [{
-                       icon: "Red Bed"
-                     }]
+                     checked: uU.worldOptions.disableTribeCreation,
+                     setChecked: UU => {
+                       fU("disableTribeCreation", UU)
+                     }
```

#### 20. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L125-L128` → after: `L384-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L384-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/271.js#L384-L422) · [Before (L125-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/271.js#L125-L128)

```diff
-                 }), (0, wr.jsx)("div", {
-                   className: ar()("SleepingOverlayBedIcon", {
-                     SleepingOverlayBedIconActive: 3 === cr
-                   }),
+                 }), (0, YU.jsx)(eU.d, {
+                   label: "classic:voidDeathHeight",
+                   circleInfoText: "classic:voidDeathHeightDescription",
+                   disabled: "Enter" !== zU,
+                   children: (0, YU.jsx)("input", {
+                     type: "number",
+                     max: sU.G,
+                     value: null !== (VU = uU.worldOptions.voidDeathHeight) && void 0 !== VU ? VU : "",
+                     onChange: UU => {
+                       const oU = parseInt(UU.target.value);
+                       fU("voidDeathHeight", isNaN(oU) ? null : oU)
+                     }
+                   })
+                 }), (0, YU.jsx)(eU.d, {
+                   label: "classic:disableLobbySpawn",
+                   disabled: "Enter" !== zU,
+ ... (23 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L130-L132` → after: `L424-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L424-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/271.js#L424-L427) · [Before (L130-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/271.js#L130-L132)

```diff
-                     text: [{
-                       icon: "Red Strongbed"
-                     }]
+                     checked: uU.worldOptions.disableMobs,
+                     setChecked: UU => {
+                       fU("disableMobs", UU)
+                     }
```

#### 22. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L138` → after: `L437-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L437-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/271.js#L437-L474) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/271.js#L138)

```diff
-         })
+         }), (0, YU.jsxs)("div", {
+           className: "CreateCustomLobbyFooter",
+           children: [(0, YU.jsx)(hU.l, {
+             className: "CreateCustomLobbyButton",
+             padDefaultFocus: !0,
+             loading: "Enter" !== zU,
+             onClick: () => {
+               !async function() {
+                 if ("Enter" === zU) {
+                   vU("Loading"), gU("");
+                   try {
+                     await TU.d.createCustomLobby(uU), vU("Success")
+                   } catch (UU) {
+                     gU(UU.message), console.error(UU.message), vU("Enter")
+                   }
+                 }
+ ... (22 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L141` → after: `L477-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L477-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/271.js#L477-L488) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/271.js#L141)

```diff
-     const gr = (0, Kr.memo)((function(rr) {
+   },
+   39072: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => MU
+     });
+     var qU = yU(1350),
+       RU = yU.n(qU),
+       DU = yU(68),
+       VU = yU(5951),
+       kU = yU(1548);
+ 
+     function MU(UU) {
```

#### 24. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L143-L151` → after: `L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/271.js#L490) · [Before (L143-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/271.js#L143-L151)

```diff
-         children: Lr,
-         restedEffect: tr,
-         jC: pr,
-         setChosenRestedEffect: sr
-       } = rr;
-       return tr === pr ? (0, wr.jsx)(Nr.j, {
-         onClick: rr => {
-           rr.stopPropagation()
-         },
+         locked: oU,
```

#### 25. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L153-L156` → after: `L492-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L492-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/271.js#L492-L501) · [Before (L153-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/271.js#L153-L156)

```diff
-       }) : (0, wr.jsx)(Nr.e, {
-         onClick: rr => {
-           sr(tr), rr.stopPropagation()
-         },
+       } = UU;
+       const qU = (0, DU.useRef)(null),
+         MU = (0, VU.g)(qU, "y");
+       return (0, kU.jsx)("div", {
+         ref: qU,
+         className: RU()("CreateCustomLobbyBody", {
+           CreateCustomLobbyBodyMoreAbove: MU.before,
+           CreateCustomLobbyBodyMoreBelow: MU.after
+         }),
+         "data-pad-ignore": oU || void 0,
```

#### 26. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L159` → after: `L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/271.js#L504) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/271.js#L159)

```diff
-     }))
+     }
```

#### 27. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L161` → after: `L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/271.js#L506) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/271.js#L161)

```diff
-   43344: (rr, Lr, tr) => {
+   39056: (UU, oU, yU) => {
```

#### 28. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L163` → after: `L508-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L508-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/271.js#L508-L509) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/271.js#L163)

```diff
-       d: () => zr
+       d: () => nU,
+       e: () => hU
```

#### 29. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L165-L280` → after: `L511-L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L511-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/271.js#L511-L538) · [Before (L165-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/271.js#L165-L280)

```diff
-     var pr = tr(26),
-       sr = tr(33),
-       Kr = tr(5270),
-       Cr = tr(375),
-       br = tr(1864),
-       kr = tr(9610),
-       Sr = tr(5298),
-       Rr = tr(10129),
-       Nr = tr(9641),
-       yr = tr(9617),
-       qr = tr(9647),
-       Br = tr(1622),
-       ar = tr(1923),
-       er = tr(9649),
-       Zr = tr(10095),
-       vr = tr(10234),
- ... (100 more removed lines; see GitHub link above)
+     var qU = yU(68),
+       RU = yU(1687),
+       DU = yU(1440),
+       VU = yU(1812),
+       kU = yU(5395),
+       MU = yU(6397),
+       ZU = yU(1548);
+ 
+     function nU(UU) {
+       let {
+         loading: oU,
+         schematics: yU,
+         onSchematicPicked: qU,
+         selectedSchematicIdList: RU = [],
+         disableAutoExport: MU
+       } = UU;
+ ... (12 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L282-L283` → after: `L540-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L540-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/271.js#L540-L543) · [Before (L282-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/271.js#L282-L283)

```diff
-           pressPicked: (rr, Lr) => {
-             Kr(rr, Lr, [(0, kr.h)("menuConfirm"), (0, kr.h)("actionButton")], performance.now())
+           gameWidth: "25%",
+           useLongRatio: !0,
+           onClick: () => {
+             qU(UU)
```

#### 31. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L285-L319` → after: `L545-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L545-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/271.js#L545-L553) · [Before (L285-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/271.js#L285-L319)

```diff
-           release: () => {
-             tr.release(), pr(), (0, lr.b)(null), (0, lr.d)(!1)
-           }
-         }
-       };
-     var Fr = tr(9598);
-     var ir = tr(43340),
-       nr = tr(10171),
-       Dr = tr(3672),
-       Tr = tr(9636),
-       Jr = tr(10266);
-     var Wr = tr(43333),
-       Pr = tr(10268),
-       or = tr(43349),
-       Or = tr(10249),
-       Ar = tr(10178),
- ... (19 more removed lines; see GitHub link above)
+           isSelected: RU.includes(UU.schematicId),
+           hideCcu: !0,
+           hideFavourites: !0,
+           showPublishedChip: !0,
+           hideUnpublishedChip: !0,
+           disabled: UU.isAutoExported && MU,
+           disabledReason: "worldBuilder:autoExportDisabled"
+         }, UU.schematicId)))]
+       })
```

#### 32. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L321-L427` → after: `L555-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L555-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/271.js#L555-L582) · [Before (L321-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/271.js#L321-L427)

```diff
-     var Mr = tr(10099),
-       hr = tr(10150);
-     const mr = () => Mr.d[(0, yr.e)().tapHoldTime].wheelMs,
-       Gr = () => ((0, Rr.d)(), (0, hr.c)("controllerMenuKey")),
-       Qr = (rr, Lr, tr) => new Hr((tr => {
-         const pr = rr.bodies();
-         return {
-           bodies: pr,
-           press: Lr(pr, tr)
-         }
-       }), (rr => {
-         let {
-           bodies: Lr,
-           press: pr
-         } = rr;
-         tr(Lr, pr)
- ... (91 more removed lines; see GitHub link above)
+ 
+     function TU(UU) {
+       let {
+         ownedSchematics: oU,
+         currentWorldSchematicId: yU,
+         onClose: RU
+       } = UU;
+       const {
+         t: VU
+       } = (0, DU.J)(), [kU, TU] = (0, qU.useState)(null);
+       return (0, ZU.jsxs)("div", {
+         className: "SchematicListWindow",
+         children: [null === kU && (0, ZU.jsxs)(ZU.Fragment, {
+           children: [(0, ZU.jsx)("h1", {
+             className: "SchematicPopupTitle",
+             children: VU("worldBuilder:schematicList")
+ ... (12 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L430-L514` → after: `L591-L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L591-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/271.js#L591-L614) · [Before (L430-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/271.js#L430-L514)

```diff
-           vL = (rr, Lr) => {
-             const tr = (0, kr.h)("chat");
-             if ("off" === (0, yr.e)().quickChat) return void(rr.wasPressed(tr) && (Nr.b.consumeButton(tr), sr.l.qN(nr.b)));
-             const pr = Ur.update(rr.wasPressed(tr), rr.isHeld(tr), Lr, mr());
-             "tap" === pr || "hold" === pr && null === (0, ar.e)() ? sr.l.qN(nr.b) : "hold" === pr && (Nr.b.consumeButton(tr), sr.l.qN(wr.n))
-           },
-           wL = (Lr, tr) => {
-             ((rr, Lr) => {
-               const tr = (0, vr.d)(),
-                 pr = (0, kr.h)("emoteWheel");
-               if ("wheel" === (0, yr.e)().emoteButton) return rr.wasPressed(pr) && (Nr.b.consumeButton(pr), sr.l.qN("requestEmoteWheelPadOpen", !0)), (0, vr.d)() !== tr;
-               const Kr = rL.update(rr.wasPressed(pr), rr.isHeld(pr), Lr, mr());
-               return "tap" === Kr ? sr.l.qN("requestEmoteRepeatLast") : "hold" === Kr && (Nr.b.consumeButton(pr), sr.l.qN("requestEmoteWheelPadOpen", !1)), (0, vr.d)() !== tr
-             })(Lr, tr) || vL(Lr, tr), Lr.wasPressed((0, kr.h)("inventory")) && (Nr.b.consumeButton((0, kr.h)("inventory")), (0, br.Q)(Gr(), "inventory", rr.hasFullInventory())), Lr.wasPressed((0, kr.h)("pause")) && (Nr.b.consumeButton((0, kr.h)("pause")), (0, Sr.c)() === Cr.o.SOC … [truncated]
-               if ("shop" === (0, Tr.b)()) return sr.l.qN(Jr.h), void(0, br.P)(rr, Cr.o.SHOP, !0);
-               (0, br.U)(rr, Lr, (0, Dr.t)())
- ... (69 more removed lines; see GitHub link above)
+           onClose: () => {
+             TU(null), RU()
+           }
+         })]
+       })
+     }
+ 
+     function hU(UU) {
+       let {
+         ownedSchematics: oU,
+         currentWorldSchematicId: yU,
+         onClose: qU
+       } = UU;
+       RU.NotificationProvider.showCustomPopup({
+         body: UU => (0, ZU.jsx)(TU, {
+           ownedSchematics: oU,
+ ... (8 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L516` → after: `L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/271.js#L616) · [Before (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/271.js#L516)

```diff
-   43340: (rr, Lr, tr) => {
+   39064: (UU, oU, yU) => {
```

#### 35. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L519-L520` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/271.js#L619) · [Before (L519-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/271.js#L519-L520)

```diff
-       c: () => er,
-       e: () => qr
+       f: () => nU
```

#### 36. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L522-L575` → after: `L621-L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L621-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/271.js#L621-L663) · [Before (L522-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/271.js#L522-L575)

```diff
-     var pr = tr(1429),
-       sr = tr(5270),
-       Kr = tr(10216),
-       Cr = tr(39099),
-       br = tr(1972),
-       kr = tr(1308),
-       Sr = tr(9649),
-       Rr = tr(10137),
-       Nr = tr(10237);
-     const yr = {
-         emoteWheel: Kr.d,
-         quickChatWheel: Rr.c,
-         actionWheel: Nr.p
-       },
-       qr = Object.keys(yr),
-       Br = "dead",
- ... (38 more removed lines; see GitHub link above)
+     yU(68);
+     var qU = yU(1350),
+       RU = yU.n(qU),
+       DU = yU(5995),
+       VU = yU(390),
+       kU = yU(1440),
+       MU = yU(1548);
+ 
+     function ZU(UU) {
+       let {
+         value: oU,
+         onChange: yU,
+         showAll: qU,
+         disabled: ZU = !1
+       } = UU;
+       const {
+ ... (27 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L577-L665` → after: `L665-L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L665-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/271.js#L665-L666) · [Before (L577-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/271.js#L577-L665)

```diff
-     const Kr = (rr, Lr, tr, sr, Kr) => {
-         let Cr = 1;
-         return "boost" === tr.lookCurve ? Cr = rr.update(Lr, tr, Kr) : rr.reset(),
-           function(rr, Lr) {
-             let {
-               yawBoost: tr = 1,
-               aiming: sr = !1
-             } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-             const Kr = (0, pr.j)((0, pr.m)(rr, Lr.lookDeadzone), Lr.lookCurve),
-               Cr = 220 * Math.PI / 180,
-               br = sr ? Lr.aimLookSensitivity / 100 : 1,
-               kr = Lr.lookSensitivityX / 100 * br,
-               Sr = Lr.lookSensitivityY / 100 * br;
-             return {
-               yawRadPerSec: Kr.x * Cr * kr * tr * (Lr.invertLookX ? -1 : 1),
-               pitchRadPerSec: Kr.y * Cr * .7 * Sr * (Lr.invertLookY ? -1 : 1)
- ... (73 more removed lines; see GitHub link above)
+ 
+     function nU(UU) {
```

#### 38. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L667-L673` → after: `L668-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L668-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/271.js#L668-L673) · [Before (L667-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/271.js#L667-L673)

```diff
-         mode: Lr,
-         sneakHeld: tr,
-         sneakPressed: pr,
-         sneakTogglePressed: sr,
-         descending: Kr,
-         canCrouch: Cr,
-         toggled: br
+         mapTypes: oU,
+         value: yU,
+         onChange: qU,
+         showAll: ZU,
+         disabled: nU = !1,
+         children: TU
```

#### 39. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L675-L704` → after: `L675-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L675-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/271.js#L675-L702) · [Before (L675-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/271.js#L675-L704)

```diff
-       return Cr ? Kr ? {
-         crouchHeld: tr,
-         toggled: !1
-       } : "hold" === Lr ? {
-         crouchHeld: tr,
-         toggled: sr ? !br : br
-       } : {
-         crouchHeld: !1,
-         toggled: pr || sr ? !br : br
-       } : {
-         crouchHeld: !1,
-         toggled: !1
-       }
-     };
-     class sr {
-       constructor() {
- ... (14 more removed lines; see GitHub link above)
+       const {
+         t: hU
+       } = (0, kU.J)();
+       return (0, MU.jsxs)("div", {
+         className: RU()("BloxdForm MapTypeForm", {
+           BasicOptions: !ZU
+         }),
+         children: [(0, MU.jsx)("div", {
+           className: "SectionTitle",
+           children: hU("customLobby:mapType")
+         }), (0, MU.jsx)("div", {
+           className: "SectionBody",
+           children: oU.map((UU => ZU || (0, DU.B)(UU) ? (0, MU.jsx)("button", {
+             type: "button",
+             className: RU()("MapType", {
+               Selected: yU === UU
+ ... (12 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L707-L802` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/271.js#L705) · [Before (L707-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/271.js#L707-L802)

```diff
-   43318: (rr, Lr, tr) => {
-     tr(10268)
-   },
-   43326: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       d: () => wr
-     });
-     var pr = tr(33),
-       sr = tr(10216),
-       Kr = tr(10228),
-       Cr = tr(9610),
-       br = tr(9641),
-       kr = tr(9617),
-       Sr = tr(43333),
-       Rr = tr(43340),
-       Nr = tr(9649),
- ... (80 more removed lines; see GitHub link above)
+   39050: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/272.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/272.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf)

#### 1. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/272.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/272.js#L4)

```diff
-   40730: (rr, Lr, tr) => {
+   39056: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/272.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/272.js#L6)

```diff
-       c: () => Br
+       d: () => nU,
+       e: () => hU
```

#### 3. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L8-L607` → after: `L9-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/272.js#L9-L15) · [Before (L8-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/272.js#L8-L607)

```diff
-     var pr = tr(192),
-       sr = tr(39883);
-     const Kr = 1.2,
-       Cr = {
-         poseRig: "golem",
-         physicsBodyDimensions: {
-           width: .5,
-           height: 2.5
-         },
-         hitBoxDimensions: {
-           width: 2.2,
-           height: 2.8
-         },
-         eyeHeight: 2.3,
-         rideHeight: 2.3,
-         JC: .5,
- ... (584 more removed lines; see GitHub link above)
+     var qU = yU(68),
+       RU = yU(1687),
+       DU = yU(1440),
+       VU = yU(1812),
+       kU = yU(5395),
+       MU = yU(6397),
+       ZU = yU(1548);
```

#### 4. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L610` → after: `L18-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L18-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/272.js#L18-L51) · [Before (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/272.js#L610)

```diff
-       return qr[rr]
+       let {
+         loading: oU,
+         schematics: yU,
+         onSchematicPicked: qU,
+         selectedSchematicIdList: RU = [],
+         disableAutoExport: MU
+       } = UU;
+       const {
+         t: nU
+       } = (0, DU.J)();
+       return (0, ZU.jsxs)("div", {
+         className: "SchematicList",
+         children: [oU && (0, ZU.jsx)(VU.b, {}), !oU && 0 === yU.length && (0, ZU.jsx)("div", {
+           className: "NoSchematicsText",
+           children: nU("worldBuilder:noSavedSchematic")
+         }), !oU && yU.map((UU => (0, ZU.jsx)(kU.d, {
+ ... (18 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L612-L774` → after: `L53-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L53-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/272.js#L53-L111) · [Before (L612-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/272.js#L612-L774)

```diff
-   },
-   39251: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       d: () => pr
-     });
-     const pr = {
-       "skyblock:forged:astral-astral-astral": {
-         name: "Heart of the Cosmos",
-         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
-         damageMultiplier: 1.8,
-         cooldownMultiplier: .8,
-         ability: "starfall"
-       },
-       "skyblock:forged:astral-moonstone-sanguine": {
-         name: "Eclipse Edge",
-         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
- ... (147 more removed lines; see GitHub link above)
+ 
+     function TU(UU) {
+       let {
+         ownedSchematics: oU,
+         currentWorldSchematicId: yU,
+         onClose: RU
+       } = UU;
+       const {
+         t: VU
+       } = (0, DU.J)(), [kU, TU] = (0, qU.useState)(null);
+       return (0, ZU.jsxs)("div", {
+         className: "SchematicListWindow",
+         children: [null === kU && (0, ZU.jsxs)(ZU.Fragment, {
+           children: [(0, ZU.jsx)("h1", {
+             className: "SchematicPopupTitle",
+             children: VU("worldBuilder:schematicList")
+ ... (43 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L777-L779` → after: `L114-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L114-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/272.js#L114-L116) · [Before (L777-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/272.js#L777-L779)

```diff
-   39889: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       d: () => Cr
+   55942: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       runClientGameMessage: () => QU
```

#### 7. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L781` → after: `L118-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L118-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/272.js#L118-L123) · [Before (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/272.js#L781)

```diff
-     var pr = tr(397),
+     var qU = yU(2861),
+       RU = yU(2895),
+       DU = yU(1667),
+       VU = yU(39056),
+       kU = yU(6440),
+       MU = yU(1350),
```

#### 8. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L783-L786` → after: `L125-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L125-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/272.js#L125-L131) · [Before (L783-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/272.js#L783-L786)

```diff
-       Kr = tr(2203);
-     let Cr;
-     var br, kr, Sr, Rr, Nr, yr, qr, Br, ar;
-     const er = [1, 225, 0, "h", "c", 9, 7, "e", 6, 74, 8, 255, "length", 51, 245, 4, 170, 21, "undefined", void 0, 2, "d", "b", 56, 63, "fromCodePoint", 12, "push", "a", 3, 40, "g", 105, 11, 229, 10, 80, 31, 114, 192, "i", 126, 91, 168, 8191, 88, 13, 14, 231, 180, 138, 177, 22, 5 … [truncated]
+       nU = yU(68),
+       TU = yU(1687),
+       hU = yU(1799),
+       PU = yU(411),
+       pU = yU(1440),
+       mU = yU(1721),
+       CU = yU(1548);
```

#### 9. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L788-L800` → after: `L133-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L133-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/272.js#L133-L194) · [Before (L788-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/272.js#L788-L800)

```diff
-     function Zr(...rr) {
-       return rr[er[12]] = er[0], typeof br[rr[er[2]]] === er[18] ? br[rr[er[2]]] = function(...rr) {
-         for (Er(rr[er[12]] = er[0], rr[er[0]] = 'Lo8:Mup=AKB;CDVvPRE!?Sac.`nel6OiU&wxXQ90F$7mj3^y2<G]rk4zHg>Ys*_+/(#{[@t1Z%}~"h)INTbJ|qWd5,f', rr[er[1]] = "" + (rr[er[2]] || ""), rr[er[4]] = rr[er[1]].length, rr[er[9]] = [], rr[er[7]] = er[2], rr[er[8]] = er[2], rr[er[6]] = -er[0 … [truncated]
-           if (rr[er[5]] = rr[er[0]].indexOf(rr[er[1]][rr[er[3]]]), rr[er[5]] !== -er[0])
-             if (rr[er[6]] < er[2]) rr[er[6]] = rr[er[5]];
-             else {
-               Er(rr[er[6]] += rr[er[5]] * er[42], rr[er[7]] |= rr[er[6]] << rr[er[8]], rr[er[8]] += (rr[er[6]] & er[44]) > er[45] ? er[46] : er[47]);
-               do {
-                 Er(rr[er[9]].push(rr[er[7]] & er[11]), rr[er[7]] >>= er[10], rr[er[8]] -= er[10])
-               } while (rr[er[8]] > er[6]);
-               rr[er[6]] = -er[0]
-             } return rr[er[6]] > -er[0] && rr[er[9]].push((rr[er[7]] | rr[er[6]] << rr[er[8]]) & er[11]), vr(rr[er[9]])
-       }(kr[rr[er[2]]]) : br[rr[er[2]]]
+     function wU(UU) {
+       let {
+         onFilePicked: oU
+       } = UU;
+       const {
+         t: yU
+       } = (0, pU.J)(), [qU, RU] = (0, nU.useState)(null), {
+         getRootProps: DU,
+         getInputProps: VU,
+         isDragActive: MU
+       } = (0, kU.e)({
+         onDrop: UU => {
+           UU.length > 0 && RU(UU[0])
+         },
+         useFsAccessApi: !1
+       }), TU = qU && qU.size > 1024 * PU.Jd;
+ ... (46 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L804` → after: `L198-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L198-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/272.js#L198-L238) · [Before (L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/272.js#L804)

```diff
-       return typeof Rr !== er[18] && Rr ? (new Rr).decode(new Nr(rr)) : typeof yr !== er[18] && yr ? yr.from(rr).toString("utf-8") : ar(rr)
+       let {
+         ownedSchematics: oU,
+         onClose: yU,
+         onChosenPreset: qU,
+         onChosenFile: RU
+       } = UU;
+       const {
+         t: DU
+       } = (0, pU.J)();
+       return (0, CU.jsxs)(CU.Fragment, {
+         children: [(0, CU.jsx)("h1", {
+           className: "SchematicPopupTitle",
+           children: DU("worldBuilder:loadSchematic")
+         }), (0, CU.jsx)("h2", {
+           className: "SchematicPopupSubtitle",
+           children: DU("worldBuilder:chooseOneOfYourSchematics")
+ ... (25 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L807-L870` → after: `L245-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L245-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/272.js#L245-L305) · [Before (L807-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/272.js#L807-L870)

```diff
-     function wr() {}
-     Er(br = {}, kr = ["xCG]N9L", "^wcr?1kcVSGNo", '"(;6)z)^sRG%`<oc[ReU)};$:sD[2v7nOF)Me', '`6AKG~,6}(th/s"n[i+l(sY@H>_=jyv0d]/<=W{o}(}hO9d$:x?B%Igo', 'd(Q"cgd$w47xO<Nn4n[n|3l8', '(l$O=k2F)k#k5xvnCgaK3xQD*;]"[YwQW(lz1}n8', 'zVy<F<L>hHXl?vUcE]D"cy,6JgORf`>Xhp|}8TwrJ!npU:', ':#Oz{I … [truncated]
-       Er(rr[er[12]] = er[2], rr[-er[16]] = [function() {
-         return globalThis
-       }, function() {
-         return global
-       }, function() {
-         return window
-       }, function() {
-         return new Function("return this")()
-       }], rr[er[13]] = er[19], rr[-er[14]] = []);
-       try {
-         Er(rr[er[13]] = Object, rr[-er[14]][er[27]]("".__proto__.constructor.name))
-       } catch (kr) {}
-       rr: for (rr[-er[15]] = er[2]; rr[-er[15]] < rr[-er[16]][er[12]]; rr[-er[15]]++) try {
-         for (rr[er[13]] = rr[-er[16]][rr[-er[15]]](), rr[-er[17]] = er[2]; rr[-er[17]] < rr[-er[14]][er[12]]; rr[-er[17]]++)
- ... (48 more removed lines; see GitHub link above)
+     function rU(UU) {
+       var oU;
+       let {
+         ownedSchematics: yU,
+         onClose: qU,
+         onChosenEdit: RU,
+         onChosenNew: DU,
+         onChosenDownload: kU
+       } = UU;
+       const {
+         t: MU
+       } = (0, pU.J)(), [ZU, TU] = (0, nU.useState)("choose"), [PU, mU] = (0, nU.useState)(null), [wU, KU] = (0, nU.useState)(null);
+       return (0, CU.jsxs)(CU.Fragment, {
+         children: [(0, CU.jsx)("h1", {
+           className: "SchematicPopupTitle",
+           children: MU("worldBuilder:saveSchematic")
+ ... (45 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L1023-L1048` → after: `L308-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L308-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/272.js#L308-L394) · [Before (L1023-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/272.js#L1023-L1048)

```diff
-                 function Sr(...rr) {
-                   return rr[er[12]] = er[0], typeof br[rr[er[2]]] === er[18] ? br[rr[er[2]]] = Kr(kr[rr[er[2]]]) : br[rr[er[2]]]
-                 }
-                 throw Error(Sr(95))
-               }
-               if (rr[er[22]] == rr[er[77]]) return er[88];
-               if (Er(tr[er[22]] = rr[er[21]][rr[er[22]]] & er[11], rr[er[22]]++), (tr[er[22]] & er[70]) == er[2]) return tr[er[22]];
-               if ((tr[er[22]] & er[81]) == er[39]) {
-                 if (Er(tr[er[0]] = yr(), tr[er[15]] = (tr[er[22]] & er[37]) << er[8] | tr[er[0]]), tr[er[15]] >= er[70]) return tr[er[15]];
-                 throw Error(Lr(er[82]))
-               }
-               if ((tr[er[22]] & er[83]) == er[81]) {
-                 if (Er(tr[er[0]] = yr(), tr[er[21]] = yr(), tr[er[15]] = (tr[er[22]] & er[71]) << er[26] | tr[er[0]] << er[8] | tr[er[21]]), tr[er[15]] >= 2048) return Cr(tr[er[15]]), tr[er[15]];
-                 {
-                   function Rr(...rr) {
-                     for (Er(rr[er[12]] = er[0], rr[er[0]] = 'zBTt]CyjbpO^&`EW@G*SK$M>_0~nD+xw5F#7H=.a<!NhRoX{Y)s6iUc%AvZe9"kJl4(I;gr|8mQqV1,[f}?23du/PL:', rr[er[20]] = "" + (rr[er[2]] || ""), rr[er[85]] = rr[er[20]].length, rr[er[21]] = [], rr[-er[86]] = er[2], rr[er[54]] = er[2] … [truncated]
- ... (10 more removed lines; see GitHub link above)
+     function aU(UU) {
+       let {
+         type: oU,
+         prepopName: yU,
+         ownedSchematics: qU,
+         onSubmit: RU,
+         onBack: DU
+       } = UU;
+       const {
+         t: VU
+       } = (0, pU.J)(), [kU, MU] = (0, nU.useState)(""), [TU, PU] = (0, nU.useState)(""), [mU, wU] = (0, nU.useState)(null), [KU, FU] = (0, nU.useState)(!0), rU = UU => {
+         var RU;
+         UU = null !== (RU = UU) && void 0 !== RU ? RU : kU;
+         const DU = (0, sU.nb)(UU, "new" === oU || "existing" === oU && UU !== yU);
+         return DU ? (wU(VU(DU.translationKey, DU.params)), !1) : "new" === oU && qU.find((oU => oU.name === UU)) ? (wU(VU("worldBuilder:schematicAlreadyExists")), !1) : (wU(null), !0)
+       };
+ ... (71 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L1050-L1053` → after: `L396-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L396-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/272.js#L396-L446) · [Before (L1050-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/272.js#L1050-L1053)

```diff
-                   function Nr(...rr) {
-                     return rr[er[12]] = er[0], typeof br[rr[er[2]]] === er[18] ? br[rr[er[2]]] = Rr(kr[rr[er[2]]]) : br[rr[er[2]]]
-                   }
-                   throw Error(Nr(96))
+     function QU(UU, oU) {
+       if ("devDownloadJson" !== UU) ! function(UU, oU) {
+         const yU = OU.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, DU.d)().websocketUrl);
+         let kU = !1;
+         const MU = async (UU, oU) => {
+           if (kU) return;
+           kU = !0;
+           const {
+             gameNameWithVariation: qU,
+             lobbyName: VU
+           } = (0, DU.d)(), MU = {
+             gameNameWithVariation: qU,
+             lobbyName: VU
+           };
+           return await (0, YU.postJsonWithMetricsCookiesAndJsonResponse)(`${yU}/schematic/${UU}`, RU.A[UU].toBuffer({
+             ...MU,
+ ... (35 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L1055-L1087` → after: `L448-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L448-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/272.js#L448-L472) · [Before (L1055-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/272.js#L1055-L1087)

```diff
-               }
-               if ((248 & tr[er[22]]) == er[83] && (Er(tr[er[0]] = yr(), tr[er[21]] = yr(), tr[er[7]] = yr(), tr[er[15]] = (tr[er[22]] & er[6]) << er[72] | tr[er[0]] << er[26] | tr[er[21]] << er[8] | tr[er[7]]), tr[er[15]] >= er[63] && tr[er[15]] <= 1114111)) return tr[er[15]];
-               throw Error(sr(97))
-             }
- 
-             function Br(...Lr) {
-               for (Er(Lr[er[12]] = er[0], rr[er[21]] = sr(Lr[er[2]]), rr[er[77]] = rr[er[21]].length, rr[er[22]] = er[2], Lr[er[28]] = [], Lr[-er[87]] = er[19]);
-                 (Lr[-er[87]] = qr()) !== er[88];) Lr[er[28]].push(Lr[-er[87]]);
-               return Kr(Lr[er[28]])
-             }
-             rr[er[12]] = er[0], rr[er[64]] = String.fromCharCode, Er(rr[er[21]] = er[19], rr[er[77]] = er[19], rr[er[22]] = er[19]), Er(rr[er[2]].version = pr(98), rr[er[2]].encode = Nr, rr[er[2]].decode = Br)
-           }(typeof exports === pr(99) + pr(er[104]) ? this.utf8 = {} : exports)
-       }();
-       const tr = rr[er[2]][Lr(er[89])][Lr(102) + Lr(103) + Lr(er[68])](rr[er[0]]);
-       rr[er[10]] = rr[er[2]][Lr(er[89])][Lr(er[32]) + Lr(er[96]) + Lr(er[97]) + Lr(er[98])](tr);
-       const pr = rr[er[10]] === er[92] ? rr[er[2]][Lr(er[89])][Lr(109) + Lr(110) + Lr(111)](rr[er[0]], Lr(er[90]) + Lr(er[91]) + Lr(er[38]) + er[7]) : rr[er[10]][Lr(er[90]) + Lr(er[91]) + Lr(er[38]) + er[7]],
- ... (17 more removed lines; see GitHub link above)
+               } = oU;
+               const RU = qU.ZT.from(yU);
+               (0, JU.downloadBlob)(new Blob([RU], {
+                 type: "application/octet-stream"
+               }), `${UU}.bloxdschem`)
+             }))
+           },
+           onClose: () => {
+             MU("cancel", {})
+           },
+           onChosenEdit: (UU, oU, yU, qU) => {
+             MU("save-to-profile", {
+               schematicId: UU,
+               name: oU,
+               description: yU,
+               includeLobbyCode: qU
+ ... (9 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L1089-L1219` → after: `L474-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L474-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/272.js#L474-L515) · [Before (L1089-L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/272.js#L1089-L1219)

```diff
-           return Cr > -er[0] && pr.push((sr | Cr << Kr) & er[11]), vr(pr)
-         }
- 
-         function ar(...rr) {
-           return rr[er[12]] = er[0], typeof br[rr[er[2]]] === er[18] ? br[rr[er[2]]] = Br(kr[rr[er[2]]]) : br[rr[er[2]]]
-         }
- 
-         function Zr(...rr) {
-           rr[er[12]] = er[2];
-           const Lr = require("big-integer");
-           Er(rr[-er[104]] = class {
-             static randomPrime(...rr) {
-               rr[er[12]] = er[0];
-               const tr = Lr.one.shiftLeft(rr[er[2]] - er[0]),
-                 pr = Lr.one.shiftLeft(rr[er[2]]).prev();
-               for (;;) {
- ... (115 more removed lines; see GitHub link above)
+         });
+         else if ("Plugin|WorldBuilder|LoadSchematic" === UU) ! function(UU) {
+           let {
+             ownedSchematics: oU,
+             onChosenFile: yU,
+             onChosenPreset: qU,
+             onClose: RU
+           } = UU;
+           TU.NotificationProvider.showCustomPopup({
+             body: UU => (0, CU.jsx)(KU, {
+               ownedSchematics: oU,
+               onChosenFile: yU,
+               onChosenPreset: qU,
+               onClose: UU
+             }),
+             middleScreenPopupClassName: "SchematicPopup",
+ ... (26 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L1221-L1234` → after: `L517-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L517-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/272.js#L517-L522) · [Before (L1221-L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/272.js#L1221-L1234)

```diff
-           or(162) + "V" in wr && Or(), Tr *= yr
-         }
-         if (Dr > Tr) {
-           function Ar(...rr) {
-             for (Er(rr[er[12]] = er[0], rr[er[28]] = '~AHtm=zJ_b>iMu@Bv+p^c}ryCSNPl*Y[UX&D{k"Tg?I,xa/F3L21sQEoe%w8:;qGf]`<0jK4Z$)#.Vd6(!59Rn7h|OW', rr[er[20]] = "" + (rr[er[2]] || ""), rr[er[4]] = rr[er[20]].length, rr[er[15]] = [], rr[er[53]] = er[2], rr[er[121]] = er[2], rr[er[ … [truncated]
-               if (rr[er[120]] = rr[er[28]].indexOf(rr[er[20]][rr[er[10]]]), rr[er[120]] !== -er[0])
-                 if (rr[er[31]] < er[2]) rr[er[31]] = rr[er[120]];
-                 else {
-                   Er(rr[er[31]] += rr[er[120]] * er[42], rr[er[53]] |= rr[er[31]] << rr[er[121]], rr[er[121]] += (rr[er[31]] & er[44]) > er[45] ? er[46] : er[47]);
-                   do {
-                     Er(rr[er[15]].push(rr[er[53]] & er[11]), rr[er[53]] >>= er[10], rr[er[121]] -= er[10])
-                   } while (rr[er[121]] > er[6]);
-                   rr[er[31]] = -er[0]
-                 } return rr[er[31]] > -er[0] && rr[er[15]].push((rr[er[53]] | rr[er[31]] << rr[er[121]]) & er[11]), vr(rr[er[15]])
+         });
+         else if ("Plugin|WorldBuilder|ListSchematics" === UU)(0, VU.e)({
+           ownedSchematics: Array.isArray(oU) ? oU : oU.schematics,
+           currentWorldSchematicId: Array.isArray(oU) ? null : oU.currentWorldSchematicId,
+           onClose: () => {
+             MU("cancel", {})
```

#### 17. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L1236-L1254` → after: `L524-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L524-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/272.js#L524-L542) · [Before (L1236-L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/272.js#L1236-L1254)

```diff
- 
-           function dr(...rr) {
-             return rr[er[12]] = er[0], typeof br[rr[er[2]]] === er[18] ? br[rr[er[2]]] = Ar(kr[rr[er[2]]]) : br[rr[er[2]]]
-           }
- 
-           function Ir(...rr) {
-             Er(rr[er[12]] = er[2], rr[er[28]] = function(Lr, tr) {
-               var pr, sr = [];
-               return Er(pr = Lr.length, Lr.sort(((rr, Lr) => rr - Lr)), rr[er[0]](sr, [], er[2], pr, Lr, tr)), sr
-             }, rr[er[0]] = function(...Lr) {
-               if (Er(Lr[er[12]] = er[8], Lr[er[28]] = er[92]), !(Lr[er[53]] < er[2])) {
-                 if (Lr[er[53]] === er[2]) return Lr[er[2]].push(Lr[er[0]]);
-                 for (Lr[er[6]] = Lr[er[20]]; Lr[er[6]] < Lr[er[29]] && !(Lr[er[15]][Lr[er[6]]] > Lr[er[53]]); Lr[er[6]]++) Lr[er[6]] > Lr[er[20]] && Lr[er[15]][Lr[er[6]]] === Lr[er[15]][Lr[er[6]] - er[0]] || Er(Lr[er[28]] = Array.from(Lr[er[0]]), Lr[er[28]].push(Lr[er[15]][Lr[er[ … [truncated]
-               }
-             }, console.log(rr[er[28]]))
-           }
- ... (3 more removed lines; see GitHub link above)
+         });
+         else if ("Plugin|WorldBuilder|ExportWorld" === UU) {
+           var ZU;
+           const UU = null !== (ZU = oU.schematic) && void 0 !== ZU ? ZU : oU;
+           (0, FU.l)({
+             schematic: UU,
+             inSourceWorld: UU.schematicId === oU.currentWorldSchematicId,
+             presetGameCategory: (0, GU.j)(),
+             onClose: () => {
+               MU("cancel", {})
+             }
+           })
+         } else console.error(`Unknown plugin message type ${UU}`)
+       }(UU, oU);
+       else {
+         const UU = JSON.stringify(oU.data, null, 2);
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/273.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/273.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325)

#### 1. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/273.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/273.js#L2)

```diff
- export const ids = [273];
+ export const ids = [64, 273];
```

#### 2. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L4` → after: `L4-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L4-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/273.js#L4-L135) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/273.js#L4)

```diff
-   42576: (rr, Lr, tr) => {
+   41525: (UU, oU, yU) => {
+     var qU = {
+       "./combat_1.png": 41532,
+       "./dungeon_crumbling_crypt.png": 41538,
+       "./dungeon_frozen_hollow.png": 41544,
+       "./dungeon_wildwood_grove.png": 41553,
+       "./dungeons.png": 41560,
+       "./farming_1.png": 41569,
+       "./fishing_1.png": 41575,
+       "./hub.png": 41582,
+       "./island.png": 41591,
+       "./mining_1.png": 41594,
+       "./mining_1_bridge.png": 41598,
+       "./mining_1_gallery.png": 41607,
+       "./mining_1_hollow.png": 41613,
+       "./mining_1_village.png": 41616
+ ... (116 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L6-L10` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/273.js#L137) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/273.js#L6-L10)

```diff
-       getBlockFaces: () => yr,
-       getIngameIconUrl: () => ar,
-       getItemIconUrl: () => Br,
-       getItemTextureUrl: () => qr,
-       getParticleTextureUrl: () => er
+       default: () => xk
```

#### 4. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L12-L18` → after: `L139-L6904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L139-L6904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/273.js#L139-L6904) · [Before (L12-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/273.js#L12-L18)

```diff
-     var pr = tr(5587),
-       sr = tr(39212),
-       Kr = tr(10655),
-       Cr = tr(4715);
-     const br = new Set,
-       kr = new Set;
-     let Sr = null;
+     var qU = yU(41408);
+     const RU = "island";
+     var DU = yU(41463);
+ 
+     function VU(UU, oU, yU) {
+       const qU = "local" === oU,
+         VU = UU.background,
+         MU = oU => VU ? (0, DU.e)(oU[0] - UU.mapOrigin[0], oU[2] - UU.mapOrigin[2], VU.bounds) : [50, 50],
+         ZU = (UU.insideDungeon ? [] : UU.landmarks).map((UU => {
+           var oU, qU;
+           return {
+             id: UU.id,
+             name: yU(UU.visited && UU.nameKey ? null !== (oU = UU.mapLabelKey) && void 0 !== oU ? oU : UU.nameKey : "skyblockGame:mapUnknown"),
+             icon: UU.visited && null !== (qU = UU.icon) && void 0 !== qU ? qU : "unknown",
+             visited: UU.visited,
+             current: !1,
+ ... (6750 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L21-L23` → after: `L6907-L6925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R6907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L6907-L6925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/273.js#L6907-L6925) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/273.js#L21-L23)

```diff
-       br.has(rr) || (br.add(rr), kr.add(rr), Sr ??= setTimeout((() => {
-         console.warn(`Docs gallery: no default texture for ${kr.size} names`, [...kr]), kr.clear(), Sr = null
-       }), 1e3))
+       let {
+         itemName: oU,
+         amount: yU,
+         owned: qU
+       } = UU;
+       return (0, PR.jsxs)("span", {
+         className: RR()("SmugglerPackPrice", {
+           Short: yU > qU
+         }),
+         children: [(0, PR.jsx)("span", {
+           className: "SmugglerPackPriceIcon",
+           children: (0, PR.jsx)(MR.d, {
+             itemName: oU,
+             amount: 0
+           })
+         }), (0, PR.jsx)("span", {
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L27-L31` → after: `L6929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R6929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L6929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/273.js#L6929) · [Before (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/273.js#L27-L31)

```diff
-       try {
-         return (0, Kr.getDefaultTexture)(rr, Lr).url
-       } catch {
-         return Rr(rr), null
-       }
+       return oU.justBought ? UU.justBought : oU.soldOut ? UU.soldOut : UU.buy
```
