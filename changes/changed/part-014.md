# Changed — Bundle Modifications Report (Part 014 / 079)

- **Updated at**: `2026-12-03T00:40 JST`
- **Part**: `14 / 79` (**303** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 013](part-013.md) · [Part 015 →](part-015.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/241.js` (31brog.767ccb17 → rnibpp.06cc369f · continued)

- **File**: `bundles/bloxd.io/chunks/js/241.js` (97 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5)

#### 90. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L1402-L1403` → after: `L6903-L7121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R6903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L6903-L7121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L6903-L7121) · [Before (L1402-L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L1402-L1403)

```diff
-     function Sr() {
-       return (0, sr.g)().physics[kr][1]
+     function nV(UU) {
+       let {
+         controller: oU
+       } = UU;
+       (0, KU.l)(dD, null), (0, KU.l)(NR, null);
+       const {
+         isTouchScreen: yU
+       } = (0, OU.q)(["isTouchScreen"]), {
+         t: qU
+       } = (0, GU.J)(), RU = oU.getTarget(), DU = oU.getShownHome();
+       return null === RU && null === DU ? null : (0, eU.jsxs)("div", {
+         className: "GreenvilleMarketWaypoints",
+         children: [null !== RU && (0, eU.jsx)(UR, {
+           bind: oU.markers.bindMarker(uD),
+           house: !0,
+           label: qU(RU.labelKey),
+ ... (203 more added lines; see GitHub link above)
```

#### 91. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L1406` → after: `L7124-L7127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R7124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L7124-L7127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L7124-L7127) · [Before (L1406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L1406)

```diff
-   38562: (rr, Lr, tr) => {
+   42564: (UU, oU, yU) => {
+     function qU(UU) {
+       return document.querySelector(`.HotBar [data-inven-idx="${UU}"]`)
+     }
```

#### 92. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L1410-L1429` → after: `L7137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R7137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L7137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L7137) · [Before (L1410-L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L1410-L1429)

```diff
-     var pr = tr(38565),
-       sr = tr(192),
-       Kr = tr(6136),
-       Cr = tr(38573),
-       br = tr(38575),
-       kr = tr(38640),
-       Sr = tr(38581),
-       Rr = tr(397),
-       Nr = tr.n(Rr),
-       yr = tr(2600),
-       qr = tr(38635),
-       Br = tr(33),
-       ar = tr(26),
-       er = tr(38589),
-       Zr = tr(38596),
-       vr = tr(38603),
- ... (4 more removed lines; see GitHub link above)
+     var qU = yU(11120);
```

#### 93. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L1431-L1442` → after: `L7139-L7143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R7139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L7139-L7143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L7139-L7143) · [Before (L1431-L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L1431-L1442)

```diff
-       stop: () => cr,
-       fade: () => cr,
-       rate: () => cr,
-       stopsAtOnce: () => !1,
-       isAlive: () => !1,
-       getDurationMs: () => 0,
-       getVolume: () => 0,
-       getRelativeVolume: () => 0,
-       setRelativeVolume: () => cr,
-       setPannerAttr: () => cr,
-       setPosition: () => cr
-     };
+         Water: [63, 118, 228],
+         Lava: [232, 110, 30]
+       },
+       DU = [150, 150, 150],
+       VU = -2147483648;
```

#### 94. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L1445-L1515` → after: `L7146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R7146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L7146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L7146) · [Before (L1445-L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L1445-L1515)

```diff
-         this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new kr.k, this._howl = (0, br.countDecodesAs)(new Kr.Howl({
-           src: [...(0, pr.x)(rr).src],
-           pool: 15
-         }), "sound"), this._howl.once("loaderror", (() => {
-           this._loadFailed = !0
-         }))
-       }
-       play() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const Lr = this._howl.play(Cr.c);
-         rr && this._howl.loop(!0, Lr);
-         let tr = 1;
-         this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), Lr);
-         const pr = {
-           stop: () => {
-             var rr;
- ... (55 more removed lines; see GitHub link above)
+         this.averages = UU, this.byId = new Map
```

#### 95. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L1517-L1518` → after: `L7148-L7156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R7148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L7148-L7156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L7148-L7156) · [Before (L1517-L1518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L1517-L1518)

```diff
-       loaded() {
-         return "loaded" === this._howl.state()
+       get(UU) {
+         var oU, yU, VU, kU, MU;
+         const ZU = this.byId.get(UU);
+         if (void 0 !== ZU) return ZU;
+         const nU = null !== (oU = null === (yU = qU.i[UU]) || void 0 === yU ? void 0 : yU.name) && void 0 !== oU ? oU : "",
+           TU = nU.split("|")[0],
+           hU = null !== (VU = this.averages[nU]) && void 0 !== VU ? VU : this.averages[TU],
+           PU = null !== (kU = null !== (MU = null === hU || void 0 === hU ? void 0 : hU[0]) && void 0 !== MU ? MU : RU[TU]) && void 0 !== kU ? kU : 0 === (null === hU || void 0 === hU ? void 0 : hU.length) ? null : DU;
+         return this.byId.set(UU, PU), PU
```

#### 96. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L1520-L1641` → after: `L7158-L7160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R7158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L7158-L7160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L7158-L7160) · [Before (L1520-L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L1520-L1641)

```diff
-       unloadOnceIdle() {
-         (0, Cr.d)(this._howl, (() => {
-           this._unloaded = !0
-         }))
-       }
-       setGlobalVolume(rr) {
-         this._volumeMultiplier.setMultiplierType("globalVolume", rr), this._howl.volume(rr)
-       }
-       _setPannerAttr(rr) {
-         let {
-           id: Lr,
-           coneInnerAngle: tr = 360,
-           coneOuterAngle: pr = 360,
-           coneOuterGain: sr = 0,
-           distanceModel: Kr = "inverse",
-           maxDistance: Cr = 1e3,
- ... (106 more removed lines; see GitHub link above)
+       getDrawnIds() {
+         const UU = new Uint8Array(65536);
+         for (let oU = 1; oU < 65536; oU++) void 0 !== qU.i[oU] && null !== this.get(oU) && (UU[oU] = 1);
```

#### 97. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L1644-L1654` → after: `L7163-L7169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R7163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L7163-L7169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L7163-L7169) · [Before (L1644-L1654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L1644-L1654)

```diff
-       makeSound(rr, Lr) {
-         (0, wr.e)(Lr);
-         const tr = new lr(Lr);
-         return tr.setGlobalVolume(ar.d.get("soundVolume")), rr[Lr] = tr, tr
-       }
-       freeSoundsAfterGame() {
-         (0, xr.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
-       }
-       freeSounds() {
-         for (const rr of [this.stereoSounds, this.spatialSounds])
-           for (const [Lr, tr] of Object.entries(rr)) !Zr.e.has((0, pr.l)(Lr)) && tr.loaded() && (tr.unloadOnceIdle(), delete rr[Lr])
+       drawPixel(UU, oU, yU, qU, RU, DU) {
+         const kU = function(UU, oU, yU) {
+             const qU = UU - oU + (UU - yU);
+             return Math.max(.65, Math.min(1.2, .97 + .055 * qU))
+           }(qU, RU === VU ? qU : RU, DU === VU ? qU : DU),
+           MU = this.get(yU);
+         UU[oU] = MU[0] * kU, UU[oU + 1] = MU[1] * kU, UU[oU + 2] = MU[2] * kU, UU[oU + 3] = 255
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/242.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/242.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee)

#### 1. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/242.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/242.js#L2)

```diff
- export const ids = [242];
+ export const ids = [242, 270];
```

#### 2. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L4` → after: `L4-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L4-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/242.js#L4-L456) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/242.js#L4)

```diff
-   54603: (rr, Lr, tr) => {
+   38654: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       capturePreviewPicture: () => SU,
+       holdPreviewsLow: () => VU.g,
+       openLiveFigure: () => jU,
+       pageRenderBackend: () => zU.D,
+       rasterNametag: () => EU
+     });
+     var qU = yU(1493),
+       RU = yU(3990),
+       DU = yU(36501),
+       VU = yU(38659),
+       kU = yU(38664),
+       MU = yU(4317),
+       ZU = yU(38666),
+       nU = yU(38671),
+ ... (437 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L6` → after: `L458-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L458-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/242.js#L458-L460) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/242.js#L6)

```diff
-       d: () => Kr
+       c: () => kU,
+       d: () => RU,
+       e: () => TU
```

#### 4. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L8-L110` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/242.js#L462) · [Before (L8-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/242.js#L8-L110)

```diff
-     var pr = tr(72),
-       sr = tr(4122);
- 
-     function Kr(rr, Lr, tr) {
-       const Kr = (0, pr.useRef)(null),
-         {
-           width: Cr,
-           height: br
-         } = (0, sr.c)(rr);
-       (0, pr.useEffect)((() => {
-         const tr = Lr(rr.current);
-         return Kr.current = tr, () => {
-           tr.close(), Kr.current = null
-         }
-       }), [rr, Lr]), (0, pr.useEffect)((() => {
-         Cr <= 0 || br <= 0 || Kr.current.resize(Cr, br)
- ... (87 more removed lines; see GitHub link above)
+     var qU = yU(1913);
```

#### 5. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L116` → after: `L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/242.js#L468) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/242.js#L116)

```diff
-         yaw: br.store.yaw + (null !== (Lr = pr.b[rr].previewYaw) && void 0 !== Lr ? Lr : 0)
+         yaw: kU.store.yaw + (null !== (oU = qU.c[UU].previewYaw) && void 0 !== oU ? oU : 0)
```

#### 6. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L246` → after: `L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/242.js#L598) · [Before (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/242.js#L246)

```diff
-   36010: (rr, Lr, tr) => {
+   36501: (UU, oU, yU) => {
```

#### 7. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L248-L250` → after: `L600-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L600-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/242.js#L600-L602) · [Before (L248-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/242.js#L248-L250)

```diff
-       e: () => pr.e,
-       g: () => pr.g,
-       i: () => pr.k
+       b: () => qU.c,
+       d: () => qU.d,
+       f: () => qU.e
```

#### 8. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L252` → after: `L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/242.js#L604) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/242.js#L252)

```diff
-     var pr = tr(36017);
+     var qU = yU(36505);
```

#### 9. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L265` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/242.js#L617) · [Before (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/242.js#L265)

```diff
-         this.sharesCharacter = !0, this.mobScene = new sr((() => Promise.all([tr.e(89), tr.e(279), tr.e(278), tr.e(303), tr.e(119), tr.e(304), tr.e(93), tr.e(90), tr.e(301), tr.e(91), tr.e(92), tr.e(311), tr.e(305), tr.e(310), tr.e(308), tr.e(300), tr.e(323), tr.e(275), tr.e(291) … [truncated]
+         this.sharesCharacter = !0, this.mobScene = new RU((() => Promise.all([yU.e(90), yU.e(290), yU.e(289), yU.e(315), yU.e(121), yU.e(316), yU.e(94), yU.e(91), yU.e(95), yU.e(313), yU.e(92), yU.e(93), yU.e(323), yU.e(317), yU.e(322), yU.e(320), yU.e(312), yU.e(338), yU.e(286), … [truncated]
```

#### 10. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L280` → after: `L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/242.js#L632) · [Before (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/242.js#L280)

```diff
-     pr.k.setDefaultHost((() => new Kr))
+     qU.e.setDefaultHost((() => new DU))
```

#### 11. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L282-L284` → after: `L634-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L634-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/242.js#L634-L637) · [Before (L282-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/242.js#L282-L284)

```diff
-   55026: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       FrontlineMvpLineup: () => Nr
+   38664: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => qU,
+       e: () => DU
```

#### 12. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L286-L313` → after: `L639-L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L639-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/242.js#L639-L887) · [Before (L286-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/242.js#L286-L313)

```diff
-     var pr = tr(72),
-       sr = tr(1218),
-       Kr = tr.n(sr),
-       Cr = tr(36010),
-       br = tr(54598),
-       kr = tr(54603),
-       Sr = tr(1423);
- 
-     function Rr(rr) {
-       return Cr.i.openMobLineup(rr)
-     }
-     const Nr = (0, pr.memo)((function(rr) {
-       let {
-         players: Lr,
-         className: tr
-       } = rr;
- ... (12 more removed lines; see GitHub link above)
+     const qU = 4e5,
+       RU = 2;
+ 
+     function DU(UU, oU, yU) {
+       let [DU, VU] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [UU, oU], kU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : qU, MU = Math.min(Number.isFinite(yU) && yU > 0 ? yU : 1, RU);
+       const ZU = Math.max(0, DU, UU) * Math.max(0, VU, oU) * MU * MU;
+       return ZU > kU && (MU *= Math.sqrt(kU / ZU)), [Math.max(1, Math.floor(Math.max(0, UU) * MU)), Math.max(1, Math.floor(Math.max(0, oU) * MU))]
+     }
+   },
+   38659: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => CU,
+       g: () => nU,
+       i: () => PU,
+       j: () => TU,
+       m: () => wU,
+ ... (233 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L315-L341` → after: `L889-L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L889-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/242.js#L889-L895) · [Before (L315-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/242.js#L315-L341)

```diff
-         }))), [Lr]),
-         Nr = function(rr) {
-           const [Lr, tr] = (0, pr.useState)([]);
-           return (0, pr.useEffect)((() => {
-             tr(rr.map((() => !1)));
-             const Lr = rr.map(((rr, Lr) => {
-               let {
-                 showAfterMs: pr
-               } = rr;
-               return window.setTimeout((() => {
-                 tr((rr => rr.map(((rr, tr) => rr || tr === Lr))))
-               }), pr)
-             }));
-             return () => {
-               for (const rr of Lr) window.clearTimeout(rr)
-             }
- ... (11 more removed lines; see GitHub link above)
+         } catch {
+           return !1
+         } finally {
+           clearTimeout(qU), oU.removeEventListener("abort", DU)
+         }
+       }
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/243.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/243.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9)

#### 1. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/243.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/243.js#L4)

```diff
-   54830: (rr, Lr, tr) => {
+   39230: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/243.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/243.js#L6)

```diff
-       MobPreview: () => Nr
+       GiftOpening: () => Vo
```

#### 3. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/243.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/243.js#L8-L9)

```diff
-     var pr = tr(72),
-       sr = tr(1218),
+     var qU = yU(68),
+       RU = yU(1350),
```

#### 4. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L11-L14` → after: `L11-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L11-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/243.js#L11-L108) · [Before (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/243.js#L11-L14)

```diff
-       Cr = tr(54603),
-       br = tr(36010),
-       kr = tr(54598),
-       Sr = tr(1423);
+       VU = yU(1440),
+       kU = yU(21),
+       MU = yU(1833),
+       ZU = yU(36501),
+       nU = yU(5897),
+       TU = yU(1799),
+       hU = yU(1721),
+       PU = yU(3711),
+       pU = yU(4104),
+       mU = yU(3673),
+       CU = yU(1369),
+       wU = yU(4977),
+       KU = yU(1548);
+     const FU = {
+       festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
+       sweater: "\u2744"
+ ... (82 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L17` → after: `L111-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L111-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/243.js#L111-L124) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/243.js#L17)

```diff
-       return br.i.openMob(rr)
+       var oU, yU;
+       const {
+         t: qU
+       } = (0, VU.J)(), RU = sU.k.find((oU => oU.id === UU.message));
+       return {
+         message: void 0 === RU ? null : qU(RU.key, {
+           name: UU.recipientName,
+           level: null !== (oU = UU.senderLevel) && void 0 !== oU ? oU : 1,
+           tier: null !== (yU = UU.tierLabel) && void 0 !== yU ? yU : ""
+         }),
+         level: null === UU.senderLevel || "levelFlex" === (null === RU || void 0 === RU ? void 0 : RU.kind) ? null : qU("giftOpening:gifterLevel", {
+           level: UU.senderLevel
+         })
+       }
```

#### 6. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L19` → after: `L126-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/243.js#L126-L127) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/243.js#L19)

```diff
-     const Nr = (0, pr.memo)((function(rr) {
+ 
+     function JU(UU) {
```

#### 7. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L21-L24` → after: `L129-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/243.js#L129-L130) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/243.js#L21-L24)

```diff
-         mobType: Lr,
-         variation: tr = null,
-         animation: sr = kr.j,
-         className: br
+         gift: oU,
+         shown: yU
```

#### 8. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L26-L34` → after: `L132-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L132-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/243.js#L132-L151) · [Before (L26-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/243.js#L26-L34)

```diff
-       const Nr = (0, pr.useRef)(null),
-         yr = (0, pr.useMemo)((() => ({
-           mobType: Lr,
-           variation: tr,
-           animation: sr
-         })), [Lr, tr, sr]);
-       return (0, Cr.d)(Nr, Rr, yr), (0, Sr.jsx)("div", {
-         className: Kr()("MobPreview", br),
-         ref: Nr
+       const {
+         t: qU
+       } = (0, VU.J)(), {
+         message: RU,
+         level: kU
+       } = OU(oU);
+       return (0, KU.jsxs)("div", {
+         className: DU()("GiftOpeningCard", {
+           GiftOpeningCardShown: yU
+         }),
+         children: [(0, KU.jsx)("div", {
+           className: "GiftOpeningItem SmallTextBold",
+           children: aU(qU, oU.items)
+         }), null !== RU && (0, KU.jsx)("div", {
+           className: "GiftOpeningCardMessage SmallTextLight",
+           children: RU
+ ... (4 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L36-L43` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/243.js#L153) · [Before (L36-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/243.js#L36-L43)

```diff
-     }))
-   },
-   54603: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       d: () => Kr
-     });
-     var pr = tr(72),
-       sr = tr(4122);
+     }
```

#### 10. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L45-L60` → after: `L155-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L155-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/243.js#L155-L171) · [Before (L45-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/243.js#L45-L60)

```diff
-     function Kr(rr, Lr, tr) {
-       const Kr = (0, pr.useRef)(null),
-         {
-           width: Cr,
-           height: br
-         } = (0, sr.c)(rr);
-       (0, pr.useEffect)((() => {
-         const tr = Lr(rr.current);
-         return Kr.current = tr, () => {
-           tr.close(), Kr.current = null
-         }
-       }), [rr, Lr]), (0, pr.useEffect)((() => {
-         Cr <= 0 || br <= 0 || Kr.current.resize(Cr, br)
-       }), [Cr, br]), (0, pr.useEffect)((() => {
-         Kr.current.show(tr)
-       }), [tr])
+     function GU(UU) {
+       let {
+         gift: oU
+       } = UU;
+       const {
+         message: yU,
+         level: qU
+       } = OU(oU);
+       return (0, KU.jsxs)(KU.Fragment, {
+         children: [null !== yU && (0, KU.jsx)("div", {
+           className: "GiftOpeningIntroMessage SmallTextLight",
+           children: `"${yU}"`
+         }), null !== qU && (0, KU.jsx)("div", {
+           className: "GiftOpeningIntroLevel SmallTextBold",
+           children: qU
+         })]
+ ... (1 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L62-L70` → after: `L173-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L173-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/243.js#L173-L232) · [Before (L62-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/243.js#L62-L70)

```diff
-   },
-   54598: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => yr,
-       g: () => Nr,
-       j: () => kr
-     });
-     var pr = tr(39351),
-       sr = tr(40987);
+ 
+     function YU(UU) {
+       let {
+         gift: oU,
+         preview: yU,
+         analyticsValue: qU,
+         onReplay: RU,
+         onClose: DU
+       } = UU;
+       const {
+         t: ZU
+       } = (0, VU.J)(), {
+         gameState: nU
+       } = (0, kU.q)(["gameState"]), PU = !yU && oU.items.cosmeticPacks.length > 0 && !(0, kU.h)(nU);
+       return (0, KU.jsxs)("div", {
+         className: "GiftOpeningButtons",
+ ... (44 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L73-L78` → after: `L235-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L235-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/243.js#L235-L504) · [Before (L73-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/243.js#L73-L78)

```diff
-       let [tr, pr, sr] = rr;
-       return [0, .5, 1].map((rr => ({
-         timeFraction: rr,
-         rotation: {
-           RC: "catmull-rom-spline",
-           point: [tr, pr, sr + (.5 === rr ? Lr : 0)]
+       return "sting" === UU ? AU[oU] : HU[UU]
+     }
+ 
+     function NU(UU, oU) {
+       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       try {
+         QU.b.play(xU(UU, oU), bU[UU]).rate(Math.pow(2, 2 * yU / 12))
+       } catch (qU) {
+         console.warn("[gift-opening] a sound failed to play", qU)
+       }
+     }
+     const zU = "cubic-bezier(0.22, 1, 0.36, 1)";
+     class vU {
+       constructor(UU, oU) {
+         this.parts = UU, this.options = oU, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
+       }
+ ... (254 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L80` → after: `L506-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L506-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/243.js#L506-L566) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/243.js#L80)

```diff
-       })))
+         NU("pop", yU), NU("sparkle", yU, 2);
+         const {
+           x: VU,
+           y: kU,
+           floorY: MU
+         } = this.boxCentre();
+         null === qU || void 0 === qU || qU.burst(VU, kU, oU.burstParticles, MU), this.at(RU(oU.revealAt), (() => {
+           this.reveal()
+         })), this.at(RU(oU.cardAt), (() => {
+           this.setPhase("card")
+         })), this.at(RU(oU.buttonsAt), (() => {
+           this.setPhase("done")
+         }))
+       }
+       reveal() {
+         const {
+ ... (45 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L83` → after: `L614-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L614-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/243.js#L614-L615) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/243.js#L83)

```diff
-     function Cr(rr, Lr, tr) {
+     function LU(UU) {
+       const oU = gU[UU];
```

#### 15. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L85-L110` → after: `L617-L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L617-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/243.js#L617-L928) · [Before (L85-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/243.js#L85-L110)

```diff
-         KC: 3200,
-         loop: !0,
-         bC: {
-           Root: {
-             timeline: [0, .5, 1].map((rr => ({
-               timeFraction: rr,
-               position: {
-                 RC: "catmull-rom-spline",
-                 point: [0, .5 === rr ? .18 : 0, 0]
-               }
-             })))
-           },
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((rr => ({
-               timeFraction: rr,
-               rotation: {
- ... (10 more removed lines; see GitHub link above)
+         ...oU,
+         burstAt: oU.chargeMs + oU.hitStopMs
+       }
+     }
+     const IU = {
+       1: "#5ab8ff",
+       2: "#b673ff",
+       3: "#ffc83d"
+     };
+ 
+     function BU(UU, oU, yU) {
+       const qU = document.createElement("canvas"),
+         RU = Math.ceil(UU * oU);
+       qU.width = RU, qU.height = RU;
+       const DU = qU.getContext("2d");
+       return DU && yU(DU, RU), {
+ ... (296 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L115-L120` → after: `L934-L1198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L934-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/243.js#L934-L1198) · [Before (L115-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/243.js#L115-L120)

```diff
-     const br = Cr([0, 0, 0], [0, 0, 0], .07),
-       kr = (0, sr.e)((0, pr.f)(br), "mobIdle"),
-       Sr = Cr([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
-       Rr = Cr([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
-       Nr = (0, sr.e)((0, pr.f)(Sr), "gunReady"),
-       yr = (0, sr.e)((0, pr.f)(Rr), "gunAimed")
+     var Uo = yU(3639),
+       oo = yU(1909),
+       yo = yU(1913),
+       qo = yU(3439);
+     var Ro = yU(4935);
+     const Do = 5e3;
+ 
+     function Vo(UU) {
+       let {
+         request: oU
+       } = UU;
+       const {
+         t: yU
+       } = (0, VU.J)(), {
+         userContext: RU
+       } = (0, CU.c)(), {
+ ... (249 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L122` → after: `L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R1200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/243.js#L1200) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/243.js#L122)

```diff
-   36017: (rr, Lr, tr) => {
+   36505: (UU, oU, yU) => {
```

#### 18. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L124-L126` → after: `L1202-L1204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R1202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L1202-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/243.js#L1202-L1204) · [Before (L124-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/243.js#L124-L126)

```diff
-       e: () => br,
-       g: () => sr,
-       k: () => Nr
+       c: () => kU,
+       d: () => RU,
+       e: () => TU
```

#### 19. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L128` → after: `L1206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R1206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/243.js#L1206) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/243.js#L128)

```diff
-     var pr = tr(1781);
+     var qU = yU(1913);
```

#### 20. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L134` → after: `L1212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R1212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/243.js#L1212) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/243.js#L134)

```diff
-         yaw: br.store.yaw + (null !== (Lr = pr.b[rr].previewYaw) && void 0 !== Lr ? Lr : 0)
+         yaw: kU.store.yaw + (null !== (oU = qU.c[UU].previewYaw) && void 0 !== oU ? oU : 0)
```

#### 21. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L264` → after: `L1342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R1342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/243.js#L1342) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/243.js#L264)

```diff
-   36010: (rr, Lr, tr) => {
+   36501: (UU, oU, yU) => {
```

#### 22. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L266-L268` → after: `L1344-L1346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R1344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L1344-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/243.js#L1344-L1346) · [Before (L266-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/243.js#L266-L268)

```diff
-       e: () => pr.e,
-       g: () => pr.g,
-       i: () => pr.k
+       b: () => qU.c,
+       d: () => qU.d,
+       f: () => qU.e
```

#### 23. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L270` → after: `L1348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R1348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/243.js#L1348) · [Before (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/243.js#L270)

```diff
-     var pr = tr(36017);
+     var qU = yU(36505);
```

#### 24. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L283` → after: `L1361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R1361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/243.js#L1361) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/243.js#L283)

```diff
-         this.sharesCharacter = !0, this.mobScene = new sr((() => Promise.all([tr.e(89), tr.e(279), tr.e(278), tr.e(303), tr.e(119), tr.e(304), tr.e(93), tr.e(90), tr.e(301), tr.e(91), tr.e(92), tr.e(311), tr.e(305), tr.e(310), tr.e(308), tr.e(300), tr.e(323), tr.e(275), tr.e(291) … [truncated]
+         this.sharesCharacter = !0, this.mobScene = new RU((() => Promise.all([yU.e(90), yU.e(290), yU.e(289), yU.e(315), yU.e(121), yU.e(316), yU.e(94), yU.e(91), yU.e(95), yU.e(313), yU.e(92), yU.e(93), yU.e(323), yU.e(317), yU.e(322), yU.e(320), yU.e(312), yU.e(338), yU.e(286), … [truncated]
```

#### 25. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L298` → after: `L1376-L1656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R1376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L1376-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/243.js#L1376-L1656) · [Before (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/243.js#L298)

```diff
-     pr.k.setDefaultHost((() => new Kr))
+     qU.e.setDefaultHost((() => new DU))
+   },
+   39265: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => DU,
+       c: () => ZU,
+       g: () => VU,
+       k: () => kU
+     });
+     var qU = yU(734),
+       RU = yU(2794);
+ 
+     function DU(UU) {
+       return UU === (0, RU.g)().FW ? (0, RU.g)().zW : UU
+     }
+ 
+ ... (265 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/244.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/244.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38)

#### 1. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L4` → after: `L4-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L4-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/244.js#L4-L282) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/244.js#L4)

```diff
-   38551: (rr, Lr, tr) => {
+   55772: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => DU
+     });
+     var qU = yU(68),
+       RU = yU(4404);
+ 
+     function DU(UU, oU, yU) {
+       const DU = (0, qU.useRef)(null),
+         {
+           width: VU,
+           height: kU
+         } = (0, RU.e)(UU);
+       (0, qU.useEffect)((() => {
+         const yU = oU(UU.current);
+         return DU.current = yU, () => {
+ ... (263 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L6-L12` → after: `L284-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L284-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/244.js#L284-L292) · [Before (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/244.js#L6-L12)

```diff
-       default: () => tL
-     });
-     var pr = tr(72);
-     const sr = "newPlayerDeal",
-       Kr = 36e5,
-       Cr = [4, 12, 20, 20, 30];
-     const br = 12 * Kr;
+       FrontlineMvpLineup: () => TU
+     });
+     var qU = yU(68),
+       RU = yU(1350),
+       DU = yU.n(RU),
+       VU = yU(36501),
+       kU = yU(55768),
+       MU = yU(55772),
+       ZU = yU(1548);
```

#### 3. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L15-L61` → after: `L295-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L295-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/244.js#L295-L297) · [Before (L15-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/244.js#L15-L61)

```diff
-       return rr - br
-     }
- 
-     function Sr(rr, Lr, tr) {
-       const pr = kr(tr);
-       return Lr >= pr && Lr < tr && (null === rr.lastShownAt || rr.lastShownAt < pr)
-     }
- 
-     function Rr(rr, Lr) {
-       const {
-         arrival: tr,
-         now: pr,
-         endsAt: sr,
-         playedOnDevice: br
-       } = Lr;
-       return !(pr >= sr || !br) && (!(!Sr(rr, pr, sr) && 0 !== rr.shownCount && null !== rr.lastShownAt) || "open" === tr && pr - rr.lastShownAt >= (kr = rr.shownCount, Cr[Math.min(Math.max(kr, 1), Cr.length) - 1] * Kr));
- ... (31 more removed lines; see GitHub link above)
+       return VU.f.openMobLineup(UU)
+     }
+     const TU = (0, qU.memo)((function(UU) {
```

#### 4. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L63-L408` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/244.js#L299) · [Before (L63-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/244.js#L63-L408)

```diff
-         shownView: Lr,
-         close: tr,
-         shownAt: sr
-       } = rr;
-       const {
-         t: Kr
-       } = (0, ir.z)(), Cr = (0, Yr.N)(), {
-         purchaseUnderWay: br,
-         notice: kr,
-         needsLogin: Sr,
-         buyPack: Rr
-       } = (0, Wr.g)("popup", (() => {
-         tr(!1)
-       })), Nr = null === Cr;
-       (0, pr.useEffect)((() => {
-         Nr && tr(!1)
- ... (330 more removed lines; see GitHub link above)
+         players: oU,
```

#### 5. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L411-L417` → after: `L302-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L302-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/244.js#L302-L339) · [Before (L411-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/244.js#L411-L417)

```diff
-       return (0, qr.jsxs)("span", {
-         className: Kr()("NewPlayerDealClock", tr),
-         children: [(0, qr.jsx)(Sr.d, {
-           name: "hourglass"
-         }), (0, qr.jsx)(kr.g, {
-           toTime: Lr
-         })]
+       const RU = (0, qU.useRef)(null),
+         VU = (0, qU.useMemo)((() => oU.map((UU => {
+           let {
+             cosmetics: oU,
+             size: yU,
+             heldGun: qU
+           } = UU;
+           return {
+             cosmetics: oU,
+             size: yU,
+             sG: qU.name,
+             animation: qU.aimed ? kU.c : kU.f
+           }
+         }))), [oU]),
+         TU = function(UU) {
+           const [oU, yU] = (0, qU.useState)([]);
+ ... (22 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L419-L640` → after: `L341-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L341-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/244.js#L341-L342) · [Before (L419-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/244.js#L419-L640)

```diff
-     }
- 
-     function ar(rr) {
-       let {
-         offered: Lr,
-         needsLogin: tr,
-         busy: pr,
-         highlight: sr,
-         onBuy: kr
-       } = rr;
-       const {
-         t: Sr
-       } = (0, Cr.z)(), {
-         pack: Br
-       } = Lr, ar = (0, Nr.h)(Lr.package);
-       return (0, qr.jsxs)("div", {
- ... (206 more removed lines; see GitHub link above)
+     }))
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/245.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/245.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc)

#### 1. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/245.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/245.js#L2)

```diff
- export const ids = [245, 626];
+ export const ids = [245];
```

#### 2. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/245.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/245.js#L4)

```diff
-   54573: (rr, Lr, tr) => {
+   55979: (UU, oU, yU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/245.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/245.js#L6)

```diff
-       CharacterCustomisationUI: () => bL
+       MobPreview: () => TU
```

#### 4. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L8-L14` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/245.js#L8-L9) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/245.js#L8-L14)

```diff
-     var pr = tr(72),
-       sr = tr(3212),
-       Kr = tr(5052),
-       Cr = tr(5032),
-       br = tr(1239),
-       kr = tr(1244),
-       Sr = tr(1218),
+     var qU = yU(68),
+       RU = yU(1350),
```

#### 5. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L16-L135` → after: `L11-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/245.js#L11-L14) · [Before (L16-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/245.js#L16-L135)

```diff
-       Nr = tr(1378),
-       yr = tr(655),
-       qr = tr(646),
-       Br = tr(1317),
-       ar = tr(3299),
-       er = tr(1781),
-       Zr = tr(3846),
-       vr = tr(36044),
-       wr = tr(3304),
-       xr = tr(4626),
-       jr = tr(2282),
-       gr = tr(1678),
-       cr = tr(3232),
-       lr = tr(3489),
-       fr = tr(26),
-       ur = tr(3915),
- ... (104 more removed lines; see GitHub link above)
+       VU = yU(55772),
+       kU = yU(36501),
+       MU = yU(55768),
+       ZU = yU(1548);
```

#### 6. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L139-L142` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/245.js#L21-L24) · [Before (L139-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/245.js#L139-L142)

```diff
-         wornOutfit: Lr,
-         onApply: tr,
-         onOverwrite: sr,
-         onDelete: Kr
+         mobType: oU,
+         variation: yU = null,
+         animation: RU = MU.g,
+         className: kU
```

#### 7. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L144-L234` → after: `L26-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L26-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/245.js#L26-L34) · [Before (L144-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/245.js#L144-L234)

```diff
-       const {
-         t: Cr
-       } = (0, Br.z)(), {
-         accountId: kr,
-         data: Sr
-       } = (0, ur.h)(ir, !1), {
-         userContext: Nr
-       } = (0, br.b)();
- 
-       function yr(rr) {
-         var tr;
-         return (0, vr.b)(null !== (tr = ir.getState().data) && void 0 !== tr ? tr : [], Lr, rr) ? (Er.g.showMessage({
-           translationKey: "homePage:outfitAlreadySaved"
-         }), !1) : (ir.save(rr, Lr), !0)
-       }
-       return (0, pr.useEffect)((() => {
- ... (75 more removed lines; see GitHub link above)
+       const TU = (0, qU.useRef)(null),
+         hU = (0, qU.useMemo)((() => ({
+           mobType: oU,
+           variation: yU,
+           animation: RU
+         })), [oU, yU, RU]);
+       return (0, VU.c)(TU, nU, hU), (0, ZU.jsx)("div", {
+         className: DU()("MobPreview", kU),
+         ref: TU
```

#### 8. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L237-L238` → after: `L62-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L62-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/245.js#L62-L70) · [Before (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/245.js#L237-L238)

```diff
-     var Gr = tr(388),
-       Qr = tr(1589);
+   },
+   55768: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => hU,
+       f: () => TU,
+       g: () => MU
+     });
+     var qU = yU(40044),
+       RU = yU(41635);
```

#### 9. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L240-L245` → after: `L72-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L72-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/245.js#L72-L80) · [Before (L240-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/245.js#L240-L245)

```diff
-     function Vr() {
-       (0, cr.o)({
-         mode: "self",
-         source: "characterCustomisation",
-         openItem: "superRank"
-       })
+     function DU(UU, oU) {
+       let [yU, qU, RU] = UU;
+       return [0, .5, 1].map((UU => ({
+         timeFraction: UU,
+         rotation: {
+           Ro: "catmull-rom-spline",
+           point: [yU, qU, RU + (.5 === UU ? oU : 0)]
+         }
+       })))
```

#### 10. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L248-L276` → after: `L83-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L83-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/245.js#L83-L95) · [Before (L248-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/245.js#L248-L276)

```diff
-     function zr(rr) {
-       let {
-         XK: Lr,
-         MK: tr,
-         missingRanks: pr,
-         playerRanks: sr,
-         canBuy: Kr,
-         closePopup: Cr
-       } = rr;
-       const {
-         t: br
-       } = (0, Br.z)(), kr = (0, lr.t)(Date.now()), Sr = qr.p.find((rr => sr.includes(rr.rank))), Rr = br((void 0 === Sr ? kr : (0, lr.l)(Sr.id)).nameKey), {
-         title: Nr,
-         subtitle: ar,
-         textOpts: er,
-         soldRankUnlocks: Zr
- ... (13 more removed lines; see GitHub link above)
+     function VU(UU, oU, yU) {
+       return {
+         fU: 3200,
+         loop: !0,
+         oo: {
+           Root: {
+             timeline: [0, .5, 1].map((UU => ({
+               timeFraction: UU,
+               position: {
+                 Ro: "catmull-rom-spline",
+                 point: [0, .5 === UU ? .18 : 0, 0]
+               }
+             })))
```

#### 11. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L278-L291` → after: `L97-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L97-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/245.js#L97-L104) · [Before (L278-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/245.js#L278-L291)

```diff
-           soldRankUnlocks: !1
-         };
-         const Kr = {
-           rank: yr.n[sr].chatTag[0].str
-         };
-         return {
-           title: "homePage:creatorCape",
-           subtitle: Lr.some(yr.w) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
-           textOpts: {
-             title: Kr,
-             subtitle: {
-               ...Kr,
-               tierRank: pr
-             }
+           HeadMesh: {
+             timeline: [0, .25, .75, 1].map((UU => ({
+               timeFraction: UU,
+               rotation: {
+                 Ro: "catmull-rom-spline",
+                 point: [0, .25 === UU ? .12 : .75 === UU ? -.12 : 0, 0]
+               }
+             })))
```

#### 12. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L293-L304` → after: `L106-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L106-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/245.js#L106-L110) · [Before (L293-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/245.js#L293-L304)

```diff
-           soldRankUnlocks: !1
-         }
-       }(pr, sr, kr, Rr), vr = Kr && Zr;
-       return (0, hr.jsx)(Qr.e, {
-         className: "RankLockedCosmeticPopup",
-         title: Nr,
-         subtitle: ar,
-         textOpts: er,
-         confirm: vr ? {
-           text: "general:getItNow",
-           onClick: () => {
-             Cr(), Vr()
+           ArmLeftMesh: {
+             timeline: DU(UU, yU)
+           },
+           ArmRightMesh: {
+             timeline: DU(oU, -yU)
```

#### 13. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L306-L321` → after: `L112-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/245.js#L112-L113) · [Before (L306-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/245.js#L306-L321)

```diff
-         } : {
-           text: "general:ok",
-           onClick: Cr
-         },
-         cancel: vr ? {
-           text: "general:cancel",
-           onClick: Cr
-         } : void 0,
-         children: (0, hr.jsx)("div", {
-           className: "RankLockedCosmeticPicture",
-           children: (0, hr.jsx)(dr.e, {
-             XK: Lr,
-             MK: tr
-           })
-         })
-       })
+         }
+       }
```

#### 14. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L323-L343` → after: `L115-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L115-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/245.js#L115-L128) · [Before (L323-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/245.js#L323-L343)

```diff
-     var Ur = tr(36040),
-       rL = tr(36042),
-       LL = tr(3367);
-     const tL = {
-       skin: "homePage:getTriedOnSkin",
-       hat: "homePage:getTriedOnHat",
-       head: "homePage:getTriedOnHead",
-       eyebrows: "homePage:getTriedOnEyebrows",
-       eyes: "homePage:getTriedOnEyes",
-       back: "homePage:getTriedOnBack",
-       body: "homePage:getTriedOnBody",
-       legs: "homePage:getTriedOnLegs",
-       shoes: "homePage:getTriedOnShoes",
-       cape: "homePage:getTriedOnCape",
-       nameColour: "homePage:getTriedOnNameColour",
-       profileEffect: "homePage:getTriedOnProfileEffect",
- ... (5 more removed lines; see GitHub link above)
+     const kU = VU([0, 0, 0], [0, 0, 0], .07),
+       MU = (0, RU.d)((0, qU.h)(kU), "mobIdle"),
+       ZU = VU([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
+       nU = VU([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
+       TU = (0, RU.d)((0, qU.h)(ZU), "gunReady"),
+       hU = (0, RU.d)((0, qU.h)(nU), "gunAimed")
+   },
+   36505: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => kU,
+       d: () => RU,
+       e: () => TU
+     });
+     var qU = yU(1913);
```

#### 15. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L346-L371` → after: `L131-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L131-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/245.js#L131-L135) · [Before (L346-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/245.js#L346-L371)

```diff
-       let {
-         gets: Lr
-       } = rr;
-       const {
-         t: tr
-       } = (0, Br.z)();
-       return (0, hr.jsx)("div", {
-         className: "CharCustomisationGetTriedOn",
-         children: Lr.map((rr => {
-           let {
-             kind: Lr,
-             pack: pr
-           } = rr;
-           return (0, hr.jsxs)(gr.j, {
-             className: "CharCustomisationGetPiece",
-             onClick: () => {
- ... (10 more removed lines; see GitHub link above)
+       var oU;
+       return {
+         ...kU.store,
+         yaw: kU.store.yaw + (null !== (oU = qU.c[UU].previewYaw) && void 0 !== oU ? oU : 0)
+       }
```

#### 16. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L373` → after: `L137-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L137-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/245.js#L137-L155) · [Before (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/245.js#L373)

```diff
-     var sL = tr(36047);
+     const DU = {
+         yaw: .61 * Math.PI,
+         pitch: Math.PI / 2.05,
+         radius: 30,
+         target: [0, 0, 0]
+       },
+       VU = {
+         ...DU,
+         radius: 33,
+         target: [0, 3.9, 0]
+       },
+       kU = {
+         player: DU,
+         store: VU,
+         showcase: {
+           ...VU,
+ ... (3 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L375-L406` → after: `L157-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L157-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/245.js#L157-L160) · [Before (L375-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/245.js#L375-L406)

```diff
-     function KL(rr) {
-       let {
-         pack: Lr,
-         ownedPacks: tr,
-         showStoreLink: pr = !1,
-         children: sr
-       } = rr;
-       const {
-         t: Kr
-       } = (0, Br.z)(), Cr = Dr.b[Lr].purchasable && !tr.includes(Lr) && Dr.o.includes(Lr), br = Jr.j[Lr];
-       return (0, hr.jsxs)("div", {
-         className: Rr()("CosmeticPackGroup", {
-           CosmeticPackGroupLocked: Cr
-         }),
-         children: [br && (0, hr.jsx)(br, {}), (0, hr.jsxs)("div", {
-           className: "CosmeticPackGroupLabel",
- ... (16 more removed lines; see GitHub link above)
+     function MU(UU, oU) {
+       UU instanceof Promise ? UU.then(oU).catch((UU => {
+         console.error("Couldn't open the preview", UU)
+       })) : oU(UU)
```

#### 18. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L408-L430` → after: `L162-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L162-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/245.js#L162-L166) · [Before (L408-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/245.js#L408-L430)

```diff
- 
-     function CL(rr) {
-       let {
-         equippedEmoteIds: Lr,
-         ownedPacks: tr,
-         canBuy: pr,
-         onUpdateLoadout: sr,
-         onEmoteSelected: Kr,
-         onEquipPreviewSkin: Cr
-       } = rr;
-       const {
-         t: br
-       } = (0, Br.z)(), kr = new Set(Lr), Sr = new Map, yr = Object.keys(ar.e.emote).sort(((rr, Lr) => {
-         var tr, pr, sr, Kr;
-         return (null !== (tr = null === (pr = (0, ar.j)("emote", rr)) || void 0 === pr ? void 0 : pr.clientIdx) && void 0 !== tr ? tr : 0) - (null !== (sr = null === (Kr = (0, ar.j)("emote", Lr)) || void 0 === Kr ? void 0 : Kr.clientIdx) && void 0 !== sr ? sr : 0)
-       })).filter((rr => {
- ... (7 more removed lines; see GitHub link above)
+     class ZU {
+       constructor(UU) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, MU(UU, (UU => {
+           this.closed ? UU.close() : (this.opened = UU, null !== this.size && UU.resize(this.size.width, this.size.height), null !== this.view && UU.show(this.view))
+         }))
```

#### 19. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L432-L552` → after: `L168-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L168-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/245.js#L168-L170) · [Before (L432-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/245.js#L432-L552)

```diff
-       const qr = Array.from(Sr.keys());
-       return (0, hr.jsxs)("div", {
-         className: "CharCustomisPartSelectorWrapper",
-         children: [!1, (0, hr.jsxs)("div", {
-           className: "EmoteLoadoutSummary",
-           children: [(0, hr.jsx)("span", {
-             className: "EmoteLoadoutSummaryText SmallTextBold",
-             children: br("emotes:equippedCount", {
-               count: Lr.length,
-               max: Nr.m
-             })
-           }), (0, hr.jsx)("span", {
-             className: "EmoteLoadoutSummaryHint SmallTextLight",
-             children: br("emotes:loadoutHint")
-           })]
-         }), qr.map((rr => {
- ... (105 more removed lines; see GitHub link above)
+       show(UU) {
+         var oU;
+         this.view = UU, null === (oU = this.opened) || void 0 === oU || oU.show(UU)
```

#### 20. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L554-L571` → after: `L172-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L172-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/245.js#L172-L177) · [Before (L554-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/245.js#L554-L571)

```diff
- 
-       function aL(rr, Lr, tr) {
-         var pr, sr, Kr;
-         kL.current = {
-           ...kL.current,
-           [rr]: Lr
-         }, Er(), tr && ((0, Ur.e)(ur, [
-           [rr, Lr]
-         ]), LL(null));
-         const Cr = (0, ar.j)(rr, Lr);
-         if (null !== Cr && void 0 !== Cr && Cr.colourGroup && null !== (pr = Dr.b[Cr.cosmeticPack].colourGroups) && void 0 !== pr && null !== (sr = pr[Cr.colourGroup]) && void 0 !== sr && sr.showSwatchSelector) {
-           const tr = (0, ar.g)(Lr);
-           tr && Xr((Lr => ({
-             ...Lr,
-             [`${Cr.cosmeticPack}_${rr}_${Cr.colourGroup}`]: parseInt(tr[1])
-           })))
- ... (2 more removed lines; see GitHub link above)
+       resize(UU, oU) {
+         var yU;
+         this.size = {
+           width: UU,
+           height: oU
+         }, null === (yU = this.opened) || void 0 === yU || yU.resize(UU, oU)
```

#### 21. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L573-L579` → after: `L179-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L179-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/245.js#L179-L187) · [Before (L573-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/245.js#L573-L579)

```diff
- 
-       function eL(rr) {
-         Jr((Lr => {
-           const tr = {
-             ...Lr
-           };
-           return delete tr[rr], tr
+       close() {
+         var UU;
+         this.closed = !0, null === (UU = this.opened) || void 0 === UU || UU.close(), this.opened = null
+       }
+     }
+     class nU {
+       constructor(UU) {
+         this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(UU).then((UU => UU.ready)), MU(UU, (UU => {
+           this.closed ? UU.close() : (this.opened = UU, null !== this.size && UU.resize(...this.size))
```

#### 22. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L582-L635` → after: `L190-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L190-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/245.js#L190-L197) · [Before (L582-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/245.js#L582-L635)

```diff
- 
-       function ZL(rr, Lr) {
-         let {
-           undoable: tr
-         } = Lr;
-         Object.keys(Fr).length > 0 && Jr({});
-         const pr = (0, rL.g)(rr, kL.current, vL, ((rr, Lr) => (0, sL.g)(wL, rr, Lr)));
-         tr ? pr.length > 0 && LL({
-           kind: "worn",
-           outfit: (0, vr.o)(kL.current)
-         }) : LL(null);
-         for (const [sr, Kr] of pr) aL(sr, Kr, !1);
-         pr.length > 0 && (0, Ur.e)(ur, pr)
-       }(0, jr.c)("cosmeticsUpdated", (rr => {
-         let Lr = !1;
-         for (const {
- ... (38 more removed lines; see GitHub link above)
+       get dev() {
+         return this.opened.dev
+       }
+       isReady() {
+         var UU, oU;
+         return null !== (UU = null === (oU = this.opened) || void 0 === oU ? void 0 : oU.isReady()) && void 0 !== UU && UU
+       }
+       setCosmetic(UU, oU) {
```

#### 23. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L637-L638` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/245.js#L199) · [Before (L637-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/245.js#L637-L638)

```diff
-         const rr = null === (HL = (0, ar.j)(wr, pr)) || void 0 === HL ? void 0 : HL.cosmeticPack;
-         uL.has(rr) || uL.set(rr, []), uL.get(rr).push(pr)
+         null === (yU = this.opened) || void 0 === yU || yU.setCosmetic(UU, oU)
```

#### 24. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L640-L682` → after: `L201-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L201-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/245.js#L201-L203) · [Before (L640-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/245.js#L640-L682)

```diff
-       const EL = function(rr, Lr) {
-           const tr = new Set,
-             pr = new Set;
-           for (const [sr, Kr] of Object.entries(ar.e[rr])) {
-             if (void 0 === Kr.colourGroup) continue;
-             const Cr = `${Kr.cosmeticPack}_${Kr.colourGroup}`;
-             ((0, rL.k)(rr, sr, Lr) ? pr : tr).add(Cr)
-           }
-           return new Set([...tr].filter((rr => pr.has(rr))))
-         }(wr, vL),
-         YL = new Map;
-       for (const [pr, sr] of uL) {
-         const rr = [],
-           Lr = new Map;
-         for (const pr of sr) {
-           var FL, iL;
- ... (27 more removed lines; see GitHub link above)
+       setNametag(UU) {
+         var oU;
+         null === (oU = this.opened) || void 0 === oU || oU.setNametag(UU)
```

#### 25. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L684-L690` → after: `L205-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L205-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/245.js#L205-L207) · [Before (L684-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/245.js#L684-L690)

```diff
-       const nL = Array.from(uL.keys()),
-         DL = new Map;
-       for (const [pr, sr] of Object.entries(er.b)) {
-         const rr = Dr.b[sr.cosmeticPack],
-           Lr = (0, Tr.v)(sr.cosmetics, vL) || (0, rL.r)(sr.cosmetics, vL),
-           tr = void 0 !== (0, rL.c)(pr);
-         (rr.clientSelectable || tr || Lr) && ((!rr.purchasable && !tr || Lr || xL) && (DL.has(sr.cosmeticPack) || DL.set(sr.cosmeticPack, []), DL.get(sr.cosmeticPack).push([pr, sr])))
+       playEmote(UU) {
+         var oU;
+         null === (oU = this.opened) || void 0 === oU || oU.playEmote(UU)
```

#### 26. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L692-L768` → after: `L209-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L209-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/245.js#L209-L211) · [Before (L692-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/245.js#L692-L768)

```diff
-       const TL = Array.from(DL.keys()),
-         JL = xL ? (0, rL.i)(Sr, Fr, vL) : [],
-         [WL, PL] = (0, pr.useState)(!1);
- 
-       function oL(rr, Lr) {
-         const tr = Lr === kL.current[rr],
-           pr = Fr[rr] === Lr,
-           sr = (0, rL.k)(rr, Lr, vL),
-           Kr = !sr && (0, sL.g)(wL, rr, Lr),
-           Cr = sr || Kr,
-           br = Cr || tr ? [] : function(rr, Lr, tr) {
-             if ("cape" === rr) {
-               const {
-                 needsSuperRankPerks: rr,
-                 rank: pr
-               } = yr.k[Lr];
- ... (61 more removed lines; see GitHub link above)
+       setOrbit(UU) {
+         var oU;
+         null === (oU = this.opened) || void 0 === oU || oU.setOrbit(UU)
```

#### 27. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L770-L1231` → after: `L213-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L213-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/245.js#L213-L227) · [Before (L770-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/245.js#L770-L1231)

```diff
-       return !WL && (JL.length > 0 || null !== Qr) && PL(!0), (0, hr.jsxs)("div", {
-         className: "CharCustomisationBody",
-         children: [("cape" === wr || "nameColour" === wr) && !(0, qr.b)(jL) && (0, hr.jsxs)("div", {
-           className: "CharCustomisationBodyHeader",
-           children: [(0, hr.jsx)(lr.f, {}), cr((0, lr.t)(Date.now()).unlockWithKey), xL && (0, hr.jsx)(gr.j, {
-             onClick: () => {
-               Vr()
-             },
-             children: cr("general:getItNow")
-           })]
-         }), (0, hr.jsxs)("div", {
-           className: "CharCustomisationBodyInner",
-           children: ["characters" === Sr && (0, hr.jsxs)("div", {
-             className: "CharCustomisPartSelectorWrapper",
-             children: [!1, (0, hr.jsx)(mr, {
-               wornOutfit: (0, vr.o)(kL.current),
- ... (446 more removed lines; see GitHub link above)
+       resetCamera() {
+         var UU;
+         null === (UU = this.opened) || void 0 === UU || UU.resetCamera()
+       }
+       async untilDrawn(UU) {
+         var oU;
+         await this.ready, await (null === (oU = this.opened) || void 0 === oU ? void 0 : oU.untilDrawn(UU))
+       }
+       resize() {
+         for (var UU, oU = arguments.length, yU = new Array(oU), qU = 0; qU < oU; qU++) yU[qU] = arguments[qU];
+         this.size = yU, null === (UU = this.opened) || void 0 === UU || UU.resize(...yU)
+       }
+       close() {
+         var UU;
+         this.closed = !0, null === (UU = this.opened) || void 0 === UU || UU.close(), this.opened = null
```

#### 28. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L1282` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/245.js#L232) · [Before (L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/245.js#L1282)

```diff
-         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
+         this.host = null, this.makeDefault = null
```

#### 29. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L1284-L1293` → after: `L234-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L234-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/245.js#L234-L235) · [Before (L1284-L1293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/245.js#L1284-L1293)

```diff
-       save(rr, Lr) {
-         rr !== this.userContext && this.sendHeld(), this.userContext = rr;
-         for (const [pr, sr] of Lr) this.pending.set(pr, sr);
-         if (null !== this.timer) return;
-         const tr = this.lastSentAt + 1100 - Date.now();
-         tr <= 0 ? this.send(rr) : (this.timer = setTimeout((() => {
-           this.sendHeld()
-         }), tr), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
-           "hidden" === document.visibilityState && this.sendHeld()
-         }))))
+       setHost(UU) {
+         this.host = UU
```

#### 30. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L1295-L1296` → after: `L237-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/245.js#L237-L238) · [Before (L1295-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/245.js#L1295-L1296)

```diff
-       sendHeld() {
-         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
+       setDefaultHost(UU) {
+         this.makeDefault = UU
```

#### 31. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L1298-L1308` → after: `L240-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L240-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/245.js#L240-L260) · [Before (L1298-L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/245.js#L1298-L1308)

```diff
-       send(rr) {
-         const Lr = Array.from(this.pending, (rr => {
-           let [Lr, tr] = rr;
-           return {
-             XK: Lr,
-             MK: tr
-           }
-         }));
-         this.pending.clear(), this.lastSentAt = Date.now(), sr.c.updateCosmetics(rr, Lr).catch((rr => {
-           console.error("Failed to update cosmetics", rr)
-         }))
+       current() {
+         if (null === this.host) {
+           if (null === this.makeDefault) throw new Error("no preview host");
+           this.host = this.makeDefault()
+         }
+         return this.host
+       }
+       openMob(UU) {
+         return new ZU(this.current().openMob(UU))
+       }
+       openPet(UU) {
+         return new ZU(this.current().openPet(UU))
+       }
+       openMobLineup(UU) {
+         return new ZU(this.current().openMobLineup(UU))
+       }
+ ... (5 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L1322` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/245.js#L264) · [Before (L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/245.js#L1322)

```diff
-   36042: (rr, Lr, tr) => {
+   36501: (UU, oU, yU) => {
```

#### 33. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L1324-L1331` → after: `L266-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L266-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/245.js#L266-L268) · [Before (L1324-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/245.js#L1324-L1331)

```diff
-       b: () => yr,
-       c: () => Br,
-       g: () => Rr,
-       i: () => Zr,
-       k: () => Sr,
-       m: () => Nr,
-       n: () => ar,
-       r: () => qr
+       b: () => qU.c,
+       d: () => qU.d,
+       f: () => qU.e
```

#### 34. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L1333-L1381` → after: `L270-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L270-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/245.js#L270-L279) · [Before (L1333-L1381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/245.js#L1333-L1381)

```diff
-     var pr = tr(3293),
-       sr = tr(1773),
-       Kr = tr(3299),
-       Cr = tr(1781),
-       br = tr(36044),
-       kr = tr(1378);
- 
-     function Sr(rr, Lr, tr) {
-       return !(0, pr.s)(rr, Lr) && !(0, pr.y)(rr, Lr, tr)
-     }
- 
-     function Rr(rr, Lr, tr, pr) {
-       return Object.entries(rr).filter((rr => {
-         let [sr, Kr] = rr;
-         return Lr[sr] !== Kr && !Sr(sr, Kr, tr) && !pr(sr, Kr)
-       }))
- ... (33 more removed lines; see GitHub link above)
+     var qU = yU(36505);
+     class RU {
+       constructor(UU) {
+         this.load = UU, this.loaded = null, this.loading = null
+       }
+       run(UU) {
+         return null !== this.loaded ? UU(this.loaded) : (this.loading ??= this.load().then((UU => (this.loaded = UU, UU)), (UU => {
+           throw this.loading = null, UU
+         })), this.loading.then(UU))
+       }
```

#### 35. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L1383-L1413` → after: `L281-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L281-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/245.js#L281-L295) · [Before (L1383-L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/245.js#L1383-L1413)

```diff
- 
-     function Zr(rr, Lr, tr) {
-       const Kr = function(rr, Lr) {
-           for (const [sr, Kr] of Object.entries(Cr.b)) {
-             var tr;
-             if (!(0, br.e)(Kr.cosmetics, rr) || !Nr(Kr.cosmetics, Lr)) continue;
-             const Cr = null !== (tr = Br(sr)) && void 0 !== tr ? tr : Kr.cosmeticPack;
-             if (Object.entries(Kr.cosmetics).every((rr => {
-                 let [tr, sr] = rr;
-                 return !Sr(tr, sr, Lr) || (0, pr.e)(Cr, tr, sr)
-               })) && ar(Cr, Lr)) return Cr
-           }
-           return null
-         }(Lr, tr),
-         Rr = null === Kr ? [] : [{
-           kind: "characters",
- ... (15 more removed lines; see GitHub link above)
+     class DU {
+       constructor() {
+         this.sharesCharacter = !0, this.mobScene = new RU((() => Promise.all([yU.e(90), yU.e(290), yU.e(289), yU.e(315), yU.e(121), yU.e(316), yU.e(94), yU.e(91), yU.e(95), yU.e(313), yU.e(92), yU.e(93), yU.e(323), yU.e(317), yU.e(322), yU.e(320), yU.e(312), yU.e(338), yU.e(286), … [truncated]
+       }
+       openMob(UU) {
+         return this.mobScene.run((oU => oU.openMobPreview(UU)))
+       }
+       openPet(UU) {
+         return this.mobScene.run((oU => oU.openPetPreview(UU)))
+       }
+       openMobLineup(UU) {
+         return this.mobScene.run((oU => oU.openMobLineupPreview(UU)))
+       }
+       openCharacter(UU, oU) {
+         return this.characterScene.run((yU => yU.openCharacterPreview(UU, oU)))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/246.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/246.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835)

#### 1. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L4` → after: `L4-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L4-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/246.js#L4-L512) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/246.js#L4)

```diff
-   36086: (rr, Lr, tr) => {
+   39223: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       default: () => yo
+     });
+     var qU = yU(68);
+     const RU = "newPlayerDeal",
+       DU = 36e5,
+       VU = [4, 12, 20, 20, 30];
+     const kU = 12 * DU;
+ 
+     function MU(UU) {
+       return UU - kU
+     }
+ 
+     function ZU(UU, oU, yU) {
+       const qU = MU(yU);
+ ... (493 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L7-L8` → after: `L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/246.js#L515) · [Before (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/246.js#L7-L8)

```diff
-       c: () => Kr,
-       f: () => sr
+       c: () => aU
```

#### 3. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L10-L38` → after: `L517-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L517-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/246.js#L517-L630) · [Before (L10-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/246.js#L10-L38)

```diff
-     let pr = "/";
- 
-     function sr(rr) {
-       pr = rr
-     }
- 
-     function Kr() {
-       return pr
-     }
-     let Cr = !1;
-     async function br(rr, Lr) {
-       if (!Cr) {
-         Cr = !0;
-         try {
-           const [{
-             reloadBloxd: pr
- ... (13 more removed lines; see GitHub link above)
+     yU(36518);
+     var qU = yU(4769),
+       RU = yU(1833),
+       DU = yU(4754),
+       VU = yU(4738),
+       kU = yU(4260),
+       MU = yU(4275),
+       ZU = yU(1440),
+       nU = yU(1687),
+       TU = yU(1369),
+       hU = yU(1799),
+       PU = yU(1721),
+       pU = yU(3711),
+       mU = yU(4044),
+       CU = yU(4003),
+       wU = yU(4008),
+ ... (98 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L44-L164` → after: `L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/246.js#L635) · [Before (L44-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/246.js#L44-L164)

```diff
-   43523: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => Rr,
-       g: () => Cr,
-       h: () => kr,
-       k: () => Kr,
-       l: () => br,
-       o: () => Sr
-     });
-     let pr = null,
-       sr = null;
- 
-     function Kr(rr, Lr) {
-       return pr = rr, sr = null, br(Lr), () => {
-         pr === rr && (pr = null, sr = null)
-       }
- ... (105 more removed lines; see GitHub link above)
+   36518: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/247.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/247.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f)

#### 1. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/247.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/247.js#L4)

```diff
-   36115: (rr, Lr, tr) => {
+   36526: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/247.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/247.js#L6-L7)

```diff
-       d: () => sr,
-       f: () => Kr
+       d: () => qU
```

#### 3. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L9-L458` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/247.js#L8) · [Before (L9-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/247.js#L9-L458)

```diff
-     var pr = tr(4815);
- 
-     function sr() {
-       if ("undefined" === typeof BroadcastChannel) return null;
-       const rr = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
-       try {
-         const Lr = new BroadcastChannel(pr.n);
-         Lr.postMessage({
-           stored: rr
-         }), Lr.close()
-       } catch {
-         return null
-       }
-       return rr
-     }
- 
- ... (434 more removed lines; see GitHub link above)
+     const qU = 10
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/248.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/248.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6)

#### 1. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/248.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/248.js#L2)

```diff
- export const ids = [248];
+ export const ids = [247, 248];
```

#### 2. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L4` → after: `L4-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L4-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/248.js#L4-L109) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/248.js#L4)

```diff
-   36123: (rr, Lr, tr) => {
+   39100: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => CU,
+       e: () => PU,
+       g: () => mU
+     });
+     var qU = yU(1350),
+       RU = yU.n(qU),
+       DU = yU(39140),
+       VU = yU(39131),
+       kU = yU(39156),
+       MU = yU(1440),
+       ZU = yU(39105),
+       nU = yU(39149),
+       TU = yU(1548);
+ 
+ ... (90 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L6-L21` → after: `L111-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L111-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/248.js#L111-L301) · [Before (L6-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/248.js#L6-L21)

```diff
-       packDisplayName: () => ar,
-       packModelMessage: () => er,
-       packModelSummary: () => vr,
-       refusedPackModels: () => Zr
-     });
-     var pr = tr(36132),
-       sr = tr(36139);
-     const Kr = "DRACO",
-       Cr = 0,
-       br = 1,
-       kr = 0,
-       Sr = 1,
-       Rr = 32768;
- 
-     function Nr(rr) {
-       const Lr = new DataView(rr.buffer, rr.byteOffset, rr.byteLength);
+       ProfileCardAchievements: () => hU,
+       default: () => TU
+     });
+     yU(39094);
+     var qU = yU(39184),
+       RU = yU(1440),
+       DU = yU(1721),
+       VU = yU(39100),
+       kU = yU(39149),
+       MU = yU(39166),
+       ZU = yU(39175),
+       nU = yU(1548);
+ 
+     function TU(UU) {
+       let {
+         player: oU
+ ... (175 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L23-L93` → after: `L303-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L303-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/248.js#L303-L305) · [Before (L23-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/248.js#L23-L93)

```diff
-       const pr = () => {
-           if (tr >= rr.byteLength) throw new RangeError("past the stream");
-           return rr[tr++]
-         },
-         sr = () => {
-           if (tr + 4 > rr.byteLength) throw new RangeError("past the stream");
-           const pr = Lr.getUint32(tr, !0);
-           return tr += 4, pr
-         },
-         Nr = () => {
-           let rr = 0;
-           for (let Lr = 0; Lr < 35; Lr += 7) {
-             const tr = pr();
-             if (rr += (127 & tr) * 2 ** Lr, 0 === (128 & tr)) return rr
-           }
-           throw new RangeError("varint too long")
- ... (55 more removed lines; see GitHub link above)
+       for (const qU of UU) {
+         const UU = oU.getDefinition(qU);
+         UU && (oU.isClaimableIn(qU, []) ? (yU.push(qU), kU += (0, RU.Z)(UU)) : VU.push((0, DU.k)(qU).scope))
```

#### 5. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L95-L116` → after: `L307-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L307-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/248.js#L307-L313) · [Before (L95-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/248.js#L95-L116)

```diff
-     }
- 
-     function yr(rr, Lr, tr) {
-       var pr, sr;
-       if (null === (pr = null === (sr = rr.extensionsUsed) || void 0 === sr ? void 0 : sr.includes("KHR_draco_mesh_compression")) || void 0 === pr || !pr) return null;
-       for (const ar of null !== (Kr = rr.meshes) && void 0 !== Kr ? Kr : []) {
-         var Kr;
-         for (const pr of ar.primitives) {
-           var Cr, br, kr, Sr, Rr, yr;
-           const sr = null === (Cr = pr.extensions) || void 0 === Cr ? void 0 : Cr.KHR_draco_mesh_compression;
-           if ("object" !== typeof sr || null === sr) continue;
-           const Kr = null === (br = rr.bufferViews) || void 0 === br ? void 0 : br[sr.bufferView];
-           if (null === Lr || void 0 === Kr) return qr;
-           const ar = null !== (kr = Kr.byteOffset) && void 0 !== kr ? kr : 0,
-             er = Nr(Lr.subarray(ar, ar + Kr.byteLength));
-           if (null === er && !tr) continue;
- ... (6 more removed lines; see GitHub link above)
+       if (0 === yU.length && 0 === VU.length) return null;
+       const MU = new Set(VU);
+       return {
+         keys: yU,
+         xp: kU,
+         inGames: VU.length,
+         inGameScope: 1 === MU.size ? [...MU][0] : null
```

#### 6. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L118-L162` → after: `L315-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L315-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/248.js#L315-L334) · [Before (L118-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/248.js#L118-L162)

```diff
-       return null
-     }
-     const qr = "has a Draco stream whose counts don't match its accessors",
-       Br = "has a Draco stream too old to decode: export it again";
- 
-     function ar(rr) {
-       var Lr;
-       return null !== (Lr = rr.name) && void 0 !== Lr ? Lr : rr.fromFolderName || rr.id
-     }
- 
-     function er(rr, Lr, tr) {
-       return `Texture pack "${rr}": model "${Lr}" was not loaded because it ${tr}. The default model is used instead.`
-     }
- 
-     function Zr(rr, Lr, tr) {
-       let {
- ... (29 more removed lines; see GitHub link above)
+     }
+ 
+     function ZU(UU) {
+       return UU.achSets.filter((UU => UU.achScope !== RU.cb && UU.achUnlocked > 0)).sort(((UU, oU) => oU.achUnlocked - UU.achUnlocked || oU.achUnlocked / oU.achTotal - UU.achUnlocked / UU.achTotal))
+     }
+     const nU = 4;
+ 
+     function TU(UU) {
+       return UU > nU + 1 ? nU : UU
+     }
+ 
+     function hU(UU) {
+       return UU.achRecent.filter((oU => null === oU.achKey || !UU.achShowcase.includes(oU.achKey)))
+     }
+   },
+   36526: (UU, oU, yU) => {
+ ... (4 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/249.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/249.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479)

#### 1. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/249.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/249.js#L2)

```diff
- export const ids = [249];
+ export const ids = [247, 249];
```

#### 2. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/249.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/249.js#L4)

```diff
-   36132: (rr, Lr, tr) => {
+   39100: (UU, oU, yU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L403-L404` → after: `L8-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L8-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/249.js#L8-L332) · [Before (L403-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/249.js#L403-L404)

```diff
-       g: () => Cr,
-       k: () => Kr,
+       g: () => mU
+     });
+     var qU = yU(1350),
+       RU = yU.n(qU),
+       DU = yU(39140),
+       VU = yU(39131),
+       kU = yU(39156),
+       MU = yU(1440),
+       ZU = yU(39105),
+       nU = yU(39149),
+       TU = yU(1548);
+ 
+     function hU(UU) {
+       let {
+         achievementKey: oU,
+         unlockedAt: yU
+ ... (309 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L406-L409` → after: `L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/249.js#L334) · [Before (L406-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/249.js#L406-L409)

```diff
-       p: () => Nr,
-       q: () => yr,
-       r: () => br,
-       s: () => Rr
+       q: () => kU
```

#### 5. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L411-L415` → after: `L336-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L336-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/249.js#L336-L356) · [Before (L411-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/249.js#L411-L415)

```diff
-     const pr = 1179937895,
-       sr = 1313821514;
-     class Kr extends Error {
-       constructor(rr) {
-         super(`GLB refused: it ${rr}`), this.reason = rr, this.name = "GlbRefused"
+     var qU = yU(39131),
+       RU = yU(39110),
+       DU = yU(39140);
+ 
+     function VU(UU) {
+       return UU.achRecent.length > 0 || UU.achSets.some((UU => UU.achUnlocked > 0))
+     }
+ 
+     function kU(UU, oU) {
+       var yU;
+       return oU || (null !== (yU = UU.achXp) && void 0 !== yU ? yU : 0) > 0 || VU(UU)
+     }
+ 
+     function MU(UU) {
+       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qU.g;
+       const yU = [],
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L417-L420` → after: `L358-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L358-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/249.js#L358-L364) · [Before (L417-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/249.js#L417-L420)

```diff
-     }
-     class Cr extends Error {
-       constructor(rr) {
-         super(rr), this.name = "GlbError"
+       if (0 === yU.length && 0 === VU.length) return null;
+       const MU = new Set(VU);
+       return {
+         keys: yU,
+         xp: kU,
+         inGames: VU.length,
+         inGameScope: 1 === MU.size ? [...MU][0] : null
```

#### 7. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L425-L531` → after: `L369-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L369-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/249.js#L369-L385) · [Before (L425-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/249.js#L425-L531)

```diff
-       return Reflect.get(rr, "scene")
-     }
-     const kr = 5130562,
-       Sr = "is not a binary glTF 2.0 file";
- 
-     function Rr(rr) {
-       var Lr;
-       const tr = rr instanceof Uint8Array ? rr : new Uint8Array(rr),
-         Cr = function(rr) {
-           const Lr = new DataView(rr.buffer, rr.byteOffset, rr.byteLength);
-           if (rr.byteLength < 20 || Lr.getUint32(0, !0) !== pr || 2 !== Lr.getUint32(4, !0)) return null;
-           const tr = Math.min(Lr.getUint32(8, !0), rr.byteLength),
-             Kr = Lr.getUint32(12, !0);
-           if (Lr.getUint32(16, !0) !== sr || 20 + Kr > tr) return null;
-           let Cr;
-           try {
- ... (91 more removed lines; see GitHub link above)
+       return UU.achSets.filter((UU => UU.achScope !== RU.cb && UU.achUnlocked > 0)).sort(((UU, oU) => oU.achUnlocked - UU.achUnlocked || oU.achUnlocked / oU.achTotal - UU.achUnlocked / UU.achTotal))
+     }
+     const nU = 4;
+ 
+     function TU(UU) {
+       return UU > nU + 1 ? nU : UU
+     }
+ 
+     function hU(UU) {
+       return UU.achRecent.filter((oU => null === oU.achKey || !UU.achShowcase.includes(oU.achKey)))
+     }
+   },
+   36526: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => qU
+     });
+ ... (1 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/250.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/250.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977)

#### 1. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/250.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/250.js#L2)

```diff
- export const ids = [250];
+ export const ids = [247, 250];
```

#### 2. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L4` → after: `L4-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L4-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/250.js#L4-L209) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/250.js#L4)

```diff
-   36146: (rr, Lr, tr) => {
+   44375: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => PU,
+       h: () => TU
+     });
+     yU(44379);
+     var qU = yU(1350),
+       RU = yU.n(qU),
+       DU = yU(1440),
+       VU = yU(39105),
+       kU = yU(44363),
+       MU = yU(39149),
+       ZU = yU(44387),
+       nU = yU(1548);
+ 
+     function TU() {
+ ... (190 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L6-L15` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/250.js#L211) · [Before (L6-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/250.js#L6-L15)

```diff
-       animatedBlockTextures: () => kr,
-       armourAtlasUrl: () => Cr,
-       averageColors: () => Sr,
-       blockAtlasUrls: () => Kr,
-       blockAtlasWidth: () => pr,
-       buildHash: () => Nr,
-       builtTextureIndexFingerprint: () => Rr,
-       imagesPerAtlas: () => sr,
-       outputHash: () => yr,
-       rotatedBlockTextures: () => br
+       default: () => vU
```

#### 4. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L17-L537` → after: `L213-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L213-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/250.js#L213-L473) · [Before (L17-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/250.js#L17-L537)

```diff
-     const pr = 8,
-       sr = [256, 256, 256, 256, 256, 256, 130],
-       Kr = [tr(36152), tr(36159), tr(36161), tr(36165), tr(36172), tr(36179), tr(36182)],
-       Cr = tr(36186),
-       br = {
-         "alloy_kiln_top[rot[1": tr(36192),
-         "alloy_kiln_top[rot[2": tr(36200),
-         "alloy_kiln_top[rot[3": tr(36209),
-         "alloy_kiln_top[rot[4": tr(36212),
-         "auto_bench_top[rot[1": tr(36216),
-         "auto_bench_top[rot[2": tr(36220),
-         "auto_bench_top[rot[3": tr(36228),
-         "auto_bench_top[rot[4": tr(36231),
-         "belt_tunnel_exit_top[rot[1": tr(36240),
-         "belt_tunnel_exit_top[rot[2": tr(36245),
-         "belt_tunnel_exit_top[rot[3": tr(36250),
- ... (505 more removed lines; see GitHub link above)
+     var qU = yU(68),
+       RU = yU(390),
+       DU = yU(21),
+       VU = yU(44273),
+       kU = yU(2251),
+       MU = yU(44281);
+ 
+     function ZU(UU) {
+       switch (UU.kind) {
+         case "unlocks":
+           return UU.events.map((UU => UU.key));
+         case "backfill":
+           return UU.backfill.keys;
+         case "claimed":
+           return UU.claimed.keys
+       }
+ ... (245 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L540-L10947` → after: `L656-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L656-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/250.js#L656-L744) · [Before (L540-L10947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/250.js#L540-L10947)

```diff
-         Unloaded: [
-           [244, 0, 255],
-           [0, 0, 0]
-         ],
-         Dirt: [
-           [133, 98, 77],
-           [139, 102, 80],
-           [127, 92, 74]
-         ],
-         "Messy Dirt": [
-           [123, 87, 59],
-           [129, 90, 62],
-           [118, 81, 57]
-         ],
-         "Grass Block": [
-           [93, 141, 53],
- ... (10392 more removed lines; see GitHub link above)
+         key: UU,
+         atMs: performance.now()
+       }
+     }
+ 
+     function VU() {
+       return RU && performance.now() - RU.atMs < qU ? RU.key : null
+     }
+ 
+     function kU() {
+       RU = null
+     }
+   },
+   44387: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => VU,
+ ... (73 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L10949-L10951` → after: `L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/250.js#L746) · [Before (L10949-L10951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/250.js#L10949-L10951)

```diff
-   37680: rr => {
-     rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAKUlEQVR42mN4dcD2Pz7MgMz5f9EJtwKQJE4FMEl0TLwCglYQ5Uhc3gQASk68hx6jQsMAAAAASUVORK5CYII="
-   }
+   44379: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/251.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/251.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b)

#### 1. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/251.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/251.js#L2)

```diff
- export const ids = [251];
+ export const ids = [247, 251];
```

#### 2. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/251.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/251.js#L4)

```diff
-   38042: (rr, Lr, tr) => {
+   53844: (UU, oU, yU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/251.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/251.js#L6)

```diff
-       WasmTextureWorker: () => vr
+       GameAchievementsPanel: () => JU,
+       default: () => OU
```

#### 4. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L8-L72` → after: `L9-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L9-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/251.js#L9-L144) · [Before (L8-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/251.js#L8-L72)

```diff
-     var pr = tr(663),
-       sr = tr(4753),
-       Kr = tr(38044),
-       Cr = tr.n(Kr);
- 
-     function br() {
-       return Cr()('(()=>{var rr={d:(Lr,tr)=>{for(var pr in tr)rr.o(tr,pr)&&!rr.o(Lr,pr)&&Object.defineProperty(Lr,pr,{enumerable:!0,get:tr[pr]})},o:(rr,Lr)=>Object.prototype.hasOwnProperty.call(rr,Lr),r:rr=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(r … [truncated]
-     }
-     var kr = tr(38048),
-       Sr = tr(4788),
-       Rr = tr(4799),
-       Nr = tr(4797),
-       yr = tr(4762);
- 
-     function qr(rr) {
-       return "" === rr ? [] : rr.split("\0")
- ... (49 more removed lines; see GitHub link above)
+     yU(39094);
+     var qU = yU(68),
+       RU = yU(1350),
+       DU = yU.n(RU),
+       VU = yU(1331),
+       kU = yU(39131),
+       MU = yU(44299),
+       ZU = yU(1440),
+       nU = yU(44289),
+       TU = yU(1799),
+       hU = yU(1721),
+       PU = yU(44314),
+       pU = yU(44363),
+       mU = (yU(44379), yU(39105)),
+       CU = yU(44350),
+       wU = yU(44367),
+ ... (120 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L74-L283` → after: `L146-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L146-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/251.js#L146-L230) · [Before (L74-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/251.js#L74-L283)

```diff
-           return (0, yr.h)(null !== (Lr = tr.get(rr)) && void 0 !== Lr ? Lr : rr)
-         })))
-       }))
-     }
- 
-     function er(rr, Lr) {
-       const tr = Rr.o.from(rr, Lr ? Rr.m.Optional : Rr.m.Error);
-       return tr.code !== Rr.m.Fetch && tr.code !== Rr.m.Error && (0, Sr.d)(tr.message), tr
-     }
- 
-     function Zr(rr) {
-       return rr.message ? new Error(`the texture worker failed: ${rr.message}`) : new Rr.o(Rr.m.Load, "the texture worker failed to start")
-     }
-     class vr {
-       constructor(rr) {
-         this.worker = rr, this.failure = void 0, this.abandonStep = null, rr.addEventListener("error", (rr => {
- ... (194 more removed lines; see GitHub link above)
+           return null !== (oU = kU.g.getAchievementSetsForGame((0, VU.f)(UU, !0))[0]) && void 0 !== oU ? oU : null
+         }(yU),
+         DU = (0, rU.g)(RU && {
+           achScope: RU.scope
+         }),
+         ZU = "loaded" === DU.status ? DU.response : null;
+       return RU && null !== (null === ZU || void 0 === ZU ? void 0 : ZU.achView) && (0, MU.i)(null !== (oU = null === ZU || void 0 === ZU ? void 0 : ZU.achReleasedScopes) && void 0 !== oU ? oU : MU.e.releasedSets, RU.scope) ? (0, eU.jsx)(JU, {
+         set: RU,
+         response: ZU,
+         inEventPanel: qU
+       }) : null
+     }
+ 
+     function JU(UU) {
+       let {
+         set: oU,
+ ... (69 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L286` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/251.js#L233) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/251.js#L286)

```diff
-   38066: (rr, Lr, tr) => {
+   36526: (UU, oU, yU) => {
```

#### 7. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L288-L291` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/251.js#L235) · [Before (L288-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/251.js#L288-L291)

```diff
-       c: () => pr,
-       g: () => sr,
-       j: () => Kr,
-       m: () => Cr
+       d: () => qU
```

#### 8. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L293-L326` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/251.js#L237) · [Before (L293-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/251.js#L293-L326)

```diff
-     const pr = 1024,
-       sr = 1024 * pr;
- 
-     function Kr(rr) {
-       return 2 ** Math.floor(Math.log2(Math.max(1, rr / sr)))
-     }
- 
-     function Cr(rr) {
-       return (rr / sr).toFixed(1)
-     }
-   },
-   38044: rr => {
-     rr.exports = function(rr, Lr, tr, pr) {
-       var sr = self || window;
-       try {
-         try {
- ... (18 more removed lines; see GitHub link above)
+     const qU = 10
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/252.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/252.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f)

#### 1. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/252.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/252.js#L3)

```diff
- export const ids = [252];
+ export const ids = [252, 642];
```

#### 2. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L5-L7` → after: `L4-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L4-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/252.js#L4-L50) · [Before (L5-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/252.js#L5-L7)

```diff
-   42233: (rr, Lr, tr) => {
-     function pr() {
-       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
+   55729: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       CharacterCustomisationUI: () => ko
+     });
+     var qU = yU(68),
+       RU = yU(3383),
+       DU = yU(5366),
+       VU = yU(5336),
+       kU = yU(1369),
+       MU = yU(1377),
+       ZU = yU(1350),
+       nU = yU.n(ZU),
+       TU = yU(1493),
+       hU = yU(718),
+       PU = yU(703),
+       pU = yU(1440),
+ ... (31 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L11` → after: `L138-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L138-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/252.js#L138-L235) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/252.js#L11)

```diff
-       return rr instanceof Uint8Array && (!pr() || !Buffer.isBuffer(rr))
+       let {
+         wornOutfit: oU,
+         onApply: yU,
+         onOverwrite: RU,
+         onDelete: DU
+       } = UU;
+       const {
+         t: VU
+       } = (0, pU.J)(), {
+         accountId: MU,
+         data: ZU
+       } = (0, JU.h)(HU, !1), {
+         userContext: TU
+       } = (0, kU.c)();
+ 
+       function hU(UU) {
+ ... (82 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L14-L15` → after: `L240-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L240-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/252.js#L240-L245) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/252.js#L14-L15)

```diff
-     function Kr(rr) {
-       return rr instanceof ArrayBuffer
+     function cU() {
+       (0, rU.m)({
+         mode: "self",
+         source: "characterCustomisation",
+         openItem: "superRank"
+       })
```

#### 5. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L19-L37` → after: `L249-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L249-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/252.js#L249-L321) · [Before (L19-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/252.js#L19-L37)

```diff
-       return !!pr() && Buffer.isBuffer(rr)
-     }
-     var br = tr(42236).b,
-       kr = tr(42244).d,
-       Sr = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
-     Lr.d = function(rr) {
-       if (!sr(rr) && !Kr(rr) && !Cr(rr)) throw new TypeError(Sr);
-       var Lr = !1,
-         tr = !1;
-       sr(rr) ? Lr = !0 : Kr(rr) && (tr = !0, rr = new Uint8Array(rr));
-       var pr, br, Rr, Nr = new kr(rr),
-         yr = Nr.maxCompressedLength();
-       if (Lr ? (pr = new Uint8Array(yr), Rr = Nr.compressToBuffer(pr)) : tr ? (pr = new ArrayBuffer(yr), br = new Uint8Array(pr), Rr = Nr.compressToBuffer(br)) : (pr = Buffer.alloc(yr), Rr = Nr.compressToBuffer(pr)), !pr.slice) {
-         var qr = new Uint8Array(Array.prototype.slice.call(pr, 0, Rr));
-         if (Lr) return qr;
-         if (tr) return qr.buffer;
- ... (3 more removed lines; see GitHub link above)
+       let {
+         hR: oU,
+         PR: yU,
+         missingRanks: qU,
+         playerRanks: RU,
+         canBuy: DU,
+         closePopup: VU
+       } = UU;
+       const {
+         t: kU
+       } = (0, pU.J)(), MU = (0, aU.s)(Date.now()), ZU = PU.s.find((UU => RU.includes(UU.rank))), nU = kU((void 0 === ZU ? MU : (0, aU.m)(ZU.id)).nameKey), {
+         title: TU,
+         subtitle: mU,
+         textOpts: CU,
+         soldRankUnlocks: wU
+       } = function(UU, oU, yU, qU) {
+ ... (57 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L39-L41` → after: `L323-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L323-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/252.js#L323-L343) · [Before (L39-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/252.js#L39-L41)

```diff
-   },
-   42244: (rr, Lr) => {
-     var tr = new Array(15);
+     var fU = yU(36534),
+       Uo = yU(36540),
+       oo = yU(3521);
+     const yo = {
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
+ ... (5 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L43-L44` → after: `L345-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L345-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/252.js#L345-L371) · [Before (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/252.js#L43-L44)

```diff
-     function pr(rr, Lr) {
-       return 506832829 * rr >>> Lr
+     function qo(UU) {
+       let {
+         gets: oU
+       } = UU;
+       const {
+         t: yU
+       } = (0, pU.J)();
+       return (0, uU.jsx)("div", {
+         className: "CharCustomisationGetTriedOn",
+         children: oU.map((UU => {
+           let {
+             kind: oU,
+             pack: qU
+           } = UU;
+           return (0, uU.jsxs)(sU.l, {
+             className: "CharCustomisationGetPiece",
+ ... (11 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L47-L48` → after: `L375-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L375-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/252.js#L375-L406) · [Before (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/252.js#L47-L48)

```diff
-     function sr(rr, Lr) {
-       return rr[Lr] + (rr[Lr + 1] << 8) + (rr[Lr + 2] << 16) + (rr[Lr + 3] << 24)
+     function Do(UU) {
+       let {
+         pack: oU,
+         ownedPacks: yU,
+         showStoreLink: qU = !1,
+         children: RU
+       } = UU;
+       const {
+         t: DU
+       } = (0, pU.J)(), VU = xU.b[oU].purchasable && !yU.includes(oU) && xU.p.includes(oU), kU = zU.i[oU];
+       return (0, uU.jsxs)("div", {
+         className: nU()("CosmeticPackGroup", {
+           CosmeticPackGroupLocked: VU
+         }),
+         children: [kU && (0, uU.jsx)(kU, {}), (0, uU.jsxs)("div", {
+           className: "CosmeticPackGroupLabel",
+ ... (16 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L51-L53` → after: `L409-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L409-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/252.js#L409-L545) · [Before (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/252.js#L51-L53)

```diff
-     function Kr(rr, Lr, tr) {
-       return rr[Lr] === rr[tr] && rr[Lr + 1] === rr[tr + 1] && rr[Lr + 2] === rr[tr + 2] && rr[Lr + 3] === rr[tr + 3]
-     }
+     function Vo(UU) {
+       let {
+         equippedEmoteIds: oU,
+         ownedPacks: yU,
+         canBuy: qU,
+         onUpdateLoadout: RU,
+         onEmoteSelected: DU,
+         onEquipPreviewSkin: VU
+       } = UU;
+       const {
+         t: kU
+       } = (0, pU.J)(), MU = new Set(oU), ZU = new Map, hU = Object.keys(mU.g.emote).sort(((UU, oU) => {
+         var yU, qU, RU, DU;
+         return (null !== (yU = null === (qU = (0, mU.o)("emote", UU)) || void 0 === qU ? void 0 : qU.clientIdx) && void 0 !== yU ? yU : 0) - (null !== (RU = null === (DU = (0, mU.o)("emote", oU)) || void 0 === DU ? void 0 : DU.clientIdx) && void 0 !== RU ? RU : 0)
+       })).filter((UU => {
+         const oU = (0, mU.r)("emote", UU),
+ ... (121 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L55-L61` → after: `L547-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L547-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/252.js#L547-L553) · [Before (L55-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/252.js#L55-L61)

```diff
-     function Cr(rr, Lr, tr, pr, sr) {
-       return tr <= 60 ? (pr[sr] = tr - 1 << 2, sr += 1) : tr < 256 ? (pr[sr] = 240, pr[sr + 1] = tr - 1, sr += 2) : (pr[sr] = 244, pr[sr + 1] = tr - 1 & 255, pr[sr + 2] = tr - 1 >>> 8, sr += 3),
-         function(rr, Lr, tr, pr, sr) {
-           var Kr;
-           for (Kr = 0; Kr < sr; Kr++) tr[pr + Kr] = rr[Lr + Kr]
-         }(rr, Lr, pr, sr, tr), sr + tr
-     }
+       function po() {
+         null !== ho.current && (clearTimeout(ho.current), ho.current = null);
+         const UU = Po.current;
+         null !== UU && (Po.current = null, (0, fU.e)(JU, [
+           ["emote", UU]
+         ]))
+       }
```

#### 11. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L63-L65` → after: `L555-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L555-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/252.js#L555-L572) · [Before (L63-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/252.js#L63-L65)

```diff
-     function br(rr, Lr, tr, pr) {
-       return pr < 12 && tr < 2048 ? (rr[Lr] = 1 + (pr - 4 << 2) + (tr >>> 8 << 5), rr[Lr + 1] = 255 & tr, Lr + 2) : (rr[Lr] = 2 + (pr - 1 << 2), rr[Lr + 1] = 255 & tr, rr[Lr + 2] = tr >>> 8, Lr + 3)
-     }
+       function mo(UU, oU, yU) {
+         var qU, RU, DU;
+         Mo.current = {
+           ...Mo.current,
+           [UU]: oU
+         }, YU(), yU && ((0, fU.e)(JU, [
+           [UU, oU]
+         ]), oo(null));
+         const VU = (0, mU.o)(UU, oU);
+         if (null !== VU && void 0 !== VU && VU.colourGroup && null !== (qU = xU.b[VU.cosmeticPack].colourGroups) && void 0 !== qU && null !== (RU = qU[VU.colourGroup]) && void 0 !== RU && RU.showSwatchSelector) {
+           const yU = (0, mU.k)(oU);
+           yU && SU((oU => ({
+             ...oU,
+             [`${VU.cosmeticPack}_${UU}_${VU.colourGroup}`]: parseInt(yU[1])
+           })))
+         }
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L67-L70` → after: `L574-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L574-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/252.js#L574-L581) · [Before (L67-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/252.js#L67-L70)

```diff
-     function kr(rr, Lr, tr, pr) {
-       for (; pr >= 68;) Lr = br(rr, Lr, tr, 64), pr -= 64;
-       return pr > 64 && (Lr = br(rr, Lr, tr, 60), pr -= 60), br(rr, Lr, tr, pr)
-     }
+       function Co(UU) {
+         zU((oU => {
+           const yU = {
+             ...oU
+           };
+           return delete yU[UU], yU
+         }))
+       }
```

#### 13. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L72-L88` → after: `L583-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L583-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/252.js#L583-L673) · [Before (L72-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/252.js#L72-L88)

```diff
-     function Sr(rr, Lr, br, Sr, Rr) {
-       for (var Nr = 1; 1 << Nr <= br && Nr <= 14;) Nr += 1;
-       var yr = 32 - (Nr -= 1);
-       "undefined" === typeof tr[Nr] && (tr[Nr] = new Uint16Array(1 << Nr));
-       var qr, Br = tr[Nr];
-       for (qr = 0; qr < Br.length; qr++) Br[qr] = 0;
-       var ar, er, Zr, vr, wr, xr, jr, gr, cr, lr, fr = Lr + br,
-         ur = Lr,
-         Hr = Lr,
-         Er = !0;
-       if (br >= 15)
-         for (ar = fr - 15, Zr = pr(sr(rr, Lr += 1), yr); Er;) {
-           xr = 32, vr = Lr;
-           do {
-             if (er = Zr, jr = xr >>> 5, xr += 1, vr = (Lr = vr) + jr, Lr > ar) {
-               Er = !1;
- ... (1 more removed lines; see GitHub link above)
+       function wo(UU, oU) {
+         let {
+           undoable: yU
+         } = oU;
+         Object.keys(AU).length > 0 && zU({});
+         const qU = (0, Uo.j)(UU, Mo.current, Ko, ((UU, oU) => (0, Ro.j)(Fo, UU, oU)));
+         yU ? qU.length > 0 && oo({
+           kind: "worn",
+           outfit: (0, KU.l)(Mo.current)
+         }) : oo(null);
+         for (const [RU, DU] of qU) mo(RU, DU, !1);
+         qU.length > 0 && (0, fU.e)(JU, qU)
+       }(0, lU.c)("cosmeticsUpdated", (UU => {
+         let oU = !1;
+         for (const {
+             local: yU,
+ ... (75 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L90-L98` → after: `L675-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L675-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/252.js#L675-L708) · [Before (L90-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/252.js#L90-L98)

```diff
-             Zr = pr(sr(rr, vr), yr), wr = ur + Br[er], Br[er] = Lr - ur
-           } while (!Kr(rr, Lr, wr));
-           if (!Er) break;
-           Rr = Cr(rr, Hr, Lr - Hr, Sr, Rr);
-           do {
-             for (gr = Lr, cr = 4; Lr + cr < fr && rr[Lr + cr] === rr[wr + cr];) cr += 1;
-             if (Lr += cr, Rr = kr(Sr, Rr, gr - wr, cr), Hr = Lr, Lr >= ar) {
-               Er = !1;
-               break
+           }
+           return {
+             groupName: UU,
+             cosmetics: RU,
+             showSwatch: VU
+           }
+         }));
+         Ao.set(qU, yU)
+       }
+       const xo = Array.from(Go.keys()),
+         No = new Map;
+       for (const [qU, RU] of Object.entries(CU.c)) {
+         const UU = xU.b[RU.cosmeticPack],
+           oU = (0, NU.B)(RU.cosmetics, Ko) || (0, Uo.w)(RU.cosmetics, Ko),
+           yU = void 0 !== (0, Uo.i)(qU);
+         (UU.clientSelectable || yU || oU) && ((!UU.purchasable && !yU || oU || eo) && (No.has(RU.cosmeticPack) || No.set(RU.cosmeticPack, []), No.get(RU.cosmeticPack).push([qU, RU])))
+ ... (18 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L100-L106` → after: `L710-L1226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L710-L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/252.js#L710-L1226) · [Before (L100-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/252.js#L100-L106)

```diff
-             Br[pr(sr(rr, Lr - 1), yr)] = Lr - 1 - ur, wr = ur + Br[lr = pr(sr(rr, Lr), yr)], Br[lr] = Lr - ur
-           } while (Kr(rr, Lr, wr));
-           if (!Er) break;
-           Zr = pr(sr(rr, Lr += 1), yr)
-         }
-       return Hr < fr && (Rr = Cr(rr, Hr, fr - Hr, Sr, Rr)), Rr
-     }
+             return "nameColour" !== UU || (0, EU.le)(yU, oU) ? [] : [PU.u.rank]
+           }(UU, oU, so),
+           MU = 0 === kU.length;
+         return (0, uU.jsx)(Ro.e, {
+           locked: DU,
+           children: (0, uU.jsxs)("div", {
+             "data-pad-focusable": !0,
+             className: nU()("CharCustomPartWrapper", {
+               SelectedCharCustomPartWrapper: yU && !qU,
+               TryingOnCharCustomPartWrapper: qU,
+               DisabledCharCustomPartWrapper: !MU,
+               CharCustomPartWrapperProfileEffect: "profileEffect" === UU
+             }),
+             onClick: () => {
+               if (!MU) return yU = {
+                 hR: UU,
+ ... (501 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L108-L109` → after: `L1228-L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1228-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/252.js#L1228-L1232) · [Before (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/252.js#L108-L109)

```diff
-     function Rr(rr) {
-       this.array = rr
+     function ZU(UU, oU) {
+       return null === UU ? null : {
+         collected: new Set(UU.collected),
+         ownedPacks: oU
+       }
```

#### 17. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L131-L133` → after: `L1235-L1236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1235-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/252.js#L1235-L1236) · [Before (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/252.js#L131-L133)

```diff
-     function pr(rr, Lr, tr, pr, sr) {
-       var Kr;
-       for (Kr = 0; Kr < sr; Kr++) tr[pr + Kr] = rr[Lr + Kr]
+     function nU(UU, oU, yU) {
+       return null !== UU && !(0, qU.h)(RU.e, oU, yU, UU.collected, UU.ownedPacks)
```

#### 18. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L136-L138` → after: `L1239-L1243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1239-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/252.js#L1239-L1243) · [Before (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/252.js#L136-L138)

```diff
-     function sr(rr, Lr, tr, pr) {
-       var sr;
-       for (sr = 0; sr < pr; sr++) rr[Lr + sr] = rr[Lr - tr + sr]
+     function TU(UU, oU) {
+       return Object.entries(oU).some((oU => {
+         let [yU, qU] = oU;
+         return nU(UU, yU, qU)
+       }))
```

#### 19. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L142` → after: `L1247-L1253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1247-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/252.js#L1247-L1253) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/252.js#L142)

```diff
-       this.array = rr, this.pos = 0
+       let {
+         locked: oU,
+         children: yU
+       } = UU;
+       return oU ? (0, MU.jsx)(PU, {
+         children: yU
+       }) : yU
```

#### 20. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L144-L199` → after: `L1255-L1271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1255-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/252.js#L1255-L1271) · [Before (L144-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/252.js#L144-L199)

```diff
-     Kr.prototype.readUncompressedLength = function() {
-       for (var rr, Lr, tr = 0, pr = 0; pr < 32 && this.pos < this.array.length;) {
-         if (rr = this.array[this.pos], this.pos += 1, (Lr = 127 & rr) << pr >>> pr !== Lr) return -1;
-         if (tr |= Lr << pr, rr < 128) return tr;
-         pr += 7
-       }
-       return -1
-     }, Kr.prototype.uncompressToBuffer = function(rr) {
-       for (var Lr, Kr, Cr, br, kr = this.array, Sr = kr.length, Rr = this.pos, Nr = 0; Rr < kr.length;)
-         if (Lr = kr[Rr], Rr += 1, 0 === (3 & Lr)) {
-           if ((Kr = 1 + (Lr >>> 2)) > 60) {
-             if (Rr + 3 >= Sr) return !1;
-             Cr = Kr - 60, Kr = 1 + ((Kr = kr[Rr] + (kr[Rr + 1] << 8) + (kr[Rr + 2] << 16) + (kr[Rr + 3] << 24)) & tr[Cr]), Rr += Cr
-           }
-           if (Rr + Kr > Sr) return !1;
-           pr(kr, Rr, rr, Nr, Kr), Rr += Kr, Nr += Kr
- ... (40 more removed lines; see GitHub link above)
+ 
+     function PU(UU) {
+       var oU;
+       let {
+         children: yU
+       } = UU;
+       const {
+         t: qU
+       } = (0, VU.J)(), {
+         userContext: RU
+       } = (0, kU.c)(), ZU = null !== (oU = RU.dailyDrop) && void 0 !== oU && oU.hidden ? qU("dailyDrop:lockedFromHidden") : qU("dailyDrop:lockedFrom");
+       return (0, MU.jsx)(DU.h, {
+         tooltipInner: (0, MU.jsx)(MU.Fragment, {
+           children: ZU
+         }),
+         children: yU
+ ... (1 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L202` → after: `L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/252.js#L1274) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/252.js#L202)

```diff
-   42369: (rr, Lr, tr) => {
+   36534: (UU, oU, yU) => {
```

#### 22. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L204-L209` → after: `L1276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/252.js#L1276) · [Before (L204-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/252.js#L204-L209)

```diff
-       b: () => Kr,
-       e: () => sr,
-       i: () => Sr,
-       j: () => qr,
-       l: () => Cr,
-       o: () => Br
+       e: () => VU
```

#### 23. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L211-L236` → after: `L1278-L1303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1278-L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/252.js#L1278-L1303) · [Before (L211-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/252.js#L211-L236)

```diff
-     var pr = tr(42378);
-     const sr = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
-       Kr = [-1, 1, 2, 3, 4, 5, 6, 8],
-       Cr = rr => {
-         if (!rr || rr.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
-         const Lr = new pr.d(rr),
-           tr = br(Lr),
-           {
-             frequencyIndex: sr,
-             sampleRate: Cr
-           } = kr(Lr),
-           Sr = Lr.readBits(4);
-         let Rr = null;
-         Sr >= 1 && Sr <= 7 && (Rr = Kr[Sr]);
-         let Nr = tr,
-           yr = !1,
- ... (10 more removed lines; see GitHub link above)
+     var qU = yU(2335),
+       RU = yU(1860);
+     const DU = new class {
+       constructor() {
+         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
+       }
+       save(UU, oU) {
+         UU !== this.userContext && this.sendHeld(), this.userContext = UU;
+         for (const [qU, RU] of oU) this.pending.set(qU, RU);
+         if (null !== this.timer) return;
+         const yU = this.lastSentAt + 1100 - Date.now();
+         yU <= 0 ? this.send(UU) : (this.timer = setTimeout((() => {
+           this.sendHeld()
+         }), yU), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
+           "hidden" === document.visibilityState && this.sendHeld()
+         }))))
+ ... (10 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L238-L358` → after: `L1305-L1308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1305-L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/252.js#L1305-L1308) · [Before (L238-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/252.js#L238-L358)

```diff
-         return null !== Rr && Rr > 1 && (yr = !1), {
-           objectType: tr,
-           coreObjectType: Nr,
-           frequencyIndex: sr,
-           channelConfiguration: Sr,
-           outputSampleRate: qr,
-           outputNumberOfChannels: yr && 1 === Rr ? 2 : Rr
-         }
-       },
-       br = rr => {
-         const Lr = rr.readBits(5);
-         return 31 === Lr ? 32 + rr.readBits(6) : Lr
-       },
-       kr = rr => {
-         const Lr = rr.readBits(4);
-         return 15 === Lr ? {
- ... (105 more removed lines; see GitHub link above)
+         }));
+         this.pending.clear(), this.lastSentAt = Date.now(), RU.b.updateCosmetics(UU, oU).catch((UU => {
+           console.error("Failed to update cosmetics", UU)
+         }))
```

#### 25. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L362` → after: `L1322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/252.js#L1322) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/252.js#L362)

```diff
-   42389: (rr, Lr, tr) => {
+   36540: (UU, oU, yU) => {
```

#### 26. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L364-L365` → after: `L1324-L1325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1324-L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/252.js#L1324-L1325) · [Before (L364-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/252.js#L364-L365)

```diff
-       d: () => Ur,
-       h: () => kr,
+       e: () => hU,
+       i: () => pU,
```

#### 27. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L371-L372` → after: `L1329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/252.js#L1329) · [Before (L371-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/252.js#L371-L372)

```diff
-       q: () => Zr,
-       r: () => vr,
+       s: () => TU,
```

#### 28. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L374-L392` → after: `L1331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/252.js#L1331) · [Before (L374-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/252.js#L374-L392)

```diff
-       v: () => jr,
-       z: () => Wr,
-       A: () => Gr,
-       E: () => dr,
-       B: () => wr,
-       G: () => Hr,
-       I: () => Br,
-       L: () => ur,
-       P: () => Or,
-       Q: () => yr,
-       U: () => qr,
-       W: () => zr,
-       X: () => NL,
-       Z: () => tL,
-       ab: () => mr,
-       eb: () => Xr,
- ... (3 more removed lines; see GitHub link above)
+       w: () => PU
```

#### 29. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L394-L7580` → after: `L1333-L1341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1333-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/252.js#L1333-L1341) · [Before (L394-L7580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/252.js#L394-L7580)

```diff
-     var pr = tr(42383),
-       sr = tr(42347),
-       Kr = tr(42395);
-     const Cr = [48e3, 44100, 32e3],
-       br = [24e3, 22050, 16e3];
-     var kr, Sr, Rr = tr(42378),
-       Nr = tr(42404);
-     ! function(rr) {
-       rr[rr.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", rr[rr.SLICE_DPA = 2] = "SLICE_DPA", rr[rr.SLICE_DPB = 3] = "SLICE_DPB", rr[rr.SLICE_DPC = 4] = "SLICE_DPC", rr[rr.IDR = 5] = "IDR", rr[rr.SEI = 6] = "SEI", rr[rr.SPS = 7] = "SPS", rr[rr.PPS = 8] = "PPS", rr[rr.AUD = 9] = "AUD", rr … [truncated]
-     }(kr || (kr = {})),
-     function(rr) {
-       rr[rr.RASL_N = 8] = "RASL_N", rr[rr.RASL_R = 9] = "RASL_R", rr[rr.BLA_W_LP = 16] = "BLA_W_LP", rr[rr.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", rr[rr.VPS_NUT = 32] = "VPS_NUT", rr[rr.SPS_NUT = 33] = "SPS_NUT", rr[rr.PPS_NUT = 34] = "PPS_NUT", rr[rr.AUD_NUT = 35] = "AUD_NUT",  … [truncated]
-     }(Sr || (Sr = {}));
-     const yr = function*(rr) {
-         let Lr = 0,
-           tr = -1;
- ... (7171 more removed lines; see GitHub link above)
+     var qU = yU(3439),
+       RU = yU(1909),
+       DU = yU(3444),
+       VU = yU(1913),
+       kU = yU(36544),
+       MU = yU(1493);
+ 
+     function ZU(UU, oU, yU) {
+       return !(0, qU.s)(UU, oU) && !(0, qU.E)(UU, oU, yU)
```

#### 30. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L7582-L7913` → after: `L1343-L1348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1343-L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/252.js#L1343-L1348) · [Before (L7582-L7913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/252.js#L7582-L7913)

```diff
-     class ir {
-       get microsecondTimestamp() {
-         return Math.trunc(pr.w * this.timestamp)
-       }
-       get microsecondDuration() {
-         return Math.trunc(pr.w * this.duration)
-       }
-       constructor(rr) {
-         if (this._closed = !1, Wr(rr)) {
-           if (null === rr.format) throw new TypeError("AudioData with null format is not supported.");
-           this._data = rr, this.format = rr.format, this.sampleRate = rr.sampleRate, this.numberOfFrames = rr.numberOfFrames, this.numberOfChannels = rr.numberOfChannels, this.timestamp = rr.timestamp / 1e6, this.duration = rr.numberOfFrames / rr.sampleRate
-         } else if (rr instanceof Fr) {
-           if (this._data = rr, rr._referenceCount++, this.format = rr.getFormat(), !Yr.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
-           if (this.sampleRate = rr.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
-           if (this.numberOfFrames = rr.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
-           if (this.numberOfChannels = rr.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
- ... (316 more removed lines; see GitHub link above)
+ 
+     function nU(UU, oU, yU, qU) {
+       return Object.entries(UU).filter((UU => {
+         let [RU, DU] = UU;
+         return oU[RU] !== DU && !ZU(RU, DU, yU) && !qU(RU, DU)
+       }))
```

#### 31. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L7915-L8118` → after: `L1350-L1352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1350-L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/252.js#L1350-L1352) · [Before (L7915-L8118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/252.js#L7915-L8118)

```diff
-     const nr = rr => {
-         switch (rr) {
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
-         }
- ... (188 more removed lines; see GitHub link above)
+ 
+     function TU(UU, oU) {
+       return !(0, qU.B)(UU, oU)
```

#### 32. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L8120-L8161` → after: `L1354-L1359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1354-L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/252.js#L1354-L1359) · [Before (L8120-L8161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/252.js#L8120-L8161)

```diff
-     const br = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
-       kr = rr => {
-         const Lr = br.exec(rr);
-         if (!Lr) throw new Error("Expected match.");
-         return 36e5 * Number(Lr[1] || "0") + 6e4 * Number(Lr[2]) + 1e3 * Number(Lr[3]) + Number(Lr[4])
-       },
-       Sr = rr => {
-         const Lr = Math.floor(rr / 36e5),
-           tr = Math.floor(rr % 36e5 / 6e4),
-           pr = Math.floor(rr % 6e4 / 1e3),
-           sr = rr % 1e3;
-         return Lr.toString().padStart(2, "0") + ":" + tr.toString().padStart(2, "0") + ":" + pr.toString().padStart(2, "0") + "." + sr.toString().padStart(3, "0")
-       }
-   },
-   42413: (rr, Lr, tr) => {
-     var pr;
- ... (26 more removed lines; see GitHub link above)
+ 
+     function hU(UU) {
+       return Object.entries(UU).filter((UU => {
+         let [oU, yU] = UU;
+         return !(0, qU.s)(oU, yU)
+       }))
```

#### 33. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L8163-L8203` → after: `L1361-L1366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1361-L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/252.js#L1361-L1366) · [Before (L8163-L8203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/252.js#L8163-L8203)

```diff
-     const br = 65536,
-       kr = 2 ** 32;
-     class Sr extends Cr {
-       constructor() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-         if (super(), this.buffer = null, this._maxPos = 0, !rr || "object" !== typeof rr) throw new TypeError("BufferTarget options, when provided, must be an object.");
-         if (void 0 !== rr.onFinalize && "function" !== typeof rr.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
-         if (this._options = rr, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
-           this._buffer = new ArrayBuffer(br, {
-             maxByteLength: kr
-           })
-         } catch {
-           this._buffer = new ArrayBuffer(br), this._supportsResize = !1
-         } else this._buffer = new ArrayBuffer(br);
-         this._bytes = new Uint8Array(this._buffer)
-       }
- ... (25 more removed lines; see GitHub link above)
+ 
+     function PU(UU, oU) {
+       return TU(UU, oU) && hU(UU).some((UU => {
+         let [yU, RU] = UU;
+         return (0, qU.E)(yU, RU, oU)
+       }))
```

#### 34. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L8205-L8214` → after: `L1368-L1370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1368-L1370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/252.js#L1368-L1370) · [Before (L8205-L8214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/252.js#L8205-L8214)

```diff
-     class Rr extends Cr {
-       _start() {}
-       _write(rr, Lr) {
-         this._dispatchWrite(Lr, Lr + rr.byteLength)
-       }
-       async _flush() {}
-       async _finalize() {
-         this._emit("finalized")
-       }
-       async _close() {}
+ 
+     function pU(UU) {
+       return RU.j.find((oU => (0, RU.e)(oU) === UU))
```

#### 35. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L8216-L8233` → after: `L1372-L1374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1372-L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/252.js#L1372-L1374) · [Before (L8216-L8233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/252.js#L8216-L8233)

```diff
-     class Nr extends Cr {
-       constructor(rr, Lr) {
-         super(), this._baseTarget = rr, this._offset = Lr
-       }
-       _start() {}
-       _write(rr, Lr) {
-         this._baseTarget._write(rr, this._offset + Lr), this._dispatchWrite(Lr, Lr + rr.byteLength)
-       }
-       _flush() {
-         return this._baseTarget._flush()
-       }
-       async _finalize() {
-         this._emit("finalized")
-       }
-       async _close() {}
-       _setMonotonicity(rr) {
- ... (2 more removed lines; see GitHub link above)
+ 
+     function mU(UU, oU) {
+       return RU.p.includes(UU) && null === (0, qU.k)(UU, oU)
```

#### 36. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L8235-L8239` → after: `L1376-L1381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1376-L1381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/252.js#L1376-L1381) · [Before (L8235-L8239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/252.js#L8235-L8239)

```diff
-     class yr {
-       constructor(rr, Lr) {
-         if (this.rootPath = rr, this.getTarget = Lr, "string" !== typeof rr) throw new TypeError("rootPath must be a string.");
-         if ("function" !== typeof Lr) throw new TypeError("getTarget must be a function.")
-       }
+ 
+     function CU(UU, oU, yU) {
+       var RU;
+       if (!ZU(UU, oU, yU)) return null;
+       const VU = (0, DU.o)(UU, oU).cosmeticPack;
+       return mU(VU, yU) ? VU : null !== (RU = (0, qU.d)(UU, oU).find((UU => mU(UU, yU)))) && void 0 !== RU ? RU : null
```

#### 37. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L8241-L8288` → after: `L1383-L1412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1383-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/252.js#L1383-L1412) · [Before (L8241-L8288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/252.js#L8241-L8288)

```diff
-   },
-   42404: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => pr
-     });
-     const pr = "Mediabunny v1.61.3"
-   },
-   42410: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       d: () => sr
-     });
-     var pr = tr(42347);
-     class sr {
-       constructor(rr, Lr) {
-         if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, rr._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
-         this.target = rr, rr._setMonotonicity(Lr), rr._writerAcquired = !0
- ... (32 more removed lines; see GitHub link above)
+ 
+     function wU(UU, oU, yU) {
+       const DU = function(UU, oU) {
+           for (const [RU, DU] of Object.entries(VU.c)) {
+             var yU;
+             if (!(0, kU.e)(DU.cosmetics, UU) || !TU(DU.cosmetics, oU)) continue;
+             const VU = null !== (yU = pU(RU)) && void 0 !== yU ? yU : DU.cosmeticPack;
+             if (Object.entries(DU.cosmetics).every((UU => {
+                 let [yU, RU] = UU;
+                 return !ZU(yU, RU, oU) || (0, qU.b)(VU, yU, RU)
+               })) && mU(VU, oU)) return VU
+           }
+           return null
+         }(oU, yU),
+         nU = null === DU ? [] : [{
+           kind: "characters",
+ ... (14 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/253.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/253.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db)

#### 1. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/253.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/253.js#L4-L6)

```diff
-   43794: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       default: () => Kr
+   36592: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => kU,
+       d: () => DU,
+       g: () => RU
```

#### 2. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L8-L9` → after: `L10-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/253.js#L10-L14) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/253.js#L8-L9)

```diff
-     var pr = tr(38044),
-       sr = tr.n(pr);
+     let qU = "/";
+ 
+     function RU(UU) {
+       qU = UU
+     }
```

#### 3. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L12` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/253.js#L17) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/253.js#L12)

```diff
-       return sr()('/*! For license information please see replayMoments.worker.acb17cbf.worker.js.LICENSE.txt */\n(()=>{var rr={13:(rr,Lr,tr)=>{var pr=tr(18),sr=tr(38);rr.exports={Protocol:pr.Service,assemble:pr.assembleProtocol},sr.copyOwnProperties(pr,rr.exports)},18:(rr,Lr,tr) … [truncated]
+       return qU
```

#### 4. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L14-L18` → after: `L19-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L19-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/253.js#L19-L22) · [Before (L14-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/253.js#L14-L18)

```diff
-   },
-   38044: rr => {
-     rr.exports = function(rr, Lr, tr, pr) {
-       var sr = self || window;
-       try {
+     let VU = !1;
+     async function kU(UU, oU) {
+       if (!VU) {
+         VU = !0;
```

#### 5. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L20-L29` → after: `L24-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L24-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/253.js#L24-L36) · [Before (L20-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/253.js#L20-L29)

```diff
-           var Kr;
-           try {
-             Kr = new sr.Blob([rr])
-           } catch (Sr) {
-             (Kr = new(sr.BlobBuilder || sr.WebKitBlobBuilder || sr.MozBlobBuilder || sr.MSBlobBuilder)).append(rr), Kr = Kr.getBlob()
-           }
-           var Cr = sr.URL || sr.webkitURL,
-             br = Cr.createObjectURL(Kr),
-             kr = new sr[Lr](br, tr);
-           return Cr.revokeObjectURL(br), kr
+           const [{
+             reloadBloxd: qU
+           }, {
+             NotificationProvider: RU
+           }] = await Promise.all([Promise.resolve().then((() => yU(2105))), Promise.resolve().then((() => yU(1687)))]);
+           if (!UU || !0 === await RU.showPromptPopup({
+               title: "Unsaved changes",
+               subtitle: "Exit and lose your unsaved changes?",
+               confirmText: "Exit",
+               destructive: !0,
+               cancelText: "Cancel",
+               unlockPointerKey: "replayExitUnsavedChanges"
+             }).getResult()) return void qU(oU)
```

#### 6. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L31` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/253.js#L38) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/253.js#L31)

```diff
-           return new sr[Lr]("data:application/javascript,".concat(encodeURIComponent(rr)), tr)
+           console.error("Leaving the replay failed", qU)
```

#### 7. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L33-L35` → after: `L40-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L40-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/253.js#L40-L108) · [Before (L33-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/253.js#L33-L35)

```diff
-       } catch (Sr) {
-         if (!pr) throw Error("Inline worker is not supported");
-         return new sr[Lr](pr, tr)
+         VU = !1
+       }
+     }
+   },
+   44124: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => nU,
+       d: () => VU,
+       g: () => MU,
+       k: () => DU,
+       o: () => kU,
+       r: () => ZU
+     });
+     let qU = null,
+       RU = null;
+ 
+ ... (53 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/254.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/254.js` (47 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6)

#### 1. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L4-L7` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/254.js#L4-L7) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/254.js#L4-L7)

```diff
-   54804: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       loadGlbAsset: () => uL,
-       loadGlbTree: () => fL
+   36623: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => RU,
+       f: () => DU
```

#### 2. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L9-L42` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/254.js#L9) · [Before (L9-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/254.js#L9-L42)

```diff
-     var pr = tr(40150),
-       sr = tr(144),
-       Kr = tr(1338);
- 
-     function Cr(rr) {
-       return (0, sr.isDiscordClient)() ? `https://${Kr.e.discordDomain}/${rr.href}` : rr.href
-     }
-     const br = {
-       scriptUrl: Cr(new tr.U(tr(54812))),
-       wasmBinaryUrl: Cr(new tr.U(tr(54819)))
-     };
-     var kr = tr(2627),
-       Sr = tr(38044),
-       Rr = tr.n(Sr);
- 
-     function Nr() {
- ... (18 more removed lines; see GitHub link above)
+     var qU = yU(5101);
```

#### 3. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L45-L345` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/254.js#L12-L13) · [Before (L45-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/254.js#L45-L345)

```diff
-       if (!Zr) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
-       const {
-         scriptUrl: rr,
-         wasmBinaryUrl: Lr
-       } = Zr;
-       return vr ??= (0, kr.E)(Lr), vr.catch((() => {
-         vr = null
-       })), gr.workersStarted++, Promise.all([vr, (0, Br.l)()]).then((Lr => {
-         let [tr] = Lr;
-         return new Promise(((Lr, pr) => {
-           const sr = new Nr;
-           sr.onerror = rr => {
-             sr.onmessage = null, sr.onerror = null, sr.terminate(), pr(new Error("Draco: the decode worker failed to start" + (rr.message ? `: ${rr.message}` : " (its script did not load)")))
-           }, sr.onmessage = rr => {
-             let {
-               data: tr
- ... (285 more removed lines; see GitHub link above)
+       if ("undefined" === typeof BroadcastChannel) return null;
+       const UU = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
```

#### 4. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L347-L359` → after: `L15-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L15-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/254.js#L15-L20) · [Before (L347-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/254.js#L347-L359)

```diff
-         Kr = await Lr(sr.bufferView.bytes, sr.attributeIds, sr.expected)
-       } catch (Sr) {
-         throw new ir.g(`Draco decoding failed: ${Sr instanceof Error?Sr.message:String(Sr)}`)
-       }
-       const {
-         vertices: Cr,
-         indices: br,
-         components: kr
-       } = sr.expected;
-       if (Kr.totalVertices !== Cr || (null !== (tr = null === (pr = Kr.indices) || void 0 === pr ? void 0 : pr.length) && void 0 !== tr ? tr : 0) !== br || Kr.attributes.some((rr => rr.size !== kr[rr.kind] || rr.data.length !== Cr * rr.size))) throw new ir.g("Draco decoding gave  … [truncated]
-       for (const Rr of Kr.attributes) {
-         const rr = sr.normalized[Rr.kind];
-         void 0 !== rr && (Rr.normalized = rr)
+         const oU = new BroadcastChannel(qU.h);
+         oU.postMessage({
+           stored: UU
+         }), oU.close()
+       } catch {
+         return null
```

#### 5. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L372-L376` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/254.js#L26-L27) · [Before (L372-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/254.js#L372-L376)

```diff
-       const Lr = rr.bufferView,
-         tr = 5125 === rr.componentType ? Uint32Array : Uint16Array,
-         pr = Lr.bytes.buffer,
-         sr = Lr.bytes.byteOffset + (rr.byteOffset || 0);
-       return sr % tr.BYTES_PER_ELEMENT !== 0 ? new tr(pr.slice(sr, sr + rr.count * tr.BYTES_PER_ELEMENT), 0) : new tr(pr, sr, rr.count)
+       const oU = "object" === typeof UU && null !== UU ? UU.stored : null;
+       return "string" === typeof oU ? oU : null
```

#### 6. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L378-L388` → after: `L29-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L29-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/254.js#L29-L47) · [Before (L378-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/254.js#L378-L388)

```diff
- 
-     function Or(rr, Lr) {
-       if (rr.min && rr.max) return [new Float64Array(rr.min), new Float64Array(rr.max)];
-       const tr = Lr.find((rr => {
-           let {
-             kind: Lr
-           } = rr;
-           return "position" === Lr
-         })),
-         pr = tr ? (0, Fr.l)(tr, rr.count) : new Float32Array(0);
-       return (0, Fr.z)(pr.length / 3, ((rr, Lr) => pr[3 * rr + Lr]))
+   },
+   36621: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => VU,
+       e: () => RU,
+       f: () => DU
+     });
+     var qU = yU(5101);
+     async function RU(UU, oU, yU) {
+       let RU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
+       const DU = VU(await UU.getItem(qU.c, oU));
+       if (null === DU || RU()) return null;
+       const kU = await UU.getItem(qU.e, oU);
+       return RU() ? null : (await async function(UU) {
+         await Promise.all([UU.removeItem(qU.c), UU.removeItem(qU.e)])
+       }(UU).catch(yU), {
+ ... (3 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L392-L427` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/254.js#L51-L53) · [Before (L392-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/254.js#L392-L427)

```diff
-       const Lr = rr.attributes.map((rr => {
-           var Lr, tr;
-           let {
-             kind: pr,
-             accessor: sr
-           } = rr;
-           const {
-             bufferView: Kr,
-             numComponents: Cr
-           } = sr;
-           if (!Kr) {
-             return {
-               kind: pr,
-               data: Pr(sr, (() => new Float32Array(Cr * sr.count))),
-               offset: 0,
-               stride: 4 * Cr,
- ... (20 more removed lines; see GitHub link above)
+       return (0, qU.o)() ? Promise.resolve(null) : RU(UU, !1, (UU => {
+         console.error("Error removing temporary texture pack: ", UU)
+       }), qU.o)
```

#### 8. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L431-L451` → after: `L56-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L56-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/254.js#L56-L59) · [Before (L431-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/254.js#L431-L451)

```diff
-     function Ir(rr, Lr) {
-       const tr = Lr.attributes.map((rr => {
-         let {
-           kind: Lr,
-           data: tr,
-           size: pr,
-           byteOffset: sr,
-           byteStride: Kr,
-           normalized: Cr
-         } = rr;
-         return {
-           kind: Lr,
-           data: tr,
-           offset: sr,
-           stride: Kr,
-           components: pr,
- ... (5 more removed lines; see GitHub link above)
+     function VU(UU) {
+       if ("object" !== typeof UU || null === UU) return null;
+       const oU = UU.metaData;
+       return "object" !== typeof oU || null === oU || "string" !== typeof oU.id ? null : UU
```

#### 9. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L453` → after: `L61-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/254.js#L61-L62) · [Before (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/254.js#L453)

```diff
- 
+   },
+   57043: (UU, oU, yU) => {
```

#### 10. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L455-L456` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/254.js#L64) · [Before (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/254.js#L455-L456)

```diff
-       const Lr = rr.lastIndexOf("/");
-       return Lr < 0 ? rr : rr.substring(Lr + 1)
+       return null === UU.gameSource ? "player" : "customGame"
```

#### 11. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L460-L461` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/254.js#L75) · [Before (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/254.js#L460-L461)

```diff
-       const Lr = rr.lastIndexOf("/");
-       return Lr < 0 ? "" : rr.substring(0, Lr + 1)
+       return "" === UU || "string" === typeof UU && RU.test(UU)
```

#### 12. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L465-L485` → after: `L79-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L79-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/254.js#L79-L89) · [Before (L465-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/254.js#L465-L485)

```diff
-       return rr.name || `node${rr.index}`
-     }
-     const mr = {
-         rotation: [0, 1, 0, 0],
-         scale: [1, 1, -1]
-       },
-       Gr = {
-         9728: 12,
-         9729: 2,
-         9984: 9,
-         9985: 11,
-         9986: 10
-       },
-       Qr = {
-         9728: 1,
-         9729: 7,
- ... (5 more removed lines; see GitHub link above)
+       return "object" === typeof UU && null !== UU && ("earth" === UU.type || Object.entries(UU).every((UU => {
+         let [oU, yU] = UU;
+         return "type" === oU || DU(yU)
+       })))
+     }
+     const kU = /(?:src|image|image-set|cross-fade)\(/i,
+       MU = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
+       ZU = /url\(/gi,
+       nU = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
+       TU = new Set([...nU.map((UU => new URL(UU).origin)), "https://fonts.gstatic.com"]),
+       hU = new Set(["https://i.imgur.com/MEcjBFQ.png"]);
```

#### 13. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L488-L490` → after: `L92-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L92-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/254.js#L92-L110) · [Before (L488-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/254.js#L488-L490)

```diff
-       var Lr, tr, pr, sr;
-       const Kr = null !== (Lr = rr.minFilter) && void 0 !== Lr ? Lr : 9987;
-       return 9729 === (null !== (tr = rr.magFilter) && void 0 !== tr ? tr : 9729) ? null !== (pr = Gr[Kr]) && void 0 !== pr ? pr : 3 : null !== (sr = Qr[Kr]) && void 0 !== sr ? sr : 4
+       var oU, yU;
+       if (UU.includes("\\") || kU.test(UU)) return !0;
+       const qU = [...UU.matchAll(MU)];
+       return qU.length !== (null !== (oU = null === (yU = UU.match(ZU)) || void 0 === yU ? void 0 : yU.length) && void 0 !== oU ? oU : 0) || !qU.every((UU => {
+         var oU, yU, qU;
+         let {
+           groups: RU
+         } = UU;
+         return function(UU) {
+           try {
+             return nU.every((oU => {
+               const yU = new URL(UU, oU);
+               return "data:" === yU.protocol || TU.has(yU.origin) || hU.has(yU.href)
+             }))
+           } catch {
+             return !1
+ ... (3 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L498-L499` → after: `L114-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L114-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/254.js#L114-L117) · [Before (L498-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/254.js#L498-L499)

```diff
-       var Lr;
-       return null !== (Lr = zr[null !== rr && void 0 !== rr ? rr : 10497]) && void 0 !== Lr ? Lr : 1
+       var oU, yU, qU, RU, kU, MU, ZU;
+       const nU = [...Object.values(null !== (oU = UU.textureOverrides) && void 0 !== oU ? oU : {}), ...Object.values(null !== (yU = UU.modelOverrides) && void 0 !== yU ? yU : {})],
+         TU = [...Object.values(null !== (qU = null === (RU = UU.customCss) || void 0 === RU ? void 0 : RU.fontFaces) && void 0 !== qU ? qU : {}), ...Object.values(null !== (kU = null === (MU = UU.customCss) || void 0 === MU ? void 0 : MU.classStyles) && void 0 !== kU ? kU : {})]. … [truncated]
+       return !nU.every(DU) || !Object.values(null !== (ZU = UU.skyBoxes) && void 0 !== ZU ? ZU : {}).every(VU) || TU.some((UU => "string" === typeof UU && PU(UU)))
```

#### 15. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L502-L503` → after: `L120-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L120-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/254.js#L120-L137) · [Before (L502-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/254.js#L502-L503)

```diff
-     function rL(rr) {
-       return 9728 === rr.minFilter || 9729 === rr.minFilter
+     function mU(UU, oU) {
+       if (null === UU || "player" === oU || !pU(UU)) return UU;
+       const yU = {
+         ...UU
+       };
+       return UU.textureOverrides && (yU.textureOverrides = wU(UU.textureOverrides, DU, "texture")), UU.modelOverrides && (yU.modelOverrides = wU(UU.modelOverrides, DU, "model")), UU.skyBoxes && (yU.skyBoxes = wU(UU.skyBoxes, VU, "sky")), UU.customCss && (yU.customCss = function(U … [truncated]
+         const oU = UU => wU(UU, (UU => "string" === typeof UU && !PU(UU)), "CSS"),
+           {
+             fontFaces: yU,
+             classStyles: qU
+           } = CU(UU) ? UU : {},
+           RU = {};
+         for (const [DU, VU] of Object.entries(CU(qU) ? qU : {})) RU[DU] = oU(VU);
+         return {
+           fontFaces: (Array.isArray(yU) ? yU : []).map(oU),
+           classStyles: RU
+ ... (2 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L507-L513` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/254.js#L141) · [Before (L507-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/254.js#L507-L513)

```diff
-       var Lr, tr, pr;
-       const sr = Float64Array.from(null !== (Lr = rr.scale) && void 0 !== Lr ? Lr : [1, 1, 1]);
-       return rr.hasCamera && (sr[0] = -1), {
-         translation: Float64Array.from(null !== (tr = rr.translation) && void 0 !== tr ? tr : [0, 0, 0]),
-         rotation: Float64Array.from(null !== (pr = rr.rotation) && void 0 !== pr ? pr : [0, 0, 0, 1]),
-         scale: sr
-       }
+       return "object" === typeof UU && null !== UU && !Array.isArray(UU)
```

#### 17. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L516-L523` → after: `L144-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L144-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/254.js#L144-L160) · [Before (L516-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/254.js#L516-L523)

```diff
-     function tL(rr, Lr) {
-       let {
-         translation: tr,
-         rotation: pr,
-         scale: sr
-       } = rr;
-       const Kr = new Float32Array(16);
-       return (0, Yr.c)(sr, 0, pr, 0, tr, 0, Kr), Lr && (0, Yr.l)(Kr, Lr, 0, Kr), Kr
+     function wU(UU, oU, yU) {
+       const qU = Object.entries(CU(UU) ? UU : {}),
+         RU = qU.filter((UU => {
+           let [, yU] = UU;
+           return !oU(yU)
+         }));
+       if (RU.length > 0) {
+         const UU = RU.map((UU => {
+           let [oU] = UU;
+           return oU
+         }));
+         console.warn(`Ignoring a custom game texture pack's ${yU} files that name another site: ${UU.join(", ")}`)
+       }
+       return Object.fromEntries(qU.filter((UU => {
+         let [, yU] = UU;
+         return oU(yU)
+ ... (1 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L526-L553` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/254.js#L184-L185) · [Before (L526-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/254.js#L526-L553)

```diff
-       constructor(rr, Lr, tr, pr) {
-         this.model = rr, this.decode = Lr, this.fileInfo = tr, this.uniqueRootUrl = pr, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
-         const sr = new Set,
-           Kr = (Lr, tr) => {
-             const pr = rr.nodes[Lr];
-             if (this.parents.has(pr)) throw new ir.g(`/nodes/${Lr}: Invalid recursive node hierarchy`);
-             this.parents.set(pr, tr);
-             const Cr = null === pr.mesh ? [] : rr.meshes[pr.mesh].primitives,
-               br = Cr.map((rr => {
-                 const Lr = Cr.length > 1;
-                 return {
-                   name: Lr ? `${hr(pr)}_primitive${rr.index}` : hr(pr),
-                   node: pr,
-                   primitive: rr,
-                   part: Lr,
-                   geometry: null
- ... (12 more removed lines; see GitHub link above)
+       constructor(UU) {
+         this.host = UU, this.ready = void 0, this.state = PU, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks =  … [truncated]
```

#### 19. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L555-L563` → after: `L187-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L187-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/254.js#L187-L190) · [Before (L555-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/254.js#L555-L563)

```diff
-       decodeGeometries() {
-         const rr = new Map;
-         return Promise.all(this.primitives.map((async Lr => {
-           const {
-             primitive: tr
-           } = Lr, pr = tr.draco;
-           let sr = pr ? rr.get(pr.bufferView.index) : Promise.resolve(Ar(tr));
-           sr || (sr = Jr(tr, this.decode).then((rr => Ir(tr, rr))), rr.set(pr.bufferView.index, sr)), Lr.geometry = await sr
-         })))
+       readyWithin(UU) {
+         return Promise.race([this.ready, new Promise((oU => {
+           setTimeout(oU, UU)
+         }))])
```

#### 20. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L565-L595` → after: `L192-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/254.js#L192-L193) · [Before (L565-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/254.js#L565-L595)

```diff
-       parentOf(rr) {
-         var Lr;
-         return null !== (Lr = this.parents.get(rr)) && void 0 !== Lr ? Lr : null
-       }
-       meshesUnder(rr) {
-         const Lr = this.model.nodes.filter((rr => this.uses.has(rr)));
-         for (const pr of Lr) {
-           const Lr = this.uses.get(pr),
-             tr = Lr.find((Lr => Lr.name === rr));
-           if (tr) return 1 === Lr.length ? this.subtree(pr) : this.own.get(pr).includes(tr) ? [tr] : []
-         }
-         const tr = Lr.find((Lr => 1 !== this.uses.get(Lr).length && hr(Lr) === rr));
-         return tr ? this.subtree(tr) : null
-       }
-       subtree(rr) {
-         return [...this.own.get(rr), ...rr.children.flatMap((rr => this.subtree(this.model.nodes[rr])))]
- ... (15 more removed lines; see GitHub link above)
+       current() {
+         return this.state
```

#### 21. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L597-L632` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/254.js#L195) · [Before (L597-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/254.js#L597-L632)

```diff
-       imageUrl(rr) {
-         return function(rr, Lr, tr) {
-           let {
-             name: pr
-           } = Lr;
-           return `data:${rr}${pr}#image${tr}`
-         }(this.uniqueRootUrl, this.fileInfo, rr)
-       }
-       textureDesc(rr, Lr) {
-         var tr;
-         let {
-           texture: pr,
-           transform: sr
-         } = rr;
-         const {
-           sampler: Kr,
- ... (20 more removed lines; see GitHub link above)
+       playerState() {
```

#### 22. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L634-L650` → after: `L197-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/254.js#L197-L198) · [Before (L634-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/254.js#L634-L650)

```diff
-           url: this.imageUrl(Cr),
-           noMipmap: rL(Kr),
-           invertY: !1,
-           samplingMode: Vr(Kr),
-           data: {
-             bytes: br.bytes,
-             mimeType: kr,
-             label: Sr,
-             context: `/textures/${pr}`
-           },
-           sets: {
-             wrapU: Ur(Kr.wrapS),
-             wrapV: Ur(Kr.wrapT),
-             ...Rr,
-             coordinatesIndex: null !== (tr = null === sr || void 0 === sr ? void 0 : sr.texCoord) && void 0 !== tr ? tr : 0,
-             hasAlpha: Lr
- ... (1 more removed lines; see GitHub link above)
+           pack: this.playerPack,
+           gameSource: null
```

#### 23. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L653-L715` → after: `L201-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L201-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/254.js#L201-L204) · [Before (L653-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/254.js#L653-L715)

```diff
-     }
-     async function sL(rr, Lr, tr, pr, sr, Kr) {
-       let Cr = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
-       const br = function(rr, Lr, tr) {
-           return "string" !== typeof Lr ? {
-             url: "",
-             rootUrl: rr,
-             name: tr()
-           } : Lr ? Lr.startsWith("data:") ? {
-             url: Lr,
-             rootUrl: rr,
-             name: ""
-           } : rr ? {
-             url: rr + Lr,
-             rootUrl: rr,
-             name: Lr
- ... (47 more removed lines; see GitHub link above)
+       onPlayerPackChange(UU) {
+         return this.ownListeners.add(UU), () => {
+           this.ownListeners.delete(UU)
+         }
```

#### 24. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L717-L719` → after: `L206-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/254.js#L206-L207) · [Before (L717-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/254.js#L717-L719)

```diff
-       viewBytes(rr) {
-         let Lr = this.viewData.get(rr.index);
-         return Lr || (Lr = this.bufferData.then((() => rr.bytes)), this.viewData.set(rr.index, Lr)), Lr
+       isUsingCustomGameTexturePack(UU) {
+         return (0, TU.f)(this.state, UU)
```

#### 25. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L721-L723` → after: `L209-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L209-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/254.js#L209-L210) · [Before (L721-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/254.js#L721-L723)

```diff
-       viewBuffer(rr) {
-         let Lr = this.viewBuffers.get(rr.index);
-         return Lr || (Lr = this.viewBytes(rr).then((rr => new((0, KL.e)().BN)(this.Se.zB(), rr, !1))), this.viewBuffers.set(rr.index, Lr)), Lr
+       setGamePackConfirm(UU) {
+         this.confirmGamePack = UU
```

#### 26. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L725-L733` → after: `L212-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L212-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/254.js#L212-L216) · [Before (L725-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/254.js#L725-L733)

```diff
-       vertexBuffer(rr, Lr) {
-         const {
-           kind: tr,
-           data: pr
-         } = Lr, sr = `${rr.index}:${tr}`;
-         let Kr = this.vertexBuffers.get(sr);
-         if (!Kr) {
-           const Cr = rr.bufferView;
-           Kr = Cr ? this.viewBuffer(Cr).then((rr => this.layoutVertexBuffer(rr, Lr))) : Promise.resolve(pr).then((rr => new((0, KL.e)().VertexBuffer)(this.Se.zB(), rr, tr, !1))), this.vertexBuffers.set(sr, Kr)
+       subscribe(UU) {
+         return this.listeners.set(UU, null), this.ready.then((() => {
+           this.deliver(UU)
+         })), () => {
+           this.listeners.delete(UU)
```

#### 27. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L737-L752` → after: `L219-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L219-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/254.js#L219-L234) · [Before (L737-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/254.js#L737-L752)

```diff
-       layoutVertexBuffer(rr, Lr) {
-         let {
-           kind: tr,
-           offset: pr,
-           stride: sr,
-           components: Kr,
-           glType: Cr,
-           isNormalized: br
-         } = Lr;
-         const kr = this.Se.zB();
-         return new((0, KL.e)().VertexBuffer)(kr, rr, tr, !1, void 0, sr, void 0, pr, Kr, Cr, br, !0, void 0, !0)
-       }
-       load(rr, Lr, tr) {
-         const pr = (0, CL.f)(tr),
-           sr = rr => {
-             pr || (tr._delayInfo = tr._delayInfo || [], -1 === tr._delayInfo.indexOf(rr) && tr._delayInfo.push(rr))
+       async setPlayerPack(UU) {
+         const oU = CU(UU) ? null : UU;
+         this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(oU), this.change({
+           pack: oU,
+           gameSource: null
+         }, !1);
+         const yU = await this.storePlayerPack(oU);
+         return yU && this.announce(), yU
+       }
+       async packForGame(UU, oU, yU) {
+         let RU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
+         await this.readyWithin(Math.max(0, (null !== yU && void 0 !== yU ? yU : performance.now() + nU.b) - performance.now()));
+         const DU = ++this.picks,
+           VU = () => this.Np || this.picks !== DU || !RU(),
+           kU = () => {
+             this.Np || this.picks !== DU || RU() || this.usePlayerPack()
```

#### 28. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L754-L763` → after: `L236-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L236-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/254.js#L236-L250) · [Before (L754-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/254.js#L754-L763)

```diff
-           Kr = Lr.draco;
-         if (Kr) {
-           for (const rr in Kr.attributeIds) sr(rr);
-           let Cr = this.dracoGeometry.get(Kr.bufferView.index);
-           return Cr || (Cr = this.viewBytes(Kr.bufferView).then((async () => {
-             let sr;
-             try {
-               sr = await Jr(Lr, this.decode)
-             } catch (kr) {
-               throw new ir.g(`${rr}: ${kr instanceof Error?kr.message:String(kr)}`)
+           MU = (0, qU.m)(UU) ? (0, qU.q)(UU) : null;
+         if (null === MU) return void this.usePlayerPack();
+         let TU = null,
+           PU = null;
+         const pU = function(UU) {
+           let oU;
+           const yU = new Promise(((yU, qU) => {
+             oU = setTimeout((() => {
+               qU(new Error(`no answer in ${UU} ms`))
+             }), UU)
+           }));
+           return yU.catch((() => {})), {
+             passed: yU,
+             clear: () => {
+               clearTimeout(oU)
```

#### 29. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L792-L833` → after: `L253-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L253-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/254.js#L253-L262) · [Before (L792-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/254.js#L792-L833)

```diff
-           kr.setVerticesBuffer(rr, br.vertexCount)
-         })));
-         return (0, bL.f)(Lr) && (tr.hasVertexAlpha = !0), Promise.all(Cr).then((() => (kr.link(br), kr)))
-       }
-     }
-     var NL, yL = tr(39517),
-       qL = tr(39277),
-       BL = tr(40142),
-       aL = tr(39399),
-       eL = tr(39492),
-       ZL = tr(2600),
-       vL = tr(39447);
- 
-     function wL(rr, Lr) {
-       rr.metadata = rr.metadata || {};
-       const tr = rr._internalMetadata = rr._internalMetadata || {},
- ... (26 more removed lines; see GitHub link above)
+         }(2e4);
+         try {
+           const UU = await Promise.race([oU.packKey(MU), pU.passed]);
+           if (null !== UU && this.onGamePack && this.state.gameSource === UU) return void kU();
+           if (null !== UU && UU === this.skippedKey) return void(this.Np || this.picks !== DU || this.usePlayerPack());
+           TU = null === UU ? null : await Promise.race([mU(MU, UU, oU), pU.passed])
+         } catch (KU) {
+           const UU = !this.Np && this.picks === DU && this.holdsOtherGamePack(MU);
+           this.host.warn(`the texture pack of ${MU} didn't load: ${UU?"the player's own shows":"the pack in play stays"}`, KU), UU && this.usePlayerPack(), kU(), PU = {
+             error: KU
```

#### 30. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L836-L847` → after: `L267-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L267-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/254.js#L267-L289) · [Before (L836-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/254.js#L836-L847)

```diff
-       }
-       getNodes() {
-         return [...this.meshes, ...this.transformNodes]
-       }
-       addAllToScene() {
-         if (this.release) {
-           this.release(), this.release = null;
-           for (const rr of this.meshes) this.Se.mKr(rr);
-           for (const rr of this.materials) this.Se.addMaterial(rr);
-           for (const rr of this.geometries) this.Se.addGeometry(rr);
-           for (const rr of this.transformNodes) this.Se.addTransformNode(rr);
-           for (const rr of this.textures) this.Se.addTexture(rr)
+         if (null !== PU) return void(VU() || this.isUsingCustomGameTexturePack(MU) || !await this.retryAfterFailure(MU, PU.error) || VU() || await this.packForGame(UU, oU, void 0, RU));
+         if (VU()) return void kU();
+         null !== TU && (0, ZU.f)(TU.pack) && (this.host.warn(`the texture pack of ${MU} names files on other sites: the player's own shows`, null), TU = null);
+         const CU = null !== TU && null !== this.playerPack && (0, hU.b)(TU.pack, this.playerPack),
+           wU = null === TU || CU || await this.confirmed(TU.pack, MU) ? null : TU.key;
+         VU() ? kU() : (null !== wU && (this.skippedKey = wU, TU = null), null === TU ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
+           pack: TU.pack,
+           gameSource: TU.key
+         }, !0)))
+       }
+       endGamePack() {
+         this.picks++, this.usePlayerPack()
+       }
+       holdsOtherGamePack(UU) {
+         return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(UU)
+       }
+ ... (7 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L850` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/254.js#L292) · [Before (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/254.js#L850)

```diff
-       dispose() {
+       async retryAfterFailure(UU, oU) {
```

#### 32. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L852-L854` → after: `L294-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L294-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/254.js#L294-L299) · [Before (L852-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/254.js#L852-L854)

```diff
-         for (const Lr of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
-           for (const rr of Lr.slice()) rr.dispose();
-           Lr.length = 0
+         const qU = null === (yU = this.confirmGamePack) || void 0 === yU ? void 0 : yU.failed;
+         if (void 0 === qU) return !1;
+         try {
+           return await qU(UU, oU)
+         } catch (oU) {
+           return this.host.warn(`the texture pack failure prompt of ${UU} failed: the pack is skipped`, oU), !1
```

#### 33. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L858-L866` → after: `L302-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L302-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/254.js#L302-L307) · [Before (L858-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/254.js#L858-L866)

```diff
-     }
-     class cL {
-       constructor(rr, Lr, tr, pr, sr, Kr, Cr) {
-         this.asset = rr, this.Se = Lr, this.tree = tr, this.geometryData = sr, this.materials = Kr, this.lite = Cr, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = pr ? tr : null
-       }
-       create(rr) {
-         if (this.lite) return rr();
-         const Lr = this.Se;
-         Lr._blockEntityCollection = !!this.container;
+       async readPlayerPack() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         if (null !== UU && this.ownAnnouncements.delete(UU)) return;
+         await this.ready;
+         const oU = this.ownChanges;
+         let yU;
```

#### 34. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L868-L871` → after: `L309-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L309-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/254.js#L309-L311) · [Before (L868-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/254.js#L868-L871)

```diff
-           const Lr = rr();
-           return this.container && (Lr._parentContainer = this.container), Lr
-         } finally {
-           Lr._blockEntityCollection = !1
+           yU = await this.host.store.getItem(VU.b, !0)
+         } catch (RU) {
+           return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", RU)
```

#### 35. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L874-L875` → after: `L323-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L323-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/254.js#L323-L324) · [Before (L874-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/254.js#L874-L875)

```diff
-       node(rr, Lr) {
-         return this.create((() => this.lite ? Lr ? (0, BL.d)(this.lite, rr) : (0, BL.r)(this.lite, rr) : Lr ? new((0, KL.e)().Mesh)(rr, this.Se) : new((0, KL.e)().TransformNode)(rr, this.Se)))
+       dispose() {
+         this.Np = !0, this.listeners.clear()
```

#### 36. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L877` → after: `L326-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L326-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/254.js#L326-L343) · [Before (L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/254.js#L877)

```diff
-       async load() {
+       async readStored() {
+         const {
+           store: UU,
+           warn: oU
+         } = this.host;
+         await Promise.all([!1 === this.host.oneShot ? void 0 : (0, MU.e)(UU, !0, (UU => {
+           oU("the custom game's texture pack wasn't removed from storage", UU)
+         })).then((UU => {
+           this.takeOneShot(UU)
+         }), (UU => {
+           oU("the custom game's texture pack didn't read: the player's own shows", UU)
+         })), UU.getItem(VU.b, !0).then((UU => {
+           this.takeStoredOwn(UU)
+         }), (UU => {
+           oU("the stored texture pack didn't read: the default pack shows", UU), this.takeStoredOwn(null)
+         }))]), this.update()
+ ... (2 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L879-L881` → after: `L345-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L345-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/254.js#L345-L364) · [Before (L879-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/254.js#L879-L881)

```diff
-         this.asset.model.json.nodes && this.createRoot();
-         const Lr = this.lite ? null : this.Se,
-           tr = null !== (rr = null === Lr || void 0 === Lr ? void 0 : Lr.blockMaterialDirtyMechanism) && void 0 !== rr && rr;
+         null === UU || this.Np || this.changes > 0 || this.picks > 0 || ((0, ZU.f)(UU.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
+           pack: UU.pack,
+           gameSource: null !== (oU = UU.source) && void 0 !== oU ? oU : ""
+         }))
+       }
+       takeStoredOwn(UU) {
+         if (this.playerPicked || this.Np) return;
+         if (this.ownChanges++, this.setOwn(wU(UU)), this.onGamePack) return;
+         const oU = {
+           pack: this.playerPack,
+           gameSource: null
+         };
+         0 === this.changes ? this.state = oU : this.change(oU, !1)
+       }
+       async update() {
+         const UU = this.playerPack,
+ ... (4 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L885-L887` → after: `L367-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L367-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/254.js#L367-L369) · [Before (L885-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/254.js#L885-L887)

```diff
-           pr = this.loadScene()
-         } finally {
-           null === Lr || void 0 === Lr || Lr._forceBlockMaterialDirtyMechanism(tr)
+           qU = wU(await this.host.fetchLatest(oU))
+         } catch (DU) {
+           return void this.host.warn(`texture pack ${oU} didn't update to version ${yU}`, DU)
```

#### 39. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L889-L903` → after: `L371-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L371-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/254.js#L371-L385) · [Before (L889-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/254.js#L889-L903)

```diff
-         await pr;
-         const {
-           root: sr,
-           tree: Kr
-         } = this;
-         sr && (sr.UH(!0), Kr.meshes.push(sr), Kr.rootNodes.push(sr));
-         for (const br of this.asset.model.nodes) {
-           const rr = this.nodeObjects.get(br.index);
-           rr && ["TransformNode", "LiteNode"].includes(rr.getClassName()) && Kr.transformNodes.push(rr);
-           for (const Lr of null !== (Cr = this.nodePrimitives.get(br.index)) && void 0 !== Cr ? Cr : []) {
-             var Cr;
-             Kr.meshes.push(Lr);
-             const rr = Lr.geometry;
-             rr && !Kr.geometries.includes(rr) && Kr.geometries.push(rr)
-           }
+         null === qU || this.Np || this.playerPack !== UU || (this.ownChanges++, this.setOwn(qU), this.onGamePack || this.change({
+           pack: qU,
+           gameSource: null
+         }, !1), await this.storePlayerPack(qU) && this.announce())
+       }
+       announce() {
+         const UU = (0, kU.d)();
+         null !== UU && this.ownAnnouncements.add(UU)
+       }
+       setOwn(UU) {
+         this.playerPack = UU;
+         for (const yU of [...this.ownListeners]) try {
+           yU()
+         } catch (oU) {
+           this.host.warn("a texture pack listener threw", oU)
```

#### 40. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L906-L947` → after: `L388-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L388-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/254.js#L388-L392) · [Before (L906-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/254.js#L906-L947)

```diff
-       createRoot() {
-         const rr = this.node("__root__", !0);
-         this.root = rr, rr.UH(!1), this.Se.useRightHandedSystem || jL(mr, rr)
-       }
-       loadScene() {
-         const rr = [];
-         for (const Lr of this.asset.model.rootNodes) rr.push(this.loadNode(this.asset.model.nodes[Lr], (rr => {
-           rr.parent = this.root
-         })));
-         return rr.push(Promise.resolve()), Promise.all(rr).then((() => {}))
-       }
-       loadNode(rr, Lr) {
-         const tr = `/nodes/${rr.index}`,
-           pr = [],
-           sr = sr => {
-             if (wL(sr, tr), jL(rr, sr), rr.hasCamera && !this.Se.useRightHandedSystem) {
- ... (26 more removed lines; see GitHub link above)
+       usePlayerPack() {
+         this.onGamePack && this.change({
+           pack: this.playerPack,
+           gameSource: null
+         }, !1)
```

#### 41. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L949-L964` → after: `L394-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L394-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/254.js#L394-L398) · [Before (L949-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/254.js#L949-L964)

```diff
-       loadMesh(rr, Lr, tr, pr) {
-         const sr = [],
-           Kr = hr(Lr);
-         if (1 === tr.primitives.length) {
-           const pr = tr.primitives[0];
-           sr.push(this.loadPrimitive(`${rr}/primitives/${pr.index}`, Kr, pr, (rr => {
-             this.nodeObjects.set(Lr.index, rr), this.nodePrimitives.set(Lr.index, [rr])
-           })))
-         } else {
-           const pr = this.node(Kr, !1);
-           this.nodeObjects.set(Lr.index, pr);
-           const Cr = [];
-           this.nodePrimitives.set(Lr.index, Cr);
-           for (const Lr of tr.primitives) sr.push(this.loadPrimitive(`${rr}/primitives/${Lr.index}`, `${Kr}_primitive${Lr.index}`, Lr, (rr => {
-             rr.parent = pr, Cr.push(rr)
-           })))
+       async storePlayerPack(UU) {
+         try {
+           return null === UU ? (await this.host.store.removeItem(VU.b), !0) : await this.host.store.setItem(VU.b, UU)
+         } catch (oU) {
+           return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", oU), !1
```

#### 42. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L969-L983` → after: `L401-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L401-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/254.js#L401-L404) · [Before (L969-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/254.js#L969-L983)

```diff
-       loadPrimitive(rr, Lr, tr, pr) {
-         const sr = [],
-           Kr = this.node(Lr, !0);
-         if (Kr.sideOrientation = this.Se.useRightHandedSystem ? aL.d.CounterClockWiseSideOrientation : aL.d.ClockWiseSideOrientation, sr.push(this.geometryData.load(rr, tr, Kr).then((rr => {
-             if ((0, CL.f)(Kr)) {
-               var Lr, tr;
-               const pr = rr;
-               Kr.replaceModel(pr, Int32Array.of(0, null !== (Lr = null === (tr = pr.indexData) || void 0 === tr ? void 0 : tr.length) && void 0 !== Lr ? Lr : pr.vertexCount, 0, pr.vertexCount))
-             } else this.create((() => (rr.applyToMesh(Kr), rr)))
-           }))), this.materials) {
-           const rr = 0 === tr.mode ? aL.d.PointListDrawMode : aL.d.TriangleFillMode,
-             Lr = null === tr.material ? null : this.asset.model.materials[tr.material];
-           sr.push(this.loadMaterial(Lr, rr, (rr => {
-             Kr.material = rr
-           })))
+       change(UU, oU) {
+         if (!this.Np) {
+           this.changes++, this.onGamePack = oU, this.state = UU;
+           for (const UU of [...this.listeners.keys()]) this.deliver(UU)
```

#### 43. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L993-L1019` → after: `L407-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L407-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/254.js#L407-L413) · [Before (L993-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/254.js#L993-L1019)

```diff
-       createMaterial(rr, Lr) {
-         const tr = rr ? rr.name || `material${rr.index}` : "__GLTFLoader._default",
-           {
-             style: pr,
-             unlit: sr
-           } = this.materials;
-         let Kr;
-         const Cr = this.create((() => {
-           const Cr = (0, vL.c)({
-             name: tr,
-             Se: this.Se,
-             sets: {
-               ...(0, bL.d)(this.asset, rr, pr, sr),
-               fillMode: Lr
-             },
-             unrendered: !0
- ... (11 more removed lines; see GitHub link above)
+       deliver(UU) {
+         if (!this.Np && this.listeners.has(UU) && this.listeners.get(UU) !== this.state) {
+           this.listeners.set(UU, this.state);
+           try {
+             UU(this.state)
+           } catch (oU) {
+             this.host.warn("a texture pack listener threw", oU)
```

#### 44. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1030-L1031` → after: `L434-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L434-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/254.js#L434-L435) · [Before (L1030-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/254.js#L1030-L1031)

```diff
-     function lL() {
-       yL.f.dracoDecodes = gr.decodes, yL.f.dracoWorkersStarted = gr.workersStarted, yL.f.dracoMostWorkers = gr.mostWorkers
+     function CU(UU) {
+       return null === UU || UU.metaData.id === RU.c
```

#### 45. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1033-L1045` → after: `L437-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L437-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/254.js#L437-L440) · [Before (L1033-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/254.js#L1033-L1045)

```diff
-     async function fL(rr, Lr, tr, sr, Kr) {
-       try {
-         return await async function(rr, Lr, tr, sr, Kr, Cr) {
-           var br;
-           let kr;
-           const Sr = null === (br = (0, ZL.g)()) || void 0 === br ? void 0 : br.PN,
-             Rr = null !== Sr && void 0 !== Sr && Sr.ja && Lr === Sr.rM() ? Sr : null,
-             Nr = Kr && !Rr;
-           return await sL(rr, Lr, tr, sr, pr.d, (rr => (kr = new gL(Lr, Nr), new cL(rr, Lr, kr, Nr, new RL(Lr, sr), Cr, Rr).load())), !Kr), kr
-         }(rr, Lr, tr, Er, sr, Kr)
-       } finally {
-         lL()
-       }
+ 
+     function wU(UU) {
+       const oU = (0, MU.d)(UU);
+       return CU(oU) ? null : oU
```

#### 46. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1047-L1052` → after: `L442-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L442-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/254.js#L442-L448) · [Before (L1047-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/254.js#L1047-L1052)

```diff
-     async function uL(rr, Lr, tr, sr) {
-       try {
-         return await sL(rr, Lr, tr, Er, pr.d, (rr => sr(rr, new RL(Lr, Er))))
-       } finally {
-         lL()
-       }
+     async function KU(UU) {
+       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DU.e;
+       if (null === UU.pack) return null;
+       const {
+         packAssets: qU
+       } = await Promise.all([yU.e(256), yU.e(57)]).then((() => yU(66978)));
+       return qU(UU, oU)
```

#### 47. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1054-L1080` → after: `L450-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L450-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/254.js#L450-L457) · [Before (L1054-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/254.js#L1054-L1080)

```diff
-     NL = br, Zr || (Zr = {
-       scriptUrl: new URL(NL.scriptUrl, location.href).href,
-       wasmBinaryUrl: new URL(NL.wasmBinaryUrl, location.href).href
-     })
-   },
-   38044: rr => {
-     rr.exports = function(rr, Lr, tr, pr) {
-       var sr = self || window;
-       try {
-         try {
-           var Kr;
-           try {
-             Kr = new sr.Blob([rr])
-           } catch (Sr) {
-             (Kr = new(sr.BlobBuilder || sr.WebKitBlobBuilder || sr.MozBlobBuilder || sr.MSBlobBuilder)).append(rr), Kr = Kr.getBlob()
-           }
- ... (11 more removed lines; see GitHub link above)
+ 
+     function FU(UU) {
+       const oU = (0, VU.s)();
+       return null === oU ? () => {} : (oU.onmessage = oU => {
+         UU.readPlayerPack((0, kU.f)(oU.data))
+       }, () => {
+         oU.close()
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/255.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/255.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c)

#### 1. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/255.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/255.js#L4)

```diff
-   54824: (rr, Lr, tr) => {
+   36626: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/255.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/255.js#L6)

```diff
-       default: () => Kr
+       packDisplayName: () => mU,
+       packModelMessage: () => CU,
+       packModelSummary: () => KU,
+       refusedPackModels: () => wU
```

#### 3. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L8-L9` → after: `L11-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/255.js#L11-L18) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/255.js#L8-L9)

```diff
-     var pr = tr(38044),
-       sr = tr.n(pr);
+     var qU = yU(36631),
+       RU = yU(36635);
+     const DU = "DRACO",
+       VU = 0,
+       kU = 1,
+       MU = 0,
+       ZU = 1,
+       nU = 32768;
```

#### 4. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L11-L17` → after: `L20-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L20-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/255.js#L20-L39) · [Before (L11-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/255.js#L11-L17)

```diff
-     function Kr() {
-       return sr()('/*! For license information please see 31brog.procGen.worker.247433c5.worker.js.LICENSE.txt */\n(()=>{var rr={71:rr=>{const Lr="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,tr=()=>Lr.now(),pr=rr=>rr===1/0||(rr= … [truncated]
-     }
-   },
-   38044: rr => {
-     rr.exports = function(rr, Lr, tr, pr) {
-       var sr = self || window;
+     function TU(UU) {
+       const oU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength);
+       let yU = 0;
+       const qU = () => {
+           if (yU >= UU.byteLength) throw new RangeError("past the stream");
+           return UU[yU++]
+         },
+         RU = () => {
+           if (yU + 4 > UU.byteLength) throw new RangeError("past the stream");
+           const qU = oU.getUint32(yU, !0);
+           return yU += 4, qU
+         },
+         TU = () => {
+           let UU = 0;
+           for (let oU = 0; oU < 35; oU += 7) {
+             const yU = qU();
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L19-L24` → after: `L41-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L41-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/255.js#L41-L81) · [Before (L19-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/255.js#L19-L24)

```diff
-         try {
-           var Kr;
-           try {
-             Kr = new sr.Blob([rr])
-           } catch (Sr) {
-             (Kr = new(sr.BlobBuilder || sr.WebKitBlobBuilder || sr.MozBlobBuilder || sr.MSBlobBuilder)).append(rr), Kr = Kr.getBlob()
+         for (let UU = 0; UU < DU.length; UU++)
+           if (qU() !== DU.charCodeAt(UU)) return null;
+         const oU = qU(),
+           hU = qU(),
+           PU = qU(),
+           pU = qU(),
+           mU = qU() | qU() << 8;
+         if (2 !== oU) return null;
+         0 !== (mU & nU) && function(UU, oU, yU) {
+           const qU = () => {
+               oU(yU())
+             },
+             RU = () => {
+               let yU = 1,
+                 RU = !0;
+               for (; yU > 0;) {
+ ... (25 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L33-L35` → after: `L84-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L84-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/255.js#L84-L93) · [Before (L33-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/255.js#L33-L35)

```diff
-       } catch (Sr) {
-         if (!pr) throw Error("Inline worker is not supported");
-         return new sr[Lr](pr, tr)
+         if (pU !== ZU) return null;
+         qU(), hU < 2 && TU();
+         const wU = TU();
+         return {
+           faces: TU(),
+           vertices: wU,
+           minor: hU
+         }
+       } catch {
+         return null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/256.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/256.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f)

#### 1. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/256.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/256.js#L4-L6)

```diff
-   54836: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       default: () => Kr
+   36631: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => HU,
+       e: () => AU,
+       h: () => QU
```

#### 2. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L8-L9` → after: `L10-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L10-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/256.js#L10-L67) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/256.js#L8-L9)

```diff
-     var pr = tr(38044),
-       sr = tr.n(pr);
+     var qU = yU(36635);
+     const RU = {
+         fileBytes: 4194304,
+         vertices: 65535,
+         indices: 196608,
+         accessorElements: 196608,
+         primitives: 64,
+         nodes: 128,
+         meshes: 64,
+         materials: 8,
+         images: 8,
+         imageSide: 1024
+       },
+       DU = {
+         items: 1024,
+         perFile: 1024,
+ ... (42 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L11-L12` → after: `L69-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/256.js#L69-L70) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/256.js#L11-L12)

```diff
-     function Kr() {
-       return sr()('(()=>{var rr={13:(rr,Lr,tr)=>{rr.exports=tr.p+"static/media/zstdDecodeWorker.f27b262d2c7b93185a99.js"},19:(rr,Lr,tr)=>{rr.exports=tr.p+"static/media/bloxd_wasm_bg.a46d9a4e4b2529242879.wasm"},27:(rr,Lr,tr)=>{rr.exports=tr.p+"static/media/bloxd_wasm_textures_bg.a … [truncated]
+     function CU(UU) {
+       return UU.toLocaleString("en-US")
```

#### 4. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L14-L17` → after: `L72-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L72-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/256.js#L72-L146) · [Before (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/256.js#L14-L17)

```diff
-   },
-   38044: rr => {
-     rr.exports = function(rr, Lr, tr, pr) {
-       var sr = self || window;
+ 
+     function wU(UU, oU, yU) {
+       return UU > oU ? `has ${CU(UU)} ${yU} (the limit is ${CU(oU)})` : null
+     }
+ 
+     function KU(UU, oU) {
+       return Number.isInteger(UU) && UU >= 0 && UU < (null !== oU && void 0 !== oU ? oU : 0)
+     }
+ 
+     function FU(UU) {
+       return Number.isInteger(UU) && UU >= 0
+     }
+ 
+     function eU(UU, oU) {
+       return void 0 !== UU && (!Array.isArray(UU) || UU.length > oU)
+     }
+ ... (59 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L19-L32` → after: `L148-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L148-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/256.js#L148-L391) · [Before (L19-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/256.js#L19-L32)

```diff
-         try {
-           var Kr;
-           try {
-             Kr = new sr.Blob([rr])
-           } catch (Sr) {
-             (Kr = new(sr.BlobBuilder || sr.WebKitBlobBuilder || sr.MozBlobBuilder || sr.MSBlobBuilder)).append(rr), Kr = Kr.getBlob()
-           }
-           var Cr = sr.URL || sr.webkitURL,
-             br = Cr.createObjectURL(Kr),
-             kr = new sr[Lr](br, tr);
-           return Cr.revokeObjectURL(br), kr
-         } catch (Sr) {
-           return new sr[Lr]("data:application/javascript,".concat(encodeURIComponent(rr)), tr)
-         }
+         return function(UU, oU) {
+           var yU, VU, TU, CU, FU, QU, AU, HU, bU, xU, NU, zU, vU, tU, gU, LU, IU;
+           const BU = Array.isArray(UU.extensionsUsed) && UU.extensionsUsed.includes("KHR_draco_mesh_compression");
+           if (function(UU, oU) {
+               var yU, qU;
+               const {
+                 items: RU,
+                 perFile: VU,
+                 surfaces: kU,
+                 few: MU,
+                 bounds: ZU,
+                 attributeMembers: nU
+               } = DU;
+               if (eU(UU.extensionsRequired, MU) || eU(UU.animations, 1 / 0) || eU(UU.skins, 1 / 0)) return !0;
+               if (null !== (yU = UU.animations) && void 0 !== yU && yU.length || null !== (qU = UU.skins) && void 0 !== qU && qU.length) return !1;
+               if ([
+ ... (228 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L34-L35` → after: `L393-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L393-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/256.js#L393-L420) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/256.js#L34-L35)

```diff
-         if (!pr) throw Error("Inline worker is not supported");
-         return new sr[Lr](pr, tr)
+         if (yU instanceof qU.r) return yU.reason;
+         throw yU
+       }
+     }
+   },
+   36635: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => pU,
+       f: () => PU,
+       j: () => CU,
+       n: () => VU,
+       r: () => DU,
+       v: () => mU,
+       y: () => TU,
+       B: () => hU,
+       F: () => kU,
+ ... (12 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/257.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/257.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558)

#### 1. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L4-L21` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/257.js#L4-L15) · [Before (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/257.js#L4-L21)

```diff
-   38138: (rr, Lr, tr) => {
-     function pr(rr, Lr, tr) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(rr, Lr).getContext("2d", tr);
-       const pr = document.createElement("canvas");
-       return pr.width = rr, pr.height = Lr, pr.getContext("2d", tr)
-     }
- 
-     function sr(rr, Lr) {
-       return rr.getContext("2d", Lr)
-     }
-     tr.d(Lr, {
-       d: () => sr,
-       g: () => pr
-     })
-   },
-   38389: (rr, Lr, tr) => {
- ... (2 more removed lines; see GitHub link above)
+   36643: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       animatedBlockTextures: () => MU,
+       armourAtlasUrl: () => VU,
+       averageColors: () => ZU,
+       blockAtlasUrls: () => DU,
+       blockAtlasWidth: () => qU,
+       buildHash: () => TU,
+       builtTextureIndexFingerprint: () => nU,
+       imagesPerAtlas: () => RU,
+       outputHash: () => hU,
+       rotatedBlockTextures: () => kU
```

#### 2. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L23-L276` → after: `L17-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L17-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/257.js#L17-L20) · [Before (L23-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/257.js#L23-L276)

```diff
-     const pr = 1 << 20,
-       sr = 1 << 21,
-       Kr = 1024,
-       Cr = 2048;
- 
-     function br(rr, Lr, tr) {
-       const br = rr + pr,
-         kr = Lr + Kr,
-         Sr = tr + pr;
-       return br < 0 || br >= sr || Sr < 0 || Sr >= sr || kr < 0 || kr >= Cr ? -1 : (br * sr + Sr) * Cr + kr
-     }
-   },
-   38385: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => pr,
-       e: () => Cr,
- ... (238 more removed lines; see GitHub link above)
+     const qU = 8,
+       RU = [256, 256, 256, 256, 256, 256, 130],
+       DU = [yU(36651), yU(36656), yU(36663), yU(36667), yU(36669), yU(36677), yU(36680)],
+       VU = yU(36684),
```

#### 3. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L278-L280` → after: `L22-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L22-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/257.js#L22-L305) · [Before (L278-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/257.js#L278-L280)

```diff
-         Home: 0,
-         Play: 1,
-         Joined: 2
+         "alloy_kiln_top[rot[1": yU(36690),
+         "alloy_kiln_top[rot[2": yU(36693),
+         "alloy_kiln_top[rot[3": yU(36702),
+         "alloy_kiln_top[rot[4": yU(36709),
+         "auto_bench_top[rot[1": yU(36714),
+         "auto_bench_top[rot[2": yU(36720),
+         "auto_bench_top[rot[3": yU(36725),
+         "auto_bench_top[rot[4": yU(36731),
+         "belt_tunnel_exit_top[rot[1": yU(36735),
+         "belt_tunnel_exit_top[rot[2": yU(36739),
+         "belt_tunnel_exit_top[rot[3": yU(36747),
+         "belt_tunnel_exit_top[rot[4": yU(36752),
+         "belt_tunnel_top[rot[1": yU(36756),
+         "belt_tunnel_top[rot[2": yU(36761),
+         "belt_tunnel_top[rot[3": yU(36766),
+         "belt_tunnel_top[rot[4": yU(36770),
+ ... (268 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L844-L988` → after: `L308-L11103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L308-L11103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/257.js#L308-L11103) · [Before (L844-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/257.js#L844-L988)

```diff
-         scanned: !1
-       };
-       try {
-         return rr()
-       } finally {
-         sr = null
-       }
-     }
- 
-     function Cr() {
-       const rr = sr;
-       if (null === rr) return (0, pr.f)();
-       const Lr = (0, pr.f)(!rr.scanned);
-       return rr.scanned = !0, Lr
-     }
-   },
- ... (129 more removed lines; see GitHub link above)
+         "Active Radar2": yU(38165),
+         "Active Radar3": yU(38170),
+         "Active Radar4": yU(38175),
+         "Active Radar5": yU(38182),
+         "Active Radar|meta|rot22": yU(38165),
+         "Active Radar|meta|rot23": yU(38170),
+         "Active Radar|meta|rot24": yU(38175),
+         "Active Radar|meta|rot25": yU(38182),
+         "Active Radar|meta|rot32": yU(38165),
+         "Active Radar|meta|rot33": yU(38170),
+         "Active Radar|meta|rot34": yU(38175),
+         "Active Radar|meta|rot35": yU(38182),
+         "Active Radar|meta|rot42": yU(38165),
+         "Active Radar|meta|rot43": yU(38170),
+         "Active Radar|meta|rot44": yU(38175),
+         "Active Radar|meta|rot45": yU(38182),
+ ... (10780 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/258.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/258.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d)

#### 1. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/258.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/258.js#L4)

```diff
-   38116: (rr, Lr, tr) => {
+   38575: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/258.js#L6) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/258.js#L6-L10)

```diff
-       ITEM_FILES_WITHOUT_SPRITE: () => br,
-       ITEM_SPRITES: () => Kr,
-       ITEM_SPRITES_WITHOUT_FILE: () => Cr,
-       ITEM_SPRITE_RUNS: () => sr,
-       MAX_SPRITE_ITEM_ID: () => pr
+       WasmTextureWorker: () => KU
```

#### 3. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L12-L16` → after: `L8-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L8-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/258.js#L8-L326) · [Before (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/258.js#L12-L16)

```diff
-     const pr = 10117,
-       sr = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
-       Kr = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
-       Cr = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
-       br = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
+     var qU = yU(727),
+       RU = yU(5038),
+       DU = yU(38577),
+       VU = yU.n(DU);
+ 
+     function kU() {
+       return VU()('(()=>{var UU={d:(oU,yU)=>{for(var qU in yU)UU.o(yU,qU)&&!UU.o(oU,qU)&&Object.defineProperty(oU,qU,{enumerable:!0,get:yU[qU]})},o:(UU,oU)=>Object.prototype.hasOwnProperty.call(UU,oU),r:UU=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(U … [truncated]
+     }
+     var MU = yU(38584),
+       ZU = yU(5068),
+       nU = yU(5093),
+       TU = yU(5084),
+       hU = yU(5044);
+ 
+     function PU(UU) {
+       return "" === UU ? [] : UU.split("\0")
+ ... (303 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/259.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/259.js` (76 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b)

#### 1. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L4` → after: `L5-L6328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L5-L6328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L5-L6328) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L4)

```diff
-   43579: (rr, Lr, tr) => {
+   42847: (UU, oU, yU) => {
+     function qU() {
+       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
+     }
+ 
+     function RU(UU) {
+       return UU instanceof Uint8Array && (!qU() || !Buffer.isBuffer(UU))
+     }
+ 
+     function DU(UU) {
+       return UU instanceof ArrayBuffer
+     }
+ 
+     function VU(UU) {
+       return !!qU() && Buffer.isBuffer(UU)
+     }
+ ... (6308 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L6-L7` → after: `L6330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR6330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L6330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L6330) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L6-L7)

```diff
-       c: () => Cr,
-       f: () => Kr
+       c: () => FU
```

#### 3. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L9-L13` → after: `L6332-L6390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR6332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L6332-L6390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L6332-L6390) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L9-L13)

```diff
-     var pr = tr(2531),
-       sr = tr(1190);
- 
-     function Kr(rr, Lr) {
-       return null !== rr.gameSource && (0, pr.l)(Lr, rr.gameSource)
+     var qU = yU(42948),
+       RU = yU(42953),
+       DU = yU(42962),
+       VU = yU(43044),
+       kU = yU(43015),
+       MU = yU(43006),
+       ZU = yU(42990),
+       nU = yU(43027),
+       TU = yU(42977);
+     const hU = ["video", "audio", "subtitle"];
+     class PU {
+       constructor(UU, oU, yU, qU, RU) {
+         this.id = UU, this.output = oU, this.type = yU, this.source = qU, this.metadata = RU
+       }
+       isVideoTrack() {
+         return "video" === this.type
+ ... (43 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L15-L19` → after: `L6392-L6611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR6392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L6392-L6611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L6392-L6611) · [Before (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L15-L19)

```diff
- 
-     function Cr(rr, Lr) {
-       if (null === rr.gameSource || "" === rr.gameSource || null === Lr) return !0;
-       const tr = (0, sr.g)(Lr) ? (0, sr.m)(Lr) : null;
-       return null !== tr && Kr(rr, tr)
+     const KU = UU => {
+       if (!UU || "object" !== typeof UU) throw new TypeError("metadata must be an object.");
+       if (void 0 !== UU.languageCode && !(0, qU.Vb)(UU.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
+       if (void 0 !== UU.name && "string" !== typeof UU.name) throw new TypeError("metadata.name, when provided, must be a string.");
+       if (void 0 !== UU.disposition && (0, RU.q)(UU.disposition), void 0 !== UU.maximumPacketCount && (!Number.isInteger(UU.maximumPacketCount) || UU.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
+       if (void 0 !== UU.bitrate && (!Number.isFinite(UU.bitrate) || UU.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
+       if (void 0 !== UU.averageBitrate && (!Number.isFinite(UU.averageBitrate) || UU.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
+       if (void 0 !== UU.group && !(UU.group instanceof wU) && (!Array.isArray(UU.group) || UU.group.some((UU => !(UU instanceof wU))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
+     };
+     class FU extends qU.l {
+       get target() {
+         const UU = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
+         if (this._rootTargetPromise) throw new TypeError(UU);
+         const oU = this._getRootTarget();
+         if ((0, qU.lc)(oU)) throw new TypeError(UU);
+         return oU
+ ... (204 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L22` → after: `L6614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR6614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L6614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L6614) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L22)

```diff
-   43551: (rr, Lr, tr) => {
+   43027: (UU, oU, yU) => {
```

#### 6. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L26-L40` → after: `L6619-L6636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR6619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L6619-L6636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L6619-L6636) · [Before (L26-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L26-L40)

```diff
-     var pr = tr(663),
-       sr = tr(43555),
-       Kr = tr(38473);
-     async function Cr(rr) {
-       const Lr = await (0, sr.i)({
-         Helmet: tr(40201),
-         Chestplate: tr(40203),
-         Gauntlets: tr(40219),
-         Leggings: tr(40212),
-         Boots: tr(40217)
-       } [pr.d[rr]]);
-       try {
-         return (0, Kr.q)(Lr)
-       } finally {
-         Lr.close()
+     var qU = yU(42948);
+     const RU = new Uint8Array(0);
+     class DU {
+       constructor(UU, oU, yU, qU) {
+         let DU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
+           VU = arguments.length > 5 ? arguments[5] : void 0,
+           kU = arguments.length > 6 ? arguments[6] : void 0;
+         if (this.data = UU, this.type = oU, this.timestamp = yU, this.duration = qU, this.sequenceNumber = DU, UU === RU && void 0 === VU) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
+         if (void 0 === VU && (VU = UU.byteLength), !(UU instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
+         if ("key" !== oU && "delta" !== oU) throw new TypeError('type must be either "key" or "delta".');
+         if (!Number.isFinite(yU)) throw new TypeError("timestamp must be a number.");
+         if (!Number.isFinite(qU) || qU < 0) throw new TypeError("duration must be a non-negative number.");
+         if (!Number.isFinite(DU)) throw new TypeError("sequenceNumber must be a number.");
+         if (!Number.isInteger(VU) || VU < 0) throw new TypeError("byteLength must be a non-negative integer.");
+         if (void 0 !== kU && ("object" !== typeof kU || !kU)) throw new TypeError("sideData, when provided, must be an object.");
+         if (void 0 !== kU?.alpha && !(kU.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
+ ... (2 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L42-L47` → after: `L6638-L6639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR6638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L6638-L6639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L6638-L6639) · [Before (L42-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L42-L47)

```diff
-     }
-     const br = new class {
-       constructor() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Cr,
-           Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sr.m;
-         this.decode = rr, this.register = Lr, this.decoded = new Map
+       get isMetadataOnly() {
+         return this.data === RU
```

#### 8. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L49-L52` → after: `L6641-L6642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR6641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L6641-L6642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L6641-L6642) · [Before (L49-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L49-L52)

```diff
-       warm() {
-         for (let rr = 0; rr < pr.d.length; rr++) this.part(rr).catch((Lr => {
-           console.warn(`The grayscale armour ${pr.d[rr]} image didn't decode ahead of use`, Lr)
-         }))
+       get microsecondTimestamp() {
+         return Math.trunc(qU.u * this.timestamp)
```

#### 9. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L54-L81` → after: `L6644-L6645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR6644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L6644-L6645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L6644-L6645) · [Before (L54-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L54-L81)

```diff
-       async load(rr, Lr) {
-         const {
-           width: tr,
-           height: Kr,
-           pixels: Cr
-         } = await this.part(rr), br = new ImageData(function(rr, Lr) {
-           const tr = new Uint8ClampedArray(rr.length);
-           for (let pr = 0; pr < rr.length; pr += 4) tr[pr] = Math.round(rr[pr] * Lr[0] / 255), tr[pr + 1] = Math.round(rr[pr + 1] * Lr[1] / 255), tr[pr + 2] = Math.round(rr[pr + 2] * Lr[2] / 255), tr[pr + 3] = rr[pr + 3];
-           return tr
-         }(Cr, function(rr) {
-           return [rr >>> 16 & 255, rr >>> 8 & 255, 255 & rr]
-         }(Lr)), tr, Kr);
-         let kr;
-         try {
-           kr = await createImageBitmap(br, {
-             premultiplyAlpha: "none",
- ... (12 more removed lines; see GitHub link above)
+       get microsecondDuration() {
+         return Math.trunc(qU.u * this.duration)
```

#### 10. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L83-L91` → after: `L6647-L6692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR6647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L6647-L6692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L6647-L6692) · [Before (L83-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L83-L91)

```diff
-       part(rr) {
-         const Lr = this.decoded.get(rr);
-         if (void 0 !== Lr) return Lr;
-         const tr = this.decode(rr).catch((Lr => {
-           throw this.decoded.delete(rr), Lr instanceof sr.e ? Lr : new sr.e("decode", `grayscale armour ${pr.d[rr]}`, {
-             cause: Lr
-           })
-         }));
-         return this.decoded.set(rr, tr), tr
+       toEncodedVideoChunk() {
+         if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
+         if ("undefined" === typeof EncodedVideoChunk) throw new Error("EncodedVideoChunk is not available in this environment.");
+         return new EncodedVideoChunk({
+           data: this.data,
+           type: this.type,
+           timestamp: this.microsecondTimestamp,
+           duration: this.microsecondDuration
+         })
+       }
+       alphaToEncodedVideoChunk() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.type;
+         if (!this.sideData.alpha) throw new TypeError("This packet does not contain alpha side data.");
+         if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
+         if ("undefined" === typeof EncodedVideoChunk) throw new Error("EncodedVideoChunk is not available in this environment.");
+         return new EncodedVideoChunk({
+ ... (30 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L95` → after: `L6696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR6696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L6696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L6696) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L95)

```diff
-   43544: (rr, Lr, tr) => {
+   43037: (UU, oU, yU) => {
```

#### 12. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L97-L101` → after: `L6698-L6702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR6698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L6698-L6702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L6698-L6702) · [Before (L97-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L97-L101)

```diff
-       c: () => Cr,
-       g: () => er,
-       j: () => Rr,
-       m: () => Nr,
-       p: () => ar
+       e: () => HU,
+       i: () => PU,
+       l: () => LU,
+       n: () => tU,
+       r: () => lU
```

#### 13. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L103-L123` → after: `L6704-L6733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR6704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L6704-L6733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L6704-L6733) · [Before (L103-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L103-L123)

```diff
-     var pr = tr(38463),
-       sr = tr(43551),
-       Kr = tr(43555);
-     const Cr = 396,
-       br = 1,
-       kr = 2,
-       Sr = 3,
-       Rr = {
-         Glb: 1,
-         LifeformAtlas: 2,
-         ArmourAtlas: 3,
-         Cape: 4,
-         GroupAtlas: 5,
-         Particle: 6,
-         AttachmentImage: 7,
-         BlockImage: 8,
- ... (5 more removed lines; see GitHub link above)
+     var qU = yU(42948),
+       RU = yU(42990),
+       DU = function(UU, oU, yU) {
+         if (null !== oU && void 0 !== oU) {
+           if ("object" !== typeof oU && "function" !== typeof oU) throw new TypeError("Object expected.");
+           var qU, RU;
+           if (yU) {
+             if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
+             qU = oU[Symbol.asyncDispose]
+           }
+           if (void 0 === qU) {
+             if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
+             qU = oU[Symbol.dispose], yU && (RU = qU)
+           }
+           if ("function" !== typeof qU) throw new TypeError("Object not disposable.");
+           RU && (qU = function() {
+ ... (14 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L125-L144` → after: `L6735-L6771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR6735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L6735-L6771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L6735-L6771) · [Before (L125-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L125-L144)

```diff
-       yr = 0,
-       qr = 1,
-       Br = 2;
- 
-     function ar(rr) {
-       const Lr = (0, pr.m)();
-       Lr.catch((() => {}));
-       let sr = null;
-       return {
-         glbUrl: rr,
-         lifeformAtlasUrl: async rr => (await Lr).lifeformAtlasUrl(rr),
-         armourAtlasUrl: async () => (await tr.e(250).then((() => tr(36146)))).armourAtlasUrl,
-         capeUrl: async rr => (await Lr).capeUrl(rr),
-         attachmentImageUrl: async rr => (await Lr).attachmentImageUrl(rr),
-         blockImageUrl: async rr => (await Lr).blockImageUrl(rr),
-         groupAtlasUrl: async rr => (await Lr).groupAtlasUrl(rr),
- ... (4 more removed lines; see GitHub link above)
+       VU = function(UU) {
+         return function(oU) {
+           function yU(yU) {
+             oU.error = oU.hasError ? new UU(yU, oU.error, "An error was suppressed during disposal.") : yU, oU.hasError = !0
+           }
+           var qU, RU = 0;
+           return function UU() {
+             for (; qU = oU.stack.pop();) try {
+               if (!qU.async && 1 === RU) return RU = 0, oU.stack.push(qU), Promise.resolve().then(UU);
+               if (qU.dispose) {
+                 var DU = qU.dispose.call(qU.value);
+                 if (qU.async) return RU |= 2, Promise.resolve(DU).then(UU, (function(oU) {
+                   return yU(oU), UU()
+                 }))
+               } else RU |= 1
+             } catch (VU) {
+ ... (21 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L148-L151` → after: `L6777-L6778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR6777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L6777-L6778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L6777-L6778) · [Before (L148-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L148-L151)

```diff
-       constructor(rr, Lr) {
-         var tr, Cr, br, kr;
-         let Sr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         this.sources = rr, this.onFailure = Lr, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.grey … [truncated]
+       get codedWidth() {
+         return this.visibleRect.width
```

#### 16. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L153-L154` → after: `L6780-L6781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR6780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L6780-L6781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L6780-L6781) · [Before (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L153-L154)

```diff
-       get waiting() {
-         return this.ready.length
+       get codedHeight() {
+         return this.visibleRect.height
```

#### 17. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L156-L157` → after: `L6783-L6784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR6783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L6783-L6784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L6783-L6784) · [Before (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L156-L157)

```diff
-       get inFlight() {
-         return this.loading.size
+       get displayWidth() {
+         return this.rotation % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight
```

#### 18. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L159-L160` → after: `L6786-L6787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR6786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L6786-L6787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L6786-L6787) · [Before (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L159-L160)

```diff
-       glbWritten(rr, Lr) {
-         this.glbWrittenImages.set(rr, cr(Lr))
+       get displayHeight() {
+         return this.rotation % 180 === 0 ? this.squarePixelHeight : this.squarePixelWidth
```

#### 19. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L162-L164` → after: `L6789-L6790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR6789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L6789-L6790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L6789-L6790) · [Before (L162-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L162-L164)

```diff
-       glbTaken(rr, Lr) {
-         const tr = this.glbWrittenImages.get(rr);
-         this.glbWrittenImages.delete(rr), Lr && this.setGlbImages(rr, void 0 !== tr && tr.length > 0 ? tr : void 0)
+       get microsecondTimestamp() {
+         return Math.trunc(qU.u * this.timestamp)
```

#### 20. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L166-L171` → after: `L6792-L6814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR6792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L6792-L6814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L6792-L6814) · [Before (L166-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L166-L171)

```diff
-       setGlbImages(rr, Lr) {
-         var tr;
-         this.glbTakenCount.set(rr, (null !== (tr = this.glbTakenCount.get(rr)) && void 0 !== tr ? tr : 0) + 1), void 0 === Lr ? this.glbImages.delete(rr) : this.glbImages.set(rr, Lr);
-         const pr = [];
-         for (const {
-             key: sr
+       get microsecondDuration() {
+         return Math.trunc(qU.u * this.duration)
+       }
+       get hasAlpha() {
+         return this.format && this.format.includes("A")
+       }
+       constructor(UU, oU) {
+         if (this._closed = !1, UU instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && UU instanceof SharedArrayBuffer || ArrayBuffer.isView(UU)) {
+           if (!oU || "object" !== typeof oU) throw new TypeError("init must be an object.");
+           if (void 0 === oU.format || !hU.has(oU.format)) throw new TypeError("init.format must be one of: " + TU.join(", "));
+           if (!Number.isInteger(oU.codedWidth) || oU.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
+           if (!Number.isInteger(oU.codedHeight) || oU.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
+           if (void 0 !== oU.rotation && ![0, 90, 180, 270].includes(oU.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
+           if (void 0 !== oU.flip && "boolean" !== typeof oU.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
+           if (!Number.isFinite(oU.timestamp)) throw new TypeError("init.timestamp must be a number.");
+           if (void 0 !== oU.duration && (!Number.isFinite(oU.duration) || oU.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
+ ... (7 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L173-L179` → after: `L6816-L6908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR6816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L6816-L6908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L6816-L6908) · [Before (L173-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L173-L179)

```diff
-           of this.loading.values()) sr.kind === Rr.Glb && sr.word === rr && pr.push(sr);
-         for (let sr = this.ready.length - 1; sr >= 0; sr--) {
-           const {
-             key: Lr,
-             id: tr
-           } = this.ready[sr];
-           Lr.kind === Rr.Glb && Lr.word === rr && (this.ready.splice(sr, 1), null !== tr && (this.answered.delete(tr), this.release(tr)), pr.push(Lr))
+           if (void 0 !== oU.visibleRect && (0, qU.Cd)(oU.visibleRect, "init.visibleRect"), void 0 !== oU.displayWidth && (!Number.isInteger(oU.displayWidth) || oU.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
+           if (void 0 !== oU.displayHeight && (!Number.isInteger(oU.displayHeight) || oU.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
+           if (void 0 !== oU.displayWidth !== (void 0 !== oU.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
+           this.format = oU.format, this.rotation = oU.rotation ?? 0, this.flip = oU.flip ?? !1, this.timestamp = oU.timestamp, this.duration = oU.duration ?? 0;
+           const yU = oU.layout ?? rU(oU.format, oU.codedWidth, oU.codedHeight);
+           let RU = oU.colorSpace ?? null;
+           null === RU && (RU = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
+             primaries: "bt709",
+             transfer: "iec61966-2-1",
+             matrix: "rgb",
+             fullRange: !0
+           } : {
+             primaries: "bt709",
+             transfer: "bt709",
+             matrix: "bt709",
+             fullRange: !1
+ ... (77 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L181` → after: `L6910-L6916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR6910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L6910-L6916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L6910-L6916) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L181)

```diff
-         this.loadAgain(pr)
+         this.encodeOptions = oU?.encodeOptions ?? {}, this.pixelAspectRatio = (0, qU.id)({
+           num: this.squarePixelWidth * this.codedHeight,
+           den: this.squarePixelHeight * this.codedWidth
+         }), ZU?.register(this, {
+           type: "video",
+           data: this._data
+         }, this)
```

#### 23. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L183-L191` → after: `L6918-L7004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR6918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L6918-L7004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L6918-L7004) · [Before (L183-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L183-L191)

```diff
-       onEvent(rr) {
-         if (this.oB) return;
-         const Lr = new DataView(rr.buffer, rr.byteOffset, rr.byteLength);
-         for (let tr = 0; tr + 8 <= rr.byteLength; tr += 8) {
-           const rr = Lr.getUint8(tr),
-             pr = Lr.getUint32(tr + 4, !0);
-           if (rr === Sr) {
-             this.answered.delete(pr), this.release(pr);
-             continue
+       clone() {
+         if (this._closed) throw new Error("VideoSample is closed.");
+         return (0, qU.S)(null !== this._data), this._data instanceof nU ? new PU(this._data, {
+           timestamp: this.timestamp,
+           duration: this.duration,
+           rotation: this.rotation,
+           flip: this.flip,
+           encodeOptions: this.encodeOptions
+         }) : FU(this._data) ? new PU(this._data.clone(), {
+           timestamp: this.timestamp,
+           duration: this.duration,
+           rotation: this.rotation,
+           flip: this.flip,
+           encodeOptions: this.encodeOptions
+         }) : this._data instanceof Uint8Array ? ((0, qU.S)(this._layout), new PU(this._data, {
+           format: this.format,
+ ... (71 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L201-L208` → after: `L7116-L7147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR7116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L7116-L7147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L7116-L7147) · [Before (L201-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L201-L208)

```diff
-       reload(rr, Lr) {
-         const tr = tr => rr.includes(tr.kind) && (void 0 === Lr || Lr(tr)),
-           pr = new Map;
-         for (const sr of this.answered.values()) tr(sr) && pr.set(Zr(sr), sr);
-         for (const [sr, {
-             key: Kr
-           }] of this.loading) tr(Kr) && pr.set(sr, Kr);
-         this.loadAgain(pr.values())
+       draw(UU, oU, yU, qU, RU, DU, VU, kU, MU) {
+         let ZU = 0,
+           nU = 0,
+           TU = this.displayWidth,
+           hU = this.displayHeight,
+           PU = 0,
+           pU = 0,
+           mU = this.displayWidth,
+           CU = this.displayHeight;
+         if (void 0 !== DU ? (ZU = oU, nU = yU, TU = qU, hU = RU, PU = DU, pU = VU, void 0 !== kU ? (mU = kU, CU = MU) : (mU = TU, CU = hU)) : (PU = oU, pU = yU, void 0 !== qU && (mU = qU, CU = RU)), !("undefined" !== typeof CanvasRenderingContext2D && UU instanceof CanvasRenderin … [truncated]
+         if (!Number.isFinite(ZU)) throw new TypeError("sx must be a number.");
+         if (!Number.isFinite(nU)) throw new TypeError("sy must be a number.");
+         if (!Number.isFinite(TU) || TU < 0) throw new TypeError("sWidth must be a non-negative number.");
+         if (!Number.isFinite(hU) || hU < 0) throw new TypeError("sHeight must be a non-negative number.");
+         if (!Number.isFinite(PU)) throw new TypeError("dx must be a number.");
+         if (!Number.isFinite(pU)) throw new TypeError("dy must be a number.");
+ ... (16 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L210-L211` → after: `L7149-L7176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR7149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L7149-L7176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L7149-L7176) · [Before (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L210-L211)

```diff
-       loadAgain(rr) {
-         for (const Lr of rr) this.loading.delete(Zr(Lr)), this.want(Lr)
+       drawWithFit(UU, oU) {
+         if (!("undefined" !== typeof CanvasRenderingContext2D && UU instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && UU instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D … [truncated]
+         if (!oU || "object" !== typeof oU) throw new TypeError("options must be an object.");
+         if (!["fill", "contain", "cover"].includes(oU.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
+         if (void 0 !== oU.rotation && ![0, 90, 180, 270].includes(oU.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
+         if (void 0 !== oU.flip && "boolean" !== typeof oU.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
+         void 0 !== oU.crop && lU(oU.crop, "options.");
+         const yU = UU.canvas.width,
+           qU = UU.canvas.height,
+           RU = oU.rotation ?? this.rotation,
+           DU = oU.flip ?? this.flip,
+           [VU, kU] = RU % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
+         let MU, ZU, nU, TU, hU = oU.crop;
+         hU && (hU = eU(hU, VU, kU));
+         const {
+           sx: PU,
+ ... (12 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L213-L218` → after: `L7178-L7187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR7178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L7178-L7187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L7178-L7187) · [Before (L213-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L213-L218)

```diff
-       drain(rr) {
-         if (null !== rr)
-           for (; this.ready.length > 0;) {
-             if (!rr(Cr, 0, this.ready[0].record)) return;
-             this.ready.shift()
-           }
+       _unmapSourceRegion(UU, oU, yU, qU, RU, DU) {
+         if (DU) {
+           UU = (RU % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - UU - yU
+         }
+         return 90 === RU ? [UU, oU, yU, qU] = [oU, this.squarePixelHeight - UU - yU, qU, yU] : 180 === RU ? [UU, oU] = [this.squarePixelWidth - UU - yU, this.squarePixelHeight - oU - qU] : 270 === RU && ([UU, oU, yU, qU] = [this.squarePixelWidth - oU - qU, UU, qU, yU]), {
+           sx: UU,
+           sy: oU,
+           sWidth: yU,
+           sHeight: qU
+         }
```

#### 27. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L220-L223` → after: `L7189-L7219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR7189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L7189-L7219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L7189-L7219) · [Before (L220-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L220-L223)

```diff
-       dispose() {
-         this.oB = !0, this.loading.clear(), this.ready.length = 0;
-         for (const rr of this.answered.keys()) this.release(rr);
-         this.answered.clear()
+       _drawWithFitAndMipmapping(UU, oU, yU) {
+         const qU = UU.width,
+           RU = UU.height,
+           [DU, VU] = yU.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
+           kU = yU.crop ? yU.crop.width : DU,
+           MU = yU.crop ? yU.crop.height : VU;
+         let ZU = 0;
+         2 * qU < kU && 2 * RU < MU && (ZU = Math.floor(Math.log2(Math.min(kU / qU, MU / RU))));
+         const nU = qU * 2 ** ZU,
+           TU = RU * 2 ** ZU,
+           {
+             canvas: hU,
+             context: PU,
+             isNew: pU
+           } = ZU > 0 ? wU(nU, TU) : {
+             canvas: UU,
+ ... (15 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L225-L227` → after: `L7221-L7249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR7221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L7221-L7249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L7221-L7249) · [Before (L225-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L225-L227)

```diff
-       want(rr) {
-         const Lr = Zr(rr);
-         if (this.loading.has(Lr)) return;
+       toCanvasImageSource() {
+         if (this._closed) throw new Error("VideoSample is closed.");
+         if ((0, qU.S)(null !== this._data), this._data instanceof nU || this._data instanceof Uint8Array) {
+           const UU = this.toVideoFrame();
+           return queueMicrotask((() => UU.close())), UU
+         }
+         return this._data
+       }
+       async transform(UU) {
+         if (!UU || "object" !== typeof UU) throw new TypeError("options must be an object.");
+         if (void 0 !== UU.width && (!Number.isInteger(UU.width) || UU.width <= 0)) throw new TypeError("options.width, when provided, must be a positive integer.");
+         if (void 0 !== UU.height && (!Number.isInteger(UU.height) || UU.height <= 0)) throw new TypeError("options.height, when provided, must be a positive integer.");
+         if (void 0 !== UU.roundDimensionsTo && (!Number.isInteger(UU.roundDimensionsTo) || UU.roundDimensionsTo <= 0)) throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");
+         if (void 0 !== UU.fit && !["fill", "contain", "cover"].includes(UU.fit)) throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');
+         if (void 0 !== UU.width && void 0 !== UU.height && void 0 === UU.fit) throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");
+         if (void 0 !== UU.rotate && ![0, 90, 180, 270].includes(UU.rotate)) throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");
+ ... (13 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L229` → after: `L7251-L7262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR7251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L7251-L7262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L7251-L7262) · [Before (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L229)

```diff
-           key: rr
+           width: nU,
+           height: TU,
+           fit: UU.fit ?? "fill",
+           rotation: oU,
+           flip: yU,
+           crop: VU ?? {
+             left: 0,
+             top: 0,
+             width: RU,
+             height: DU
+           },
+           alpha: UU.alpha ?? "keep"
```

#### 30. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L231-L249` → after: `L7264-L7285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR7264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L7264-L7285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L7264-L7285) · [Before (L231-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L231-L249)

```diff
-         this.loading.set(Lr, tr), this.loadKey(rr).then((pr => {
-           this.oB || this.loading.get(Lr) !== tr ? this.release(pr.id) : (this.loading.delete(Lr), this.answered.set(pr.id, rr), this.ready.push({
-             record: wr(rr, yr, pr),
-             key: rr,
-             id: pr.id
-           }))
-         }), (pr => {
-           if (this.oB || this.loading.get(Lr) !== tr) return;
-           this.loading.delete(Lr), this.onFailure({
-             key: rr,
-             error: pr
-           });
-           const sr = pr instanceof Kr.e && "decode" === pr.stage ? qr : Br;
-           this.ready.push({
-             record: wr(rr, sr, null),
-             key: rr,
- ... (3 more removed lines; see GitHub link above)
+         for (const PU of pU) {
+           let UU = PU(this, hU);
+           if ((0, qU.lc)(UU) && (UU = await UU), null !== UU) return UU
+         }
+         const {
+           canvas: mU,
+           context: CU,
+           isNew: KU
+         } = wU(hU.width, hU.height);
+         return this._drawWithFitAndMipmapping(mU, CU, {
+           fit: hU.fit,
+           rotation: hU.rotation,
+           flip: hU.flip,
+           crop: hU.crop,
+           targetIsFresh: KU,
+           fillBlack: "discard" === hU.alpha
+ ... (6 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L251-L276` → after: `L7287-L7351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR7287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L7287-L7351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L7287-L7351) · [Before (L251-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L251-L276)

```diff
-       async loadKey(rr) {
-         switch (rr.kind) {
-           case Rr.Glb:
-             return this.load(await this.glbImage(rr), "none");
-           case Rr.LifeformAtlas:
-             return this.load(vr(await this.sources.lifeformAtlasUrl(rr.word), rr), "none", !0);
-           case Rr.ArmourAtlas:
-             return this.load(vr(await this.sources.armourAtlasUrl(), rr), "none");
-           case Rr.Cape:
-             return this.load(vr(await this.sources.capeUrl(rr.word), rr), "none");
-           case Rr.AttachmentImage:
-             return this.load(vr(await this.sources.attachmentImageUrl(rr.word), rr), "none");
-           case Rr.GroupAtlas:
-             return this.load(vr(await this.sources.groupAtlasUrl(rr.word), rr), "none");
-           case Rr.BlockImage:
-             return this.load(vr(await this.sources.blockImageUrl(rr.word), rr), "none");
- ... (10 more removed lines; see GitHub link above)
+       setRotation(UU) {
+         if (![0, 90, 180, 270].includes(UU)) throw new TypeError("newRotation must be 0, 90, 180, or 270.");
+         this.rotation = UU
+       }
+       setFlip(UU) {
+         if ("boolean" !== typeof UU) throw new TypeError("newFlip must be a boolean.");
+         this.flip = UU
+       }
+       setTimestamp(UU) {
+         if (!Number.isFinite(UU)) throw new TypeError("newTimestamp must be a number.");
+         this.timestamp = UU
+       }
+       setDuration(UU) {
+         if (!Number.isFinite(UU) || UU < 0) throw new TypeError("newDuration must be a non-negative number.");
+         this.duration = UU
+       }
+ ... (49 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L279-L290` → after: `L7355-L7393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR7355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L7355-L7393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L7355-L7393) · [Before (L279-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L279-L290)

```diff
-       async glbImage(rr) {
-         var Lr;
-         let tr = this.glbImages.get(rr.word);
-         if (void 0 === tr) {
-           const Lr = this.glbTakenCount.get(rr.word),
-             pr = vr(await this.sources.glbUrl(rr.word), rr);
-           try {
-             tr = cr(await this.fetchFile(pr))
-           } catch (sr) {
-             throw new Kr.e("fetch", pr, {
-               cause: sr
-             })
+       toJSON() {
+         return {
+           primaries: this.primaries,
+           transfer: this.transfer,
+           matrix: this.matrix,
+           fullRange: this.fullRange
+         }
+       }
+     }
+     const FU = UU => "undefined" !== typeof VideoFrame && UU instanceof VideoFrame,
+       eU = (UU, oU, yU) => {
+         const RU = Math.min(UU.left, oU),
+           DU = Math.min(UU.top, yU),
+           VU = Math.min(UU.width, oU - RU),
+           kU = Math.min(UU.height, yU - DU);
+         return (0, qU.S)(VU >= 0), (0, qU.S)(kU >= 0), {
+ ... (23 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L294-L297` → after: `L7396-L7522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR7396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L7396-L7522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L7396-L7522) · [Before (L294-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L294-L297)

```diff
-         const pr = null === (Lr = tr) || void 0 === Lr ? void 0 : Lr[rr.index];
-         if (!pr) throw new Kr.e("decode", `image ${rr.index} of file ${2147483647&rr.word}`, {
-           cause: null
-         });
+         if (void 0 !== UU.rect) {
+           if (!UU.rect || "object" !== typeof UU.rect) throw new TypeError("options.rect, when provided, must be an object.");
+           if (void 0 !== UU.rect.x && (!Number.isInteger(UU.rect.x) || UU.rect.x < 0)) throw new TypeError("options.rect.x, when provided, must be a non-negative integer.");
+           if (void 0 !== UU.rect.y && (!Number.isInteger(UU.rect.y) || UU.rect.y < 0)) throw new TypeError("options.rect.y, when provided, must be a non-negative integer.");
+           if (void 0 !== UU.rect.width && (!Number.isInteger(UU.rect.width) || UU.rect.width < 0)) throw new TypeError("options.rect.width, when provided, must be a non-negative integer.");
+           if (void 0 !== UU.rect.height && (!Number.isInteger(UU.rect.height) || UU.rect.height < 0)) throw new TypeError("options.rect.height, when provided, must be a non-negative integer.")
+         }
+       },
+       rU = (UU, oU, yU) => {
+         const qU = aU(UU),
+           RU = [];
+         let DU = 0;
+         for (const VU of qU) {
+           const UU = Math.ceil(oU / VU.widthDivisor),
+             qU = Math.ceil(yU / VU.heightDivisor),
+             kU = UU * VU.sampleBytes,
+ ... (111 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L301-L336` → after: `L7582-L7584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR7582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L7582-L7584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L7582-L7584) · [Before (L301-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L301-L336)

```diff
- 
-     function Zr(rr) {
-       let {
-         kind: Lr,
-         index: tr,
-         word: pr
-       } = rr;
-       return `${Lr}:${tr}:${pr}`
-     }
- 
-     function vr(rr, Lr) {
-       if (null === rr) throw new Kr.e("fetch", `no URL for image ${Zr(Lr)}`, {
-         cause: null
-       });
-       return rr
-     }
- ... (20 more removed lines; see GitHub link above)
+     class HU {
+       get microsecondTimestamp() {
+         return Math.trunc(qU.u * this.timestamp)
```

#### 35. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L338-L363` → after: `L7586-L7738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR7586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L7586-L7738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L7586-L7738) · [Before (L338-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L338-L363)

```diff
-       for (; sr + 8 <= rr.byteLength && tr.getUint32(sr + 4, !0) !== gr;) sr += 8 + tr.getUint32(sr, !0);
-       const Kr = null !== (Lr = pr.images) && void 0 !== Lr ? Lr : [];
-       if (0 === Kr.length || sr + 8 > rr.byteLength) return Kr.map((() => null));
-       const Cr = rr.subarray(sr + 8, Math.min(rr.byteLength, sr + 8 + tr.getUint32(sr, !0)));
-       return Kr.map((rr => {
-         var Lr, tr, sr;
-         const Kr = void 0 === rr.bufferView || null === (Lr = pr.bufferViews) || void 0 === Lr ? void 0 : Lr[rr.bufferView];
-         if (!Kr || 0 !== (null !== (tr = Kr.buffer) && void 0 !== tr ? tr : 0) || void 0 === Kr.byteLength) return null;
-         const br = null !== (sr = Kr.byteOffset) && void 0 !== sr ? sr : 0,
-           kr = br + Kr.byteLength;
-         return kr <= Cr.byteLength ? Cr.slice(br, kr) : null
-       }))
-     }
-   },
-   43563: (rr, Lr, tr) => {
-     tr.d(Lr, {
- ... (10 more removed lines; see GitHub link above)
+       get microsecondDuration() {
+         return Math.trunc(qU.u * this.duration)
+       }
+       constructor(UU) {
+         if (this._closed = !1, vU(UU)) {
+           if (null === UU.format) throw new TypeError("AudioData with null format is not supported.");
+           this._data = UU, this.format = UU.format, this.sampleRate = UU.sampleRate, this.numberOfFrames = UU.numberOfFrames, this.numberOfChannels = UU.numberOfChannels, this.timestamp = UU.timestamp / 1e6, this.duration = UU.numberOfFrames / UU.sampleRate
+         } else if (UU instanceof AU) {
+           if (this._data = UU, UU._referenceCount++, this.format = UU.getFormat(), !QU.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
+           if (this.sampleRate = UU.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
+           if (this.numberOfFrames = UU.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
+           if (this.numberOfChannels = UU.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
+           if (this.timestamp = UU.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
+           this.duration = this.numberOfFrames / this.sampleRate
+         } else {
+           if (!UU || "object" !== typeof UU) throw new TypeError("Invalid AudioDataInit: must be an object.");
+ ... (137 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L365-L366` → after: `L7740-L7757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR7740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L7740-L7757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L7740-L7757) · [Before (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L365-L366)

```diff
-       get current() {
-         return void 0 === this.session ? this.page : this.session
+       clone() {
+         if (this._closed) throw new Error("AudioSample is closed.");
+         if (this._data instanceof AU) {
+           const UU = new HU(this._data);
+           return UU.setTimestamp(this.timestamp), UU
+         }
+         if (vU(this._data)) {
+           const UU = new HU(this._data.clone());
+           return UU.setTimestamp(this.timestamp), UU
+         }
+         return new HU({
+           format: this.format,
+           sampleRate: this.sampleRate,
+           numberOfFrames: this.numberOfFrames,
+           numberOfChannels: this.numberOfChannels,
+           timestamp: this.timestamp,
+ ... (2 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L368-L371` → after: `L7759-L7791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR7759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L7759-L7791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L7759-L7791) · [Before (L368-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L368-L371)

```diff
-       setPageFiles(rr) {
-         this.change((() => {
-           this.page = rr
-         }))
+       trim(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
+         if (!Number.isInteger(UU) || UU < 0) throw new TypeError("startFrame must be a non-negative integer.");
+         if (!Number.isInteger(oU) || oU < 0) throw new TypeError("endFrame must be a non-negative integer.");
+         if (UU > this.numberOfFrames) throw new RangeError("startFrame out of range.");
+         if (oU > this.numberOfFrames) throw new RangeError("endFrame out of range.");
+         if (oU < UU) throw new RangeError("endFrame must not be less than startFrame.");
+         if (this._closed) throw new Error("AudioSample is closed.");
+         const yU = oU - UU,
+           qU = bU(this.format);
+         let RU;
+         if (xU(this.format)) {
+           const oU = yU * qU;
+           if (RU = new Uint8Array(oU * this.numberOfChannels), yU > 0)
+             for (let qU = 0; qU < this.numberOfChannels; qU++) this.copyTo(RU.subarray(qU * oU, (qU + 1) * oU), {
+               planeIndex: qU,
+ ... (17 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L373-L378` → after: `L7793-L7794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR7793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L7793-L7794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L7793-L7794) · [Before (L373-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L373-L378)

```diff
-       setSessionFiles(rr) {
-         const Lr = void 0 !== this.session && void 0 === rr;
-         if (this.change((() => {
-             this.session = rr
-           })), Lr)
-           for (const tr of [...this.pageListeners]) tr()
+       close() {
+         this._closed || (ZU?.unregister(this), this._data instanceof AU ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : vU(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
```

#### 39. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L380-L381` → after: `L7796-L7805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR7796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L7796-L7805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L7796-L7805) · [Before (L380-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L380-L381)

```diff
-       showsPage() {
-         return void 0 === this.session
+       toAudioData() {
+         if (this._closed) throw new Error("AudioSample is closed.");
+         return this._data instanceof AU ? this._createAudioDataFromData() : vU(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
+           format: this.format,
+           sampleRate: this.sampleRate,
+           numberOfFrames: this.numberOfFrames,
+           numberOfChannels: this.numberOfChannels,
+           timestamp: this.microsecondTimestamp,
+           data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
+         })
```

#### 40. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L383-L385` → after: `L7807-L7841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR7807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L7807-L7841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L7807-L7841) · [Before (L383-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L383-L385)

```diff
-       onPageShown(rr) {
-         return this.pageListeners.add(rr), () => {
-           this.pageListeners.delete(rr)
+       _createAudioDataFromData() {
+         if (xU(this.format)) {
+           const UU = this.allocationSize({
+               planeIndex: 0,
+               format: this.format
+             }),
+             oU = new ArrayBuffer(UU * this.numberOfChannels);
+           for (let yU = 0; yU < this.numberOfChannels; yU++) this.copyTo(new Uint8Array(oU, yU * UU, UU), {
+             planeIndex: yU,
+             format: this.format
+           });
+           return new AudioData({
+             format: this.format,
+             sampleRate: this.sampleRate,
+             numberOfFrames: this.numberOfFrames,
+             numberOfChannels: this.numberOfChannels,
+ ... (19 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L388-L389` → after: `L7844-L7859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR7844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L7844-L7859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L7844-L7859) · [Before (L388-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L388-L389)

```diff
-       setFollower(rr) {
-         this.follower = rr, this.startFollower()
+       toAudioBuffer() {
+         if (this._closed) throw new Error("AudioSample is closed.");
+         const UU = new AudioBuffer({
+             numberOfChannels: this.numberOfChannels,
+             length: this.numberOfFrames,
+             sampleRate: this.sampleRate
+           }),
+           oU = new Float32Array(this.allocationSize({
+             planeIndex: 0,
+             format: "f32-planar"
+           }) / 4);
+         for (let yU = 0; yU < this.numberOfChannels; yU++) this.copyTo(oU, {
+           planeIndex: yU,
+           format: "f32-planar"
+         }), UU.copyToChannel(oU, yU);
+         return UU
```

#### 42. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L391-L394` → after: `L7861-L7865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR7861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L7861-L7865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L7861-L7865) · [Before (L391-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L391-L394)

```diff
-       wanted() {
-         this.isWanted = !0;
-         for (const rr of [...this.wantedListeners]) rr();
-         this.startFollower()
+       setTimestamp(UU) {
+         if (!Number.isFinite(UU)) throw new TypeError("newTimestamp must be a number.");
+         this.timestamp = UU
+       } [Symbol.dispose]() {
+         this.close()
```

#### 43. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L396-L398` → after: `L7867-L7886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR7867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L7867-L7886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L7867-L7886) · [Before (L396-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L396-L398)

```diff
-       onWanted(rr) {
-         return this.wantedListeners.add(rr), () => {
-           this.wantedListeners.delete(rr)
+       static * _fromAudioBuffer(UU, oU) {
+         if (!(UU instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
+         const yU = UU.numberOfChannels,
+           qU = UU.sampleRate,
+           RU = UU.length,
+           DU = Math.floor(24e4 / yU);
+         let VU = 0,
+           kU = RU;
+         for (; kU > 0;) {
+           const RU = Math.min(DU, kU),
+             MU = new Float32Array(yU * RU);
+           for (let oU = 0; oU < yU; oU++) UU.copyFromChannel(MU.subarray(oU * RU, (oU + 1) * RU), oU, VU);
+           yield new HU({
+             format: "f32-planar",
+             sampleRate: qU,
+             numberOfFrames: RU,
+ ... (4 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L401-L403` → after: `L7889-L7910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR7889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L7889-L7910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L7889-L7910) · [Before (L401-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L401-L403)

```diff
-       onChange(rr) {
-         return this.listeners.add(rr), () => {
-           this.listeners.delete(rr)
+       static fromAudioBuffer(UU, oU) {
+         if (!(UU instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
+         const yU = UU.numberOfChannels,
+           qU = UU.sampleRate,
+           RU = UU.length,
+           DU = Math.floor(24e4 / yU);
+         let VU = 0,
+           kU = RU;
+         const MU = [];
+         for (; kU > 0;) {
+           const RU = Math.min(DU, kU),
+             ZU = new Float32Array(yU * RU);
+           for (let oU = 0; oU < yU; oU++) UU.copyFromChannel(ZU.subarray(oU * RU, (oU + 1) * RU), oU, VU);
+           const nU = new HU({
+             format: "f32-planar",
+             sampleRate: qU,
+ ... (6 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L460-L469` → after: `L7915-L7927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR7915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L7915-L7927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L7915-L7927) · [Before (L460-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L460-L469)

```diff
-     const Rr = 0;
- 
-     function Nr(rr) {
-       const Lr = [pr.j.ArmourAtlas, pr.j.LifeformAtlas, pr.j.GroupAtlas, pr.j.BlockImage, pr.j.Particle];
-       rr.reload(Lr, (rr => {
-         switch (rr.kind) {
-           case pr.j.Particle:
-             return rr.index === pr.m.Item;
-           case pr.j.LifeformAtlas:
-             return rr.word !== Rr;
+     const bU = UU => {
+         switch (UU) {
+           case "u8":
+           case "u8-planar":
+             return 1;
+           case "s16":
+           case "s16-planar":
+             return 2;
+           case "s32":
+           case "s32-planar":
+           case "f32":
+           case "f32-planar":
+             return 4;
```

#### 46. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L471` → after: `L7929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR7929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L7929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L7929) · [Before (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L471)

```diff
-             return !0
+             throw new Error("Unknown AudioSampleFormat")
```

#### 47. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L473-L520` → after: `L7931-L7940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR7931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L7931-L7940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L7931-L7940) · [Before (L473-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L473-L520)

```diff
-       }))
-     }
-   },
-   43490: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => pr,
-       c: () => br,
-       e: () => sr,
-       f: () => Kr
-     });
-     const pr = 1e3;
- 
-     function sr() {
-       kr((() => {
-         window.location.reload()
-       }))
- ... (32 more removed lines; see GitHub link above)
+       },
+       xU = UU => {
+         switch (UU) {
+           case "u8-planar":
+           case "s16-planar":
+           case "s32-planar":
+           case "f32-planar":
+             return !0;
+           default:
+             return !1
```

#### 48. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L522-L546` → after: `L7942-L8069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR7942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L7942-L8069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L7942-L8069) · [Before (L522-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L522-L546)

```diff
-         rr()
-       }), (() => {
-         window.onbeforeunload = null, rr()
-       })) : rr()
-     }
-   },
-   43466: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => kr,
-       e: () => Sr
-     });
-     var pr = tr(38103),
-       sr = tr(43447),
-       Kr = tr(5491),
-       Cr = tr(346),
-       br = tr(38308);
- ... (9 more removed lines; see GitHub link above)
+       },
+       NU = UU => {
+         switch (UU) {
+           case "u8":
+           case "u8-planar":
+             return (UU, oU) => (UU.getUint8(oU) - 128) / 128;
+           case "s16":
+           case "s16-planar":
+             return (UU, oU) => UU.getInt16(oU, !0) / 32768;
+           case "s32":
+           case "s32-planar":
+             return (UU, oU) => UU.getInt32(oU, !0) / 2147483648;
+           case "f32":
+           case "f32-planar":
+             return (UU, oU) => UU.getFloat32(oU, !0)
+         }
+ ... (112 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L548` → after: `L8071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR8071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L8071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L8071) · [Before (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L548)

```diff
-   38125: (rr, Lr, tr) => {
+   42997: (UU, oU, yU) => {
```

#### 50. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L551-L552` → after: `L8074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR8074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L8074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L8074) · [Before (L551-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L551-L552)

```diff
-       g: () => Rr,
-       k: () => qr,
+       h: () => ZU,
```

#### 51. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L554-L557` → after: `L8076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR8076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L8076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L8076) · [Before (L554-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L554-L557)

```diff
-       p: () => Zr,
-       q: () => Br,
-       t: () => ar,
-       w: () => yr
+       p: () => MU
```

#### 52. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L559-L571` → after: `L8078-L8083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR8078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L8078-L8083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L8078-L8083) · [Before (L559-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L559-L571)

```diff
-     const pr = 30,
-       sr = 4;
-     let Kr = 0,
-       Cr = !1,
-       br = !1,
-       kr = Number.NEGATIVE_INFINITY,
-       Sr = [];
- 
-     function Rr() {
-       0 === Kr && (Cr = !1, br = !1), Kr++;
-       let rr = !1;
-       return () => {
-         rr || (rr = !0, Kr--)
+     const qU = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
+       RU = /^WEBVTT(.|\n)*?\n{2}/,
+       DU = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
+     class VU {
+       constructor(UU) {
+         this.preambleText = null, this.preambleEmitted = !1, this.options = UU
```

#### 53. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L573-L597` → after: `L8085-L8117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR8085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L8085-L8117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L8085-L8117) · [Before (L573-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L573-L597)

```diff
-     }
- 
-     function Nr(rr) {
-       rr && (br = !0)
-     }
- 
-     function yr() {
-       return br
-     }
- 
-     function qr(rr) {
-       Cr = rr
-     }
- 
-     function Br() {
-       return Kr > 0
- ... (9 more removed lines; see GitHub link above)
+       parse(UU) {
+         let oU;
+         if (UU = UU.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), qU.lastIndex = 0, !this.preambleText) {
+           if (!RU.test(UU)) throw new Error("WebVTT preamble incorrect.");
+           oU = qU.exec(UU);
+           const yU = UU.slice(0, oU?.index ?? UU.length).trimEnd();
+           if (!yU) throw new Error("No WebVTT preamble provided.");
+           this.preambleText = yU, oU && (UU = UU.slice(oU.index), qU.lastIndex = 0)
+         }
+         for (; oU = qU.exec(UU);) {
+           const yU = UU.slice(0, oU.index),
+             RU = oU[1],
+             DU = oU.index + oU[0].length,
+             VU = UU.indexOf("\n", DU) + 1,
+             kU = UU.slice(DU, VU).trim();
+           let ZU = UU.indexOf("\n\n", DU); - 1 === ZU && (ZU = UU.length);
+ ... (17 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L600-L608` → after: `L8120-L8131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR8120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L8120-L8131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L8120-L8131) · [Before (L600-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L600-L608)

```diff
- 
-     function Zr() {
-       if (0 === Sr.length) return;
-       const rr = Sr;
-       Sr = [];
-       for (const tr of rr) try {
-         tr()
-       } catch (Lr) {
-         console.warn("[bloxd-previews] an after-draw callback threw", Lr)
+     const kU = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
+       MU = UU => {
+         const oU = kU.exec(UU);
+         if (!oU) throw new Error("Expected match.");
+         return 36e5 * Number(oU[1] || "0") + 6e4 * Number(oU[2]) + 1e3 * Number(oU[3]) + Number(oU[4])
+       },
+       ZU = UU => {
+         const oU = Math.floor(UU / 36e5),
+           yU = Math.floor(UU % 36e5 / 6e4),
+           qU = Math.floor(UU % 6e4 / 1e3),
+           RU = UU % 1e3;
+         return oU.toString().padStart(2, "0") + ":" + yU.toString().padStart(2, "0") + ":" + qU.toString().padStart(2, "0") + "." + RU.toString().padStart(3, "0")
```

#### 55. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L612` → after: `L8134-L8135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR8134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L8134-L8135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L8134-L8135) · [Before (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L612)

```diff
-   43496: (rr, Lr, tr) => {
+   43015: (UU, oU, yU) => {
+     var qU;
```

#### 56. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L616-L619` → after: `L8139-L8140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR8139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L8139-L8140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L8139-L8140) · [Before (L616-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L616-L619)

```diff
-       h: () => wr,
-       k: () => jr,
-       l: () => xr,
-       p: () => cr
+       j: () => hU,
+       m: () => VU
```

#### 57. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L621-L655` → after: `L8142-L8147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR8142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L8142-L8147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L8142-L8147) · [Before (L621-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L621-L655)

```diff
-     var pr = tr(174),
-       sr = tr(26),
-       Kr = tr(33),
-       Cr = tr(4295),
-       br = tr(1437),
-       kr = tr(35855),
-       Sr = tr(314),
-       Rr = tr(107),
-       Nr = tr(170);
- 
-     function yr() {
-       var rr;
-       const Lr = (0, Cr.I)(),
-         tr = function(rr, Lr) {
-           return {
-             sampleCount: rr.antiAliasing ? 4 : 1,
- ... (19 more removed lines; see GitHub link above)
+     var RU = yU(43020),
+       DU = yU(42948);
+     "undefined" !== typeof(qU || (qU = yU.t(RU, 2))) && (qU || (qU = yU.t(RU, 2)));
+     class VU extends DU.l {
+       constructor() {
+         super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
```

#### 58. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L657-L690` → after: `L8149-L8150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR8149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L8149-L8150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L8149-L8150) · [Before (L657-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L657-L690)

```diff
-       return qr
-     }
- 
-     function wr(rr) {
-       const Lr = (0, Cr.k)(),
-         [tr, pr] = vr().size(Lr);
-       return (0, Cr.g)(tr, pr, Lr, rr.n)
-     }
- 
-     function xr(rr) {
-       var Lr, tr, pr, sr;
-       const Kr = (0, Cr.k)(),
-         [kr, Sr] = vr().size(Kr);
-       if (kr <= 0 || Sr <= 0) return null;
-       const Rr = (0, Cr.g)(kr, Sr, Kr, yr().n);
-       return (0, Cr.f)(rr, Rr), rr.style.left = `${null!==(Lr=null===(tr=er)||void 0===tr?void 0:tr.rect.left)&&void 0!==Lr?Lr:0}px`, rr.style.top = `${null!==(pr=null===(sr=er)||void 0===sr?void 0:sr.rect.top)&&void 0!==pr?pr:0}px`, (0, br.ab)(rr.style, er), Rr
- ... (18 more removed lines; see GitHub link above)
+       _setMonotonicity(UU) {
+         !1 !== this._monotonicity && (this._monotonicity = UU)
```

#### 59. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L692-L704` → after: `L8152-L8156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR8152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L8152-L8156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L8152-L8156) · [Before (L692-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L692-L704)

```diff
-     }
-   },
-   43572: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => Kr
-     });
-     var pr = tr(43579),
-       sr = tr(43563);
-     const Kr = new class {
-       constructor(rr) {
-         this.pack = rr, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, rr.onWanted((() => {
-           this.release()
-         }))
+       _dispatchWrite(UU, oU) {
+         this.onwrite?.(UU, oU), this._emit("write", {
+           start: UU,
+           end: oU
+         })
```

#### 60. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L706-L711` → after: `L8158-L8160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR8158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L8158-L8160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L8158-L8160) · [Before (L706-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L706-L711)

```diff
-       setGame(rr) {
-         if (void 0 === rr && null !== this.hold) return void(this.endedWhileHeld = !0);
-         this.hold = null, this.endedWhileHeld = !1;
-         const Lr = this.inGame();
-         if (this.game = rr, this.update(), this.inGame() !== Lr)
-           for (const tr of this.gameListeners) tr()
+       slice(UU) {
+         if (!Number.isInteger(UU) || UU < 0) throw new TypeError("offset must be a non-negative integer.");
+         return new TU(this, UU)
```

#### 61. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L713-L714` → after: `L8162-L8177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR8162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L8162-L8177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L8162-L8177) · [Before (L713-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L713-L714)

```diff
-       inGame() {
-         return void 0 !== this.game
+     }
+     const kU = 65536,
+       MU = 2 ** 32;
+     class ZU extends VU {
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         if (super(), this.buffer = null, this._maxPos = 0, !UU || "object" !== typeof UU) throw new TypeError("BufferTarget options, when provided, must be an object.");
+         if (void 0 !== UU.onFinalize && "function" !== typeof UU.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
+         if (this._options = UU, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
+           this._buffer = new ArrayBuffer(kU, {
+             maxByteLength: MU
+           })
+         } catch {
+           this._buffer = new ArrayBuffer(kU), this._supportsResize = !1
+         } else this._buffer = new ArrayBuffer(kU);
+         this._bytes = new Uint8Array(this._buffer)
```

#### 62. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L716-L718` → after: `L8179-L8189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR8179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L8179-L8189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L8179-L8189) · [Before (L716-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L716-L718)

```diff
-       onGameChange(rr) {
-         return this.gameListeners.add(rr), () => {
-           this.gameListeners.delete(rr)
+       _ensureSize(UU) {
+         let oU = this._buffer.byteLength;
+         for (; oU < UU;) oU *= 2;
+         if (oU !== this._buffer.byteLength) {
+           if (oU > MU) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
+           if (this._supportsResize) this._buffer.resize(oU);
+           else {
+             const UU = new ArrayBuffer(oU),
+               yU = new Uint8Array(UU);
+             yU.set(this._bytes, 0), this._buffer = UU, this._bytes = yU
+           }
```

#### 63. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L721-L724` → after: `L8192-L8194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR8192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L8192-L8194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L8192-L8194) · [Before (L721-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L721-L724)

```diff
-       unwantedLeave(rr) {
-         rr && void 0 !== this.game ? this.hold = {
-           game: this.game
-         } : this.release()
+       _start() {}
+       _write(UU, oU) {
+         this._ensureSize(oU + UU.byteLength), this._bytes.set(UU, oU), this._maxPos = Math.max(this._maxPos, oU + UU.byteLength), this._dispatchWrite(oU, oU + UU.byteLength)
```

#### 64. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L726-L727` → after: `L8196-L8198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR8196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L8196-L8198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L8196-L8198) · [Before (L726-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L726-L727)

```diff
-       rejoinHold() {
-         return this.hold
+       async _flush() {}
+       async _finalize() {
+         this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
```

#### 65. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L729-L730` → after: `L8200-L8202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR8200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L8200-L8202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L8200-L8202) · [Before (L729-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L729-L730)

```diff
-       releaseHold(rr) {
-         null !== rr && rr === this.hold && this.release()
+       async _close() {}
+       _getSlice(UU, oU) {
+         return this._bytes.slice(UU, oU)
```

#### 66. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L732-L735` → after: `L8204-L8208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR8204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L8204-L8208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L8204-L8208) · [Before (L732-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L732-L735)

```diff
-       release() {
-         if (null === this.hold) return;
-         const rr = this.endedWhileHeld;
-         this.hold = null, this.endedWhileHeld = !1, rr && this.setGame(void 0)
+     }
+     class nU extends VU {
+       _start() {}
+       _write(UU, oU) {
+         this._dispatchWrite(oU, oU + UU.byteLength)
```

#### 67. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L737-L738` → after: `L8210-L8212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR8210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L8210-L8212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L8210-L8212) · [Before (L737-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L737-L738)

```diff
-       setSettled(rr) {
-         this.settle = rr, this.update()
+       async _flush() {}
+       async _finalize() {
+         this._emit("finalized")
```

#### 68. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L740-L741` → after: `L8214-L8218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR8214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L8214-L8218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L8214-L8218) · [Before (L740-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L740-L741)

```diff
-       update() {
-         void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, pr.c)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
+       async _close() {}
+     }
+     class TU extends VU {
+       constructor(UU, oU) {
+         super(), this._baseTarget = UU, this._offset = oU
```

#### 69. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L743-L775` → after: `L8220-L8222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR8220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L8220-L8222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L8220-L8222) · [Before (L743-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L743-L775)

```diff
-     }(sr.f)
-   },
-   43555: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => br,
-       h: () => ar,
-       i: () => kr,
-       l: () => xr,
-       m: () => wr,
-       n: () => jr
-     });
-     var pr = tr(2627);
-     const sr = 8388608,
-       Kr = 1e3,
-       Cr = 3e4;
-     class br extends Error {
- ... (17 more removed lines; see GitHub link above)
+       _start() {}
+       _write(UU, oU) {
+         this._baseTarget._write(UU, this._offset + oU), this._dispatchWrite(oU, oU + UU.byteLength)
```

#### 70. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L777-L791` → after: `L8224-L8225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR8224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L8224-L8225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L8224-L8225) · [Before (L777-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L777-L791)

```diff
-     }
-     async function Rr(rr, Lr, tr) {
-       try {
-         const Lr = new Blob([rr.slice()], {
-           type: "image/png"
-         });
-         return await createImageBitmap(Lr, {
-           premultiplyAlpha: "none",
-           colorSpaceConversion: "none",
-           imageOrientation: tr
-         })
-       } catch (pr) {
-         throw new br("decode", null !== Lr && void 0 !== Lr ? Lr : `${rr.byteLength} bytes`, {
-           cause: pr
-         })
+       _flush() {
+         return this._baseTarget._flush()
```

#### 71. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L793-L804` → after: `L8227-L8228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR8227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L8227-L8228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L8227-L8228) · [Before (L793-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L793-L804)

```diff
-     }
-     let Nr = null;
-     const yr = new Map;
-     let qr = 1;
-     const Br = new Map;
- 
-     function ar(rr) {
-       var Lr;
-       if (Nr = rr, null !== rr) {
-         null === (Lr = rr.rCr) || void 0 === Lr || Lr.call(rr, vr);
-         for (const [Lr, tr] of yr) er(rr, Lr, tr);
-         yr.clear()
+       async _finalize() {
+         this._emit("finalized")
```

#### 72. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L806-L852` → after: `L8230-L8232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR8230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L8230-L8232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/259.js#L8230-L8232) · [Before (L806-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/259.js#L806-L852)

```diff
-     }
- 
-     function er(rr, Lr, tr) {
-       Br.has(Lr) && void 0 !== rr.sCr ? rr.sCr(Lr, tr) : rr.LCr(Lr, tr)
-     }
- 
-     function Zr(rr, Lr) {
-       Nr ? er(Nr, rr, Lr) : yr.set(rr, Lr)
-     }
- 
-     function vr(rr) {
-       const Lr = Br.get(rr);
-       void 0 === Lr || Lr.decoding || (Lr.decoding = !0, Rr(Lr.bytes, Lr.url, Lr.orientation).then((tr => {
-         Lr.decoding = !1, Br.get(rr) === Lr ? (Lr.failures = 0, Zr(rr, tr)) : tr.close()
-       }), (tr => {
-         Lr.decoding = !1, Lr.failures++, 1 === Lr.failures && console.warn(`shellImages: decoding image ${rr} again failed; trying again until it decodes`, tr), setTimeout((() => {
- ... (31 more removed lines; see GitHub link above)
+       async _close() {}
+       _setMonotonicity(UU) {
+         super._setMonotonicity(UU), this._baseTarget._setMonotonicity(UU)
```
