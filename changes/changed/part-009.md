# Changed — Bundle Modifications Report (Part 009 / 082)

- **Updated at**: `2026-12-09T00:42 JST`
- **Part**: `9 / 82` (**344** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 008](part-008.md) · [Part 010 →](part-010.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/150.js` (0b7cto.2022fe5f → i61msn.7a9e44af · continued)

- **File**: `bundles/bloxd.io/chunks/js/150.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166)

#### 13. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L93-L105` → after: `L68-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L68-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/150.js#L68-L108) · [Before (L93-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/150.js#L93-L105)

```diff
-     const Zx = 36;
-     var Px = gx(74),
-       Ux = gx(1429),
-       bx = gx(825),
-       Fx = gx(917),
-       fx = gx(1770),
-       zx = gx(1620),
-       kx = gx(24),
-       sx = gx(2087),
-       ax = gx(4818),
-       wx = gx(4820),
-       Nx = gx(5143),
-       lx = gx(1526);
+     class AP {
+       constructor(PP) {
+         this.events = PP, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
+       }
+       addSample(PP, JP) {
+         if (null === PP) return this.recent.length = 0, void this.endEpisode(JP);
+         if (this.sampleSum += PP, this.sampleCount++, this.recent.push(PP), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, PP), this.episode.sum += PP, this.episode.count++), this.recent.length < 5) ret … [truncated]
+         const RP = function(PP) {
+           let JP = 0;
+           for (const RP of PP) JP += RP;
+           return JP / PP.length
+         }(this.recent);
+         this.minWindowAvg = null === this.minWindowAvg ? RP : Math.min(this.minWindowAvg, RP), null === this.episode && RP < 20 ? (this.episode = {
+           startedAtMs: JP - 5e3,
+           minFps: Math.min(...this.recent),
+           sum: 5 * RP,
+ ... (25 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L108-L223` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/150.js#L111) · [Before (L108-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/150.js#L108-L223)

```diff
-       let {
-         allowsPersonalizedAds: px
-       } = xx;
-       return (0, lx.jsxs)(lx.Fragment, {
-         children: [(0, lx.jsx)("h2", {
-           children: "4. Cookies and Tracking Technologies"
-         }), (0, lx.jsx)("h3", {
-           children: "4.1 What Are Cookies?"
-         }), (0, lx.jsx)("p", {
-           children: "Cookies are small data files stored on your device that help identify you when you visit a website. They allow the site to remember your preferences and provide a smoother experience."
-         }), (0, lx.jsx)("h3", {
-           children: "4.2 Types of Cookies We Use"
-         }), (0, lx.jsx)("p", {
-           children: "We use different types of cookies to enhance your experience and ensure that Bloxd.io\xa0functions properly. Here\u2019s what each type of cookie does:"
-         }), (0, lx.jsxs)("table", {
-           children: [(0, lx.jsxs)("tr", {
- ... (100 more removed lines; see GitHub link above)
+       return PP < 15 ? "<15" : PP < 30 ? "15-30" : PP < 50 ? "30-50" : "50+"
```

#### 15. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L227-L585` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/150.js#L115) · [Before (L227-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/150.js#L227-L585)

```diff
-       let {
-         allowsPersonalizedAds: px
-       } = xx;
-       return (0, lx.jsxs)(lx.Fragment, {
-         children: [(0, lx.jsx)("h2", {
-           children: "2. Information We Collect, Why We Collect It, and How It Is Used"
-         }), (0, lx.jsx)("h3", {
-           children: "2.1 Visitors"
-         }), (0, lx.jsx)("h4", {
-           children: "2.1.1 Data Collection and Usage"
-         }), (0, lx.jsxs)("p", {
-           children: ["When you interact with Bloxd.io, certain data is collected to ensure the website operates correctly and securely. By default, we apply the highest level of privacy protection for all visitors. This means that we collect only the minimal amount of information … [truncated]
-         }), (0, lx.jsxs)("table", {
-           children: [(0, lx.jsxs)("tr", {
-             children: [(0, lx.jsx)("td", {
-               children: (0, lx.jsx)("p", {
- ... (343 more removed lines; see GitHub link above)
+       return Math.round(10 * PP) / 10
```

#### 16. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L589-L1018` → after: `L125-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L125-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/150.js#L125-L138) · [Before (L589-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/150.js#L589-L1018)

```diff
-       let {
-         allowsPersonalizedAds: px
-       } = xx;
-       return (0, lx.jsxs)(lx.Fragment, {
-         children: [(0, lx.jsx)("h3", {
-           children: "3.3 Service Providers"
-         }), (0, lx.jsx)("p", {
-           children: "We work with trusted third-party service providers to help operate the website and apps and deliver services effectively. These providers only receive the data necessary to perform their functions and are required to maintain the confidentiality and security  … [truncated]
-         }), (0, lx.jsx)("h4", {
-           children: "Hosting and Data Storage"
-         }), (0, lx.jsxs)("table", {
-           children: [(0, lx.jsxs)("tr", {
-             children: [(0, lx.jsx)("td", {
-               children: (0, lx.jsx)("p", {
-                 children: "Service Provider"
-               })
- ... (414 more removed lines; see GitHub link above)
+       if ("error" === PP.type) {
+         const {
+           error: JP,
+           filename: RP
+         } = PP;
+         return JP instanceof Error && (RP.startsWith(window.location.origin) || RP.startsWith("wasm://"))
+       }
+       const JP = PP.reason;
+       if (JP instanceof Error) {
+         var RP;
+         const PP = `${JP.name}: ${JP.message}`;
+         return !(0, AP.s)(null !== (RP = JP.stack) && void 0 !== RP ? RP : "") && !(0, AP.m)(PP) && !(0, AP.p)(PP)
+       }
+       return "string" === typeof JP && !(0, AP.m)(JP)
```

#### 17. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L1020-L1197` → after: `L140-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L140-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/150.js#L140-L163) · [Before (L1020-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/150.js#L1020-L1197)

```diff
-     const dx = {
-         CA: {
-           name: "Canada",
-           status: "bySubdivision"
-         },
-         US: {
-           name: "the United States",
-           status: "bySubdivision"
-         },
-         AT: {
-           name: "Austria",
-           status: "off"
-         },
-         AX: {
-           name: "\xc5land",
-           status: "off"
- ... (162 more removed lines; see GitHub link above)
+   },
+   44039: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => rP
+     });
+     var AP = RP(16),
+       fP = RP(2437),
+       sP = RP(40203),
+       SP = RP(23),
+       GP = RP(1993),
+       lP = RP(43710),
+       wP = RP(40332),
+       IP = RP(11085),
+       gP = RP(2064),
+       jP = RP(40312),
+       vP = RP(3016),
+ ... (8 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L1199-L1454` → after: `L165-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L165-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/150.js#L165-L174) · [Before (L1199-L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/150.js#L1199-L1454)

```diff
-         "CA-QC": {
-           name: "Quebec",
-           status: "linked"
-         },
-         "CA-AB": {
-           name: "Alberta",
-           status: "linked"
-         },
-         "CA-BC": {
-           name: "British Columbia",
-           status: "linked"
-         },
-         "CA-MB": {
-           name: "Manitoba",
-           status: "linked"
-         },
- ... (240 more removed lines; see GitHub link above)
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

#### 19. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L1456` → after: `L176-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L176-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/150.js#L176-L365) · [Before (L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/150.js#L1456)

```diff
-     new Set;
+     const TP = [
+       [1, "Mouse1"],
+       [4, "Mouse2"],
+       [2, "Mouse3"],
+       [8, "Mouse4"],
+       [16, "Mouse5"]
+     ];
+     class hP {
+       constructor(PP) {
+         this.source = PP, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.held = new Uint8Array(LP.d.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.typingTarget = null, this.pointerLocked = !1, this.mouseButtons = … [truncated]
+           this.keyTable = null
+         })), PP.onPlayStateChanged((() => {
+           this.playStateChanged()
+         }))
+       }
+       onKey(PP) {
+ ... (174 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L1459` → after: `L368-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L368-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/150.js#L368-L370) · [Before (L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/150.js#L1459)

```diff
-       return xx.replace(/^the /, "").localeCompare(px.replace(/^the /, ""))
+       return PP.push(JP), () => {
+         const RP = PP.indexOf(JP); - 1 !== RP && PP.splice(RP, 1)
+       }
```

#### 21. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L1461-L1462` → after: `L372-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L372-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/150.js#L372-L412) · [Before (L1461-L1462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/150.js#L1461-L1462)

```diff
-     const hx = new Intl.ListFormat("en-GB", {
-       type: "conjunction"
+     const iP = "replayInput",
+       WP = new Set([...zP.A, ...zP.j].filter((PP => "replayViewerOpen" !== PP && "toggleFreeCam" !== PP)));
+     let mP = null;
+ 
+     function OP() {
+       var PP;
+       return (null !== (PP = fP.b.get("customButtons")) && void 0 !== PP ? PP : []).filter(IP.f).map((PP => PP.keycode))
+     }
+ 
+     function rP() {
+       return null === mP && "0" !== String(pP.h.getItem(iP)) && (mP = new hP({
+         isInPlay: () => "inGame" === AP.e.get("gameState") && !(0, GP.n)() && !(0, sP.d)() && ! function() {
+           var PP, JP;
+           return !0 === (null === (PP = (0, vP.d)()) || void 0 === PP || null === (JP = PP.client) || void 0 === JP ? void 0 : JP.isReplayMode()) || (0, yP.e)()
+         }(),
+         isTyping: wP.e,
+ ... (25 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L1466-L1495` → after: `L429-L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L429-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/150.js#L429-L431) · [Before (L1466-L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/150.js#L1466-L1495)

```diff
-       const {
-         countries: xx,
-         subdivisions: px
-       } = function(xx) {
-         const px = [],
-           gx = [];
-         for (const [Zx, Px] of Object.entries(dx))
-           if ("bySubdivision" === Px.status) {
-             const px = Object.entries(Yx).filter((px => {
-               let [gx, Px] = px;
-               return gx.startsWith(`${Zx}-`) && xx(Px)
-             })).map((xx => {
-               let [, px] = xx;
-               return px.name
-             }));
-             px.length > 0 && gx.push({
- ... (14 more removed lines; see GitHub link above)
+       const PP = document.createElement("div"),
+         {
+           style: JP
```

#### 23. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L1497-L1511` → after: `L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/150.js#L433) · [Before (L1497-L1511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/150.js#L1497-L1511)

```diff
-         return "off" === px
-       }));
-       return (0, lx.jsxs)("ul", {
-         children: [(0, lx.jsxs)("li", {
-           children: ["Countries and territories: ", hx.format(xx), "."]
-         }), px.map((xx => {
-           let {
-             country: px,
-             names: gx
-           } = xx;
-           return (0, lx.jsxs)("li", {
-             children: ["In ", px, ": ", hx.format(gx), "."]
-           }, px)
-         }))]
-       })
+       return JP.position = "absolute", JP.left = "0", JP.right = "0", JP.pointerEvents = "none", PP
```

#### 24. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L1514-L1546` → after: `L436-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L436-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/150.js#L436-L519) · [Before (L1514-L1546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/150.js#L1514-L1546)

```diff
-     function ox() {
-       return (0, lx.jsxs)(lx.Fragment, {
-         children: [(0, lx.jsx)("h3", {
-           id: "session-recordings",
-           children: "2.5 Session Recordings"
-         }), (0, lx.jsx)("p", {
-           children: "To fix problems in the game, we pick some players at random when they join Bloxd, players of any age and guests too, and record every visit they make for the next 90 days, once they have agreed to Bloxd\u2019s privacy popup. We record on bloxd.io in a web bro … [truncated]
-         }), (0, lx.jsx)("p", {
-           children: "What we record: your screen in the game and on Bloxd\u2019s pages as you see them, including chat, usernames, other players\u2019 characters and builds; where you move, click, tap and scroll, and which keys and buttons you press; which pages, games and menus  … [truncated]
-         }), (0, lx.jsx)("p", {
-           children: "Each recording is linked to your player ID: your account\u2019s when you are logged in, else your guest ID, so our staff can watch a picked player\u2019s recordings together. It also keeps scrambled codes made from your internet (IP) address, never the addres … [truncated]
-         }), (0, lx.jsx)("p", {
-           children: "Why: to fix problems in the game, which is in our legitimate interest. Recording the same player for 90 days shows us bugs that only appear over time, such as lost progress, and whether our fixes work. Only Bloxd staff can watch recordings, and we never use o … [truncated]
-         }), (0, lx.jsx)("p", {
-           children: "Where we never record: we only record when your IP address shows which country you\u2019re in and your device\u2019s time zone is in the same country, never when your IP address belongs to a VPN, proxy or hosting service, and never in these places:"
-         }), (0, lx.jsx)(nx, {}), (0, lx.jsx)("p", {
- ... (17 more removed lines; see GitHub link above)
+     function gP(PP) {
+       const JP = IP();
+       return JP.style[PP] = "0", JP.style.height = 100 * AP.e + "%", JP.style.background = "#000000", JP.style.pointerEvents = "auto", jP(JP), JP
+     }
+ 
+     function jP(PP) {
+       PP.setAttribute(sP, "");
+       const JP = ["touchstart", "touchmove", "touchend", "touchcancel"];
+       PP.addEventListener("mousedown", yP), PP.addEventListener("contextmenu", vP);
+       for (const RP of JP) PP.addEventListener(RP, vP);
+       return () => {
+         PP.removeAttribute(sP), PP.removeEventListener("mousedown", yP), PP.removeEventListener("contextmenu", vP);
+         for (const RP of JP) PP.removeEventListener(RP, vP)
+       }
+     }
+ 
+ ... (68 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L1550-L1558` → after: `L545-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L545-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/150.js#L545-L553) · [Before (L1550-L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/150.js#L1550-L1558)

```diff
-       return (0, lx.jsxs)(lx.Fragment, {
-         children: [(0, lx.jsx)("h3", {
-           children: "2.6 Our Staff Analytics Tool"
-         }), (0, lx.jsx)("p", {
-           children: "Bloxd staff use a tool we run ourselves, PostHog, on servers at Hetzner in Finland, to watch session recordings (section 2.5), which Amazon Web Services stores in the United States, and to search our analytics data. Through it, staff can see how players use B … [truncated]
-         }), (0, lx.jsx)("p", {
-           children: "Only Bloxd staff can use it. We use each kind of data only for the reasons this policy gives for collecting it: for example, shared AI Helper conversations only to improve the AI Helper. Besides parts of session recordings, the tool keeps staff accounts, save … [truncated]
-         })]
-       })
+       for (const PP of fP) PP()
+     }
+ 
+     function SP(PP) {
+       var JP;
+       return AP.set(PP, (null !== (JP = AP.get(PP)) && void 0 !== JP ? JP : 0) + 1), sP(), () => {
+         const JP = AP.get(PP) - 1;
+         0 === JP ? AP.delete(PP) : AP.set(PP, JP), sP()
+       }
```

#### 26. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L1562-L1641` → after: `L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/150.js#L557) · [Before (L1562-L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/150.js#L1562-L1641)

```diff
-       return (0, lx.jsxs)(lx.Fragment, {
-         children: [(0, lx.jsx)("h2", {
-           children: "8. Your Rights"
-         }), (0, lx.jsx)("h3", {
-           children: "8.1 Your Choices and Control"
-         }), (0, lx.jsx)("p", {
-           children: "As a user of Bloxd.io, you have the right to:"
-         }), (0, lx.jsxs)("ul", {
-           children: [(0, lx.jsx)("li", {
-             children: "Access Your Data: Request a copy of the personal information we hold about you."
-           }), (0, lx.jsx)("li", {
-             children: "Correct Your Data: Ask us to correct any inaccurate or incomplete information."
-           }), (0, lx.jsx)("li", {
-             children: "Delete Your Data: Request the deletion of your personal information when it is no longer needed."
-           }), (0, lx.jsx)("li", {
-             children: "Limit Data Collection: Request that we limit the collection or use of your data."
- ... (64 more removed lines; see GitHub link above)
+       return [...AP.keys()]
```

#### 27. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L1646-L1685` → after: `L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/150.js#L561) · [Before (L1646-L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/150.js#L1646-L1685)

```diff
-       let {
-         section: px
-       } = xx;
-       return (0, lx.jsxs)(lx.Fragment, {
-         children: [(0, lx.jsxs)("h3", {
-           children: [px, " The AI Helper in the Code Editor"]
-         }), (0, lx.jsx)("p", {
-           children: "The Code Editor\u2019s AI Helper answers questions about the code of games made in Bloxd.io. To answer, the AI is sent your question, your game\u2019s code, the recent messages in that chat, errors your game showed and the AI notes you kept. When the AI looks … [truncated]
-         }), (0, lx.jsxs)("ul", {
-           children: [(0, lx.jsxs)("li", {
-             children: ["Bot.xd: our game servers send them to OpenAI, a company in the United States, whose AI model answers, with a code made from your account ID that doesn\u2019t say who you are, so OpenAI can spot misuse. OpenAI doesn\u2019t train its AI on them and keeps the … [truncated]
-               href: Cx.h,
-               children: "business privacy terms"
-             }), " say."]
-           }), (0, lx.jsx)("li", {
-             children: "Super Bot.xd: our game servers send them to DeepSeek, a company in China, or to OVHcloud when Super Bot.xd runs on its models. We ask for your consent before you first use DeepSeek."
- ... (24 more removed lines; see GitHub link above)
+       fP.push(PP)
```

#### 28. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L1689-L1777` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/150.js#L579) · [Before (L1689-L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/150.js#L1689-L1777)

```diff
-       let {
-         section: px
-       } = xx;
-       return (0, lx.jsxs)(lx.Fragment, {
-         children: [(0, lx.jsx)("h4", {
-           children: "AI Helper"
-         }), (0, lx.jsxs)("table", {
-           children: [(0, lx.jsxs)("tr", {
-             children: [(0, lx.jsx)("td", {
-               children: (0, lx.jsx)("p", {
-                 children: "Service Provider"
-               })
-             }), (0, lx.jsx)("td", {
-               children: (0, lx.jsx)("p", {
-                 children: "What They Collect"
-               })
- ... (73 more removed lines; see GitHub link above)
+       AP = PP
```

#### 29. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L1781-L1939` → after: `L583-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L583-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/150.js#L583-L587) · [Before (L1781-L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/150.js#L1781-L1939)

```diff
-       const {
-         t: xx
-       } = (0, Ux.D)(), px = !(0, Fx.shouldUseUkPrivacyPolicy)(), gx = wx.e ? "2.7" : "2.5";
-       return (0, lx.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, lx.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: xx("homePage:privacyPolicy")
-         }), (0, lx.jsx)("p", {
-           children: (0, lx.jsxs)("em", {
-             children: ["Last updated: ", ax.j.toLocaleDateString()]
-           })
-         }), (0, lx.jsx)("p", {
-           children: "This Privacy Policy outlines how Bloxd LTD collects, uses, and protects your information when you visit and interact with Bloxd.io. This document is intended to provide clarity on our practices and your rights concerning your data."
-         }), (0, lx.jsx)("h2", {
-           children: "1. Who We Are"
- ... (143 more removed lines; see GitHub link above)
+       return AP
+     }
+ 
+     function lP(PP) {
+       fP = PP
```

#### 30. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L1943-L1959` → after: `L591-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L591-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/150.js#L591-L595) · [Before (L1943-L1959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/150.js#L1943-L1959)

```diff
-       const {
-         adMobPrivacyOptionsRequired: xx
-       } = (0, kx.p)(["adMobPrivacyOptionsRequired"]);
-       if (!xx) return null;
-       return (0, lx.jsx)(fx.g, {
-         className: "PrivacyChoicesButton",
-         onClick: () => {
-           (async () => {
-             try {
-               await sx.appBridge.request("ads.showPrivacyOptions", {})
-             } catch (xx) {
-               console.error("Failed to open AdMob privacy options:", xx)
-             }
-           })()
-         },
-         children: "Manage Privacy Choices"
- ... (1 more removed lines; see GitHub link above)
+       return fP
+     }
+ 
+     function IP(PP) {
+       sP = PP
```

#### 31. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L1963-L1979` → after: `L599-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L599-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/150.js#L599-L657) · [Before (L1963-L1979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/150.js#L1963-L1979)

```diff
-       return (0, Px.useEffect)((() => {
-         const xx = window.location.hash.slice(1);
-         var px;
-         "" !== xx && (null === (px = document.getElementById(xx)) || void 0 === px || px.scrollIntoView())
-       }), []), (0, lx.jsxs)(lx.Fragment, {
-         children: [(0, bx.isDiscordClient)() && (0, lx.jsx)(lx.Fragment, {
-           children: (0, lx.jsx)(fx.g, {
-             className: "PrivacyChoicesButton",
-             onClick: () => {
-               (0, zx.o)()
-             },
-             children: "Adjust Discord Privacy Choices"
-           })
-         }), (0, lx.jsx)(Xx, {}), (0, lx.jsx)(Nx.b, {
-           className: "PrivacyPolicyLinks"
-         }), (0, lx.jsx)(ex, {})]
- ... (1 more removed lines; see GitHub link above)
+       return sP
+     }
+ 
+     function jP() {
+       var PP, JP;
+       return !0 === (null === (PP = fP) || void 0 === PP || null === (JP = PP.currentViewer) || void 0 === JP ? void 0 : JP.inPlayback)
+     }
+   },
+   8584: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => AP,
+       f: () => sP,
+       g: () => fP,
+       h: () => SP,
+       l: () => lP,
+       n: () => GP
+ ... (43 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/151.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/151.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b)

#### 1. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/151.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/151.js#L2)

```diff
- export const ids = [151];
+ export const ids = [151, 152];
```

#### 2. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4` → after: `L4-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L4-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/151.js#L4-L27) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/151.js#L4)

```diff
-   8613: (xx, px, gx) => {
+   8617: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => fP
+     });
+     var AP = RP(1536);
+ 
+     function fP(PP) {
+       let {
+         href: JP,
+         children: RP
+       } = PP;
+       return (0, AP.jsxs)("a", {
+         className: "WorldCodeAiExternalLink",
+         href: JP,
+         target: "_blank",
+         rel: "noreferrer noopener",
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L9-L13` → after: `L32-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L32-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/151.js#L32-L36) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/151.js#L9-L13)

```diff
-       d: () => bx,
-       f: () => kx,
-       h: () => zx,
-       l: () => fx,
-       n: () => Fx
+       e: () => SP,
+       g: () => IP,
+       k: () => wP,
+       n: () => lP,
+       r: () => GP
```

#### 4. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L15-L17` → after: `L38-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L38-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/151.js#L38-L40) · [Before (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/151.js#L15-L17)

```diff
-     var Zx = gx(1429),
-       Px = gx(8622),
-       Ux = gx(1526);
+     var AP = RP(1442),
+       fP = RP(8617),
+       sP = RP(1536);
```

#### 5. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L27` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/151.js#L50) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/151.js#L27)

```diff
-       } = (0, Zx.D)();
+       } = (0, AP.A)();
```

#### 6. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L29` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/151.js#L52) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/151.js#L29)

```diff
-         children: [xx("aiHelperSafetyCheck:notice"), " ", (0, Ux.jsx)(Px.d, {
+         children: [PP("aiHelperSafetyCheck:notice"), " ", (0, sP.jsx)(fP.e, {
```

#### 7. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L32` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/151.js#L55) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/151.js#L32)

```diff
-         }), " ", (0, Ux.jsx)(Px.d, {
+         }), " ", (0, sP.jsx)(fP.e, {
```

#### 8. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L42` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/151.js#L65) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/151.js#L42)

```diff
-       } = (0, Zx.D)();
+       } = (0, AP.A)();
```

#### 9. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L44` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/151.js#L67) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/151.js#L44)

```diff
-         children: [xx("superBotXd:deepSeekNotice"), " ", (0, Ux.jsx)(Px.d, {
+         children: [PP("superBotXd:deepSeekNotice"), " ", (0, sP.jsx)(fP.e, {
```

#### 10. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L54` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/151.js#L77) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/151.js#L54)

```diff
-       } = (0, Zx.D)();
+       } = (0, AP.A)();
```

#### 11. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L56` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/151.js#L79) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/151.js#L56)

```diff
-         children: [xx("aiHelperChatGpt:notice"), " ", (0, Ux.jsx)(Px.d, {
+         children: [PP("aiHelperChatGpt:notice"), " ", (0, sP.jsx)(fP.e, {
```

#### 12. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L59` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/151.js#L82) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/151.js#L59)

```diff
-         }), " ", (0, Ux.jsx)(Px.d, {
+         }), " ", (0, sP.jsx)(fP.e, {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/152.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/152.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f)

#### 1. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/152.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/152.js#L2)

```diff
- export const ids = [151, 152, 754];
+ export const ids = [152];
```

#### 2. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4-L27` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/152.js#L4) · [Before (L4-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/152.js#L4-L27)

```diff
-   8622: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => Px
-     });
-     var Zx = gx(1526);
- 
-     function Px(xx) {
-       let {
-         href: px,
-         children: gx
-       } = xx;
-       return (0, Zx.jsxs)("a", {
-         className: "WorldCodeAiExternalLink",
-         href: px,
-         target: "_blank",
-         rel: "noreferrer noopener",
- ... (8 more removed lines; see GitHub link above)
+   8614: (PP, JP, RP) => {
```

#### 3. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L32-L36` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/152.js#L9-L13) · [Before (L32-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/152.js#L32-L36)

```diff
-       d: () => bx,
-       f: () => kx,
-       h: () => zx,
-       l: () => fx,
-       n: () => Fx
+       e: () => SP,
+       g: () => IP,
+       k: () => wP,
+       n: () => lP,
+       r: () => GP
```

#### 4. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L38-L40` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/152.js#L15-L17) · [Before (L38-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/152.js#L38-L40)

```diff
-     var Zx = gx(1429),
-       Px = gx(8622),
-       Ux = gx(1526);
+     var AP = RP(1442),
+       fP = RP(8617),
+       sP = RP(1536);
```

#### 5. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L50` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/152.js#L27) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/152.js#L50)

```diff
-       } = (0, Zx.D)();
+       } = (0, AP.A)();
```

#### 6. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L52` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/152.js#L29) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/152.js#L52)

```diff
-         children: [xx("aiHelperSafetyCheck:notice"), " ", (0, Ux.jsx)(Px.d, {
+         children: [PP("aiHelperSafetyCheck:notice"), " ", (0, sP.jsx)(fP.e, {
```

#### 7. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L55` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/152.js#L32) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/152.js#L55)

```diff
-         }), " ", (0, Ux.jsx)(Px.d, {
+         }), " ", (0, sP.jsx)(fP.e, {
```

#### 8. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L65` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/152.js#L42) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/152.js#L65)

```diff
-       } = (0, Zx.D)();
+       } = (0, AP.A)();
```

#### 9. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L67` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/152.js#L44) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/152.js#L67)

```diff
-         children: [xx("superBotXd:deepSeekNotice"), " ", (0, Ux.jsx)(Px.d, {
+         children: [PP("superBotXd:deepSeekNotice"), " ", (0, sP.jsx)(fP.e, {
```

#### 10. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L77` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/152.js#L54) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/152.js#L77)

```diff
-       } = (0, Zx.D)();
+       } = (0, AP.A)();
```

#### 11. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L79` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/152.js#L56) · [Before (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/152.js#L79)

```diff
-         children: [xx("aiHelperChatGpt:notice"), " ", (0, Ux.jsx)(Px.d, {
+         children: [PP("aiHelperChatGpt:notice"), " ", (0, sP.jsx)(fP.e, {
```

#### 12. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L82` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/152.js#L59) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/152.js#L82)

```diff
-         }), " ", (0, Ux.jsx)(Px.d, {
+         }), " ", (0, sP.jsx)(fP.e, {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/153.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/153.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3)

#### 1. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/153.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/153.js#L2)

```diff
- export const ids = [153];
+ export const ids = [152, 153, 756];
```

#### 2. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/153.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/153.js#L4-L6)

```diff
-   8630: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       default: () => Ux
+   8617: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => fP
```

#### 3. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L8-L9` → after: `L8-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L8-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/153.js#L8-L45) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/153.js#L8-L9)

```diff
-     var Zx = gx(1429),
-       Px = gx(1526);
+     var AP = RP(1536);
+ 
+     function fP(PP) {
+       let {
+         href: JP,
+         children: RP
+       } = PP;
+       return (0, AP.jsxs)("a", {
+         className: "WorldCodeAiExternalLink",
+         href: JP,
+         target: "_blank",
+         rel: "noreferrer noopener",
+         children: [RP, " ", (0, AP.jsx)("span", {
+           "aria-hidden": "true",
+           children: "\u2197"
+         })]
+ ... (22 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L14-L238` → after: `L50-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L50-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/153.js#L50-L84) · [Before (L14-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/153.js#L14-L238)

```diff
-       } = (0, Zx.D)();
-       return (0, Px.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, Px.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: xx("homePage:termsOfService")
-         }), (0, Px.jsx)("p", {
-           children: (0, Px.jsx)("em", {
-             children: "Last updated: December 1, 2026"
-           })
-         }), (0, Px.jsx)("p", {
-           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
-         }), (0, Px.jsx)("h3", {
-           children: "1. General Information"
-         }), (0, Px.jsx)("p", {
-           children: "We may update these Terms at any time. When we do, we\u2019ll post the revised version on our website with the new effective date. Your continued use of Bloxd.io after the changes take effect means you accept the updated Terms. If you do not agree to the chan … [truncated]
- ... (209 more removed lines; see GitHub link above)
+       } = (0, AP.A)();
+       return (0, sP.jsxs)(sP.Fragment, {
+         children: [PP("aiHelperSafetyCheck:notice"), " ", (0, sP.jsx)(fP.e, {
+           href: wP,
+           children: PP("aiHelperSafetyCheck:openAiPrivacy")
+         }), " ", (0, sP.jsx)(fP.e, {
+           href: IP,
+           children: PP("aiHelperSafetyCheck:privacyPolicy")
+         })]
+       })
+     }
+ 
+     function jP() {
+       const {
+         t: PP
+       } = (0, AP.A)();
+ ... (19 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/154.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/154.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df)

#### 1. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/154.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/154.js#L4)

```diff
-   8633: (xx, px, gx) => {
+   8625: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L8-L16` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/154.js#L8-L9) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/154.js#L8-L16)

```diff
-     var Zx = gx(1780),
-       Px = gx(74),
-       Ux = gx(127),
-       bx = gx(1855),
-       Fx = gx(468),
-       fx = gx(475),
-       zx = gx(1046);
-     const kx = new URL(Fx.l[fx.c.PRODUCTION]).origin;
-     var sx = gx(1526);
+     var AP = RP(1442),
+       fP = RP(1536);
```

#### 3. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L19-L40` → after: `L12-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L12-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/154.js#L12-L239) · [Before (L19-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/154.js#L19-L40)

```diff
-       const xx = (0, bx.y)();
-       return (0, Px.useEffect)((() => {
-         const px = Ux.currentUrl.getSearchParam("code");
-         Ux.currentUrl.removeSearchParam("code"), null === px && (console.error("No authorization code found in the URL"), window.close());
-         const gx = {
-           type: `oauth_authentication_${xx.providerName}`,
-           code: px
-         };
-         for (const xx of (Px = window.location.origin) === kx ? [Px, `https://${zx.c}`] : [Px]) {
-           var Zx;
-           null === (Zx = window.opener) || void 0 === Zx || Zx.postMessage(gx, xx)
-         }
-         var Px;
-         setTimeout((() => {
-           window.close()
-         }), 1e3)
- ... (6 more removed lines; see GitHub link above)
+       const {
+         t: PP
+       } = (0, AP.A)();
+       return (0, fP.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, fP.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: PP("homePage:termsOfService")
+         }), (0, fP.jsx)("p", {
+           children: (0, fP.jsx)("em", {
+             children: "Last updated: December 1, 2026"
+           })
+         }), (0, fP.jsx)("p", {
+           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
+         }), (0, fP.jsx)("h3", {
+           children: "1. General Information"
+ ... (212 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/155.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/155.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe)

#### 1. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/155.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/155.js#L4)

```diff
-   8635: (xx, px, gx) => {
+   8632: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L8-L165` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/155.js#L8-L16) · [Before (L8-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/155.js#L8-L165)

```diff
-     var Zx = gx(74),
-       Px = gx(1855),
-       Ux = gx(1352),
-       bx = gx.n(Ux),
-       Fx = gx(475),
-       fx = gx(8645),
-       zx = gx(1693),
-       kx = gx(1844),
-       sx = gx(6146),
-       ax = gx(1770),
-       wx = gx(5152),
-       Nx = gx(6152),
-       lx = gx(2074),
-       Ix = gx(6142),
-       cx = gx(1369),
-       vx = gx(24),
- ... (142 more removed lines; see GitHub link above)
+     var AP = RP(1797),
+       fP = RP(71),
+       sP = RP(127),
+       SP = RP(1871),
+       GP = RP(436),
+       lP = RP(445),
+       wP = RP(1054);
+     const IP = new URL(GP.l[lP.c.PRODUCTION]).origin;
+     var gP = RP(1536);
```

#### 3. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L168-L206` → after: `L19-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L19-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/155.js#L19-L39) · [Before (L168-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/155.js#L168-L206)

```diff
-       var xx, px, gx, Ux;
-       const {
-         t: nx
-       } = (0, hx.D)(), ox = (0, kx.useNavigatePreserveSearch)(), Tx = (0, Px.t)(), {
-         userContext: Hx,
-         isUserContextUpdating: Xx
-       } = (0, cx.c)(), [Qx, Kx] = (0, Bx.h)(), [Wx, tx] = (0, Bx.d)(), Ox = (0, Zx.useRef)(!1), [Vx, Mx] = (0, sx.l)(), Gx = (0, Lx.H)(Vx), [Sx, ux] = (0, Zx.useState)(null !== (xx = Gx.searchQuery) && void 0 !== xx ? xx : ""), ix = (0, Zx.useRef)(null), {
-         searchQuery: rx
-       } = Gx;
-       (0, Zx.useEffect)((() => {
-         ux(null !== rx && void 0 !== rx ? rx : ""), ix.current && (ix.current.value = null !== rx && void 0 !== rx ? rx : "")
-       }), [rx]);
-       const [mx, Ex] = (0, Zx.useState)(null), [jx, Rx] = (0, Zx.useState)(!1), [Ax, xp] = (0, Zx.useState)(!1), [pp, gp] = (0, Zx.useState)(0), Zp = (0, Zx.useRef)(0), Pp = JSON.stringify(Gx), Up = (0, Lx.o)();
- 
-       function bp() {
-         null !== Up ? (ox(Up), vx.e.set({
- ... (23 more removed lines; see GitHub link above)
+       const PP = (0, SP.A)();
+       return (0, fP.useEffect)((() => {
+         const JP = sP.currentUrl.getSearchParam("code");
+         sP.currentUrl.removeSearchParam("code"), null === JP && (console.error("No authorization code found in the URL"), window.close());
+         const RP = {
+           type: `oauth_authentication_${PP.providerName}`,
+           code: JP
+         };
+         for (const PP of (fP = window.location.origin) === IP ? [fP, `https://${wP.e}`] : [fP]) {
+           var AP;
+           null === (AP = window.opener) || void 0 === AP || AP.postMessage(RP, PP)
+         }
+         var fP;
+         setTimeout((() => {
+           window.close()
+         }), 1e3)
+ ... (5 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/156.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/156.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4)

#### 1. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L4-L9` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/156.js#L4-L6) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/156.js#L4-L9)

```diff
-   8652: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => ax,
-       d: () => wx,
-       h: () => sx,
-       j: () => Nx
+   8637: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       default: () => cP
```

#### 2. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L11-L18` → after: `L8-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L8-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/156.js#L8-L165) · [Before (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/156.js#L11-L18)

```diff
-     var Zx = gx(74),
-       Px = gx(8645),
-       Ux = gx(1834),
-       bx = gx(8642),
-       Fx = gx(8656),
-       fx = gx(1369);
-     const zx = "shaderPackListingView",
-       kx = "shaderPackListingFilterOpen";
+     var AP = RP(71),
+       fP = RP(1871),
+       sP = RP(1337),
+       SP = RP.n(sP),
+       GP = RP(445),
+       lP = RP(8653),
+       wP = RP(1706),
+       IP = RP(1857),
+       gP = RP(6212),
+       jP = RP(1784),
+       vP = RP(5275),
+       yP = RP(6218),
+       zP = RP(2078),
+       pP = RP(6210),
+       xP = RP(1357),
+       LP = RP(16),
+ ... (142 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L21-L36` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/156.js#L168) · [Before (L21-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/156.js#L21-L36)

```diff
-       var xx;
-       const [px, gx] = (0, Fx.b)(zx, Px.G[0]);
-       return [null !== (xx = Px.G.find((xx => xx === px))) && void 0 !== xx ? xx : Px.G[0], gx]
-     }
- 
-     function ax() {
-       (0, Zx.useEffect)((() => () => {
-         window.location.pathname.startsWith(bx.$) || (0, bx.k)()
-       }), [])
-     }
- 
-     function wx() {
-       return (0, Fx.b)(kx, !1)
-     }
- 
-     function Nx() {
+       var PP, JP, RP, sP;
```

#### 4. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L40-L42` → after: `L174-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L174-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/156.js#L174-L189) · [Before (L40-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/156.js#L40-L42)

```diff
-       } = (0, fx.c)(), [gx, Px] = (0, Zx.useState)(null), bx = (0, Zx.useRef)(new Set);
- 
-       function Fx(xx, px) {
+       } = (0, xP.e)(), [cP, FP] = (0, mP.j)(), [kP, qP] = (0, mP.g)(), eP = (0, AP.useRef)(!1), [dP, KP] = (0, gP.q)(), BP = (0, aP.A)(dP), [QP, CP] = (0, AP.useState)(null !== (PP = BP.searchQuery) && void 0 !== PP ? PP : ""), MP = (0, AP.useRef)(null), {
+         searchQuery: UP
+       } = BP;
+       (0, AP.useEffect)((() => {
+         CP(null !== UP && void 0 !== UP ? UP : ""), MP.current && (MP.current.value = null !== UP && void 0 !== UP ? UP : "")
+       }), [UP]);
+       const [tP, bP] = (0, AP.useState)(null), [VP, EP] = (0, AP.useState)(!1), [uP, PJ] = (0, AP.useState)(!1), [JJ, RJ] = (0, AP.useState)(0), AJ = (0, AP.useRef)(0), fJ = JSON.stringify(BP), sJ = (0, aP.i)();
+ 
+       function SJ() {
+         null !== sJ ? (hP(sJ), LP.e.set({
+           openEverythingMenuName: GP.r.SETTINGS,
+           openSettingsCategory: "xy"
+         })) : hP("/")
+       }
+ 
+       function GJ(PP) {
```

#### 5. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L44-L45` → after: `L191-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L191-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/156.js#L191-L195) · [Before (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/156.js#L44-L45)

```diff
-           const Zx = new Set(gx);
-           return px ? Zx.add(xx) : Zx.delete(xx), Zx
+           (0, aP.cb)(JP, {
+             ...BP,
+             pageNumber: 1,
+             ...PP
+           })
```

#### 6. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L48` → after: `L198-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L198-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/156.js#L198-L208) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/156.js#L48)

```diff
-       return (0, Zx.useEffect)((() => {
+ 
+       function lJ() {
+         const PP = QP.trim() || null;
+         GJ({
+           searchQuery: PP,
+           ...null !== PP && !eP.current && (0, aP.l)(BP) && {
+             withFeatures: [],
+             withoutFeatures: []
+           }
+         })
+       }(0, pP.e)(SJ), (0, mP.c)(), (0, AP.useEffect)((() => {
```

#### 7. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L50-L52` → after: `L210-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L210-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/156.js#L210-L234) · [Before (L50-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/156.js#L50-L52)

```diff
-         let gx = !1;
-         return Ux.e.getFavouriteShaderPacks(xx).then((xx => {
-           gx || Px(new Set(xx))
+         const PP = ++AJ.current,
+           JP = JSON.parse(fJ);
+         EP(!0), PJ(!1), async function(PP) {
+           if ("mine" === PP.section) return {
+             kind: "owned",
+             packs: await HP.e.getOwnedShaderPacks(WP)
+           };
+           const JP = "favourites" === PP.section,
+             RP = JP && (0, aP.l)(PP),
+             AP = await HP.e.getShaderPacks(WP, {
+               sort: JP ? aP.d : PP.sort,
+               features: RP ? [] : PP.withFeatures,
+               withoutFeatures: RP ? [] : PP.withoutFeatures,
+               searchQuery: PP.searchQuery,
+               pageNumber: PP.pageNumber,
+               pageSize: oP,
+ ... (9 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L54-L67` → after: `L236-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L236-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/156.js#L236-L249) · [Before (L54-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/156.js#L54-L67)

```diff
-           console.error("Failed to get favourite shader packs", xx), gx || Px(new Set)
-         })), () => {
-           gx = !0
-         }
-       }), [xx, px]), {
-         isFavourite: xx => null === gx ? null : gx.has(xx),
-         toggle: function(px) {
-           if (null === gx || bx.current.has(px)) return;
-           bx.current.add(px);
-           const Zx = !gx.has(px);
-           Fx(px, Zx), (Zx ? Ux.e.favouriteShaderPack(xx, px) : Ux.e.unfavouriteShaderPack(xx, px)).catch((xx => {
-             console.error("Failed to change a favourite shader pack", xx), Fx(px, !Zx)
-           })).finally((() => {
-             bx.current.delete(px)
+           AJ.current === PP && (console.error("Failed to get shader packs", JP), bP(null), PJ(!0))
+         })).finally((() => {
+           AJ.current === PP && EP(!1)
+         }))
+       }), [fJ, WP, rP, JJ]);
+       const [wJ, IJ] = (0, AP.useState)(null), gJ = null !== (RP = null === (sP = ("listing" === (null === tP || void 0 === tP ? void 0 : tP.kind) ? tP.page.results : (null !== (JP = null === tP || void 0 === tP ? void 0 : tP.packs) && void 0 !== JP ? JP : []).flatMap((PP => PP.l … [truncated]
+       (0, AP.useEffect)((() => {
+         null !== gJ && IJ(gJ)
+       }), [gJ]);
+       const jJ = "mine" === BP.section,
+         vJ = (0, aP.n)(WP),
+         yJ = PP => {
+           "explore" !== BP.section && (PP.stopPropagation(), PP.preventDefault(), GJ({
+             section: "explore"
```

#### 9. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L69-L70` → after: `L251-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L251-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/156.js#L251-L427) · [Before (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/156.js#L69-L70)

```diff
-         }
-       }
+         };
+       return (0, iP.jsxs)("div", {
+         className: "ShaderPackBrowse AnimFadeIn",
+         children: [(0, iP.jsx)(jP.b, {
+           onClick: SJ,
+           children: TP(null === sJ ? "homePage:backToGames" : "shaderPackListing:backToSettings")
+         }), (0, iP.jsxs)("div", {
+           className: "ShaderPackBrowseHeader",
+           children: [(0, iP.jsxs)("div", {
+             className: "ShaderPackBrowseHeaderRow",
+             children: [(0, iP.jsx)("h1", {
+               className: "VisuallyHidden",
+               children: TP("shaderPackListing:title")
+             }), (0, iP.jsxs)("div", {
+               className: "ShaderPackBrowseTabs",
+               children: [(0, iP.jsx)("div", {
+ ... (161 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L73` → after: `L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/156.js#L430) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/156.js#L73)

```diff
-   8642: (xx, px, gx) => {
+   8660: (PP, JP, RP) => {
```

#### 11. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L75-L99` → after: `L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/156.js#L432) · [Before (L75-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/156.js#L75-L99)

```diff
-       $: () => bx,
-       B: () => Nx,
-       F: () => cx,
-       H: () => Cx,
-       K: () => kx,
-       O: () => Bx,
-       S: () => lx,
-       W: () => Wx,
-       Y: () => Qx,
-       ab: () => Kx,
-       bb: () => fx,
-       db: () => Fx,
-       e: () => vx,
-       fb: () => Dx,
-       g: () => Lx,
-       h: () => Ix,
- ... (9 more removed lines; see GitHub link above)
+       c: () => GP
```

#### 12. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L101-L105` → after: `L434-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L434-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/156.js#L434-L437) · [Before (L101-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/156.js#L101-L105)

```diff
-     var Zx = gx(8645),
-       Px = gx(739),
-       Ux = gx(6146);
-     const bx = "/shader-packs",
-       Fx = `${bx}/publish`;
+     var AP = RP(1337),
+       fP = RP.n(AP),
+       sP = RP(1442),
+       SP = RP(1536);
```

#### 13. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L108-L237` → after: `L440-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L440-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/156.js#L440-L443) · [Before (L108-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/156.js#L108-L237)

```diff
-       return `${bx}/${encodeURIComponent(xx)}`
-     }
-     let zx = null;
- 
-     function kx(xx) {
-       zx = xx
-     }
- 
-     function sx() {
-       return zx
-     }
- 
-     function ax() {
-       zx = null
-     }
- 
- ... (114 more removed lines; see GitHub link above)
+       let {
+         item: JP,
+         className: RP
+       } = PP;
```

#### 14. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L239-L259` → after: `L445-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L445-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/156.js#L445-L450) · [Before (L239-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/156.js#L239-L259)

```diff
-         pending: bx
-       } = xx;
-       if (null === xx.brokenError || bx && !bx.error || Ux.push({
-           tone: "warning",
-           text: Px("shaderPackListing:ownerBroken"),
-           detail: xx.brokenError
-         }), null !== bx && void 0 !== bx && bx.error) Ux.push({
-         tone: "warning",
-         text: Px(px ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
-         detail: (0, Zx.o)(bx.error) ? null : bx.error
-       });
-       else if (bx) {
-         const xx = null === bx.renderNotBefore ? 0 : bx.renderNotBefore - gx,
-           Zx = String(Math.ceil(xx / 6e4)),
-           Fx = Px(px ? xx > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : xx > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
-             minutes: Zx
- ... (5 more removed lines; see GitHub link above)
+         t: AP
+       } = (0, sP.A)();
+       return null === JP.renderId || JP.previewsOutdated ? (0, SP.jsx)("div", {
+         className: fP()("ShaderPackPreviewsNotice", RP),
+         children: (0, SP.jsx)("span", {
+           children: AP(null === JP.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
```

#### 15. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L261-L274` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/156.js#L452) · [Before (L261-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/156.js#L261-L274)

```diff
-       }
-       return xx.listed || Ux.push({
-         tone: "info",
-         text: Px("shaderPackListing:ownerUnlisted"),
-         detail: null
-       }), Ux
-     }
- 
-     function Wx(xx) {
-       return Math.max(1, Math.round(xx / 1024))
-     }
- 
-     function tx(xx, px, gx) {
-       return xx instanceof Px.b && xx.errorMessageForUser ? xx.errorMessageForUser : px(gx)
+       }) : null
```

#### 16. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L277` → after: `L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/156.js#L455) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/156.js#L277)

```diff
-   8656: (xx, px, gx) => {
+   8675: (PP, JP, RP) => {
```

#### 17. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L279` → after: `L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/156.js#L457) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/156.js#L279)

```diff
-       b: () => Ux
+       d: () => wP
```

#### 18. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L281-L339` → after: `L459-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L459-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/156.js#L459-L464) · [Before (L281-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/156.js#L281-L339)

```diff
-     var Zx = gx(74),
-       Px = gx(47);
- 
-     function Ux(xx, px) {
-       var gx;
-       const [Ux, bx] = (0, Zx.useState)(null !== (gx = Px.e.getItem(xx)) && void 0 !== gx ? gx : px);
-       return [Ux, px => {
-         Px.e.setItem(xx, px), bx(px)
-       }]
-     }
-   },
-   8645: (xx, px, gx) => {
-     gx.d(px, {
-       A: () => Ux,
-       E: () => Fx,
-       F: () => bx,
- ... (43 more removed lines; see GitHub link above)
+     var AP = RP(1337),
+       fP = RP.n(AP),
+       sP = RP(8653),
+       SP = RP(1442),
+       GP = RP(8646),
+       lP = RP(1536);
```

#### 19. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L342-L379` → after: `L467-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L467-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/156.js#L467-L499) · [Before (L342-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/156.js#L342-L379)

```diff
-       const px = xx,
-         gx = null === px || void 0 === px ? void 0 : px.files;
-       return "number" === typeof(null === px || void 0 === px ? void 0 : px.apiVersion) && "string" === typeof px.name && (null === px.author || "string" === typeof px.author) && (void 0 === px.keepCircleShadows || "boolean" === typeof px.keepCircleShadows) && "object" === typeof … [truncated]
-     }
- 
-     function Nx(xx, px) {
-       return {
-         apiVersion: px.apiVersion,
-         name: xx.name,
-         author: xx.ownerName,
-         description: xx.description || null,
-         keepCircleShadows: !0 === px.keepCircleShadows
-       }
-     }
-     const lx = "Bloxdhub",
-       Ix = "https://bloxdhub.com/shaders";
- ... (22 more removed lines; see GitHub link above)
+       let {
+         selected: JP,
+         onSelect: RP,
+         imageUrl: AP
+       } = PP;
+       const {
+         t: wP
+       } = (0, SP.A)();
+       return (0, lP.jsx)("div", {
+         className: "ShaderPackViewPicker",
+         children: sP.K.map((PP => {
+           const sP = AP(PP);
+           return (0, lP.jsxs)("button", {
+             type: "button",
+             "aria-pressed": PP === JP,
+             className: fP()("ShaderPackViewOption", {
+ ... (17 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/157.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/157.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076)

#### 1. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L4-L6` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/157.js#L4-L9) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/157.js#L4-L6)

```diff
-   45137: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       ShaderPackCategory: () => Zp
+   8664: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => jP,
+       g: () => vP,
+       j: () => gP,
+       k: () => yP
```

#### 2. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8-L106` → after: `L11-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/157.js#L11-L34) · [Before (L8-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/157.js#L8-L106)

```diff
-     var Zx = gx(74),
-       Px = gx(1770),
-       Ux = gx(1429),
-       bx = gx(110),
-       Fx = gx(8695),
-       fx = gx(1018),
-       zx = gx(4882),
-       kx = gx(8724),
-       sx = gx(8715),
-       ax = gx(4902),
-       wx = gx(8720),
-       Nx = gx(4909),
-       lx = gx(8642),
-       Ix = gx(7045),
-       cx = gx(4507),
-       vx = gx(7083),
- ... (83 more removed lines; see GitHub link above)
+     var AP = RP(71),
+       fP = RP(8653),
+       sP = RP(1843),
+       SP = RP(8646),
+       GP = RP(8666),
+       lP = RP(1357);
+     const wP = "shaderPackListingView",
+       IP = "shaderPackListingFilterOpen";
+ 
+     function gP() {
+       var PP;
+       const [JP, RP] = (0, GP.d)(wP, fP.K[0]);
+       return [null !== (PP = fP.K.find((PP => PP === JP))) && void 0 !== PP ? PP : fP.K[0], RP]
+     }
+ 
+     function jP() {
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L110-L358` → after: `L38-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L38-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/157.js#L38-L49) · [Before (L110-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/157.js#L110-L358)

```diff
-         gameState: xx
-       } = (0, ex.p)(["gameState"]);
-       return "landingPage" === xx || "studio" === xx ? "inPlace" : bx.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
-     }
- 
-     function Kx() {
-       const {
-         pathname: xx,
-         search: px
-       } = (0, Hx.t)();
-       return function() {
-         let gx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : `${xx}${px}`;
-         (0, lx.K)(gx), (0, yx.g)()
-       }
-     }
- 
- ... (233 more removed lines; see GitHub link above)
+         userContext: PP,
+         isUserContextUpdating: JP
+       } = (0, lP.e)(), [RP, fP] = (0, AP.useState)(null), SP = (0, AP.useRef)(new Set);
+ 
+       function GP(PP, JP) {
+         fP((RP => {
+           const AP = new Set(RP);
+           return JP ? AP.add(PP) : AP.delete(PP), AP
+         }))
+       }
+       return (0, AP.useEffect)((() => {
+         if (JP) return;
```

#### 4. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L360-L380` → after: `L51-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L51-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/157.js#L51-L54) · [Before (L360-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/157.js#L360-L380)

```diff
-         return async function() {
-           const px = (0, bx.hasUsableWebGpuAdapter)(),
-             [gx, Zx] = await Promise.all([(0, ax.f)(), (0, kx.loadOwnShaderPack)()]);
-           if (xx) return;
-           Yx(gx), Lx(Zx), Mx(!0), Ox(!1);
-           const Px = null !== gx ? (0, Fx.loadPageShaderPackCompiler)() : null,
-             Ux = await px;
-           if (xx) return;
-           Xx(Ux), !Ux && xp.E && (0, Ax.i)(!0).then((px => {
-             xx || Jx(px)
-           }));
-           const fx = await Px;
-           if (xx) return;
-           if (Bx(fx), null === gx || null === fx) return;
-           const zx = await (0, wx.withCurrentPreset)(gx, fx),
-             Nx = Ux && !(0, jx.e)() && (0, kx.shaderPackNeedsCheck)(zx, fx) ? await (0, sx.f)(zx, fx) : zx;
- ... (5 more removed lines; see GitHub link above)
+         return sP.e.getFavouriteShaderPacks(PP).then((PP => {
+           RP || fP(new Set(PP))
+         })).catch((PP => {
+           console.error("Failed to get favourite shader packs", PP), RP || fP(new Set)
```

#### 5. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L384-L485` → after: `L58-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L58-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/157.js#L58-L70) · [Before (L384-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/157.js#L384-L485)

```diff
-       }), []);
-       const Fp = null !== Sx && void 0 !== Sx ? Sx : Kx ? null : qx(dx),
-         fp = gp(dx),
-         zp = null !== fp && void 0 !== fp ? fp : hx,
-         kp = {
-           checking: Vx,
-           webGpuUsable: ex,
-           changePending: (0, zx.c)(),
-           compiler: Hx,
-           t: cx
-         };
-       return (0, ox.jsxs)("div", {
-         className: "ShaderPackCategory SettingsMenuRightInner",
-         children: [(0, ox.jsx)("div", {
-           className: "ShaderPackIntro",
-           children: cx("shaderPack:intro")
- ... (86 more removed lines; see GitHub link above)
+       }), [PP, JP]), {
+         isFavourite: PP => null === RP ? null : RP.has(PP),
+         toggle: function(JP) {
+           if (null === RP || SP.current.has(JP)) return;
+           SP.current.add(JP);
+           const AP = !RP.has(JP);
+           GP(JP, AP), (AP ? sP.e.favouriteShaderPack(PP, JP) : sP.e.unfavouriteShaderPack(PP, JP)).catch((PP => {
+             console.error("Failed to change a favourite shader pack", PP), GP(JP, !AP)
+           })).finally((() => {
+             SP.current.delete(JP)
+           }))
+         }
+       }
```

#### 6. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L488-L649` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/157.js#L73) · [Before (L488-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/157.js#L488-L649)

```diff
-   8673: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => Fx,
-       c: () => fx
-     });
-     var Zx = gx(1693),
-       Px = gx(7083),
-       Ux = gx(1526);
-     const bx = {
-       strict: "shaderPack:variantStrict",
-       nonStrict: "shaderPack:variantNonStrict",
-       terrain: "shaderPack:variantTerrain",
-       liquid: "shaderPack:variantLiquid",
-       model: "shaderPack:variantModel",
-       sky: "shaderPack:variantSky"
-     };
- ... (146 more removed lines; see GitHub link above)
+   8646: (PP, JP, RP) => {
```

#### 7. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L652-L657` → after: `L76-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L76-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/157.js#L76-L82) · [Before (L652-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/157.js#L652-L657)

```diff
-       B: () => Nx,
-       F: () => cx,
-       H: () => Cx,
-       K: () => kx,
-       O: () => Bx,
-       S: () => lx,
+       A: () => iP,
+       E: () => IP,
+       I: () => mP,
+       L: () => zP,
+       N: () => kP,
+       R: () => cP,
+       V: () => SP,
```

#### 8. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L659` → after: `L84-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/157.js#L84-L85) · [Before (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/157.js#L659)

```diff
-       Y: () => Qx,
+       X: () => lP,
+       Z: () => GP,
```

#### 9. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L662` → after: `L88-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/157.js#L88-L90) · [Before (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/157.js#L662)

```diff
-       db: () => Fx,
+       c: () => LP,
+       cb: () => WP,
+       d: () => aP,
```

#### 10. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L664-L671` → after: `L92-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L92-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/157.js#L92-L96) · [Before (L664-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/157.js#L664-L671)

```diff
-       fb: () => Dx,
-       g: () => Lx,
-       h: () => Ix,
-       ib: () => Jx,
-       k: () => ax,
-       mb: () => dx,
-       o: () => sx,
-       ob: () => Hx,
+       f: () => jP,
+       i: () => gP,
+       l: () => OP,
+       n: () => vP,
+       p: () => rP,
```

#### 11. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L674-L675` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/157.js#L99) · [Before (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/157.js#L674-L675)

```diff
-       x: () => Xx,
-       y: () => tx
+       z: () => xP
```

#### 12. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L677-L679` → after: `L101-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L101-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/157.js#L101-L103) · [Before (L677-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/157.js#L677-L679)

```diff
-     var Zx = gx(8645),
-       Px = gx(739),
-       Ux = gx(6146);
+     var AP = RP(8653),
+       fP = RP(756),
+       sP = RP(6212);
```

#### 13. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L681-L684` → after: `L105-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L105-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/157.js#L105-L108) · [Before (L681-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/157.js#L681-L684)

```diff
-       Fx = `${bx}/publish`;
- 
-     function fx(xx) {
-       return `${bx}/${encodeURIComponent(xx)}`
+       GP = `${SP}/publish`;
+ 
+     function lP(PP) {
+       return `${SP}/${encodeURIComponent(PP)}`
```

#### 14. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L744` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/157.js#L168) · [Before (L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/157.js#L744)

```diff
-         Fx = (null !== (px = xx.get(hx)) && void 0 !== px ? px : Tx).split(","),
+         GP = (null !== (JP = PP.get(DP)) && void 0 !== JP ? JP : YP).split(","),
```

#### 15. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L747-L752` → after: `L171-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L171-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/157.js#L171-L176) · [Before (L747-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/157.js#L747-L752)

```diff
-         section: "favourites" === bx || "mine" === bx ? bx : "explore",
-         sort: null !== (gx = Zx.A.find((px => px === xx.get(qx)))) && void 0 !== gx ? gx : Lx,
-         withFeatures: Nx.filter((xx => Fx.includes(xx) && !Fx.includes(`-${xx}`))),
-         withoutFeatures: Nx.filter((xx => Fx.includes(`-${xx}`))),
-         searchQuery: (null === (Px = xx.get(nx)) || void 0 === Px ? void 0 : Px.slice(0, Zx.M)) || null,
-         pageNumber: (0, Ux.e)(xx.get(Ux.d)),
+         section: "favourites" === SP || "mine" === SP ? SP : "explore",
+         sort: null !== (RP = AP.B.find((JP => JP === PP.get(nP)))) && void 0 !== RP ? RP : aP,
+         withFeatures: yP.filter((PP => GP.includes(PP) && !GP.includes(`-${PP}`))),
+         withoutFeatures: yP.filter((PP => GP.includes(`-${PP}`))),
+         searchQuery: (null === (fP = PP.get(TP)) || void 0 === fP ? void 0 : fP.slice(0, AP.R)) || null,
+         pageNumber: (0, sP.h)(PP.get(sP.e)),
```

#### 16. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L760` → after: `L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/157.js#L184) · [Before (L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/157.js#L760)

```diff
-       (0, Ux.f)(xx, Yx, "explore" === px.section ? null : px.section), (0, Ux.f)(xx, qx, px.sort === Lx ? null : px.sort), (0, Ux.f)(xx, hx, Zx === Tx ? null : Zx), (0, Ux.f)(xx, nx, px.searchQuery), (0, Ux.f)(xx, ox, null !== (gx = vx(px.banned)) && void 0 !== gx ? gx : null), ( … [truncated]
+       (0, sP.i)(PP, ZP, "explore" === JP.section ? null : JP.section), (0, sP.i)(PP, nP, JP.sort === aP ? null : JP.sort), (0, sP.i)(PP, DP, AP === YP ? null : AP), (0, sP.i)(PP, TP, JP.searchQuery), (0, sP.i)(PP, hP, null !== (RP = LP(JP.banned)) && void 0 !== RP ? RP : null), ( … [truncated]
```

#### 17. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L773` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/157.js#L197) · [Before (L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/157.js#L773)

```diff
-       }), `${bx}?${px.toString()}`
+       }), `${SP}?${JP.toString()}`
```

#### 18. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L787` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/157.js#L211) · [Before (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/157.js#L787)

```diff
-         return "with" === gx ? [px] : "without" === gx ? [`-${px}`] : []
+         return "with" === RP ? [JP] : "without" === RP ? [`-${JP}`] : []
```

#### 19. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L824` → after: `L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/157.js#L248) · [Before (L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/157.js#L824)

```diff
-         detail: (0, Zx.o)(bx.error) ? null : bx.error
+         detail: (0, AP.k)(SP.error) ? null : SP.error
```

#### 20. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L850` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/157.js#L274) · [Before (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/157.js#L850)

```diff
-       return xx instanceof Px.b && xx.errorMessageForUser ? xx.errorMessageForUser : px(gx)
+       return PP instanceof fP.d && PP.errorMessageForUser ? PP.errorMessageForUser : JP(RP)
```

#### 21. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L853` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/157.js#L277) · [Before (L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/157.js#L853)

```diff
-   8645: (xx, px, gx) => {
+   8666: (PP, JP, RP) => {
```

#### 22. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L855` → after: `L279-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L279-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/157.js#L279-L294) · [Before (L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/157.js#L855)

```diff
-       A: () => Ux,
+       d: () => sP
+     });
+     var AP = RP(71),
+       fP = RP(36);
+ 
+     function sP(PP, JP) {
+       var RP;
+       const [sP, SP] = (0, AP.useState)(null !== (RP = fP.h.getItem(PP)) && void 0 !== RP ? RP : JP);
+       return [sP, JP => {
+         fP.h.setItem(PP, JP), SP(JP)
+       }]
+     }
+   },
+   8653: (PP, JP, RP) => {
+     RP.d(JP, {
+       B: () => sP,
```

#### 23. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L857-L858` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/157.js#L296) · [Before (L857-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/157.js#L857-L858)

```diff
-       F: () => bx,
-       G: () => Zx,
+       H: () => SP,
```

#### 24. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L860-L861` → after: `L298-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L298-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/157.js#L298-L299) · [Before (L860-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/157.js#L860-L861)

```diff
-       M: () => kx,
-       Q: () => qx,
+       N: () => jP,
+       R: () => IP,
```

#### 25. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L864-L867` → after: `L302-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L302-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/157.js#L302-L307) · [Before (L864-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/157.js#L864-L867)

```diff
-       e: () => lx,
-       i: () => cx,
-       j: () => Ix,
-       n: () => wx,
+       _: () => wP,
+       b: () => zP,
+       d: () => xP,
+       f: () => pP,
+       h: () => vP,
+       k: () => ZP,
```

#### 26. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L869-L872` → after: `L309-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L309-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/157.js#L309-L311) · [Before (L869-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/157.js#L869-L872)

```diff
-       q: () => Nx,
-       s: () => nx,
-       u: () => fx,
-       w: () => Px,
+       p: () => TP,
+       t: () => lP,
+       v: () => fP,
```

#### 27. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L921` → after: `L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/157.js#L360) · [Before (L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/157.js#L921)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(xx)}`
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(PP)}`
```

#### 28. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L932` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/157.js#L371) · [Before (L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/157.js#L932)

```diff
-       return `shaderPacks/${xx}/${px}.json`
+       return `shaderPacks/${PP}/${JP}.json`
```

#### 29. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L936` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/157.js#L375) · [Before (L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/157.js#L936)

```diff
-       return null === px.renderId ? nx(xx, px.baselineVersion, gx, Zx) : `${xx}/${function(xx,px,gx,Zx){return`shaderPacks/${xx}/${px}/${gx}-${Zx}.webp`}(px.packId,px.renderId,gx,Zx)}`
+       return null === JP.renderId ? TP(PP, JP.baselineVersion, RP, AP) : `${PP}/${function(PP,JP,RP,AP){return`shaderPacks/${PP}/${JP}/${RP}-${AP}.webp`}(JP.packId,JP.renderId,RP,AP)}`
```

#### 30. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L940` → after: `L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/157.js#L379) · [Before (L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/157.js#L940)

```diff
-       return `${xx}/${function(xx,px,gx){return`shaderPacks/baseline/${xx}/${px}-${gx}.webp`}(px,gx,Zx)}`
+       return `${PP}/${function(PP,JP,RP){return`shaderPacks/baseline/${PP}/${JP}-${RP}.webp`}(JP,RP,AP)}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/158.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/158.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056)

#### 1. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L4` → after: `L4-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L4-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/158.js#L4-L489) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/158.js#L4)

```diff
-   36718: (xx, px, gx) => {
+   45583: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       ShaderPackCategory: () => AJ
+     });
+     var AP = RP(71),
+       fP = RP(1784),
+       sP = RP(1442),
+       SP = RP(115),
+       GP = RP(8718),
+       lP = RP(1029),
+       wP = RP(4997),
+       IP = RP(8754),
+       gP = RP(8746),
+       jP = RP(5023),
+       vP = RP(8749),
+       yP = RP(5030),
+ ... (470 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L6` → after: `L491-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L491-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/158.js#L491-L492) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/158.js#L6)

```diff
-       startHarnessShaderPack: () => sx
+       b: () => GP,
+       e: () => lP
```

#### 3. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L8-L16` → after: `L494-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L494-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/158.js#L494-L583) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/158.js#L8-L16)

```diff
-     var Zx = gx(8645),
-       Px = gx(4897),
-       Ux = gx(8713),
-       bx = gx(8695),
-       Fx = gx(4890),
-       fx = gx(4873),
-       zx = gx(4916),
-       kx = gx(8715);
-     async function sx(xx, px) {
+     var AP = RP(1706),
+       fP = RP(7114),
+       sP = RP(1536);
+     const SP = {
+       strict: "shaderPack:variantStrict",
+       nonStrict: "shaderPack:variantNonStrict",
+       terrain: "shaderPack:variantTerrain",
+       liquid: "shaderPack:variantLiquid",
+       model: "shaderPack:variantModel",
+       sky: "shaderPack:variantSky"
+     };
+ 
+     function GP(PP) {
+       let {
+         diagnostics: JP,
+         more: RP = 0,
+ ... (74 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L18-L77` → after: `L585-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L585-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/158.js#L585-L645) · [Before (L18-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/158.js#L18-L77)

```diff
-         stored: gx,
-         info: sx
-       } = await async function(xx, px) {
-         const gx = await async function(xx) {
-           const px = await fetch(xx);
-           if (!px.ok) throw new Error(`Couldn't fetch the shader pack at ${xx}: HTTP ${px.status}`);
-           const gx = await px.json();
-           if (!(0, Zx.n)(gx)) throw new Error(`The shader pack at ${xx} isn't a shader pack listing source`);
-           return gx
-         }(xx);
-         if (!(0, Fx.l)(gx.apiVersion)) throw new Error(`The pack is for shader pack API version ${gx.apiVersion}; this build runs version ${Fx.e}`);
-         const fx = {
-             manifest: {
-               apiVersion: gx.apiVersion,
-               name: gx.name,
-               author: gx.author,
- ... (44 more removed lines; see GitHub link above)
+         t: fP
+       } = (0, wP.A)(), {
+         getRootProps: IP,
+         getInputProps: gP,
+         isDragActive: jP,
+         open: zP
+       } = (0, SP.b)({
+         onDrop: AP,
+         noClick: !0,
+         noKeyboard: !0,
+         useFsAccessApi: !1,
+         disabled: RP
+       });
+       return (0, yP.jsxs)("div", {
+         ...IP({
+           className: sP()("ShaderPackDropZone", {
+ ... (45 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L89` → after: `L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/158.js#L650) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/158.js#L89)

```diff
-   8645: (xx, px, gx) => {
+   8646: (PP, JP, RP) => {
```

#### 6. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L93-L94` → after: `L655-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L655-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/158.js#L655-L858) · [Before (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/158.js#L93-L94)

```diff
-       F: () => bx,
-       G: () => Zx,
+       I: () => mP,
+       L: () => zP,
+       N: () => kP,
+       R: () => cP,
+       V: () => SP,
+       W: () => FP,
+       X: () => lP,
+       Z: () => GP,
+       ab: () => NP,
+       bb: () => HP,
+       c: () => LP,
+       cb: () => WP,
+       d: () => aP,
+       e: () => pP,
+       f: () => jP,
+       i: () => gP,
+ ... (188 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L96-L97` → after: `L860-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L860-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/158.js#L860-L861) · [Before (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/158.js#L96-L97)

```diff
-       M: () => kx,
-       Q: () => qx,
+       N: () => jP,
+       R: () => IP,
```

#### 8. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L100-L103` → after: `L864-L869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L864-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/158.js#L864-L869) · [Before (L100-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/158.js#L100-L103)

```diff
-       e: () => lx,
-       i: () => cx,
-       j: () => Ix,
-       n: () => wx,
+       _: () => wP,
+       b: () => zP,
+       d: () => xP,
+       f: () => pP,
+       h: () => vP,
+       k: () => ZP,
```

#### 9. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L105-L108` → after: `L871-L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L871-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/158.js#L871-L873) · [Before (L105-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/158.js#L105-L108)

```diff
-       q: () => Nx,
-       s: () => nx,
-       u: () => fx,
-       w: () => Px,
+       p: () => TP,
+       t: () => lP,
+       v: () => fP,
```

#### 10. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L157` → after: `L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/158.js#L922) · [Before (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/158.js#L157)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(xx)}`
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(PP)}`
```

#### 11. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L168` → after: `L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/158.js#L933) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/158.js#L168)

```diff
-       return `shaderPacks/${xx}/${px}.json`
+       return `shaderPacks/${PP}/${JP}.json`
```

#### 12. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L172` → after: `L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/158.js#L937) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/158.js#L172)

```diff
-       return null === px.renderId ? nx(xx, px.baselineVersion, gx, Zx) : `${xx}/${function(xx,px,gx,Zx){return`shaderPacks/${xx}/${px}/${gx}-${Zx}.webp`}(px.packId,px.renderId,gx,Zx)}`
+       return null === JP.renderId ? TP(PP, JP.baselineVersion, RP, AP) : `${PP}/${function(PP,JP,RP,AP){return`shaderPacks/${PP}/${JP}/${RP}-${AP}.webp`}(JP.packId,JP.renderId,RP,AP)}`
```

#### 13. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L176` → after: `L941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/158.js#L941) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/158.js#L176)

```diff
-       return `${xx}/${function(xx,px,gx){return`shaderPacks/baseline/${xx}/${px}-${gx}.webp`}(px,gx,Zx)}`
+       return `${PP}/${function(PP,JP,RP){return`shaderPacks/baseline/${PP}/${JP}-${RP}.webp`}(JP,RP,AP)}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/159.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/159.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb)

#### 1. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/159.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/159.js#L2)

```diff
- export const ids = [159, 335];
+ export const ids = [159];
```

#### 2. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/159.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/159.js#L4)

```diff
-   44591: (xx, px, gx) => {
+   36867: (PP, JP, RP) => {
```

#### 3. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/159.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/159.js#L6-L7)

```diff
-       e: () => ax,
-       installListedShaderPack: () => sx
+       startHarnessShaderPack: () => gP
```

#### 4. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L9-L26` → after: `L8-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L8-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/159.js#L8-L78) · [Before (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/159.js#L9-L26)

```diff
-     var Zx = gx(8645),
-       Px = gx(4897),
-       Ux = gx(1444),
-       bx = gx(8695),
-       Fx = gx(4890),
-       fx = gx(4882),
-       zx = gx(8724),
-       kx = gx(8715);
-     async function sx(xx) {
-       const px = await (0, bx.loadPageShaderPackCompiler)();
-       if (null === px) return {
-         kind: "failed",
-         reason: "compiler"
-       };
-       const gx = await ax(xx, px);
-       return "failed" === gx.kind ? gx : await (0, zx.saveShaderPack)(gx.stored, px) ? ((0, fx.g)(), gx) : {
- ... (2 more removed lines; see GitHub link above)
+     var AP = RP(8653),
+       fP = RP(5006),
+       sP = RP(8741),
+       SP = RP(8718),
+       GP = RP(5002),
+       lP = RP(4989),
+       wP = RP(5037),
+       IP = RP(8746);
+     async function gP(PP, JP) {
+       const {
+         stored: RP,
+         info: gP
+       } = await async function(PP, JP) {
+         const RP = await async function(PP) {
+           const JP = await fetch(PP);
+           if (!JP.ok) throw new Error(`Couldn't fetch the shader pack at ${PP}: HTTP ${JP.status}`);
+ ... (55 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L28-L82` → after: `L80-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L80-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/159.js#L80-L85) · [Before (L28-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/159.js#L28-L82)

```diff
-     }
-     async function ax(xx, px) {
-       const gx = await async function(xx) {
-         let {
-           packId: px,
-           sourceHash: gx
-         } = xx;
-         try {
-           const xx = await fetch(`${Ux.clientSideServerUrls.s3Url}/${(0,Zx.Q)(px,gx)}`, {
-             headers: {
-               Accept: "application/json"
-             }
-           });
-           if (!xx.ok) return console.error(`Failed to download shader pack ${px} (${xx.status})`), null;
-           const Px = await xx.json();
-           return "object" !== typeof Px || null === Px ? (console.error(`Shader pack ${px}'s source isn't an object`), null) : Px
- ... (39 more removed lines; see GitHub link above)
+       return gP.runsInMode ? ((0, lP.setHarnessUrlShaderPack)(RP, JP), {
+         info: gP,
+         problem: null
+       }) : {
+         info: gP,
+         problem: `The shader pack runs nothing in ${JP} mode`
```

#### 6. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L86` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/159.js#L89) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/159.js#L86)

```diff
-   56539: (xx, px, gx) => {
+   8653: (PP, JP, RP) => {
```

#### 7. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L88-L186` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/159.js#L91) · [Before (L88-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/159.js#L88-L186)

```diff
-       followListingUpdates: () => Nx
-     });
-     var Zx = gx(142),
-       Px = gx(24),
-       Ux = gx(1834),
-       bx = gx(1376),
-       Fx = gx(8695),
-       fx = gx(4890),
-       zx = gx(4882),
-       kx = gx(44591),
-       sx = gx(8724),
-       ax = gx(4902);
-     const wx = ["apiVersion", "invalid", "errors"];
-     async function Nx(xx, px) {
-       const gx = await bx.userContextManager.getCurrentUserContext(),
-         Nx = await Ux.e.getShaderPackVersions(gx, [px.packId]),
- ... (83 more removed lines; see GitHub link above)
+       B: () => sP,
```

#### 8. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L188-L189` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/159.js#L93) · [Before (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/159.js#L188-L189)

```diff
-       F: () => bx,
-       G: () => Zx,
+       H: () => SP,
```

#### 9. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L191-L192` → after: `L95-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L95-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/159.js#L95-L96) · [Before (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/159.js#L191-L192)

```diff
-       M: () => kx,
-       Q: () => qx,
+       N: () => jP,
+       R: () => IP,
```

#### 10. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L195-L198` → after: `L99-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L99-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/159.js#L99-L104) · [Before (L195-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/159.js#L195-L198)

```diff
-       e: () => lx,
-       i: () => cx,
-       j: () => Ix,
-       n: () => wx,
+       _: () => wP,
+       b: () => zP,
+       d: () => xP,
+       f: () => pP,
+       h: () => vP,
+       k: () => ZP,
```

#### 11. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L200-L203` → after: `L106-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L106-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/159.js#L106-L108) · [Before (L200-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/159.js#L200-L203)

```diff
-       q: () => Nx,
-       s: () => nx,
-       u: () => fx,
-       w: () => Px,
+       p: () => TP,
+       t: () => lP,
+       v: () => fP,
```

#### 12. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L252` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/159.js#L157) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/159.js#L252)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(xx)}`
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(PP)}`
```

#### 13. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L263` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/159.js#L168) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/159.js#L263)

```diff
-       return `shaderPacks/${xx}/${px}.json`
+       return `shaderPacks/${PP}/${JP}.json`
```

#### 14. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L267` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/159.js#L172) · [Before (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/159.js#L267)

```diff
-       return null === px.renderId ? nx(xx, px.baselineVersion, gx, Zx) : `${xx}/${function(xx,px,gx,Zx){return`shaderPacks/${xx}/${px}/${gx}-${Zx}.webp`}(px.packId,px.renderId,gx,Zx)}`
+       return null === JP.renderId ? TP(PP, JP.baselineVersion, RP, AP) : `${PP}/${function(PP,JP,RP,AP){return`shaderPacks/${PP}/${JP}/${RP}-${AP}.webp`}(JP.packId,JP.renderId,RP,AP)}`
```

#### 15. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L271` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/159.js#L176) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/159.js#L271)

```diff
-       return `${xx}/${function(xx,px,gx){return`shaderPacks/baseline/${xx}/${px}-${gx}.webp`}(px,gx,Zx)}`
+       return `${PP}/${function(PP,JP,RP){return`shaderPacks/baseline/${PP}/${JP}-${RP}.webp`}(JP,RP,AP)}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/160.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/160.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786)

#### 1. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/160.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/160.js#L2)

```diff
- export const ids = [160, 240, 241];
+ export const ids = [160, 337];
```

#### 2. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/160.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/160.js#L4)

```diff
-   36928: (xx, px, gx) => {
+   45042: (PP, JP, RP) => {
```

#### 3. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L58-L64` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/160.js#L7) · [Before (L58-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/160.js#L58-L64)

```diff
-       h: () => Ix,
-       k: () => fx,
-       m: () => cx,
-       q: () => kx,
-       r: () => ax,
-       t: () => lx,
-       x: () => sx
+       installListedShaderPack: () => gP
```

#### 4. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L66-L104` → after: `L9-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L9-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/160.js#L9-L27) · [Before (L66-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/160.js#L66-L104)

```diff
-     var Zx = gx(475),
-       Px = gx(757),
-       Ux = gx(488),
-       bx = gx(3583),
-       Fx = gx(36928);
- 
-     function fx(xx, px) {
-       var gx;
-       let {
-         player: Zx,
-         chestOrCreative: Px
-       } = xx;
-       var Ux;
-       return px < Zx.length ? null !== (Ux = Zx[px]) && void 0 !== Ux ? Ux : null : null !== (gx = Px[px - Zx.length]) && void 0 !== gx ? gx : null
-     }
- 
- ... (23 more removed lines; see GitHub link above)
+     var AP = RP(8653),
+       fP = RP(5006),
+       sP = RP(1453),
+       SP = RP(8718),
+       GP = RP(5002),
+       lP = RP(4997),
+       wP = RP(8754),
+       IP = RP(8746);
+     async function gP(PP) {
+       const JP = await (0, SP.loadPageShaderPackCompiler)();
+       if (null === JP) return {
+         kind: "failed",
+         reason: "compiler"
+       };
+       const RP = await jP(PP, JP);
+       return "failed" === RP.kind ? RP : await (0, wP.saveShaderPack)(RP.stored, JP) ? ((0, lP.d)(), RP) : {
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L106-L303` → after: `L29-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L29-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/160.js#L29-L38) · [Before (L106-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/160.js#L106-L303)

```diff
- 
-     function Ix(xx, px, gx) {
-       var fx, zx, kx, sx, ax, wx, Nx, Ix, cx, vx, dx, Yx, qx, hx;
-       const nx = xx.attributes,
-         ox = null !== (fx = null === (zx = px[xx.name]) || void 0 === zx ? void 0 : zx.rootName) && void 0 !== fx ? fx : xx.name,
-         Lx = null !== (kx = null !== (sx = nx.customDisplayName) && void 0 !== sx ? sx : null === (ax = px[xx.name]) || void 0 === ax ? void 0 : ax.displayName) && void 0 !== kx ? kx : lx(px, ox);
-       let Tx = Lx;
-       const Cx = null === (wx = nx.customAttributes) || void 0 === wx ? void 0 : wx.enchantmentTier;
-       Cx && (Tx = (0, Ux.yb)(Lx, {
-         colour: Ux.qb[Cx]
-       }));
-       const Hx = null !== (Nx = null !== (Ix = null !== (cx = function(xx, px) {
-         var gx;
-         if (void 0 === xx || null !== (gx = px.customAttributes) && void 0 !== gx && gx.author) return xx;
-         const Px = (0, Zx.bc)(xx);
-         return Px.every((xx => "string" === typeof xx)) ? xx : Px.map((xx => "string" === typeof xx ? xx : {
- ... (182 more removed lines; see GitHub link above)
+     async function jP(PP, JP) {
+       const RP = await async function(PP) {
+         let {
+           packId: JP,
+           sourceHash: RP
+         } = PP;
+         try {
+           const PP = await fetch(`${sP.clientSideServerUrls.s3Url}/${(0,AP.U)(JP,RP)}`, {
+             headers: {
+               Accept: "application/json"
```

#### 6. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L308-L316` → after: `L41-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L41-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/160.js#L41-L45) · [Before (L308-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/160.js#L308-L316)

```diff
-           for (const gx of null !== (Wx = xx.tameInfo.dislikedFoods) && void 0 !== Wx ? Wx : []) {
-             var Wx;
-             Bx.push({
-               icon: gx,
-               style: {
-                 fontSize: "1.5em"
-               }
-             })
-           }
+           if (!PP.ok) return console.error(`Failed to download shader pack ${JP} (${PP.status})`), null;
+           const fP = await PP.json();
+           return "object" !== typeof fP || null === fP ? (console.error(`Shader pack ${JP}'s source isn't an object`), null) : fP
+         } catch (fP) {
+           return console.error(`Failed to download shader pack ${JP}`, fP), null
```

#### 7. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L318-L451` → after: `L47-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L47-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/160.js#L47-L51) · [Before (L318-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/160.js#L318-L451)

```diff
-         Bx.length > 0 ? (Bx.shift(), Bx.unshift(...(0, Ux.yb)(Hx))) : Bx = (0, Ux.yb)(Hx)
-       }
-       return {
-         name: Tx,
-         desc: Bx,
-         fontStyle: null !== (hx = nx.customAttributes) && void 0 !== hx && hx.author ? "italic" : "normal"
-       }
-     }
- 
-     function cx(xx, px, gx, Zx) {
-       const Px = fx(xx, gx),
-         Ux = fx(xx, Zx);
-       if (!Px) return !1;
-       const bx = px[Px.name].armourReduction,
-         Fx = px[Ux.name].armourReduction;
-       if (Fx === bx) {
- ... (118 more removed lines; see GitHub link above)
+       }(PP);
+       if (null === RP) return {
+         kind: "failed",
+         reason: "download"
+       };
```

#### 8. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L453-L489` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/160.js#L53-L54) · [Before (L453-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/160.js#L453-L489)

```diff
-         recording: gx,
-         clipping: Zx,
-         seconds: Px
-       } = (0, bx.g)("replayRecorder");
-       return gx || Zx ? (0, Fx.jsxs)("div", {
-         className: Ux()("RecordingIndicator", {
-           RecordingIndicatorClipping: !gx
-         }, px),
-         "data-camera-keeper": "",
-         children: [(0, Fx.jsx)("span", {
-           className: "RecordingIndicatorDot"
-         }), (0, Fx.jsx)("span", {
-           className: "RecordingIndicatorLabel",
-           children: gx ? "REC" : "CLIP"
-         }), gx && (0, Fx.jsx)("span", {
-           className: "RecordingIndicatorTime",
- ... (21 more removed lines; see GitHub link above)
+         apiVersion: SP,
+         keepCircleShadows: lP
```

#### 9. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L491-L501` → after: `L56-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L56-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/160.js#L56-L81) · [Before (L491-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/160.js#L491-L501)

```diff
-       const zx = Px()("SeasonPassTierNode", {
-         SeasonPassTierNodeSmall: "small" === fx,
-         SeasonPassTierNodeLarge: "large" === fx,
-         SeasonPassTierNodeReached: "reached" === gx,
-         SeasonPassTierNodeEarning: "earning" === gx
-       });
-       if ("earning" !== gx || "large" === fx) return (0, Ux.jsx)("span", {
-         className: zx,
-         children: (0, Ux.jsx)("span", {
-           className: "SeasonPassTierNodeNumber",
-           children: px
+       if (!(0, GP.h)(SP)) return {
+         kind: "failed",
+         reason: "apiVersion"
+       };
+       const gP = (0, fP.u)(RP.files);
+       if ("string" === typeof gP) return console.error(`A listed shader pack breaks the pack rules: ${gP}`), {
+         kind: "failed",
+         reason: "invalid"
+       };
+       const jP = await (0, IP.f)(JP, gP, !1);
+       if (!1 === (null === jP || void 0 === jP ? void 0 : jP.ok)) return {
+         kind: "failed",
+         reason: "errors"
+       };
+       const vP = {
+         manifest: (0, AP.o)(PP, {
+ ... (10 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L503-L583` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/160.js#L83) · [Before (L503-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/160.js#L503-L583)

```diff
-       });
-       const kx = Math.max(0, Math.min(1, Zx));
-       return (0, Ux.jsxs)("span", {
-         className: zx,
-         role: "progressbar",
-         "aria-valuemin": 0,
-         "aria-valuemax": 100,
-         "aria-valuenow": Math.round(100 * kx),
-         children: [(0, Ux.jsxs)("svg", {
-           className: "SeasonPassTierNodeRing",
-           viewBox: "0 0 56 56",
-           "aria-hidden": "true",
-           children: [(0, Ux.jsx)("circle", {
-             className: "SeasonPassTierNodeRingEdge",
-             cx: "28",
-             cy: "28",
- ... (65 more removed lines; see GitHub link above)
+       }
```

#### 11. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L586` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/160.js#L86) · [Before (L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/160.js#L586)

```diff
-   37063: (xx, px, gx) => {
+   57175: (PP, JP, RP) => {
```

#### 12. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L588` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/160.js#L88) · [Before (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/160.js#L588)

```diff
-       e: () => Px
+       followListingUpdates: () => yP
```

#### 13. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L590-L602` → after: `L90-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L90-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/160.js#L90-L104) · [Before (L590-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/160.js#L590-L602)

```diff
-     var Zx = gx(74);
- 
-     function Px(xx, px) {
-       (0, Zx.useLayoutEffect)((() => {
-         let px, gx;
-         const Zx = requestAnimationFrame((() => {
-           gx = setTimeout((() => {
-             gx = void 0;
-             const Zx = xx();
-             px = "function" === typeof Zx ? Zx : void 0
-           }), 0)
-         }));
-         return () => {
+     var AP = RP(151),
+       fP = RP(16),
+       sP = RP(1843),
+       SP = RP(1364),
+       GP = RP(8718),
+       lP = RP(5002),
+       wP = RP(4997),
+       IP = RP(45042),
+       gP = RP(8754),
+       jP = RP(5023);
+     const vP = ["apiVersion", "invalid", "errors"];
+     async function yP(PP, JP) {
+       const RP = await SP.userContextManager.getCurrentUserContext(),
+         yP = await sP.e.getShaderPackVersions(RP, [JP.packId]),
+         zP = function(PP, JP, RP) {
```

#### 14. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L604` → after: `L106-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L106-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/160.js#L106-L178) · [Before (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/160.js#L604)

```diff
-           cancelAnimationFrame(Zx), clearTimeout(gx), null === (xx = px) || void 0 === xx || xx()
+           if (void 0 === RP || "unlisted" === RP.status) return {
+             kind: "none"
+           };
+           if ("banned" === RP.status) return {
+             kind: "remove"
+           };
+           if (!(0, lP.h)(RP.apiVersion)) return {
+             kind: "none"
+           };
+           const {
+             sourceHash: fP,
+             name: sP,
+             ownerName: SP,
+             description: GP
+           } = RP;
+           return fP !== JP.sourceHash && fP !== JP.rejectedSourceHash ? {
+ ... (57 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L606-L621` → after: `L180-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/160.js#L180-L181) · [Before (L606-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/160.js#L606-L621)

```diff
-       }), px)
-     }
-   },
-   8656: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => Ux
-     });
-     var Zx = gx(74),
-       Px = gx(47);
- 
-     function Ux(xx, px) {
-       var gx;
-       const [Ux, bx] = (0, Zx.useState)(null !== (gx = Px.e.getItem(xx)) && void 0 !== gx ? gx : px);
-       return [Ux, px => {
-         Px.e.setItem(xx, px), bx(px)
-       }]
+       }(PP, JP, zP, xP);
+       return void 0 === LP || (await (0, gP.replaceShaderPack)(PP, LP, xP) ? (null !== LP && LP.files === PP.files || (0, wP.d)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, jP.c)( … [truncated]
```

#### 16. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L624-L646` → after: `L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/160.js#L184) · [Before (L624-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/160.js#L624-L646)

```diff
-   36965: (xx, px, gx) => {
-     gx.d(px, {
-       e: () => kx,
-       h: () => sx
-     });
-     var Zx = gx(11123),
-       Px = gx(32),
-       Ux = gx(1764),
-       bx = gx(36946),
-       Fx = gx(36958);
-     const fx = "bedwarsShopKey";
-     let zx = null;
- 
-     function kx(xx, px) {
-       const gx = (0, Fx.q)(xx, (xx => (0, bx.c)(px, xx, (0, Zx.e)(xx, null))));
-       JSON.stringify(gx) !== JSON.stringify(zx) && (zx = gx, Px.m.Ak(fx, gx, !0))
- ... (7 more removed lines; see GitHub link above)
+   8653: (PP, JP, RP) => {
```

#### 17. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L649` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/160.js#L197) · [Before (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/160.js#L649)

```diff
-       e: () => Ux,
+       f: () => pP,
```

#### 18. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L655-L657` → after: `L201-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L201-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/160.js#L201-L204) · [Before (L655-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/160.js#L655-L657)

```diff
-       q: () => Ix,
-       u: () => ax,
-       v: () => sx
+       p: () => TP,
+       t: () => lP,
+       v: () => fP,
+       x: () => DP
```

#### 19. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L659-L660` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/160.js#L206) · [Before (L659-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/160.js#L659-L660)

```diff
-     var Zx = gx(36962),
-       Px = gx(36946);
+     const AP = ["forest", "desert", "water", "night", "cave"];
```

#### 20. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L662-L663` → after: `L208-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L208-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/160.js#L208-L219) · [Before (L662-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/160.js#L662-L663)

```diff
-         columns: 6,
-         maxRows: 3
+         full: {
+           width: 3840,
+           height: 2160
+         },
+         large: {
+           width: 1920,
+           height: 1080
+         },
+         thumb: {
+           width: 640,
+           height: 360
+         }
```

#### 21. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L665-L702` → after: `L221-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L221-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/160.js#L221-L224) · [Before (L665-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/160.js#L665-L702)

```diff
-       bx = {
-         columns: 4,
-         maxRows: 4
-       };
- 
-     function Fx(xx) {
-       return Object.keys(xx).some((px => !!xx[px].bedwars))
-     }
- 
-     function fx(xx) {
-       const px = [],
-         gx = [];
-       for (const Zx of (0, Px.k)(xx)) {
-         const Px = xx[Zx].bedwars;
-         Px ? px.push({
-           categoryKey: Zx,
- ... (22 more removed lines; see GitHub link above)
+       sP = ["popular", "updated", "newest"],
+       SP = 3,
+       GP = 32,
+       lP = 300;
```

#### 22. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L705-L713` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/160.js#L227) · [Before (L705-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/160.js#L705-L713)

```diff
-       const gx = xx.bedwars;
-       return null !== gx && void 0 !== gx && gx.lost ? "lost" : !1 === xx.canBuy || null !== gx && void 0 !== gx && gx.tiers && gx.tiers.owned >= gx.tiers.total ? "done" : px ? "buy" : "short"
-     }
- 
-     function ax(xx) {
-       return (0, Px.k)(xx).filter((px => {
-         var gx;
-         return !(null !== (gx = xx[px].bedwars) && void 0 !== gx && gx.board)
-       }))
+       return PP.slice(0, JP).replace(/[\uD800-\uDBFF]$/, "")
```

#### 23. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L717-L743` → after: `L234-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L234-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/160.js#L234-L236) · [Before (L717-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/160.js#L717-L743)

```diff
-       const px = [];
-       for (const Px of Zx.f)
-         for (const Zx in xx) {
-           var gx;
-           (null === (gx = xx[Zx].bedwars) || void 0 === gx ? void 0 : gx.board) === Px && px.push({
-             stat: Px,
-             itemKey: Zx
-           })
-         }
-       return px
-     }
- 
-     function Nx(xx, px) {
-       let {
-         columns: gx
-       } = px, Zx = 1;
- ... (11 more removed lines; see GitHub link above)
+       const JP = PP,
+         RP = null === JP || void 0 === JP ? void 0 : JP.files;
+       return "number" === typeof(null === JP || void 0 === JP ? void 0 : JP.apiVersion) && "string" === typeof JP.name && (null === JP.author || "string" === typeof JP.author) && (void 0 === JP.keepCircleShadows || "boolean" === typeof JP.keepCircleShadows) && "object" === typeof … [truncated]
```

#### 24. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L757-L857` → after: `L241-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L241-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/160.js#L241-L245) · [Before (L757-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/160.js#L757-L857)

```diff
-         opens: gx && kx(xx, gx),
-         goldDot: lx(xx, px)
-       }
-     }
-   },
-   36839: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => Px,
-       g: () => Zx
-     });
-     const Zx = "image/jpeg",
-       Px = "jpg"
-   },
-   36842: (xx, px, gx) => {
-     gx.d(px, {
-       e: () => fx,
- ... (85 more removed lines; see GitHub link above)
+         apiVersion: JP.apiVersion,
+         name: PP.name,
+         author: PP.ownerName,
+         description: PP.description || null,
+         keepCircleShadows: !0 === JP.keepCircleShadows
```

#### 25. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L860-L965` → after: `L248-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/160.js#L248-L249) · [Before (L860-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/160.js#L860-L965)

```diff
- 
-     function lx() {
-       (0, Ux.g)(), Zx.e.set({
-         screenshotMode: !0
-       })
-     }
- 
-     function Ix() {
-       Zx.e.set({
-         screenshotMode: !1
-       })
-     }
-     async function cx() {
-       const xx = performance.now(),
-         px = await async function(xx, px) {
-           let gx = 0;
- ... (90 more removed lines; see GitHub link above)
+     const zP = "Bloxdhub",
+       pP = "https://bloxdhub.com/shaders";
```

#### 26. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L968-L972` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/160.js#L252) · [Before (L968-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/160.js#L968-L972)

```diff
-       return xx ? Object.keys(xx).sort(((px, gx) => {
-         var Zx, Px, Ux, bx;
-         const Fx = (null !== (Zx = null === (Px = xx[gx]) || void 0 === Px ? void 0 : Px.sortPriority) && void 0 !== Zx ? Zx : 0) - (null !== (Ux = null === (bx = xx[px]) || void 0 === bx ? void 0 : bx.sortPriority) && void 0 !== Ux ? Ux : 0);
-         return 0 !== Fx ? Fx : px.localeCompare(gx)
-       })) : []
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(PP)}`
```

#### 27. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L974-L1073` → after: `L254-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L254-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/160.js#L254-L255) · [Before (L974-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/160.js#L974-L1073)

```diff
-     const Fx = 3e3,
-       fx = "openShopOnCategory"
-   },
-   37019: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => Ux
-     });
-     const Zx = {
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
-         radius: 30,
-         target: [0, 0, 0]
-       },
-       Px = {
-         ...Zx,
-         radius: 33,
- ... (84 more removed lines; see GitHub link above)
+     const LP = "Screenshot generation failed.",
+       HP = "Its screenshots couldn't be generated:";
```

#### 28. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L1077-L1080` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/160.js#L259) · [Before (L1077-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/160.js#L1077-L1080)

```diff
-       return {
-         ...Px.d.store,
-         yaw: Px.d.store.yaw + (null !== (px = Zx.d[xx].previewYaw) && void 0 !== px ? px : 0)
-       }
+       return PP === LP || null !== (JP = null === PP || void 0 === PP ? void 0 : PP.startsWith(HP)) && void 0 !== JP && JP
```

#### 29. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L1084-L1086` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/160.js#L263) · [Before (L1084-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/160.js#L1084-L1086)

```diff
-       xx instanceof Promise ? xx.then(px).catch((xx => {
-         console.error("Couldn't open the preview", xx)
-       })) : px(xx)
+       return `shaderPacks/${PP}/${JP}.json`
```

#### 30. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L1252-L1253` → after: `L266-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L266-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/160.js#L266-L267) · [Before (L1252-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/160.js#L1252-L1253)

```diff
-     function Px() {
-       Zx = performance.now()
+     function DP(PP, JP, RP, AP) {
+       return null === JP.renderId ? TP(PP, JP.baselineVersion, RP, AP) : `${PP}/${function(PP,JP,RP,AP){return`shaderPacks/${PP}/${JP}/${RP}-${AP}.webp`}(JP.packId,JP.renderId,RP,AP)}`
```

#### 31. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L1256-L1257` → after: `L270-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/160.js#L270-L271) · [Before (L1256-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/160.js#L1256-L1257)

```diff
-     function Ux() {
-       return Zx
+     function TP(PP, JP, RP, AP) {
+       return `${PP}/${function(PP,JP,RP){return`shaderPacks/baseline/${PP}/${JP}-${RP}.webp`}(JP,RP,AP)}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/161.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/161.js` (52 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907)

#### 1. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L2)

```diff
- export const ids = [161, 162, 167];
+ export const ids = [161, 241, 242];
```

#### 2. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L4-L11` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L4-L6) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L4-L11)

```diff
-   8720: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       SHADER_PACK_PRESETS: () => Fx,
-       isShaderPackPreset: () => fx,
-       loadShaderPackPreset: () => zx,
-       toStoredPreset: () => kx,
-       turnOffFailedPreset: () => ax,
-       withCurrentPreset: () => sx
+   37100: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => sP
```

#### 3. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L13-L27` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L8-L9) · [Before (L13-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L13-L27)

```diff
-     var Zx = gx(8687),
-       Px = gx(8724),
-       Ux = gx(4902),
-       bx = gx(1071);
-     const Fx = ["low", "high", "ultra"];
- 
-     function fx(xx) {
-       return Fx.includes(xx)
-     }
-     async function zx(xx) {
-       const {
-         PRESET_SOURCES: px
-       } = await gx.e(235).then((() => gx(36703)));
-       return (0, Zx.d)(px[xx])
-     }
+     var AP = RP(457),
+       fP = RP(37107);
```

#### 4. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L30-L32` → after: `L12-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L12-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L12-L25) · [Before (L30-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L30-L32)

```diff
-       return {
-         ...(0, Px.toStoredShaderPack)(xx, px),
-         preset: gx
+       const sP = Object.entries(JP).sort(((PP, JP) => JP[1] - PP[1])),
+         SP = (0, AP.Eb)(PP);
+       SP.push(PP ? "\n\n" : "\n");
+       for (const [fP, yP] of sP) {
+         var GP, lP, wP;
+         const PP = null !== (GP = null === RP || void 0 === RP || null === (lP = RP[fP]) || void 0 === lP ? void 0 : lP.icon) && void 0 !== GP ? GP : `${fP} Enchantment`;
+         SP.push({
+           icon: PP,
+           style: {
+             fontSize: "1.5rem"
+           }
+         }), SP.push({
+           str: `${fP} ${null!==(wP=(0,AP.W)(yP))&&void 0!==wP?wP:yP}\n`
+         })
```

#### 5. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L35` → after: `L53-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L53-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L53-L72) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L35)

```diff
-     async function sx(xx, px) {
+   },
+   37110: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => wP,
+       f: () => LP,
+       i: () => pP,
+       k: () => lP,
+       o: () => xP,
+       p: () => IP,
+       r: () => jP,
+       s: () => zP,
+       u: () => gP
+     });
+     var AP = RP(445),
+       fP = RP(766),
+       sP = RP(457),
+ ... (4 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L37-L46` → after: `L74-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L74-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L74-L79) · [Before (L37-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L37-L46)

```diff
-       if (!fx(xx.preset)) return xx;
-       let Zx;
-       try {
-         Zx = kx(await zx(xx.preset), null, xx.preset)
-       } catch (sx) {
-         return console.error(`Failed to load shader pack preset ${xx.preset}`, sx), xx
-       }
-       const Ux = null === (gx = xx.validation) || void 0 === gx ? void 0 : gx.failedInGame,
-         Fx = void 0 !== Ux && (!0 === Ux || Ux.clientBuild !== (0, bx.i)());
-       return wx(xx, Zx) && !Fx ? xx : await (0, Px.replaceShaderPack)(xx, Zx, px) ? Zx : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), xx)
+       let {
+         player: AP,
+         chestOrCreative: fP
+       } = PP;
+       var sP;
+       return JP < AP.length ? null !== (sP = AP[JP]) && void 0 !== sP ? sP : null : null !== (RP = fP[JP - AP.length]) && void 0 !== RP ? RP : null
```

#### 7. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L48` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L81-L82) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L48)

```diff
-     async function ax(xx) {
+ 
+     function wP(PP) {
```

#### 8. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L50-L60` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L84) · [Before (L50-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L50-L60)

```diff
-       const gx = await (0, Ux.f)(!0);
-       fx(xx.preset) && (null === gx || void 0 === gx ? void 0 : gx.preset) === xx.preset && !0 === (null === (px = gx.validation) || void 0 === px ? void 0 : px.ok) && wx(gx, xx) && await (0, Px.replaceShaderPack)(gx, {
-         ...gx,
-         validation: {
-           ...gx.validation,
-           ok: !1,
-           failedInGame: {
-             clientBuild: (0, bx.i)()
-           }
-         }
-       }, null)
+       return null !== (JP = PP.amount) && void 0 !== JP ? JP : 0
```

#### 9. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L63-L65` → after: `L87-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L87-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L87-L88) · [Before (L63-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L63-L65)

```diff
-     function wx(xx, px) {
-       const gx = Object.keys(xx.files);
-       return JSON.stringify(xx.manifest) === JSON.stringify(px.manifest) && gx.length === Object.keys(px.files).length && gx.every((gx => Object.hasOwn(px.files, gx) && xx.files[gx] === px.files[gx]))
+     function IP(PP) {
+       return 0 === PP.button || void 0 === PP.button
```

#### 10. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L67-L97` → after: `L90-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L90-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L90-L92) · [Before (L67-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L67-L97)

```diff
-   },
-   8687: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => zx,
-       d: () => kx
-     });
-     var Zx = gx(4897),
-       Px = gx(4890),
-       Ux = gx(5217);
-     const bx = 33554432,
-       Fx = 1024,
-       fx = 65536;
-     async function zx(xx) {
-       const px = (0, Ux.w)(xx);
-       if (px) {
-         if (px.size > bx) throw new Ux.d("shaderPack:loadZipTooBig", {
- ... (15 more removed lines; see GitHub link above)
+ 
+     function gP(PP) {
+       return !!PP.shiftKey
```

#### 11. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L99-L106` → after: `L94-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L94-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L94-L96) · [Before (L99-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L99-L106)

```diff
-     async function kx(xx) {
-       return sx(Object.keys(xx).map((px => {
-         const gx = (new TextEncoder).encode(xx[px]);
-         return {
-           path: px,
-           read: async xx => gx.byteLength > xx ? null : gx
-         }
-       })))
+ 
+     function jP(PP) {
+       return "touches" in PP || "touch" === PP.pointerType || "pen" === PP.pointerType
```

#### 12. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L108-L125` → after: `L98-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L98-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L98-L138) · [Before (L108-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L108-L125)

```diff
-     async function sx(xx) {
-       const px = function(xx) {
-           const px = xx.length > 0 ? xx[0].path.indexOf("/") : -1;
-           if (-1 === px) return xx;
-           const gx = xx[0].path.slice(0, px + 1);
-           if (!xx.every((xx => xx.path.startsWith(gx)))) return xx;
-           return xx.map((xx => ({
-             ...xx,
-             path: xx.path.slice(gx.length)
-           })))
-         }(xx.filter((xx => !(0, Ux.h)(xx.path)))),
-         gx = px.filter((xx => "pack.json" === xx.path.toLowerCase()));
-       if (0 === gx.length) throw new Ux.d("shaderPack:loadNoManifest");
-       if (gx.length > 1) throw new Ux.d("shaderPack:loadDuplicateManifest");
-       const bx = gx[0],
-         Fx = await bx.read(fx);
- ... (2 more removed lines; see GitHub link above)
+     const vP = new Set,
+       yP = 50;
+ 
+     function zP(PP, JP) {
+       var RP;
+       const AP = null === (RP = PP[JP]) || void 0 === RP ? void 0 : RP.displayName;
+       return (0, fP.J)(AP) ? "string" !== typeof JP ? "" : (!vP.has(JP) && vP.size < yP && (vP.add(JP), console.warn(`No item called "${JP}", so its hover shows the name as given`)), JP) : AP
+     }
+ 
+     function pP(PP, JP, RP) {
+       var lP, wP, IP, gP, jP, vP, yP, pP, xP, LP, HP, ZP, nP, DP;
+       const TP = PP.attributes,
+         hP = null !== (lP = null === (wP = JP[PP.name]) || void 0 === wP ? void 0 : wP.rootName) && void 0 !== lP ? lP : PP.name,
+         aP = null !== (IP = null !== (gP = TP.customDisplayName) && void 0 !== gP ? gP : null === (jP = JP[PP.name]) || void 0 === jP ? void 0 : jP.displayName) && void 0 !== IP ? IP : zP(JP, hP);
+       let YP = aP;
+       const iP = null === (vP = TP.customAttributes) || void 0 === vP ? void 0 : vP.enchantmentTier;
+ ... (25 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L127-L136` → after: `L140-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L140-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L140-L196) · [Before (L127-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L127-L136)

```diff
-       const zx = function(xx) {
-           let px;
-           try {
-             px = JSON.parse(xx)
-           } catch (zx) {
-             throw new Ux.d("shaderPack:loadManifestNotJson", {
-               error: zx.message
-             }, {
-               cause: zx
-             })
+       else if (null !== (nP = TP.customAttributes) && void 0 !== nP && nP.mobSettings) {
+         var OP, rP;
+         const PP = TP.customAttributes.mobSettings;
+         var XP, oP;
+         if (mP = [], (0, fP.J)(TP.customAttributes.health) || (mP.push({
+             str: "\n"
+           }), mP.push({
+             icon: "Health",
+             style: {
+               fontSize: "1.5em"
+             }
+           }), mP.push({
+             str: " "
+           }), mP.push({
+             str: TP.customAttributes.health.toString()
+           }), (0, fP.J)(PP.maxHealth) || (mP.push({
+ ... (41 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L138-L147` → after: `L198-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L198-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L198-L216) · [Before (L138-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L138-L147)

```diff
-           if ("object" !== typeof px || null === px || Array.isArray(px)) throw new Ux.d("shaderPack:loadManifestNotObject");
-           const {
-             apiVersion: gx,
-             name: Zx,
-             author: bx,
-             description: Fx,
-             keepCircleShadows: fx
-           } = px;
-           if (void 0 === gx) throw new Ux.d("shaderPack:loadNoApiVersion", {
-             version: String(Px.e)
+         }), mP.push({
+           str: " "
+         }), mP.push({
+           icon: null !== (XP = null === (oP = PP.tameInfo) || void 0 === oP ? void 0 : oP.saddleItemName) && void 0 !== XP ? XP : "Saddle",
+           style: {
+             fontSize: "1.5em"
+           }
+         });
+         if (mP.push({
+             str: "\n"
+           }), mP.push({
+             str: "\n"
+           }), PP.petInfo && null !== (OP = PP.tameInfo) && void 0 !== OP && OP.supportsFriendship) {
+           const JP = SP.e.getIconsFromFriendshipPoints(PP.petInfo.friendshipPoints);
+           for (const PP of JP) mP.push({
+             icon: PP,
+ ... (3 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L149-L151` → after: `L218-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L218-L219) · [Before (L149-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L149-L151)

```diff
-           if (!(0, Px.l)(gx)) throw new Ux.d("shaderPack:loadWrongApiVersion", {
-             packVersion: JSON.stringify(gx),
-             version: String(Px.e)
+           mP.push({
+             str: "\n"
```

#### 16. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L153-L162` → after: `L221-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L221-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L221-L295) · [Before (L153-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L153-L162)

```diff
-           if ("string" !== typeof Zx || "" === Zx.trim()) throw new Ux.d("shaderPack:loadNoName");
-           if (void 0 !== bx && null !== bx && "string" !== typeof bx) throw new Ux.d("shaderPack:loadAuthorNotString");
-           if (void 0 !== Fx && null !== Fx && "string" !== typeof Fx) throw new Ux.d("shaderPack:loadDescriptionNotString");
-           if (void 0 !== fx && "boolean" !== typeof fx) throw new Ux.d("shaderPack:loadKeepCircleShadowsNotBoolean");
-           return {
-             apiVersion: gx,
-             name: Zx,
-             author: "string" === typeof bx ? bx : null,
-             description: "string" === typeof Fx && "" !== Fx.trim() ? Fx : null,
-             keepCircleShadows: !0 === fx
+           const RP = SP.e.getMobHungerLevel(PP.petInfo.lastFedAt);
+           for (const PP of SP.e.hungerLevelIcons[RP]) mP.push({
+             icon: PP,
+             style: {
+               fontSize: "1.5em"
+             }
+           });
+           mP.push({
+             str: " "
+           }), mP.push({
+             str: SP.e.hungerLevelTranslations[RP],
+             style: {
+               fontWeight: "bolder"
+             }
+           })
+         }
+ ... (59 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L164-L184` → after: `L297-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L297-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L297-L318) · [Before (L164-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L164-L184)

```diff
-         }(ax(Fx, bx.path)),
-         kx = px.filter((xx => xx.path.toLowerCase().endsWith(".wgsl"))).sort(((xx, px) => (0, Zx.k)(xx.path, px.path)));
-       if (0 === kx.length) throw new Ux.d("shaderPack:loadNoWgsl");
-       if (kx.length > Zx.b) throw new Ux.d("shaderPack:loadTooManyWgsl", {
-         count: String(Zx.b)
-       });
-       const sx = kx.find(((xx, px) => px > 0 && xx.path === kx[px - 1].path));
-       if (sx) throw new Ux.d("shaderPack:loadDuplicatePath", {
-         path: sx.path
-       });
-       const wx = [];
-       let Nx = Zx.c;
-       for (const Px of kx) {
-         const xx = await Px.read(Nx);
-         if (null === xx) throw new Ux.d("shaderPack:loadSourceTooBig", {
-           kilobytes: String(Zx.c / 1024)
- ... (5 more removed lines; see GitHub link above)
+           mP.push({
+             str: "\n"
+           }), mP.push({
+             icon: "Pixelated Heart",
+             style: {
+               fontSize: "1.5em",
+               color: SP.e.feedTextColours[SP.e.MobFoodType.Disliked]
+             }
+           }), mP.push({
+             str: " "
+           });
+           for (const RP of null !== (kP = PP.tameInfo.dislikedFoods) && void 0 !== kP ? kP : []) {
+             var kP;
+             mP.push({
+               icon: RP,
+               style: {
+ ... (6 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L187-L188` → after: `L321-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L321-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L321-L323) · [Before (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L187-L188)

```diff
-         manifest: zx,
-         files: wx
+         name: YP,
+         desc: mP,
+         fontStyle: null !== (DP = TP.customAttributes) && void 0 !== DP && DP.author ? "italic" : "normal"
```

#### 19. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L192-L202` → after: `L327-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L327-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L327-L337) · [Before (L192-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L192-L202)

```diff
-     function ax(xx, px) {
-       try {
-         return new TextDecoder("utf-8", {
-           fatal: !0
-         }).decode(xx)
-       } catch (gx) {
-         throw new Ux.d("shaderPack:loadNotUtf8", {
-           path: px
-         }, {
-           cause: gx
-         })
+     function xP(PP, JP, RP, AP) {
+       const fP = lP(PP, RP),
+         sP = lP(PP, AP);
+       if (!fP) return !1;
+       const SP = JP[fP.name].armourReduction,
+         GP = JP[sP.name].armourReduction;
+       if (GP === SP) {
+         var wP, IP, gP, jP;
+         const PP = null !== (wP = null === (IP = fP.attributes.customAttributes) || void 0 === IP ? void 0 : IP.enchantmentTier) && void 0 !== wP ? wP : "Tier 0",
+           JP = null !== (gP = null === (jP = sP.attributes.customAttributes) || void 0 === jP ? void 0 : jP.enchantmentTier) && void 0 !== gP ? gP : "Tier 0";
+         return parseInt(PP.replace("Tier ", "")) >= parseInt(JP.replace("Tier ", ""))
```

#### 20. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L236` → after: `L342-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L342-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L342-L348) · [Before (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L236)

```diff
-     function ax(xx, px, gx) {
+     function LP(PP) {
+       let JP;
+       if ("number" === typeof PP) {
+         const RP = document.querySelector(`[data-inven-idx="${PP}"]`);
+         if (!RP) return null;
+         JP = RP.getBoundingClientRect()
+       } else JP = PP.getBoundingClientRect();
```

#### 21. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L238-L243` → after: `L350-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L350-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L350-L351) · [Before (L238-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L238-L243)

```diff
-         manifest: xx.manifest,
-         files: (0, Zx.w)(xx.files),
-         validation: px,
-         ...gx && {
-           listing: gx
-         }
+         x: JP.left + JP.width / 2,
+         y: JP.top + JP.height / 2
```

#### 22. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L248-L251` → after: `L372-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L372-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L372-L405) · [Before (L248-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L248-L251)

```diff
-       return Object.keys(xx.files).map((px => ({
-         path: px,
-         source: xx.files[px]
-       })))
+       let {
+         show: JP,
+         onClose: RP
+       } = PP;
+       const {
+         requestedGameNameWithVariation: AP,
+         lobbyName: fP,
+         shownLobbyName: sP
+       } = (0, wP.l)("connectedGame"), jP = (0, GP.d)(AP, fP, !1);
+       return lP.featureFlags.canUseInviteLinks && (0, gP.jsx)(SP.e, {
+         className: "InviteLinkBoxBackgroundScreen",
+         show: JP,
+         close: RP,
+         padShowsHud: !0,
+         togglePointerLock: !1,
+         globallyUniqueKey: "InviteLinkBox",
+ ... (18 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L255-L257` → after: `L408-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L408-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L408-L413) · [Before (L255-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L255-L257)

```diff
-     function lx(xx) {
-       const px = Nx.then(xx);
-       return Nx = px.catch((() => {})), px
+     function vP() {
+       var PP;
+       const JP = null !== (PP = yP(lP.featureFlags.canUseInviteLinks)) && void 0 !== PP ? PP : "Loading Link...";
+       return lP.featureFlags.canUseInviteLinks && (0, gP.jsx)(fP.b, {
+         text: JP
+       })
```

#### 24. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L260-L264` → after: `L416-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L416-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L416-L428) · [Before (L260-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L260-L264)

```diff
-     function Ix(xx, px) {
-       return lx((async () => {
-         const gx = await nx(xx, px);
-         return gx && void 0 === xx.preset && await Ux.d.removeItem(kx), gx
-       }))
+     function yP(PP) {
+       const [JP, RP] = (0, AP.useState)(null);
+       return (0, AP.useEffect)((() => {
+         if (!PP) return;
+         let JP = !0;
+         return (0, sP.n)().then((PP => {
+           JP && RP(PP)
+         })).catch((PP => {
+           console.error("Failed to get invite link:", PP)
+         })), () => {
+           JP = !1
+         }
+       }), [PP]), JP
```

#### 25. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L267-L271` → after: `L441-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L441-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L441-L446) · [Before (L267-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L267-L271)

```diff
-     function cx(xx, px) {
-       return lx((async () => {
-         const gx = await (0, fx.f)(!0);
-         return !(null !== gx && void 0 === gx.preset && !await Ux.d.setItem(kx, gx)) && (null === xx ? (await ox(), !0) : nx(xx, px))
-       }))
+     function lP(PP) {
+       const JP = Math.floor(PP / 3600),
+         RP = Math.floor(PP % 3600 / 60),
+         AP = Math.floor(PP % 60),
+         fP = `${RP.toString().padStart(2,"0")}:${AP.toString().padStart(2,"0")}`;
+       return JP > 0 ? `${JP}:${fP}` : fP
```

#### 26. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L275-L283` → after: `L482-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L482-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L482-L539) · [Before (L275-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L275-L283)

```diff
-       return lx((async () => {
-         var px;
-         const gx = null !== (px = await Ux.d.getItem(kx)) && void 0 !== px ? px : null;
-         return null !== gx && await nx(gx, xx) ? (await Ux.d.removeItem(kx), gx) : null
-       }))
-     }
-     async function dx() {
-       var xx;
-       return null !== (xx = await Ux.d.getItem(kx)) && void 0 !== xx ? xx : null
+       let {
+         tier: JP,
+         state: RP,
+         progress: AP,
+         size: lP = "large"
+       } = PP;
+       const wP = fP()("SeasonPassTierNode", {
+         SeasonPassTierNodeSmall: "small" === lP,
+         SeasonPassTierNodeLarge: "large" === lP,
+         SeasonPassTierNodeReached: "reached" === RP,
+         SeasonPassTierNodeEarning: "earning" === RP
+       });
+       if ("earning" !== RP || "large" === lP) return (0, sP.jsx)("span", {
+         className: wP,
+         children: (0, sP.jsx)("span", {
+           className: "SeasonPassTierNodeNumber",
+ ... (42 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L286-L289` → after: `L552-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L552-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L552-L580) · [Before (L286-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L286-L289)

```diff
-     function Yx() {
-       return lx((async () => {
-         await Ux.d.removeItem(kx)
-       }))
+     function lP(PP) {
+       let {
+         text: JP,
+         shareLabel: RP
+       } = PP;
+       const {
+         t: lP
+       } = (0, fP.A)(), [wP, IP] = (0, sP.k)(), gP = void 0 !== RP && (0, sP.d)();
+       return (0, GP.jsxs)("div", {
+         className: "CopyTextRow",
+         children: [(0, GP.jsx)("div", {
+           className: "CopyTextRowText",
+           children: JP
+         }), (0, GP.jsx)(SP.c, {
+           className: "CopyTextRowButton",
+           onClick: () => {
+ ... (13 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L293` → after: `L590-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L590-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L590-L603) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L293)

```diff
-       return lx((async () => null === await (0, fx.f)(!0) && nx(xx, px)))
+       (0, AP.useLayoutEffect)((() => {
+         let JP, RP;
+         const AP = requestAnimationFrame((() => {
+           RP = setTimeout((() => {
+             RP = void 0;
+             const AP = PP();
+             JP = "function" === typeof AP ? AP : void 0
+           }), 0)
+         }));
+         return () => {
+           var PP;
+           cancelAnimationFrame(AP), clearTimeout(RP), null === (PP = JP) || void 0 === PP || PP()
+         }
+       }), JP)
```

#### 29. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L296-L301` → after: `L613-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L613-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L613-L618) · [Before (L296-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L296-L301)

```diff
-     function hx(xx, px, gx) {
-       return lx((async () => JSON.stringify(await (0, fx.f)()) === JSON.stringify(xx) && (null === px ? (await ox(), !0) : nx(px, gx))))
-     }
-     async function nx(xx, px) {
-       const gx = await Ux.d.setItem(fx.e, xx);
-       return gx && Dx(xx, px), gx
+     function sP(PP, JP) {
+       var RP;
+       const [sP, SP] = (0, AP.useState)(null !== (RP = fP.h.getItem(PP)) && void 0 !== RP ? RP : JP);
+       return [sP, JP => {
+         fP.h.setItem(PP, JP), SP(JP)
+       }]
```

#### 30. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L303-L304` → after: `L620-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L620-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L620-L636) · [Before (L303-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L303-L304)

```diff
-     async function ox() {
-       await Ux.d.removeItem(fx.e), Ux.e.removeItem(bx.d)
+   },
+   37152: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => IP,
+       c: () => gP
+     });
+     var AP = RP(11119),
+       fP = RP(23),
+       sP = RP(1781),
+       SP = RP(37118),
+       GP = RP(37138);
+     const lP = "bedwarsShopKey";
+     let wP = null;
+ 
+     function IP(PP, JP) {
+       const RP = (0, GP.v)(PP, (PP => (0, SP.e)(JP, PP, (0, AP.b)(PP, null))));
+ ... (1 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L308` → after: `L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L640) · [Before (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L308)

```diff
-       return lx(ox)
+       return (0, sP.l)(lP, wP)
```

#### 32. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L311-L312` → after: `L667-L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L667-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L667-L668) · [Before (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L311-L312)

```diff
-     function Tx(xx, px) {
-       return "active" === Cx(xx, px).kind
+     function GP(PP) {
+       return Object.keys(PP).some((JP => !!PP[JP].bedwars))
```

#### 33. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L315-L341` → after: `L671-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L671-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L671-L682) · [Before (L315-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L315-L341)

```diff
-     function Cx(xx, px) {
-       var gx;
-       if (null === xx) return {
-         kind: "none",
-         reason: "nothingStored"
-       };
-       if (Hx(xx)) return {
-         kind: "none",
-         reason: "otherApiVersion"
-       };
-       if (!1 === (null === (gx = xx.validation) || void 0 === gx ? void 0 : gx.ok) && (xx.validation.failedInGame || !xx.validation.fromRecheck)) return {
-         kind: "none",
-         reason: "failedWhenLoaded"
-       };
-       if (null === px) return {
-         kind: "none",
- ... (11 more removed lines; see GitHub link above)
+     function lP(PP) {
+       const JP = [],
+         RP = [];
+       for (const AP of (0, fP.l)(PP)) {
+         const fP = PP[AP].bedwars;
+         fP ? JP.push({
+           categoryKey: AP,
+           tab: fP.tab
+         }) : RP.push({
+           categoryKey: AP,
+           tab: null
+         })
```

#### 34. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L346` → after: `L688-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L688-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L688-L693) · [Before (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L346)

```diff
-       return !(0, Px.l)(xx.manifest.apiVersion)
+       return lP(PP).map((PP => {
+         let {
+           categoryKey: JP
+         } = PP;
+         return JP
+       }))
```

#### 35. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L349-L350` → after: `L696-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L696-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L696-L698) · [Before (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L349-L350)

```diff
-     function Bx(xx) {
-       return sx ??= xx.JV((0, zx.shaderPackTextures)()), sx
+     function IP(PP, JP) {
+       var RP, AP;
+       return null !== (RP = null === (AP = lP(PP).find((PP => PP.tab === JP))) || void 0 === AP ? void 0 : AP.categoryKey) && void 0 !== RP ? RP : null
```

#### 36. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L354-L355` → after: `L702-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L702-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L702-L703) · [Before (L354-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L354-L355)

```diff
-       var gx;
-       return (null === (gx = xx.validation) || void 0 === gx ? void 0 : gx.headerVersion) !== Bx(px)
+       const RP = PP.bedwars;
+       return null !== RP && void 0 !== RP && RP.lost ? "lost" : !1 === PP.canBuy || null !== RP && void 0 !== RP && RP.tiers && RP.tiers.owned >= RP.tiers.total ? "done" : JP ? "buy" : "short"
```

#### 37. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L359-L360` → after: `L707-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L707-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L707-L709) · [Before (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L359-L360)

```diff
-       return lx((async () => {
-         Dx(await (0, fx.f)(!0), xx)
+       return (0, fP.l)(PP).filter((JP => {
+         var RP;
+         return !(null !== (RP = PP[JP].bedwars) && void 0 !== RP && RP.board)
```

#### 38. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L364-L367` → after: `L713-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L713-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L713-L723) · [Before (L364-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L364-L367)

```diff
-     function yx() {
-       return lx((async () => {
-         Ux.e.removeItem(bx.d)
-       }))
+     function vP(PP) {
+       const JP = [];
+       for (const fP of AP.f)
+         for (const AP in PP) {
+           var RP;
+           (null === (RP = PP[AP].bedwars) || void 0 === RP ? void 0 : RP.board) === fP && JP.push({
+             stat: fP,
+             itemKey: AP
+           })
+         }
+       return JP
```

#### 39. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L371` → after: `L727-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L727-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L727-L756) · [Before (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L371)

```diff
-       null !== xx && Tx(xx, px) && !(0, Fx.shaderPackPresetTestStopsForcing)(xx) ? Ux.e.setItem(bx.d, !0) : Ux.e.removeItem(bx.d)
+       let {
+         columns: RP
+       } = JP, AP = 1;
+       for (const {
+           categoryKey: fP,
+           tab: sP
+         }
+         of lP(PP)) {
+         if (null === sP) continue;
+         const JP = PP[fP].items,
+           SP = Math.ceil(jP(JP).length / RP);
+         AP = Math.max(AP, vP(JP).length > 0 ? SP + 1 : SP)
+       }
+       return AP
+     }
+ 
+ ... (14 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L374` → after: `L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L759) · [Before (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L374)

```diff
-   8715: (xx, px, gx) => {
+   36987: (PP, JP, RP) => {
```

#### 41. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L376` → after: `L761-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L761-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L761-L769) · [Before (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L376)

```diff
-       e: () => kx,
+       c: () => fP,
+       f: () => AP
+     });
+     const AP = "image/jpeg",
+       fP = "jpg"
+   },
+   36992: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => lP,
```

#### 42. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L378` → after: `L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L771) · [Before (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L378)

```diff
-       g: () => sx
+       h: () => IP
```

#### 43. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L380-L386` → after: `L773-L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L773-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L773-L777) · [Before (L380-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L380-L386)

```diff
-     var Zx = gx(8720),
-       Px = gx(8724),
-       Ux = gx(4916),
-       bx = gx(5115),
-       Fx = gx(808);
-     const fx = 100,
-       zx = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+     var AP = RP(2084),
+       fP = RP(5370),
+       sP = RP(115),
+       SP = RP(2179),
+       GP = RP(36987);
```

#### 44. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L388-L399` → after: `L779-L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L779-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L779-L791) · [Before (L388-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L388-L399)

```diff
-     function kx(xx) {
-       var px;
-       const gx = null !== (px = xx.warnings) && void 0 !== px ? px : [],
-         Zx = xx.errors.length > 0 && 0 === xx.moreErrors && xx.errors.every((xx => null !== xx.file && zx.some((px => xx.message.includes(px))) && gx.some((px => px.file === xx.file && px.line === xx.line))));
-       return Zx ? {
-         forWarnings: Zx,
-         errors: gx,
-         warnings: []
-       } : {
-         forWarnings: Zx,
-         errors: xx.errors,
-         warnings: gx
+     function lP() {
+       return !(0, sP.isMobileApp)() || AP.appBridge.supports("photos")
+     }
+     async function wP(PP) {
+       var JP, RP;
+       if ((0, sP.isMobileApp)()) {
+         const {
+           saved: JP
+         } = await AP.appBridge.request("photos.save", {
+           data: await (0, fP.f)(PP),
+           mimeType: GP.f
+         });
+         return JP ? "saved" : "denied"
```

#### 45. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L402-L405` → after: `L797-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L797-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L797-L806) · [Before (L402-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L402-L405)

```diff
- 
-     function sx(xx, px, gx) {
-       let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Nx();
-       return ax(xx, xx.oV(px, (0, Ux.shaderPackTextures)()), gx, Zx)
+     async function IP(PP) {
+       try {
+         return await navigator.share({
+           files: [PP]
+         }), "shared"
+       } catch (JP) {
+         if (JP instanceof DOMException && "AbortError" === JP.name) return "NR";
+         if (JP instanceof DOMException && "NotAllowedError" === JP.name) return "needsTap";
+         throw JP
+       }
```

#### 46. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L407-L429` → after: `L808-L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L808-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L808-L822) · [Before (L407-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L407-L429)

```diff
-     async function ax(xx, px, gx, Zx) {
-       if (px.errors.length > 0) return lx(xx, px.errors, px);
-       const Px = await async function(xx) {
-         try {
-           return xx ? await (0, Fx.D)(xx) : null
-         } catch (px) {
-           return console.error("Couldn't get a WebGPU adapter to validate the shader pack.", px), null
-         }
-       }(Zx);
-       if (!Px) return null;
-       if (gx && "blink" === (0, bx.c)()) return lx(xx, [], px);
-       const Ux = await async function(xx) {
-         try {
-           return await xx.requestDevice()
-         } catch (px) {
-           return console.error("Couldn't get a WebGPU device to validate the shader pack.", px), null
- ... (7 more removed lines; see GitHub link above)
+   },
+   36978: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => yP,
+       e: () => zP,
+       g: () => pP,
+       h: () => xP
+     });
+     var AP = RP(16),
+       fP = RP(36940),
+       sP = RP(1993),
+       SP = RP(36983);
+     const GP = 64,
+       lP = 8;
+     async function wP(PP) {
```

#### 47. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L431-L446` → after: `L824-L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L824-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L824-L833) · [Before (L431-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L431-L446)

```diff
-         const gx = await Promise.all(px.validationModules.map((px => async function(xx, px, gx) {
-           px.pushErrorScope("validation");
-           const Zx = px.createShaderModule({
-               code: gx.code
-             }),
-             Px = px.popErrorScope(),
-             {
-               messages: Ux
-             } = await Zx.getCompilationInfo(),
-             bx = Ux.filter((xx => "error" === xx.type)).map((px => xx.mapValidationMessage(gx, px))),
-             Fx = await Px;
-           Fx && 0 === bx.length && bx.push({
-             file: null,
-             line: 0,
-             message: Fx.message,
-             variants: [gx.key]
+         const JP = await createImageBitmap(PP, {
+           resizeWidth: GP,
+           resizeHeight: GP,
+           resizeQuality: "high"
+         });
+         try {
+           const PP = document.createElement("canvas");
+           PP.width = GP, PP.height = GP;
+           const RP = PP.getContext("2d", {
+             willReadFrequently: !0
```

#### 48. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L448-L450` → after: `L835-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L835-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L835-L843) · [Before (L448-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L448-L450)

```diff
-           return bx
-         }(xx, Ux, px))));
-         return fx ? null : lx(xx, xx.fbx(gx.flat()), px)
+           return RP.drawImage(JP, 0, 0, GP, GP),
+             function(PP) {
+               for (let JP = 0; JP < PP.length; JP += 4)
+                 if (PP[JP] > lP || PP[JP + 1] > lP || PP[JP + 2] > lP) return !1;
+               return !0
+             }(RP.getImageData(0, 0, GP, GP).data)
+         } finally {
+           JP.close()
+         }
```

#### 49. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L452-L454` → after: `L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L845) · [Before (L452-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L452-L454)

```diff
-         return console.error("Couldn't validate the shader pack on WebGPU.", zx), null
-       } finally {
-         Ux.destroy()
+         return console.warn("Screenshot mode: couldn't check whether a photo is blank", JP), !1
```

#### 50. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L457-L471` → after: `L848-L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L848-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L848-L855) · [Before (L457-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L457-L471)

```diff
-     async function wx(xx, px) {
-       var gx, bx;
-       let Fx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => px.oV((0, Px.storedShaderPackFiles)(xx), (0, Ux.shaderPackTextures)());
-       if (!(0, Px.shaderPackNeedsCheck)(xx, px) || (0, Px.isOtherApiVersion)(xx) || null !== (gx = xx.validation) && void 0 !== gx && gx.failedInGame) return xx;
-       const fx = await ax(px, Fx(), (0, Zx.isShaderPackPreset)(xx.preset), Nx());
-       if (!fx) return xx;
-       const zx = !1 === (null === (bx = xx.validation) || void 0 === bx ? void 0 : bx.ok) && !xx.validation.fromRecheck,
-         kx = {
-           ...xx,
-           validation: zx ? fx : {
-             ...fx,
-             fromRecheck: !0
-           }
-         };
-       return await (0, Px.replaceShaderPack)(xx, kx, px) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), kx
+     var IP = RP(36987);
+     const gP = 8294400,
+       jP = .92,
+       vP = 3;
+     class yP extends Error {
+       constructor(PP) {
+         super(`The photo came out blank ${PP} times`), this.name = "BlankPhotoError"
+       }
```

#### 51. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L475-L476` → after: `L859-L956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L859-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L859-L956) · [Before (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L475-L476)

```diff
-       var xx;
-       return null !== (xx = navigator.gpu) && void 0 !== xx ? xx : null
+       (0, sP.f)(), AP.e.set({
+         screenshotMode: !0
+       })
+     }
+ 
+     function pP() {
+       AP.e.set({
+         screenshotMode: !1
+       })
+     }
+     async function xP() {
+       const PP = performance.now(),
+         JP = await async function(PP, JP) {
+           let RP = 0;
+           for (; RP < vP;) {
+             let fP;
+ ... (82 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L481-L486` → after: `L1075-L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R1075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L1075-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/161.js#L1075-L1104) · [Before (L481-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/161.js#L481-L486)

```diff
-         headerVersion: (0, Px.pageShaderPackValidationVersion)(xx),
-         ok: 0 === px.length,
-         errors: px.slice(0, fx),
-         moreErrors: Math.max(0, px.length - fx),
-         offInStrict: gx.offInStrict,
-         warnings: gx.warnings
+         ...fP.d.store,
+         yaw: fP.d.store.yaw + (null !== (JP = AP.c[PP].previewYaw) && void 0 !== JP ? JP : 0)
+       }
+     }
+ 
+     function SP(PP, JP) {
+       PP instanceof Promise ? PP.then(JP).catch((PP => {
+         console.error("Couldn't open the preview", PP)
+       })) : JP(PP)
+     }
+     class GP {
+       constructor(PP) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, SP(PP, (PP => {
+           this.closed ? PP.close() : (this.opened = PP, null !== this.size && PP.resize(this.size.width, this.size.height), null !== this.view && PP.show(this.view))
+         }))
+       }
+ ... (14 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/162.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/162.js` (44 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e)

#### 1. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/162.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/162.js#L2)

```diff
- export const ids = [162, 167];
+ export const ids = [162, 163, 168];
```

#### 2. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/162.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/162.js#L4)

```diff
-   8720: (xx, px, gx) => {
+   8749: (PP, JP, RP) => {
```

#### 3. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L13-L16` → after: `L13-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L13-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/162.js#L13-L16) · [Before (L13-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/162.js#L13-L16)

```diff
-     var Zx = gx(8687),
-       Px = gx(8724),
-       Ux = gx(4902),
-       bx = gx(1071);
+     var AP = RP(8709),
+       fP = RP(8754),
+       sP = RP(5023),
+       SP = RP(1077);
```

#### 4. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L25-L26` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/162.js#L25-L26) · [Before (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/162.js#L25-L26)

```diff
-       } = await gx.e(235).then((() => gx(36703)));
-       return (0, Zx.d)(px[xx])
+       } = await RP.e(236).then((() => RP(36858)));
+       return (0, AP.h)(JP[PP])
```

#### 5. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L42` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/162.js#L42) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/162.js#L42)

```diff
-         return console.error(`Failed to load shader pack preset ${xx.preset}`, sx), xx
+         return console.error(`Failed to load shader pack preset ${PP.preset}`, gP), PP
```

#### 6. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L45-L46` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/162.js#L45-L46) · [Before (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/162.js#L45-L46)

```diff
-         Fx = void 0 !== Ux && (!0 === Ux || Ux.clientBuild !== (0, bx.i)());
-       return wx(xx, Zx) && !Fx ? xx : await (0, Px.replaceShaderPack)(xx, Zx, px) ? Zx : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), xx)
+         GP = void 0 !== sP && (!0 === sP || sP.clientBuild !== (0, SP.e)());
+       return vP(PP, AP) && !GP ? PP : await (0, fP.replaceShaderPack)(PP, AP, JP) ? AP : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), PP)
```

#### 7. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/162.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/162.js#L50)

```diff
-       const gx = await (0, Ux.f)(!0);
+       const RP = await (0, sP.c)(!0);
```

#### 8. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L57` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/162.js#L57) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/162.js#L57)

```diff
-             clientBuild: (0, bx.i)()
+             clientBuild: (0, SP.e)()
```

#### 9. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L68` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/162.js#L68) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/162.js#L68)

```diff
-   8687: (xx, px, gx) => {
+   8709: (PP, JP, RP) => {
```

#### 10. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L70-L71` → after: `L70-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/162.js#L70-L71) · [Before (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/162.js#L70-L71)

```diff
-       b: () => zx,
-       d: () => kx
+       e: () => wP,
+       h: () => IP
```

#### 11. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L73-L75` → after: `L73-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/162.js#L73-L75) · [Before (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/162.js#L73-L75)

```diff
-     var Zx = gx(4897),
-       Px = gx(4890),
-       Ux = gx(5217);
+     var AP = RP(5006),
+       fP = RP(5002),
+       sP = RP(5329);
```

#### 12. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/162.js#L80) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/162.js#L80)

```diff
-       const px = (0, Ux.w)(xx);
+       const JP = (0, sP.r)(PP);
```

#### 13. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/162.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/162.js#L82)

```diff
-         if (px.size > bx) throw new Ux.d("shaderPack:loadZipTooBig", {
+         if (JP.size > SP) throw new sP.e("shaderPack:loadZipTooBig", {
```

#### 14. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L86` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/162.js#L86) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/162.js#L86)

```diff
-           return sx((0, Ux.l)(xx, Fx).map((px => ({
+           return gP((0, sP.i)(PP, GP).map((JP => ({
```

#### 15. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L88` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/162.js#L88) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/162.js#L88)

```diff
-             read: gx => (0, Ux.s)(xx, px, gx)
+             read: RP => (0, sP.o)(PP, JP, RP)
```

#### 16. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L93` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/162.js#L93) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/162.js#L93)

```diff
-         path: (0, Ux.o)(xx),
+         path: (0, sP.l)(PP),
```

#### 17. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L118` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/162.js#L118) · [Before (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/162.js#L118)

```diff
-         }(xx.filter((xx => !(0, Ux.h)(xx.path)))),
+         }(PP.filter((PP => !(0, sP.f)(PP.path)))),
```

#### 18. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L120-L121` → after: `L120-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/162.js#L120-L121) · [Before (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/162.js#L120-L121)

```diff
-       if (0 === gx.length) throw new Ux.d("shaderPack:loadNoManifest");
-       if (gx.length > 1) throw new Ux.d("shaderPack:loadDuplicateManifest");
+       if (0 === RP.length) throw new sP.e("shaderPack:loadNoManifest");
+       if (RP.length > 1) throw new sP.e("shaderPack:loadDuplicateManifest");
```

#### 19. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L124` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/162.js#L124) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/162.js#L124)

```diff
-       if (null === Fx) throw new Ux.d("shaderPack:loadManifestTooBig", {
+       if (null === GP) throw new sP.e("shaderPack:loadManifestTooBig", {
```

#### 20. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L132` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/162.js#L132) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/162.js#L132)

```diff
-             throw new Ux.d("shaderPack:loadManifestNotJson", {
+             throw new sP.e("shaderPack:loadManifestNotJson", {
```

#### 21. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L138` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/162.js#L138) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/162.js#L138)

```diff
-           if ("object" !== typeof px || null === px || Array.isArray(px)) throw new Ux.d("shaderPack:loadManifestNotObject");
+           if ("object" !== typeof JP || null === JP || Array.isArray(JP)) throw new sP.e("shaderPack:loadManifestNotObject");
```

#### 22. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L146-L147` → after: `L146-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/162.js#L146-L147) · [Before (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/162.js#L146-L147)

```diff
-           if (void 0 === gx) throw new Ux.d("shaderPack:loadNoApiVersion", {
-             version: String(Px.e)
+           if (void 0 === RP) throw new sP.e("shaderPack:loadNoApiVersion", {
+             version: String(fP.b)
```

#### 23. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L149` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/162.js#L149) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/162.js#L149)

```diff
-           if (!(0, Px.l)(gx)) throw new Ux.d("shaderPack:loadWrongApiVersion", {
+           if (!(0, fP.h)(RP)) throw new sP.e("shaderPack:loadWrongApiVersion", {
```

#### 24. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L151` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/162.js#L151) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/162.js#L151)

```diff
-             version: String(Px.e)
+             version: String(fP.b)
```

#### 25. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L153-L156` → after: `L153-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L153-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/162.js#L153-L156) · [Before (L153-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/162.js#L153-L156)

```diff
-           if ("string" !== typeof Zx || "" === Zx.trim()) throw new Ux.d("shaderPack:loadNoName");
-           if (void 0 !== bx && null !== bx && "string" !== typeof bx) throw new Ux.d("shaderPack:loadAuthorNotString");
-           if (void 0 !== Fx && null !== Fx && "string" !== typeof Fx) throw new Ux.d("shaderPack:loadDescriptionNotString");
-           if (void 0 !== fx && "boolean" !== typeof fx) throw new Ux.d("shaderPack:loadKeepCircleShadowsNotBoolean");
+           if ("string" !== typeof AP || "" === AP.trim()) throw new sP.e("shaderPack:loadNoName");
+           if (void 0 !== SP && null !== SP && "string" !== typeof SP) throw new sP.e("shaderPack:loadAuthorNotString");
+           if (void 0 !== GP && null !== GP && "string" !== typeof GP) throw new sP.e("shaderPack:loadDescriptionNotString");
+           if (void 0 !== lP && "boolean" !== typeof lP) throw new sP.e("shaderPack:loadKeepCircleShadowsNotBoolean");
```

#### 26. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L160-L161` → after: `L160-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/162.js#L160-L161) · [Before (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/162.js#L160-L161)

```diff
-             author: "string" === typeof bx ? bx : null,
-             description: "string" === typeof Fx && "" !== Fx.trim() ? Fx : null,
+             author: "string" === typeof SP ? SP : null,
+             description: "string" === typeof GP && "" !== GP.trim() ? GP : null,
```

#### 27. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L165-L168` → after: `L165-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L165-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/162.js#L165-L168) · [Before (L165-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/162.js#L165-L168)

```diff
-         kx = px.filter((xx => xx.path.toLowerCase().endsWith(".wgsl"))).sort(((xx, px) => (0, Zx.k)(xx.path, px.path)));
-       if (0 === kx.length) throw new Ux.d("shaderPack:loadNoWgsl");
-       if (kx.length > Zx.b) throw new Ux.d("shaderPack:loadTooManyWgsl", {
-         count: String(Zx.b)
+         IP = JP.filter((PP => PP.path.toLowerCase().endsWith(".wgsl"))).sort(((PP, JP) => (0, AP.n)(PP.path, JP.path)));
+       if (0 === IP.length) throw new sP.e("shaderPack:loadNoWgsl");
+       if (IP.length > AP.c) throw new sP.e("shaderPack:loadTooManyWgsl", {
+         count: String(AP.c)
```

#### 28. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L171` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/162.js#L171) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/162.js#L171)

```diff
-       if (sx) throw new Ux.d("shaderPack:loadDuplicatePath", {
+       if (gP) throw new sP.e("shaderPack:loadDuplicatePath", {
```

#### 29. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L175` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/162.js#L175) · [Before (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/162.js#L175)

```diff
-       let Nx = Zx.c;
+       let yP = AP.e;
```

#### 30. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L178-L179` → after: `L178-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/162.js#L178-L179) · [Before (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/162.js#L178-L179)

```diff
-         if (null === xx) throw new Ux.d("shaderPack:loadSourceTooBig", {
-           kilobytes: String(Zx.c / 1024)
+         if (null === PP) throw new sP.e("shaderPack:loadSourceTooBig", {
+           kilobytes: String(AP.e / 1024)
```

#### 31. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L198` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/162.js#L198) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/162.js#L198)

```diff
-         throw new Ux.d("shaderPack:loadNotUtf8", {
+         throw new sP.e("shaderPack:loadNotUtf8", {
```

#### 32. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L206` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/162.js#L206) · [Before (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/162.js#L206)

```diff
-   8724: (xx, px, gx) => {
+   8754: (PP, JP, RP) => {
```

#### 33. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L226-L232` → after: `L226-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L226-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/162.js#L226-L232) · [Before (L226-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/162.js#L226-L232)

```diff
-     var Zx = gx(4897),
-       Px = gx(4890),
-       Ux = gx(47),
-       bx = gx(1179),
-       Fx = gx(4909),
-       fx = gx(4902),
-       zx = gx(4916);
+     var AP = RP(5006),
+       fP = RP(5002),
+       sP = RP(36),
+       SP = RP(1170),
+       GP = RP(5030),
+       lP = RP(5023),
+       wP = RP(5037);
```

#### 34. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L239` → after: `L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/162.js#L239) · [Before (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/162.js#L239)

```diff
-         files: (0, Zx.w)(xx.files),
+         files: (0, AP.y)(PP.files),
```

#### 35. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L263-L270` → after: `L263-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L263-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/162.js#L263-L270) · [Before (L263-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/162.js#L263-L270)

```diff
-         return gx && void 0 === xx.preset && await Ux.d.removeItem(kx), gx
-       }))
-     }
- 
-     function cx(xx, px) {
-       return lx((async () => {
-         const gx = await (0, fx.f)(!0);
-         return !(null !== gx && void 0 === gx.preset && !await Ux.d.setItem(kx, gx)) && (null === xx ? (await ox(), !0) : nx(xx, px))
+         return RP && void 0 === PP.preset && await sP.g.removeItem(IP), RP
+       }))
+     }
+ 
+     function xP(PP, JP) {
+       return zP((async () => {
+         const RP = await (0, lP.c)(!0);
+         return !(null !== RP && void 0 === RP.preset && !await sP.g.setItem(IP, RP)) && (null === PP ? (await hP(), !0) : TP(PP, JP))
```

#### 36. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L277-L278` → after: `L277-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L277-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/162.js#L277-L278) · [Before (L277-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/162.js#L277-L278)

```diff
-         const gx = null !== (px = await Ux.d.getItem(kx)) && void 0 !== px ? px : null;
-         return null !== gx && await nx(gx, xx) ? (await Ux.d.removeItem(kx), gx) : null
+         const RP = null !== (JP = await sP.g.getItem(IP)) && void 0 !== JP ? JP : null;
+         return null !== RP && await TP(RP, PP) ? (await sP.g.removeItem(IP), RP) : null
```

#### 37. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L283` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/162.js#L283) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/162.js#L283)

```diff
-       return null !== (xx = await Ux.d.getItem(kx)) && void 0 !== xx ? xx : null
+       return null !== (PP = await sP.g.getItem(IP)) && void 0 !== PP ? PP : null
```

#### 38. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L288-L293` → after: `L288-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L288-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/162.js#L288-L293) · [Before (L288-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/162.js#L288-L293)

```diff
-         await Ux.d.removeItem(kx)
-       }))
-     }
- 
-     function qx(xx, px) {
-       return lx((async () => null === await (0, fx.f)(!0) && nx(xx, px)))
+         await sP.g.removeItem(IP)
+       }))
+     }
+ 
+     function nP(PP, JP) {
+       return zP((async () => null === await (0, lP.c)(!0) && TP(PP, JP)))
```

#### 39. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L297` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/162.js#L297) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/162.js#L297)

```diff
-       return lx((async () => JSON.stringify(await (0, fx.f)()) === JSON.stringify(xx) && (null === px ? (await ox(), !0) : nx(px, gx))))
+       return zP((async () => JSON.stringify(await (0, lP.c)()) === JSON.stringify(PP) && (null === JP ? (await hP(), !0) : TP(JP, RP))))
```

#### 40. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L300` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/162.js#L300) · [Before (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/162.js#L300)

```diff
-       const gx = await Ux.d.setItem(fx.e, xx);
+       const RP = await sP.g.setItem(lP.b, PP);
```

#### 41. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L304` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/162.js#L304) · [Before (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/162.js#L304)

```diff
-       await Ux.d.removeItem(fx.e), Ux.e.removeItem(bx.d)
+       await sP.g.removeItem(lP.b), sP.h.removeItem(SP.b)
```

#### 42. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L346-L350` → after: `L346-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L346-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/162.js#L346-L350) · [Before (L346-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/162.js#L346-L350)

```diff
-       return !(0, Px.l)(xx.manifest.apiVersion)
-     }
- 
-     function Bx(xx) {
-       return sx ??= xx.JV((0, zx.shaderPackTextures)()), sx
+       return !(0, fP.h)(PP.manifest.apiVersion)
+     }
+ 
+     function mP(PP) {
+       return gP ??= PP.pC((0, wP.shaderPackTextures)()), gP
```

#### 43. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L360` → after: `L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/162.js#L360) · [Before (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/162.js#L360)

```diff
-         Dx(await (0, fx.f)(!0), xx)
+         oP(await (0, lP.c)(!0), PP)
```

#### 44. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L366-L371` → after: `L366-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L366-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/162.js#L366-L487) · [Before (L366-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/162.js#L366-L371)

```diff
-         Ux.e.removeItem(bx.d)
-       }))
-     }
- 
-     function Dx(xx, px) {
-       null !== xx && Tx(xx, px) && !(0, Fx.shaderPackPresetTestStopsForcing)(xx) ? Ux.e.setItem(bx.d, !0) : Ux.e.removeItem(bx.d)
+         sP.h.removeItem(SP.b)
+       }))
+     }
+ 
+     function oP(PP, JP) {
+       null !== PP && YP(PP, JP) && !(0, GP.shaderPackPresetTestStopsForcing)(PP) ? sP.h.setItem(SP.b, !0) : sP.h.removeItem(SP.b)
+     }
+   },
+   8746: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => IP,
+       e: () => vP,
+       f: () => gP
+     });
+     var AP = RP(8749),
+       fP = RP(8754),
+ ... (106 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/163.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/163.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838)

#### 1. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/163.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/163.js#L2)

```diff
- export const ids = [163];
+ export const ids = [163, 168];
```

#### 2. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/163.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/163.js#L4)

```diff
-   8695: (xx, px, gx) => {
+   8749: (PP, JP, RP) => {
```

#### 3. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L6` → after: `L6-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/163.js#L6-L11) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/163.js#L6)

```diff
-       loadPageShaderPackCompiler: () => Np
+       SHADER_PACK_PRESETS: () => GP,
+       isShaderPackPreset: () => lP,
+       loadShaderPackPreset: () => wP,
+       toStoredPreset: () => IP,
+       turnOffFailedPreset: () => jP,
+       withCurrentPreset: () => gP
```

#### 4. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L8-L151` → after: `L13-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L13-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/163.js#L13-L38) · [Before (L8-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/163.js#L8-L151)

```diff
-     var Zx = {};
-     gx.r(Zx), gx.d(Zx, {
-       Ubx: () => Px,
-       oV: () => Ux,
-       default: () => ux,
-       bbx: () => bx,
-       Fbx: () => Fx,
-       initSync: () => Sx,
-       Ks: () => fx,
-       fbx: () => zx,
-       zbx: () => kx,
-       kbx: () => sx,
-       pB: () => ax,
-       sbx: () => wx,
-       JV: () => Nx,
-       abx: () => lx
- ... (128 more removed lines; see GitHub link above)
+     var AP = RP(8709),
+       fP = RP(8754),
+       sP = RP(5023),
+       SP = RP(1077);
+     const GP = ["low", "high", "ultra"];
+ 
+     function lP(PP) {
+       return GP.includes(PP)
+     }
+     async function wP(PP) {
+       const {
+         PRESET_SOURCES: JP
+       } = await RP.e(236).then((() => RP(36858)));
+       return (0, AP.h)(JP[PP])
+     }
+ 
+ ... (10 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L153-L301` → after: `L40-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L40-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/163.js#L40-L57) · [Before (L153-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/163.js#L153-L301)

```diff
-         const zx = yx(xx, Vx.HwJw),
-           kx = Mx,
-           sx = Xx(px, Vx.HwJw),
-           ax = Mx,
-           wx = yx(gx, Vx.HwJw),
-           Nx = Mx,
-           lx = Xx(Zx, Vx.HwJw),
-           Ix = Mx,
-           cx = function(xx, px) {
-             const gx = px(1 * xx.length, 1) >>> 0;
-             return Cx().set(xx, gx / 1), Mx = xx.length, gx
-           }(Px, Vx.HwJw),
-           vx = Mx,
-           dx = Vx.pP05(zx, kx, sx, ax, wx, Nx, lx, Ix, cx, vx);
-         var Fx = dx[0],
-           fx = dx[1];
- ... (133 more removed lines; see GitHub link above)
+         AP = IP(await wP(PP.preset), null, PP.preset)
+       } catch (gP) {
+         return console.error(`Failed to load shader pack preset ${PP.preset}`, gP), PP
+       }
+       const sP = null === (RP = PP.validation) || void 0 === RP ? void 0 : RP.failedInGame,
+         GP = void 0 !== sP && (!0 === sP || sP.clientBuild !== (0, SP.e)());
+       return vP(PP, AP) && !GP ? PP : await (0, fP.replaceShaderPack)(PP, AP, JP) ? AP : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), PP)
+     }
+     async function jP(PP) {
+       var JP;
+       const RP = await (0, sP.c)(!0);
+       lP(PP.preset) && (null === RP || void 0 === RP ? void 0 : RP.preset) === PP.preset && !0 === (null === (JP = RP.validation) || void 0 === JP ? void 0 : JP.ok) && vP(RP, PP) && await (0, fP.replaceShaderPack)(RP, {
+         ...RP,
+         validation: {
+           ...RP.validation,
+           ok: !1,
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L304-L606` → after: `L60-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L60-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/163.js#L60-L65) · [Before (L304-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/163.js#L304-L606)

```diff
-       }
-     }
-     Symbol.dispose && (Px.prototype[Symbol.dispose] = Px.prototype.free);
-     const cx = "undefined" === typeof FinalizationRegistry ? {
-       register: () => {},
-       unregister: () => {}
-     } : new FinalizationRegistry((xx => Vx.YUI8(xx, 1)));
- 
-     function vx(xx) {
-       ex === Bx.length && Bx.push(Bx.length + 1);
-       const px = ex;
-       return ex = Bx[px], Bx[px] = xx, px
-     }
- 
-     function dx(xx, px) {
-       xx >>>= 0;
- ... (287 more removed lines; see GitHub link above)
+       }, null)
+     }
+ 
+     function vP(PP, JP) {
+       const RP = Object.keys(PP.files);
+       return JSON.stringify(PP.manifest) === JSON.stringify(JP.manifest) && RP.length === Object.keys(JP.files).length && RP.every((RP => Object.hasOwn(JP.files, RP) && PP.files[RP] === JP.files[RP]))
```

#### 7. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L609-L756` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/163.js#L68) · [Before (L609-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/163.js#L609-L756)

```diff
-   8704: (xx, px, gx) => {
-     xx.exports = gx.p + "static/media/bloxd_wasm_shader_pack_bg.0d3ce7a8d542c0e5f2d5.wasm"
-   },
-   8700: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => bx
-     });
-     var Zx = gx(3032),
-       Px = gx(6668),
-       Ux = gx(6661);
- 
-     function bx(xx, px) {
-       const gx = Object.prototype.hasOwnProperty.call(Px.d, xx) ? Px.d[xx]() : void 0;
-       if (void 0 !== gx) return {
-         sha256: gx,
-         onMismatch: () => {
- ... (132 more removed lines; see GitHub link above)
+   8709: (PP, JP, RP) => {
```

#### 8. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L759-L765` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/163.js#L71) · [Before (L759-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/163.js#L759-L765)

```diff
-       g: () => Ux,
-       h: () => bx,
-       l: () => Px,
-       o: () => zx,
-       r: () => kx,
-       s: () => Fx,
-       t: () => fx
+       h: () => IP
```

#### 9. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L767-L770` → after: `L73-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L73-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/163.js#L73-L284) · [Before (L767-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/163.js#L767-L770)

```diff
-     const Zx = ["terrain", "liquid", "model", "sky"],
-       Px = "bloxdSkyLight",
-       Ux = "bloxdSky",
-       bx = "bloxdDefaultSkyLight";
+     var AP = RP(5006),
+       fP = RP(5002),
+       sP = RP(5329);
+     const SP = 33554432,
+       GP = 1024,
+       lP = 65536;
+     async function wP(PP) {
+       const JP = (0, sP.r)(PP);
+       if (JP) {
+         if (JP.size > SP) throw new sP.e("shaderPack:loadZipTooBig", {
+           megabytes: String(SP / 1048576)
+         });
+         return async function(PP) {
+           return gP((0, sP.i)(PP, GP).map((JP => ({
+             path: JP.path,
+             read: RP => (0, sP.o)(PP, JP, RP)
+ ... (196 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L773-L791` → after: `L287-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L287-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/163.js#L287-L371) · [Before (L773-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/163.js#L773-L791)

```diff
-       const xx = [];
-       for (const px of [!1, !0])
-         for (const gx of Zx) xx.push({
-           strict: px,
-           program: gx
-         });
-       return xx
-     }
- 
-     function fx(xx) {
-       return `${xx.strict?"strict":"allow"}.${xx.program}`
-     }
- 
-     function zx(xx) {
-       return !xx.hooks.vertex && !xx.hooks.surface && !xx.hooks.light
-     }
- ... (3 more removed lines; see GitHub link above)
+       return zP((async () => {
+         await sP.g.removeItem(IP)
+       }))
+     }
+ 
+     function nP(PP, JP) {
+       return zP((async () => null === await (0, lP.c)(!0) && TP(PP, JP)))
+     }
+ 
+     function DP(PP, JP, RP) {
+       return zP((async () => JSON.stringify(await (0, lP.c)()) === JSON.stringify(PP) && (null === JP ? (await hP(), !0) : TP(JP, RP))))
+     }
+     async function TP(PP, JP) {
+       const RP = await sP.g.setItem(lP.b, PP);
+       return RP && oP(PP, JP), RP
+     }
+ ... (69 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/164.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/164.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711)

#### 1. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L4-L11` → after: `L4-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L4-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L4-L23) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L4-L11)

```diff
-   39226: (xx, px, gx) => {
-     gx.d(px, {
-       e: () => jx,
-       i: () => pp,
-       k: () => rx,
-       l: () => Ax,
-       p: () => mx,
-       s: () => Ex
+   8718: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       loadPageShaderPackCompiler: () => yJ
+     });
+     var AP = {};
+     RP.r(AP), RP.d(AP, {
+       KSP: () => fP,
+       gC: () => sP,
+       default: () => CP,
+       BSP: () => SP,
+       QSP: () => GP,
+       initSync: () => QP,
+       BG: () => lP,
+       MSP: () => wP,
+       USP: () => IP,
+       tSP: () => gP,
+ ... (4 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L41-L49` → after: `L26-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L26-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L26-L44) · [Before (L41-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L41-L49)

```diff
-       worker = null;
-       failed = !1;
-       constructor() {
-         if (Yx()) try {
-           this.worker = nx(), sx(lx, this.worker, ["error", () => {
-             this.failed = !0
-           }])
-         } catch {
-           this.stop()
+       static __wrap(PP) {
+         const JP = Object.create(fP.prototype);
+         return JP.__wbg_ptr = PP, xP.register(JP, JP.__wbg_ptr, JP), JP
+       }
+       __destroy_into_raw() {
+         const PP = this.__wbg_ptr;
+         return this.__wbg_ptr = 0, xP.unregister(this), PP
+       }
+       free() {
+         const PP = this.__destroy_into_raw();
+         dP.E0O5(PP, 0)
+       }
+       get ESP() {
+         let PP, JP;
+         try {
+           const RP = dP.TEO2(this.__wbg_ptr);
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L52-L55` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L47-L50) · [Before (L52-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L52-L55)

```diff
-       take() {
-         const xx = this.worker;
-         if (this.worker = null, null !== xx && this.failed) throw sx(Nx, xx, []), new Error("it did not run");
-         return xx
+       get features() {
+         const PP = dP.AFAK(this.__wbg_ptr);
+         var JP = HP(PP[0], PP[1]);
+         return dP.L9PO(PP[0], 4 * PP[1], 4), JP
```

#### 4. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L57-L59` → after: `L52-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L52-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L52-L55) · [Before (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L57-L59)

```diff
-       stop() {
-         const xx = this.worker;
-         this.worker = null, null !== xx && sx(Nx, xx, [])
+       get hooks() {
+         const PP = dP.AqJP(this.__wbg_ptr);
+         var JP = ZP(PP[0], PP[1]).slice();
+         return dP.L9PO(PP[0], 1 * PP[1], 1), JP
```

#### 5. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L61-L66` → after: `L57-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L57-L58) · [Before (L61-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L61-L66)

```diff
-     }
-     class hx {
-       decoded;
-       worker;
-       reject;
-       constructor(xx, px, gx, Zx, Ux) {
+       mapValidationMessage(PP, JP, RP, AP, fP) {
+         let sP, SP;
```

#### 6. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L68-L70` → after: `L60-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L60-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L60-L66) · [Before (L68-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L68-L70)

```diff
-           this.worker = Ux?.take() ?? nx()
-         } catch (zx) {
-           throw dx = !0, new Error(`The zstd decoder's worker did not start: ${(0,Fx.f)(zx)}`)
+           const wP = dP.jEUS(this.__wbg_ptr, PP, JP, RP, LP(AP), LP(fP));
+           var GP = wP[0],
+             lP = wP[1];
+           if (wP[3]) throw GP = 0, lP = 0, oP(wP[2]);
+           return sP = GP, SP = lP, TP(GP, lP)
+         } finally {
+           dP.L9PO(sP, SP, 1)
```

#### 7. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L99-L100` → after: `L69-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L69-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L69-L81) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L99-L100)

```diff
-       push(xx) {
-         sx(wx, this.worker, [xx, [sx(cx, xx, [])]])
+       get moduleCodes() {
+         const PP = dP.xPCK(this.__wbg_ptr);
+         var JP = HP(PP[0], PP[1]);
+         return dP.L9PO(PP[0], 4 * PP[1], 4), JP
+       }
+       get uSP() {
+         let PP, JP;
+         try {
+           const RP = dP.prmd(this.__wbg_ptr);
+           return PP = RP[0], JP = RP[1], TP(RP[0], RP[1])
+         } finally {
+           dP.L9PO(PP, JP, 1)
+         }
```

#### 8. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L102-L103` → after: `L83-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L83-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L83-L86) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L102-L103)

```diff
-       end() {
-         sx(wx, this.worker, [null])
+       get reads() {
+         const PP = dP.MNJH(this.__wbg_ptr);
+         var JP = HP(PP[0], PP[1]);
+         return dP.L9PO(PP[0], 4 * PP[1], 4), JP
```

#### 9. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L105-L106` → after: `L88-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L88-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L88-L91) · [Before (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L105-L106)

```diff
-       markWorkerFailed() {
-         dx = !0
+       get validationModuleCodes() {
+         const PP = dP.Z25l(this.__wbg_ptr);
+         var JP = HP(PP[0], PP[1]);
+         return dP.L9PO(PP[0], 4 * PP[1], 4), JP
```

#### 10. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L108-L109` → after: `L93-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L93-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L93-L96) · [Before (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L108-L109)

```diff
-       fail(xx) {
-         this.reject(xx), this.terminate()
+       get validationModuleKeys() {
+         const PP = dP.KKpE(this.__wbg_ptr);
+         var JP = ZP(PP[0], PP[1]).slice();
+         return dP.L9PO(PP[0], 1 * PP[1], 1), JP
```

#### 11. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L111-L112` → after: `L98-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L98-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L98-L110) · [Before (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L111-L112)

```diff
-       terminate() {
-         sx(Nx, this.worker, [])
+       get variantFlags() {
+         const PP = dP.VQRf(this.__wbg_ptr);
+         var JP, RP, AP = (JP = PP[0], RP = PP[1], JP >>>= 0, (null !== hP && 0 !== hP.byteLength || (hP = new Uint16Array(dP.memory.buffer)), hP).subarray(JP / 2, JP / 2 + RP)).slice();
+         return dP.L9PO(PP[0], 2 * PP[1], 2), AP
+       }
+       get PGP() {
+         let PP, JP;
+         try {
+           const RP = dP.W8Wp(this.__wbg_ptr);
+           return PP = RP[0], JP = RP[1], TP(RP[0], RP[1])
+         } finally {
+           dP.L9PO(PP, JP, 1)
+         }
```

#### 12. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L117-L204` → after: `L135-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L135-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L135-L150) · [Before (L117-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L117-L204)

```diff
-       if (globalThis.Worker !== ax) throw new Error("Worker is not the one the page loaded with");
-       return new Worker(new URL(gx.p + gx.u(88), gx.b), {
-         name: "wasmZstdDecoder",
-         type: "module"
-       })
-     }
-     const ox = Reflect.apply,
-       Lx = ArrayBuffer,
-       Tx = "undefined" === typeof Response ? void 0 : Response,
-       Cx = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
-       Hx = function() {
-         let xx;
-         void 0 !== Cx && new Cx({
-           __proto__: null,
-           start(px) {
-             const {
- ... (72 more removed lines; see GitHub link above)
+       const PP = dP.YYs4();
+       var JP = HP(PP[0], PP[1]);
+       return dP.L9PO(PP[0], 4 * PP[1], 4), JP
+     }
+ 
+     function GP() {
+       const PP = dP.KVPM();
+       var JP = HP(PP[0], PP[1]);
+       return dP.L9PO(PP[0], 4 * PP[1], 4), JP
+     }
+ 
+     function lP() {
+       dP.qhLw()
+     }
+ 
+     function wP(PP, JP, RP, AP, fP) {
```

#### 13. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L207-L209` → after: `L153-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L153-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L153-L172) · [Before (L207-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L207-L209)

```diff
-         dx = new hx(xx, px, vx, Zx, zx)
-       } catch (ex) {
-         throw Ix(ex), ex
+         const wP = XP(PP, dP.Cf9h),
+           IP = KP,
+           gP = rP(JP, dP.Cf9h),
+           jP = KP,
+           vP = XP(RP, dP.Cf9h),
+           yP = KP,
+           zP = rP(AP, dP.Cf9h),
+           pP = KP,
+           xP = function(PP, JP) {
+             const RP = JP(1 * PP.length, 1) >>> 0;
+             return iP().set(PP, RP / 1), KP = PP.length, RP
+           }(fP, dP.Cf9h),
+           LP = KP,
+           HP = dP.HLVz(wP, IP, gP, jP, vP, yP, zP, pP, xP, LP);
+         var GP = HP[0],
+           lP = HP[1];
+ ... (4 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L211-L219` → after: `L174-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L174-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L174-L177) · [Before (L211-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L211-L219)

```diff
-       const qx = xx => {
-         dx.fail(xx), void 0 !== Yx && Xx(Yx)
-       };
-       let nx = !1;
-       gx.addEventListener("abort", (() => {
-         nx && dx.markWorkerFailed(), qx(new Error(`${xx} stalled`))
-       }), {
-         once: !0
-       }), (0, Px.t)(ax, (() => {}), qx);
+     }
+ 
+     function IP() {
+       let PP, JP;
```

#### 15. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L221-L267` → after: `L179-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L179-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L179-L182) · [Before (L221-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L221-L267)

```diff
-         let bx;
-         try {
-           bx = await fetch(xx, {
-             signal: gx
-           })
-         } catch (ex) {
-           throw new Error(`Fetching ${xx} failed: ${(0,Fx.f)(ex)}`)
-         }
-         const {
-           ok: zx,
-           status: kx,
-           body: sx
-         } = function(xx, px) {
-           try {
-             const {
-               ok: xx,
- ... (31 more removed lines; see GitHub link above)
+         const RP = dP.i9p0();
+         return PP = RP[0], JP = RP[1], TP(RP[0], RP[1])
+       } finally {
+         dP.L9PO(PP, JP, 1)
```

#### 16. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L282-L283` → after: `L189-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L189-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L189-L196) · [Before (L282-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L282-L283)

```diff
-         (0, fx._)(xx.cancel())
-       } catch {}
+         const sP = dP.S10l(PP);
+         var AP = sP[0],
+           fP = sP[1];
+         if (sP[3]) throw AP = 0, fP = 0, oP(sP[2]);
+         return JP = AP, RP = fP, TP(AP, fP)
+       } finally {
+         dP.L9PO(JP, RP, 1)
+       }
```

#### 17. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L289-L305` → after: `L199-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L199-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L199-L204) · [Before (L289-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L289-L305)

```diff
-     function Qx(xx) {
-       return Jx ??= function() {
-         const xx = new Map,
-           px = "bloxd_wasm_webgpu:5768642,bloxd_wasm_webgl:6198190,bloxd_wasm_webgl1:5179240,bloxd_wasm_workers:222024,bloxd_wasm_models:479401,bloxd_wasm_client:3841247";
-         for (const gx of px?.split(",") ?? []) {
-           const [px = "", Zx] = gx.split(":"), Px = Number(Zx);
-           Number.isInteger(Px) && Px > 0 && xx.set(px, Px)
-         }
-         return xx
-       }(), Jx.get(xx)
-     }
-     async function Kx(xx, px) {
-       let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const Zx = Qx(xx.name);
-       if (void 0 === Zx) return Wx(await tx(xx, px, gx), "cold-wasm");
-       const Ux = Bx ? new qx : null;
- ... (1 more removed lines; see GitHub link above)
+     function jP() {
+       return dP.Ibp3() >>> 0
+     }
+ 
+     function vP() {
+       let PP, JP;
```

#### 18. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L307-L355` → after: `L206-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L206-L207) · [Before (L307-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L307-L355)

```diff
-         if ((0, kx.e)(xx.url()) && await async function(xx) {
-             const px = new AbortController;
-             let gx;
-             const Zx = (0, Px.g)((xx => {
-               gx = setTimeout((() => {
-                 px.abort(), xx(null)
-               }), Dx)
-             }));
-             try {
-               const gx = fetch(xx.href, {
-                   cache: "only-if-cached",
-                   mode: "same-origin",
-                   signal: px.signal
-                 }),
-                 Ux = await (0, Px.s)([gx, Zx]);
-               return !!Ux?.ok && ((0, fx._)(Ux.body.cancel()), !0)
- ... (33 more removed lines; see GitHub link above)
+         const RP = dP.Gnj2();
+         return PP = RP[0], JP = RP[1], TP(RP[0], RP[1])
```

#### 19. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L357` → after: `L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L209) · [Before (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L357)

```diff
-         Ux?.stop()
+         dP.L9PO(PP, JP, 1)
```

#### 20. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L365-L366` → after: `L246-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L246-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L246-L303) · [Before (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L365-L366)

```diff
-         module: xx,
-         path: px
+         Qzoj: {
+           __proto__: null,
+           lQfq: function(PP, JP) {
+             return LP(Error(TP(PP, JP)))
+           },
+           GbQL: function(PP) {
+             return null === WP(PP)
+           },
+           V7Vq: function(PP) {
+             return "string" === typeof WP(PP)
+           },
+           J0Ue: function(PP, JP) {
+             const RP = WP(JP),
+               AP = "string" === typeof RP ? RP : void 0;
+             var fP, sP = void 0 === (fP = AP) || null === fP ? 0 : function(PP, JP, RP) {
+                 if (void 0 === RP) {
+ ... (42 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L370-L377` → after: `L312-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L312-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L312-L315) · [Before (L370-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L370-L377)

```diff
-     function tx(xx, px, gx) {
-       return void 0 === Qx(xx.name) ? (0, fx.L)(xx.url(), px, gx) : (0, fx.L)(xx.url(), px, {
-         ...gx,
-         hideThen: !0,
-         onDownloaded: () => {
-           (0, kx.j)(xx.url()), gx.onDownloaded?.()
-         }
-       })
+     function LP(PP) {
+       OP === mP.length && mP.push(mP.length + 1);
+       const JP = OP;
+       return OP = mP[JP], mP[JP] = PP, JP
```

#### 22. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L379-L387` → after: `L317-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L317-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L317-L327) · [Before (L379-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L379-L387)

```diff
-     async function Ox(xx, px, gx, Zx) {
-       if (!Bx || !Yx()) return null;
-       const Px = xx.url(),
-         Ux = `${Px.href}${yx}`;
-       try {
-         return await (0, fx.kb)(Ux, ((xx, Px, bx) => ex(Ux, px, xx, Px, bx, gx, Zx)))
-       } catch (bx) {
-         return console.warn(`${(0,Fx.f)(bx)}: loading ${Px.href} instead`), null
-       }
+ 
+     function HP(PP, JP) {
+       PP >>>= 0;
+       const RP = DP(),
+         AP = [];
+       for (let fP = PP; fP < PP + 4 * JP; fP += 4) AP.push(oP(RP.getUint32(fP, !0)));
+       return AP
+     }
+ 
+     function ZP(PP, JP) {
+       return PP >>>= 0, iP().subarray(PP / 1, PP / 1 + JP)
```

#### 23. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L395-L398` → after: `L331-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L331-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L331-L332) · [Before (L395-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L395-L398)

```diff
-     function ix(xx) {
-       const px = px => xx.filter((xx => Gx.get(xx)?.state === px)).length,
-         gx = px("compiled");
-       return gx > 0 && gx === xx.length ? "compiled" : gx + px("compiling") > 0 ? "compiling" : "none"
+     function DP() {
+       return null !== nP && nP.buffer === dP.memory.buffer || (nP = new DataView(dP.memory.buffer)), nP
```

#### 24. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L402` → after: `L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L349) · [Before (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L402)

```diff
-       return ux ?? ix([...Gx.keys()])
+       return null !== YP && 0 !== YP.byteLength || (YP = new Uint8Array(dP.memory.buffer)), YP
```

#### 25. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L405-L406` → after: `L352-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L352-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L352-L368) · [Before (L405-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L405-L406)

```diff
-     function mx(xx, px, gx) {
-       return null === Vx ? Vx = Rx(xx, px, gx?.memoryMaximumBytes) : xx !== Vx.build ? console.warn(`Bloxd wasm: ${xx.name} was asked for after ${Vx.build.name} started loading, which this thread keeps`) : px.name !== Vx.workers.name && console.warn(`Bloxd wasm: ${px.name} was as … [truncated]
+     function WP(PP) {
+       return mP[PP]
+     }
+     let mP = new Array(1024).fill(void 0);
+     mP.push(void 0, null, !0, !1);
+     let OP = mP.length;
+ 
+     function rP(PP, JP) {
+       const RP = JP(4 * PP.length, 4) >>> 0;
+       return (null !== aP && 0 !== aP.byteLength || (aP = new Uint32Array(dP.memory.buffer)), aP).set(PP, RP / 4), KP = PP.length, RP
+     }
+ 
+     function XP(PP, JP) {
+       const RP = JP(4 * PP.length, 4) >>> 0,
+         AP = DP();
+       for (let fP = 0; fP < PP.length; fP++) AP.setUint32(RP + 4 * fP, LP(PP[fP]), !0);
+ ... (1 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L410-L412` → after: `L372-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L372-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L372-L375) · [Before (L410-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L410-L412)

```diff
-       return null === Vx ? (0, Px.g)((xx => {
-         xx(!1)
-       })) : ((0, Zx.$)() && (Vx = Rx(Vx.build, Vx.workers, xx ?? Vx.memoryMaximumBytes)), Vx.loaded)
+       const JP = WP(PP);
+       return function(PP) {
+         PP < 1028 || (mP[PP] = OP, OP = PP)
+       }(PP), JP
```

#### 27. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L416-L456` → after: `L395-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L395-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L395-L432) · [Before (L416-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L416-L456)

```diff
-       if (null !== Vx) return (0, Px.d)([]);
-       const gx = xx.filter((xx => !Gx.has(xx.name))).map((xx => {
-         const gx = new AbortController,
-           Zx = () => {
-             bx.downloaded = !1, null !== Vx && gx.abort()
-           },
-           bx = {
-             compiled: tx(xx, (0, Ux.b)(xx.name, "ahead"), {
-               priority: px,
-               Fx: gx.signal,
-               onDownloaded: () => {
-                 bx.downloaded = !0
-               },
-               onRefetch: Zx,
-               retries: {
-                 onRetry: Zx
- ... (25 more removed lines; see GitHub link above)
+       return eP = PP, dP = PP.exports, qP = JP, nP = null, hP = null, aP = null, YP = null, dP.QOjV(), dP
+     }
+ 
+     function QP(PP) {
+       if (void 0 !== dP) return dP;
+       void 0 !== PP && (Object.getPrototypeOf(PP) === Object.prototype ? ({
+         module: PP
+       } = PP) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
+       const JP = pP();
+       PP instanceof WebAssembly.Module || (PP = new WebAssembly.Module(PP));
+       return BP(new WebAssembly.Instance(PP, JP), PP)
+     }
+     async function CP(PP) {
+       if (void 0 !== dP) return dP;
+       void 0 !== PP && (Object.getPrototypeOf(PP) === Object.prototype ? ({
+         module_or_path: PP
+ ... (22 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L458-L464` → after: `L434-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L434-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L434-L441) · [Before (L458-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L458-L464)

```diff
-           of Gx.values()) xx.abort();
-         Gx.clear(), await (0, Px.d)([gx, Zx]);
-         const Ux = await gx,
-           Fx = await Zx;
-         return (0, bx.E)(), {
-           module: Ux,
-           workerModule: Fx
+           const AP = await PP.arrayBuffer();
+           return await WebAssembly.instantiate(AP, JP)
+         } {
+           const RP = await WebAssembly.instantiate(PP, JP);
+           return RP instanceof WebAssembly.Instance ? {
+             instance: RP,
+             module: PP
+           } : RP
```

#### 29. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L466-L471` → after: `L443-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L443-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L443-L453) · [Before (L466-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L466-L471)

```diff
-       }), xx, gx);
-       return {
-         build: xx,
-         workers: px,
-         memoryMaximumBytes: gx,
-         loaded: Ux
+       }(await PP, JP);
+       return BP(RP, AP)
+     }
+     var MP = RP(3042),
+       UP = RP(8724);
+     class tP extends Error {
+       stage;
+       constructor(PP, JP) {
+         super((0, MP.D)(PP, JP), {
+           cause: JP
+         }), this.name = "BloxdShaderPackWasmLoadError", this.stage = PP
```

#### 30. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L476` → after: `L482-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L482-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L482-L488) · [Before (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L476)

```diff
-       return Sx.get(xx)
+       let [JP, RP, AP, fP] = PP;
+       const sP = {
+         file: JP,
+         line: RP,
+         message: AP
+       };
+       return fP && (sP.variants = fP.map(uP.j)), sP
```

#### 31. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L480-L503` → after: `L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L492) · [Before (L480-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L480-L503)

```diff
-       const px = performance.now(),
-         gx = Gx.get(xx.name);
-       Gx.delete(xx.name);
-       const Zx = !0 === gx?.downloaded ? gx : void 0;
-       return void 0 !== gx && void 0 === Zx && gx.cancel.abort(), (0, Px.g)(((gx, Ux) => {
-         const bx = (Zx, Px) => {
-             Sx.set(xx.name, {
-               path: Px,
-               ms: performance.now() - px
-             }), gx(Zx)
-           },
-           Fx = () => {
-             (0, Px.t)(gp(xx, "load"), (xx => {
-               let {
-                 module: px,
-                 path: gx
- ... (8 more removed lines; see GitHub link above)
+       return JSON.parse(PP).map(PJ)
```

#### 32. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L505-L510` → after: `L494-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L494-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L494-L496) · [Before (L505-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L505-L510)

```diff
-     async function pp(xx, px) {
-       const {
-         module: gx
-       } = await gp(xx, "optional", {
-         retries: px
-       });
+ 
+     function RJ(PP, JP) {
+       if (!Number.isInteger(PP) || PP < 0 || PP > 4294967295) throw new Error(`${JP} ${PP} is not a whole number from 0 to 4294967295`);
```

#### 33. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L513-L515` → after: `L499-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L499-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L499-L606) · [Before (L513-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L513-L515)

```diff
-     async function gp(xx, px) {
-       let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       return await Kx(xx, (0, Ux.b)(xx.name, px), gx)
+ 
+     function AJ(PP) {
+       return [PP.named.map((PP => PP.name)), Uint32Array.from(PP.named, (PP => RJ(PP.id, "Texture ID")))]
+     }
+     const fJ = new WeakMap;
+     const sJ = new WeakMap,
+       SJ = new WeakSet;
+ 
+     function GJ(PP, JP) {
+       if (SJ.has(PP)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
+       try {
+         return JP()
+       } catch (RP) {
+         throw RP instanceof WebAssembly.RuntimeError && SJ.add(PP), RP
+       }
+     }
+ ... (92 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L518` → after: `L609-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L609-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L609-L612) · [Before (L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L518)

```diff
-   8700: (xx, px, gx) => {
+   8728: (PP, JP, RP) => {
+     PP.exports = RP.p + "static/media/bloxd_wasm_shader_pack_bg.5b28b0e1ced4389ffc73.wasm"
+   },
+   8724: (PP, JP, RP) => {
```

#### 35. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L520` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L614) · [Before (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L520)

```diff
-       b: () => bx
+       e: () => SP
```

#### 36. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L522-L524` → after: `L616-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L616-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L616-L618) · [Before (L522-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L522-L524)

```diff
-     var Zx = gx(3032),
-       Px = gx(6668),
-       Ux = gx(6661);
+     var AP = RP(3042),
+       fP = RP(6697),
+       sP = RP(6693);
```

#### 37. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L531` → after: `L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L625) · [Before (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L531)

```diff
-           (0, Ux.C)(xx, px)
+           (0, sP.B)(PP, JP)
```

#### 38. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L534` → after: `L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L628) · [Before (L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L534)

```diff
-           (0, Ux.C)(xx, "reload")
+           (0, sP.B)(PP, "reload")
```

#### 39. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L537` → after: `L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L631) · [Before (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L537)

```diff
-       throw new Zx.j(`${xx} has no release digest, so this build refuses it`)
+       throw new AP.h(`${PP} has no release digest, so this build refuses it`)
```

#### 40. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L540` → after: `L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L634) · [Before (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L540)

```diff
-   39228: (xx, px, gx) => {
+   8736: (PP, JP, RP) => {
```

#### 41. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L543-L545` → after: `L637-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L637-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L637-L639) · [Before (L543-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L543-L545)

```diff
-       d: () => sx,
-       e: () => zx,
-       h: () => fx
+       f: () => WP,
+       h: () => hP,
+       j: () => TP
```

#### 42. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L547-L551` → after: `L641-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L641-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L641-L658) · [Before (L547-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L547-L551)

```diff
-     var Zx = gx(3034),
-       Px = gx(3032),
-       Ux = gx(39232);
-     const bx = new Map;
-     let Fx = null;
+     var AP = RP(8741);
+     const fP = 8,
+       sP = 3,
+       SP = 1,
+       GP = 2,
+       lP = 4,
+       wP = 8,
+       IP = 16,
+       gP = 32,
+       jP = 64,
+       vP = 128,
+       yP = 256,
+       zP = 512,
+       pP = 1024,
+       xP = 2048,
+       LP = 16384,
+ ... (2 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L554-L558` → after: `L661-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L661-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L661-L664) · [Before (L554-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L554-L558)

```diff
-       const px = xx.url();
-       bx.set(px.href, {
-         url: px,
-         replace: !0 === bx.get(px.href)?.replace
-       })
+       if (!PP) return 0;
+       const JP = ZP.indexOf(PP);
+       if (JP <= 0) throw new Error(`"${PP}" is not a shader pack hook function`);
+       return JP
```

#### 44. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L562-L566` → after: `L668-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L668-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L668-L671) · [Before (L562-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L562-L566)

```diff
-       const px = xx.url();
-       (0, Ux.i)(px), bx.set(px.href, {
-         url: px,
-         replace: !0
-       })
+       if (0 === PP) return null;
+       const JP = ZP[PP];
+       if (void 0 === JP) throw new Error(`${PP} is not a shader pack hook function id`);
+       return JP
```

#### 45. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L569-L575` → after: `L674-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L674-L675) · [Before (L569-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L569-L575)

```diff
-     function kx() {
-       let xx = 0;
-       for (const {
-           url: px,
-           replace: gx
-         }
-         of bx.values())(0, Ux.h)(px, gx) && xx++;
+     function TP(PP) {
+       const JP = AP.c.length;
```

#### 46. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L577-L578` → after: `L677-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L677-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L677-L678) · [Before (L577-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L577-L578)

```diff
-         due: bx.size - xx,
-         filledBefore: xx
+         strict: PP >= JP,
+         program: AP.c[PP % JP]
```

#### 47. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L582-L608` → after: `L682-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L682-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L682-L683) · [Before (L582-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L582-L608)

```diff
-     function sx() {
-       return Fx ??= async function() {
-         const xx = {
-           downloaded: 0,
-           failed: 0
-         };
-         for (const [gx, {
-             url: Fx,
-             replace: fx
-           }] of [...bx])
-           if ((0, Ux.h)(Fx, fx)) bx.delete(gx);
-           else {
-             try {
-               await (0, Px.M)(Fx, {
-                 priority: "low",
-                 cache: fx ? "reload" : "default",
- ... (11 more removed lines; see GitHub link above)
+     function hP(PP) {
+       return Number(PP.strict) * AP.c.length + AP.c.indexOf(PP.program)
```

#### 48. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L624` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L687) · [Before (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L624)

```diff
-       return xx.pathname.slice(xx.pathname.lastIndexOf("/") + 1)
+       return "" === PP ? [] : PP.split(" ")
```

#### 49. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L628-L634` → after: `L691-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L691-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L691-L694) · [Before (L628-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L628-L634)

```diff
-       try {
-         if ("undefined" === typeof localStorage) return null;
-         const px = JSON.parse(localStorage.getItem(xx) ?? "[]");
-         return Array.isArray(px) ? px.filter((xx => "string" === typeof xx)) : []
-       } catch (px) {
-         return console.warn(`Bloxd wasm: the record ${xx} could not be read: taking it as empty`, px), null
-       }
+       if (null === PP) return 0;
+       if (PP === AP.l) return yP;
+       if (PP === AP.i) return zP;
+       throw new Error(`"${PP}" is not what bloxdSky calls`)
```

#### 50. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L637-L641` → after: `L697-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L697-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L697-L707) · [Before (L637-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L637-L641)

```diff
-     function fx(xx, px, gx) {
-       try {
-         localStorage.setItem(xx, JSON.stringify(px.slice(-Ux)))
-       } catch (Zx) {
-         console.warn(`Bloxd wasm: ${gx}`, Zx)
+     function iP(PP) {
+       const JP = {
+         variantFlags: new Uint16Array(fP),
+         hooks: new Uint8Array(fP * sP),
+         moduleCodes: Array(fP).fill(""),
+         reads: Array(2 * fP).fill("")
+       };
+       for (const RP of PP) {
+         const PP = hP(RP.key),
+           AP = (PP, JP) => null === RP.hooks.surface || RP.reads.fragment.includes(PP) ? 0 : JP;
+         JP.variantFlags[PP] = (RP.sceneDepth ? SP : 0) | (RP.movesVertices ? GP : 0) | (RP.sunShadow ? lP : 0) | (RP.airShadow ? wP : 0) | (RP.discards ? IP : 0) | AP("localPosition", gP) | AP("enchantSpeed", jP) | AP("enchantTier", vP) | YP(RP.sky) | (RP.noise ? pP : 0) | (RP.st … [truncated]
```

#### 51. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L643-L651` → after: `L709-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L709-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L709-L714) · [Before (L643-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L643-L651)

```diff
-     }
- 
-     function zx(xx, px) {
-       return xx.filter((xx => xx !== px))
-     }
- 
-     function kx(xx, px, gx) {
-       const Zx = Fx(xx);
-       null !== Zx && fx(xx, [...zx(Zx, px), px], gx)
+       if (PP.some((PP => void 0 !== PP.retryModuleCode))) {
+         const RP = Array(fP).fill("");
+         for (const JP of PP) RP[hP(JP.key)] = JP.retryModuleCode ?? "";
+         JP.moduleCodes.push(...RP)
+       }
+       return JP
```

#### 52. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L655-L657` → after: `L718-L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L718-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L718-L753) · [Before (L655-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L655-L657)

```diff
-       return function(xx, px) {
-         return Fx(xx)?.includes(bx(px)) ?? !1
-       }(Zx, xx)
+       const {
+         hooks: JP,
+         moduleCodes: RP,
+         reads: gP
+       } = PP;
+       return Array.from(PP.variantFlags, ((PP, jP) => {
+         const vP = jP * sP,
+           ZP = RP[fP + jP];
+         return {
+           key: TP(jP),
+           hooks: {
+             vertex: DP(JP[vP]),
+             surface: DP(JP[vP + 1]),
+             light: DP(JP[vP + 2])
+           },
+           moduleCode: RP[jP],
+ ... (20 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L660-L661` → after: `L772-L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L772-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L772-L779) · [Before (L660-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L660-L661)

```diff
-     function ax(xx) {
-       kx(Zx, bx(xx), `${bx(xx)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
+     function GP() {
+       const PP = [];
+       for (const JP of [!1, !0])
+         for (const RP of AP) PP.push({
+           strict: JP,
+           program: RP
+         });
+       return PP
```

#### 54. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L665-L671` → after: `L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L783) · [Before (L665-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L665-L671)

```diff
-       const px = Fx(Zx),
-         gx = bx(xx);
-       !0 === px?.includes(gx) && fx(Zx, zx(px, gx), `${gx} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
-     }
- 
-     function Nx(xx, px) {
-       return px ? `${bx(xx)}#replace` : bx(xx)
+       return `${PP.strict?"strict":"allow"}.${PP.program}`
```

#### 55. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L674-L675` → after: `L786-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L786-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L786-L787) · [Before (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L674-L675)

```diff
-     function lx(xx, px) {
-       return Fx(Px)?.includes(Nx(xx, px)) ?? !1
+     function wP(PP) {
+       return !PP.hooks.vertex && !PP.hooks.surface && !PP.hooks.light
```

#### 56. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L679` → after: `L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/164.js#L791) · [Before (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/164.js#L679)

```diff
-       kx(Px, Nx(xx, px), `${bx(xx)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), ax(xx)
+       return "off" !== JP && (null === PP || PP.some((PP => PP.key.strict === ("strict" === JP) && !wP(PP))))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/165.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/165.js` (75 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c)

#### 1. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4-L3284` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L4) · [Before (L4-L3284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4-L3284)

```diff
-   36745: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => Fx,
-       d: () => bx
-     });
-     var Zx = gx(959),
-       Px = gx(819),
-       Ux = gx(36750);
- 
-     function bx() {
-       var xx, px, gx;
-       return null !== (xx = (0, Zx.s)(null !== (px = null === (gx = (0, Px.q)()) || void 0 === gx ? void 0 : gx.renderer) && void 0 !== px ? px : null, (0, Px.m)())) && void 0 !== xx ? xx : "unknown"
-     }
- 
-     function Fx(xx, px, gx, Zx, Px) {
-       const bx = null === px ? "untimed" : `${Math.round(px)} ms`;
- ... (3265 more removed lines; see GitHub link above)
+   39445: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L3369-L3370` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L8-L9) · [Before (L3369-L3370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L3369-L3370)

```diff
-       g: () => Cx,
-       k: () => Tx,
+       f: () => tP,
+       j: () => PJ,
```

#### 3. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L3372-L3663` → after: `L11-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L11-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L11-L29) · [Before (L3372-L3663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L3372-L3663)

```diff
-       m: () => dx,
-       o: () => vx,
-       s: () => ex,
-       t: () => Qx,
-       v: () => Jx,
-       x: () => Kx
-     });
-     var Zx = gx(6830),
-       Px = gx(39513),
-       Ux = gx(36750);
-     const bx = 1,
-       Fx = 18,
-       fx = 19,
-       zx = 20,
-       kx = 21,
-       sx = 22,
- ... (276 more removed lines; see GitHub link above)
+       m: () => VP
+     });
+     var AP = RP(3038),
+       fP = RP(3053),
+       sP = RP(39427),
+       SP = RP(8724),
+       GP = RP(6693),
+       lP = RP(3049),
+       wP = RP(3042),
+       IP = RP(39448),
+       gP = RP(39451);
+     const jP = Reflect.apply,
+       vP = "undefined" === typeof Worker ? void 0 : Worker,
+       yP = vP?.prototype.postMessage,
+       zP = vP?.prototype.terminate,
+       pP = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L3665-L3674` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L31) · [Before (L3665-L3674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L3665-L3674)

```diff
-           var px, gx, Px;
-           const bx = document.createElement("canvas"),
-             Fx = {
-               powerPreference: Ux.e
-             };
-           if (xx = null !== (px = bx.getContext("webgl2", Fx)) && void 0 !== px ? px : bx.getContext("webgl", Fx), !xx) return null;
-           const fx = xx.getExtension("WEBGL_debug_renderer_info");
-           if (!fx) return "unknown";
-           const zx = String(null !== (gx = xx.getParameter(fx.UNMASKED_RENDERER_WEBGL)) && void 0 !== gx ? gx : "");
-           return "" === zx ? "unknown" : (0, Zx.o)(String(null !== (Px = xx.getParameter(fx.UNMASKED_VENDOR_WEBGL)) && void 0 !== Px ? Px : ""), zx)
+           return (0, GP.m)(vP, "Worker", !0) && (0, GP.m)(yP, "postMessage") && (0, GP.m)(zP, "terminate") && (0, GP.m)(LP, "buffer") && void 0 !== pP && void 0 !== xP
```

#### 5. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L3676-L3681` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L33) · [Before (L3676-L3681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L3676-L3681)

```diff
-           return null
-         } finally {
-           try {
-             var bx, Fx;
-             null === (bx = xx) || void 0 === bx || null === (Fx = bx.getExtension("WEBGL_lose_context")) || void 0 === Fx || Fx.loseContext()
-           } catch {}
+           return !1
```

#### 6. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L3683-L3722` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L35-L36) · [Before (L3683-L3722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L3683-L3722)

```diff
-       }(), Fx
-     }
- 
-     function zx(xx) {
-       const px = (0, Px.pageOperatingSystem)();
-       return null === px ? null : function(xx, px, gx) {
-         const Px = "software_adapter" === xx.reason ? null : xx.adapter,
-           Ux = null === Px || "" === Px.vendor ? null : (0, Zx.k)(Px.vendor, Px.architecture);
-         return null !== Ux && "other_intel" !== Ux ? Ux : bx.has(px) ? null : gx()
-       }(xx, px, fx)
-     }
-   },
-   39585: (xx, px, gx) => {
-     gx.d(px, {
-       c: () => Ix,
-       d: () => qx
- ... (24 more removed lines; see GitHub link above)
+       }();
+     let ZP = !1;
```

#### 7. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L3724-L3726` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L38-L39) · [Before (L3724-L3726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L3724-L3726)

```diff
-     function vx(xx) {
-       var px;
-       return null !== (px = xx.harnessPolicy) && void 0 !== px ? px : cx
+     function nP() {
+       return HP && !ZP
```

#### 8. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L3729-L3767` → after: `L42-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L42-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L42-L50) · [Before (L3729-L3767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L3729-L3767)

```diff
-       constructor(xx) {
-         this.deps = xx, this.pagePack = void 0, this.loaded = null, this.policy = cx, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this. … [truncated]
-           status: "none"
-         }))).then((async xx => (this.loaded = xx, "active" === xx.status && (this.handOverToPreviews(xx.pack, vx(xx)), this.policy = await this.homePolicy(xx), this.handOver()), xx)))
-       }
-       async join(xx) {
-         this.leave();
-         const px = this.game,
-           [gx, Px] = await Promise.all([this.pagePack, this.policyOf(xx)]);
-         if (px !== this.game || "none" === gx.status) return null;
-         const Ux = "active" === gx.status ? gx.pack.variants : gx.variants,
-           bx = (0, Zx.r)(Ux, Px);
-         if (bx && "active" === gx.status && null === this.deps.core) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
-         if (bx) {
-           const xx = this.cantRun(gx, Px);
-           if (null !== xx) return xx
- ... (23 more removed lines; see GitHub link above)
+       worker = null;
+       failed = !1;
+       constructor() {
+         if (nP()) try {
+           this.worker = hP(), jP(pP, this.worker, ["error", () => {
+             this.failed = !0
+           }])
+         } catch {
+           this.stop()
```

#### 9. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L3789-L3795` → after: `L53-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L53-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L53-L56) · [Before (L3789-L3795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L3789-L3795)

```diff
-       playable() {
-         if (this.joined && !this.playing)
-           if (this.playing = !0, this.failedWhileJoining) this.fail(lx);
-           else {
-             null !== this.couldntRun ? this.notify(Ux.b, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
-             for (const [xx, px] of this.fallbackPolicies) px.has(this.policy) && this.notifyFallback(xx)
-           }
+       take() {
+         const PP = this.worker;
+         if (this.worker = null, null !== PP && this.failed) throw jP(zP, PP, []), new Error("it did not run");
+         return PP
```

#### 10. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L3797-L3798` → after: `L58-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L58-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L58-L60) · [Before (L3797-L3798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L3797-L3798)

```diff
-       leave() {
-         this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
+       stop() {
+         const PP = this.worker;
+         this.worker = null, null !== PP && jP(zP, PP, [])
```

#### 11. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L3800-L3822` → after: `L62-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L62-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L62-L71) · [Before (L3800-L3822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L3800-L3822)

```diff
-       coreErrors(xx) {
-         for (const {
-             code: px,
-             detail: gx
-           }
-           of xx) {
-           if (px !== bx.p.RenderShaderPackNotRun) continue;
-           const xx = 255 & gx;
-           switch (xx) {
-             case sx:
-               this.refused = !0, this.failed();
-               break;
-             case ax:
-               this.failedPolicies.add(this.policy), this.failed();
-               break;
-             case wx:
- ... (7 more removed lines; see GitHub link above)
+     }
+     class TP {
+       decoded;
+       worker;
+       reject;
+       constructor(PP, JP, RP, AP, sP) {
+         try {
+           this.worker = sP?.take() ?? hP()
+         } catch (GP) {
+           throw ZP = !0, new Error(`The zstd decoder's worker did not start: ${(0,lP.h)(GP)}`)
```

#### 12. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L3825-L3837` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L100-L101) · [Before (L3825-L3837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L3825-L3837)

```diff
-       failed() {
-         this.joined && !this.offInThisGame && (this.playing ? this.fail(lx) : this.failedWhileJoining = !0)
-       }
-       fail(xx) {
-         const px = this.replayGame !== this.game;
-         this.leave(), this.deps.failInGame(xx, px)
-       }
-       notifyFallback(xx) {
-         this.notified.has(xx) || (this.notified.add(xx), this.notify(Ux.i[xx].notice))
-       }
-       notify(xx, px) {
-         const gx = this.game;
-         this.deps.notify(xx, (() => gx === this.game && this.joined), px)
+       push(PP) {
+         jP(yP, this.worker, [PP, [jP(LP, PP, [])]])
```

#### 13. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L3839-L3847` → after: `L103-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L103-L104) · [Before (L3839-L3847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L3839-L3847)

```diff
-       handOver() {
-         var xx;
-         const {
-           core: px
-         } = this.deps;
-         null !== px && "active" === (null === (xx = this.loaded) || void 0 === xx ? void 0 : xx.status) && (kx(px, {
-           ...this.loaded.pack,
-           policy: this.policy
-         }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
+       end() {
+         jP(yP, this.worker, [null])
```

#### 14. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L3849-L3856` → after: `L106-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L106-L107) · [Before (L3849-L3856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L3849-L3856)

```diff
-       handOverToPreviews(xx, px) {
-         const {
-           previews: gx
-         } = this.deps;
-         null !== gx && kx(gx, {
-           ...xx,
-           policy: px
-         })
+       markWorkerFailed() {
+         ZP = !0
```

#### 15. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L3858-L3860` → after: `L109-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L109-L110) · [Before (L3858-L3860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L3858-L3860)

```diff
-       homePolicy(xx) {
-         const px = this.deps.likelyGame();
-         return null !== xx.harnessPolicy || null === px ? Promise.resolve(vx(xx)) : this.policyOf(px)
+       fail(PP) {
+         this.reject(PP), this.terminate()
```

#### 16. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L3862-L3863` → after: `L112-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L112-L113) · [Before (L3862-L3863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L3862-L3863)

```diff
-       policyOf(xx) {
-         return this.deps.policyOf(xx).catch((xx => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", xx), cx)))
+       terminate() {
+         jP(zP, this.worker, [])
```

#### 17. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L3868-L3908` → after: `L117-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L117-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L117-L121) · [Before (L3868-L3908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L3868-L3908)

```diff
-     function qx(xx, px, Zx, bx) {
-       return Promise.resolve().then((() => gx(4909))).then((px => {
-         let {
-           noteShaderPackPresetRenderer: gx
-         } = px;
-         gx((() => Promise.resolve(null !== xx)))
-       })).catch((xx => {
-         bx("the shader pack preset test could not load", xx)
-       })), Px.m.subscribe(Yx, (xx => {
-         let {
-           translationKey: px,
-           stillCurrent: gx,
-           reasonKey: Zx
-         } = xx;
-         gx() && Px.m.Ak("chat", (0, Ux.l)(px, Zx))
-       })), new dx({
- ... (25 more removed lines; see GitHub link above)
+     function hP() {
+       if (globalThis.Worker !== vP) throw new Error("Worker is not the one the page loaded with");
+       return new Worker(new URL(RP.p + RP.u(89), RP.b), {
+         name: "wasmZstdDecoder",
+         type: "module"
```

#### 18. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L3911-L3981` → after: `L124-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L124-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L124-L145) · [Before (L3911-L3981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L3911-L3981)

```diff
-     async function hx() {
-       const [{
-         shaderPackPage: xx,
-         harnessShaderPackMode: px
-       }, {
-         shaderPackTextures: Zx
-       }] = await Promise.all([Promise.resolve().then((() => gx(4873))), Promise.resolve().then((() => gx(4916)))]), Px = await xx.load();
-       return "active" !== Px.status ? Px : {
-         status: "active",
-         pack: {
-           variants: Px.pack.variants,
-           layers: Zx().layers,
-           keepCircleShadows: Px.pack.keepCircleShadows
-         },
-         harnessPolicy: px()
-       }
- ... (55 more removed lines; see GitHub link above)
+     const aP = Reflect.apply,
+       YP = ArrayBuffer,
+       iP = "undefined" === typeof Response ? void 0 : Response,
+       WP = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
+       mP = function() {
+         let PP;
+         void 0 !== WP && new WP({
+           __proto__: null,
+           start(JP) {
+             const {
+               enqueue: RP,
+               close: AP,
+               error: fP
+             } = Object.getPrototypeOf(JP);
+             PP = {
+               enqueue: RP,
+ ... (6 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L3983-L4039` → after: `L147-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L147-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L147-L161) · [Before (L3983-L4039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L3983-L4039)

```diff
-         if (!gx.ok) throw new Fx(xx, gx.status);
-         Zx = await gx.blob()
-       } finally {
-         clearTimeout(gx)
-       }
-       const Px = await createImageBitmap(Zx, {
-         premultiplyAlpha: "none",
-         colorSpaceConversion: "none"
-       });
-       try {
-         return ax(Px)
-       } finally {
-         Px.close()
-       }
-     }
-     const sx = 8192;
- ... (41 more removed lines; see GitHub link above)
+         return PP
+       }(),
+       OP = function() {
+         try {
+           return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== mP && (0, GP.m)(iP, "Response", !0) && (0, GP.m)(WP, "ReadableStream", !0) && (0, GP.m)(mP.enqueue, "enqueue") && (0, GP.m)(mP.close, "close") && (0, GP.m)(mP.e … [truncated]
+         } catch {
+           return !1
+         }
+       }();
+     async function rP(PP, JP, RP, AP, sP, SP, GP) {
+       const IP = new YP(JP),
+         {
+           controller: gP,
+           compiled: jP
+         } = function(PP) {
```

#### 20. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4041-L4042` → after: `L163-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L163-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L163-L178) · [Before (L4041-L4042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4041-L4042)

```diff
-             const px = await kx;
-             if (px.pixels.byteLength !== px.width * px.height * 4) throw new Error(`decoded ${px.pixels.byteLength} bytes for ${px.width}x${px.height} texels`);
+             let PP;
+             const JP = new WP({
+                 __proto__: null,
+                 start(JP) {
+                   PP = JP
+                 }
+               }, {
+                 __proto__: null
+               }),
+               RP = new iP(JP, {
+                 __proto__: null,
+                 headers: {
+                   __proto__: null,
+                   "Content-Type": "application/wasm"
+                 }
+               });
```

#### 21. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4044-L4045` → after: `L180-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L180-L181) · [Before (L4044-L4045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4044-L4045)

```diff
-               name: xx,
-               texture: px
+               controller: PP,
+               compiled: (0, wP.P)((0, wP.B)((0, wP.$)(RP)))
```
